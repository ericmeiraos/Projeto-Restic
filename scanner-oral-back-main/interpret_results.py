from google.generativeai import configure, GenerativeModel
import json
import os
import logging
from typing import List, Dict
from dotenv import load_dotenv
from models import ModelResult

# Configuração de logging
logging.basicConfig(level=logging.INFO, 
                    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)



load_dotenv()
# Configurar Gemini API
GEMINI_API_KEY = os.environ.get("GEMINI_API_KEY", "")
print(f"API_KEY: {GEMINI_API_KEY}")

configure(api_key=GEMINI_API_KEY)

async def interpret_results_with_ai(model_results: List[ModelResult]) -> Dict:
    """
    Usa o Google Gemini para interpretar os resultados dos modelos Roboflow.
    
    Args:
        model_results: Lista de resultados dos modelos
    
    Returns:
        Dicionário com a interpretação da IA
    """
    try:
        # Filtrar modelos que tiveram sucesso
        successful_results = [r for r in model_results if r.status == "success"]
        
        if not successful_results:
            return {"ai_interpretation": "Não foi possível interpretar os resultados pois nenhum modelo foi bem-sucedido."}
        
        # Preparar o contexto para a AI
        context = "Analise os seguintes resultados de detecção em imagens dentárias e forneça:"
        context += "\n1. Resumo dos achados principais"
        context += "\n2. Possíveis condições detectadas (cáries, doenças, etc.)"
        context += "\n3. Recomendações gerais baseadas nas detecções"
        context += "\n\nResultados:\n"
        
        # Adicionar resultados ao contexto
        for result in successful_results:
            context += f"\nModelo: {result.model_name}\n"
            # Simplificar a resposta para o modelo
            if result.response and 'predictions' in result.response:
                predictions = result.response['predictions']
                for pred in predictions:
                    if 'class' in pred:
                        confidence = pred.get('confidence', 0) * 100
                        context += f"- Detectado: {pred['class']} (confiança: {confidence:.1f}%)\n"
        
        # Criar o modelo generativo
        model = GenerativeModel('gemini-2.0-flash')
        
        # Fazer a requisição à IA
        response = await model.generate_content_async(context)
        
        # Retornar a interpretação
        return {
            "ai_interpretation": response.text,
            "context_provided": context
        }
    
    except Exception as e:
        logger.error(f"Erro ao interpretar resultados com IA: {str(e)}")
        return {"ai_interpretation": f"Erro ao interpretar resultados: {str(e)}"}
