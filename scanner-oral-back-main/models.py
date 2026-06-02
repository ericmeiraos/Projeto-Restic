from typing import Dict, List, Any, Optional
from pydantic import BaseModel

class ModelResult(BaseModel):
    """Resultado do processamento de um modelo Roboflow."""
    model_name: str
    status: str
    response: Any = None
    error: str = None

class AnalysisResponse(BaseModel):
    """Resposta da análise agregando resultados de múltiplos modelos."""
    overall_status: str
    model_results: List[ModelResult]
    ai_interpretation: Optional[Dict[str, Any]] = None

class ImageUrlRequest(BaseModel):
    """Requisição contendo URL da imagem a ser analisada."""
    image_url: str