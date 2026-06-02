from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.responses import JSONResponse
import httpx
import asyncio
import os
from dotenv import load_dotenv
from typing import Dict
import logging
from fastapi.middleware.cors import CORSMiddleware
from interpret_results import interpret_results_with_ai  # Importar a função de interpretação
from models import ModelResult, AnalysisResponse, ImageUrlRequest
# Configuração de logging
logging.basicConfig(level=logging.INFO, 
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)

app = FastAPI(title="Dental Image Analysis API",
              description="API que integra múltiplos modelos Roboflow para análise de imagens dentárias")

# Configurar CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Permite todas as origens
    allow_credentials=True,
    allow_methods=["*"],  # Permite todos os métodos
    allow_headers=["*"],  # Permite todos os cabeçalhos
)

# Configuração dos modelos do Roboflow
load_dotenv()
ROBOFLOW_API_KEY = os.environ.get("ROBOFLOW_API_KEY", "")  # Defina sua chave API no ambiente
print(f"ROBOFLOW_API_KEY: {ROBOFLOW_API_KEY}")

ROBOFLOW_MODELS = [
    {
        "name": "new_dataset-u8kc8",
        "model_id": "new_dataset-u8kc8/3",
        "workspace": "detection14"
    },
    {
        "name": "tooth-caries-test-21",
        "model_id": "tooth-caries-test-21/1",
        "workspace": "d7i"
    },
    {
        "name": "caries2-hthbu",
        "model_id": "caries2-hthbu/1",
        "workspace": "ahsans-workspace"
    },
    {
        "name": "dental-caries-demo",
        "model_id": "dental-caries-demo/1",
        "workspace": "sid-clinic"
    },
    {
        "name": "dental-teeth-scanning",
        "model_id": "dental-teeth-scanning/1",
        "workspace": "dental-image"
    },
    {
        "name": "oral-diseases-5ctay",
        "model_id": "oral-diseases-5ctay/1",
        "workspace": "gilang-pappa-tanto-pambua"
    },
    {
        "name": "oral-cancer-up2pr",
        "model_id": "oral-cancer-up2pr/1",
        "workspace": "negi-hliaf"
    },
    {
        "name": "c-lwsqn",
        "model_id": "c-lwsqn/1",
        "workspace": "kntu-9zkiw"
    },
    {
        "name": "skrips-2",
        "model_id": "skrips-2/1",
        "workspace": "gilang-yxktz"
    },
    {
        "name": "oral-diseases-q8vaz",
        "model_id": "oral-diseases-q8vaz/1",
        "workspace": "skripsi-qzcwu"
    }
]
async def process_image_with_model(client: httpx.AsyncClient, model: Dict, image_url: str) -> ModelResult:
    """
    Processa a imagem com um modelo específico do Roboflow usando URL da imagem.
    
    Args:
        client: Cliente HTTP assíncrono
        model: Informações do modelo
        image_url: URL da imagem a ser processada
    
    Returns:
        Resultado do processamento
    """
    try:
        # Construir a URL da API Roboflow Inference
        inference_url = f"https://detect.roboflow.com/{model['model_id']}?api_key={ROBOFLOW_API_KEY}&image={image_url}"
        
        # Fazer a requisição GET para o modelo
        response = await client.get(
            inference_url,
            timeout=30.0
        )
        
        # Verificar se a requisição foi bem-sucedida
        if response.status_code == 200:
            return ModelResult(
                model_name=model["name"],
                status="success",
                response=response.json()
            )
        else:
            logger.error(f"Erro ao chamar modelo {model['name']}: Status {response.status_code}, Resposta: {response.text}")
            return ModelResult(
                model_name=model["name"],
                status="error",
                error=f"HTTP Error: {response.status_code} - {response.text}"
            )
    
    except Exception as e:
        logger.error(f"Erro ao processar imagem com modelo {model['name']}: {str(e)}")
        return ModelResult(
            model_name=model["name"],
            status="error",
            error=str(e)
        )

@app.post("/analyze/url", response_model=AnalysisResponse)
async def analyze_image_by_url(request: ImageUrlRequest):
    """
    Endpoint para análise de imagem usando URL da imagem.
    
    Args:
        request: Objeto contendo a URL da imagem
    
    Returns:
        Resultados agregados de todos os modelos
    """
    try:
        image_url = request.image_url
        
        if not image_url:
            raise HTTPException(status_code=400, detail="URL da imagem não fornecida")
        
        # Verificar se a chave API do Roboflow está definida
        if not ROBOFLOW_API_KEY:
            logger.warning("ROBOFLOW_API_KEY não configurada. Algumas funcionalidades podem não funcionar corretamente.")
        
        # Criar tarefas para processamento paralelo
        async with httpx.AsyncClient() as client:
            tasks = [
                process_image_with_model(client, model, image_url)
                for model in ROBOFLOW_MODELS
            ]
            
            # Processar todas as tarefas em paralelo
            results = await asyncio.gather(*tasks)
        
        # Verificar se algum modelo teve sucesso
        success_count = sum(1 for result in results if result.status == "success")
        overall_status = "success" if success_count > 0 else "error"
        
        ai_interpretation = await interpret_results_with_ai(results)
        
        # Montar a resposta
        response = AnalysisResponse(
            overall_status=overall_status,
            model_results=results,
            ai_interpretation=ai_interpretation  # Adicione este campo
        )
        
        logger.info(f"Análise por URL concluída com status: {overall_status}")
        return response
    
    except Exception as e:
        logger.error(f"Erro durante o processamento da URL da imagem: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro interno: {str(e)}")
    
    
async def upload_to_imgbb(image_bytes, file_name):
    """
    Faz upload da imagem para o ImgBB e retorna a URL da imagem.
    
    Args:
        image_bytes: Bytes da imagem a ser enviada
        file_name: Nome do arquivo
    
    Returns:
        URL da imagem hospedada no ImgBB
    """
    try:
        ImgBB_API_KEY = os.environ.get("ImgBB_API_KEY", "")
        print(f"ImgBB_API_KEY: {ImgBB_API_KEY}")
        if not ImgBB_API_KEY:
           raise ValueError("IMGBB_API_KEY não está configurada nas variáveis de ambiente")
       
        import base64
        image_base64 = base64.b64encode(image_bytes).decode('utf-8')
        
        payload={
            "key": ImgBB_API_KEY,
            "image": image_base64,
            "name": file_name
        }
        
        # Configurar o cliente HTTP
        async with httpx.AsyncClient() as client:
            # Fazer o upload da imagem
            response = await client.post(
                "https://api.imgbb.com/1/upload",
                data=payload,
                timeout=30.0,
            )
            
            # Verificar se o upload foi bem-sucedido
            if response.status_code == 200:
                data = response.json()
                if data.get('success') and data.get('data'):
                    logger.info(f"Upload bem-sucedido: {data['data']['url']}")
                else:
                    logger.error(f"ImgBB retornou sucesso, mas sem dados: {data}")
                    raise ValueError(f"ImgBB não retornou os dados esperados")
                return response.json()["data"]["url"]

            else:
                logger.error(f"Erro ao fazer upload para ImgBB: {response.status_code} - {response.text}")
            raise ValueError(f"Falha ao fazer upload para ImgBB: {response.status_code}")
    
    except Exception as e:
        logger.error(f"Erro ao fazer upload para ImgBB: {str(e)}")
        raise
    
    
@app.post("/analyze", response_model=AnalysisResponse)
async def analyze_image(file: UploadFile = File(...)):
    """
    Endpoint para análise de imagem usando upload de arquivo.
    Este endpoint faz upload do arquivo para um serviço temporário e depois usa a URL.
    
    Args:
        file: Arquivo de imagem enviado pelo cliente
    
    Returns:
        Resultados agregados de todos os modelos
    """
    try:
        # Verificar se o arquivo é uma imagem
        content_type = file.content_type
        if not content_type or not content_type.startswith("image/"):
            raise HTTPException(status_code=400, detail="O arquivo enviado não é uma imagem válida")
        
        # Ler os bytes da imagem
        image_bytes = await file.read()
        
        if not image_bytes:
            raise HTTPException(status_code=400, detail="Arquivo de imagem vazio")
        
        
        try: 
            logger.info(f"Iniciando upload da imagem {file.filename} para ImgBB")
            image_url = await upload_to_imgbb(image_bytes, file.filename)
            logger.info(f"Upload concluído. URL da imagem: {image_url}")
            
            # Uar o endpoint de URL para processar a imagem
            image_request  = ImageUrlRequest(image_url=image_url)
            return await analyze_image_by_url(image_request)
        
        except Exception as ve:
            logger.error(f"Ero ao fazer upload para ImgBB: {str(ve)}")
            raise HTTPException(
                status_code=503, 
                detail=f"Erro ao fazer upload da imagem para hospedagem: {str(ve)}"
            )
        
        
    except Exception as e:
        logger.error(f"Erro durante o processamento da imagem: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Erro interno: {str(e)}")

@app.get("/health")
async def health_check():
    """Endpoint para verificação de saúde da API"""
    return {"status": "ok", "message": "API está funcionando corretamente"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)