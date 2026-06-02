# API para Análise de Imagens Dentárias com Roboflow

Esta API desenvolvida em FastAPI permite o envio de URLs de imagens para múltiplos modelos do Roboflow em paralelo, agregando os resultados em uma única resposta.

## Características

- Processamento paralelo de imagens usando múltiplos modelos Roboflow
- Endpoint para análise via URL de imagem
- Agregação de resultados em formato JSON padronizado
- Tratamento de erros e validações
- Logging para monitoramento
- Containerização com Docker

## Requisitos

- Python 3.8+
- FastAPI
- httpx
- uvicorn
- Chave de API do Roboflow

## Instalação

1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/scanner-oral-back.git
cd scanner-oral-back
```

2. Instale as dependências:
```bash
pip install -r requirements.txt
```

3. Configure a chave de API do Roboflow:
```bash
export ROBOFLOW_API_KEY="sua-chave-api"
```

## Uso

### Executando localmente

```bash
uvicorn main:app --reload
```

A API estará disponível em `http://localhost:8000`

### Utilizando Docker

1. Construa a imagem:
```bash
docker build -t dental-analysis-api .
```

2. Execute o container:
```bash
docker run -p 8000:8000 -e ROBOFLOW_API_KEY="sua-chave-api" dental-analysis-api
```

## Endpoints

### POST /analyze/url
Envia uma URL de imagem para análise em múltiplos modelos Roboflow.

**Parâmetros**:
```json
{
  "image_url": "https://exemplo.com/imagem.jpg"
}
```

**Resposta**:
```json
{
  "overall_status": "success",
  "model_results": [
    {
      "model_name": "nome-do-modelo",
      "status": "success",
      "response": { ... dados da resposta do modelo ... },
      "error": null
    },
    ...
  ]
}
```

### GET /health
Verifica o status da API.

## Modelos Integrados

A API integra os seguintes modelos do Roboflow:

1. https://universe.roboflow.com/detection14/new_dataset-u8kc8/model/3
2. https://universe.roboflow.com/d7i/tooth-caries-test-21/model/1
3. https://universe.roboflow.com/ahsans-workspace/caries2-hthbu/model/1
4. https://universe.roboflow.com/sid-clinic/dental-caries-demo
5. https://universe.roboflow.com/dental-image/dental-teeth-scanning
6. https://universe.roboflow.com/gilang-pappa-tanto-pambua/oral-diseases-5ctay
7. https://universe.roboflow.com/negi-hliaf/oral-cancer-up2pr
8. https://universe.roboflow.com/kntu-9zkiw/c-lwsqn
9. https://universe.roboflow.com/gilang-yxktz/skrips-2
10. https://universe.roboflow.com/skripsi-qzcwu/oral-diseases-q8vaz

## Exemplo de uso com curl

```bash
curl -X POST "http://localhost:8000/analyze/url" \
     -H "accept: application/json" \
     -H "Content-Type: application/json" \
     -d '{"image_url": "https://exemplo.com/imagem.jpg"}'
```

## Documentação da API

Após iniciar a API, você pode acessar a documentação interativa em:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc