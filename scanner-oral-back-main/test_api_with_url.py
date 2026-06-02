import requests
import argparse
import json
import sys

def test_api_with_url(api_url, image_url):
    """
    Testa a API enviando uma URL de imagem e exibindo o resultado.
    
    Args:
        api_url: URL da API, incluindo o endpoint
        image_url: URL da imagem na web
    """
    try:
        print(f"Enviando URL de imagem '{image_url}' para {api_url}...")
        
        # Preparar os dados para envio
        payload = {"image_url": image_url}
        headers = {"Content-Type": "application/json"}
            
        # Enviar a requisição
        response = requests.post(api_url, json=payload, headers=headers)
        
        # Verificar a resposta
        if response.status_code == 200:
            response_data = response.json()
            
            # Formatar e exibir a resposta
            print("\n===== RESPOSTA DA API =====")
            print(f"Status geral: {response_data['overall_status']}")
            print(f"Número de modelos: {len(response_data['model_results'])}")
            print("\nResultados por modelo:")
            
            # Contadores para estatísticas
            success_count = 0
            error_count = 0
            
            # Exibir resumo de cada modelo
            for idx, result in enumerate(response_data['model_results'], 1):
                model_name = result['model_name']
                status = result['status']
                
                if status == "success":
                    success_count += 1
                    print(f"  {idx}. {model_name}: ✅ Sucesso")
                else:
                    error_count += 1
                    error_msg = result.get('error', 'Sem detalhes')
                    print(f"  {idx}. {model_name}: ❌ Erro - {error_msg}")
            
            print(f"\nResumo: {success_count} sucessos, {error_count} erros")
            
            # Perguntar se o usuário deseja ver os detalhes completos
            should_show_details = input("\nDeseja ver os detalhes completos da resposta? (s/n): ")
            if should_show_details.lower() in ['s', 'sim', 'y', 'yes']:
                print("\n===== DETALHES COMPLETOS =====")
                print(json.dumps(response_data, indent=2))
            
        else:
            print(f"Erro na requisição: HTTP {response.status_code}")
            print(f"Detalhes: {response.text}")
    
    except requests.exceptions.ConnectionError:
        print(f"Erro de conexão. Verifique se a API está rodando em {api_url}")
    
    except Exception as e:
        print(f"Erro ao processar a requisição: {str(e)}")

if __name__ == "__main__":
    # Configurar o parser de argumentos
    parser = argparse.ArgumentParser(description='Cliente de teste para a API de análise de imagens usando URL')
    parser.add_argument('--url', type=str, default='http://localhost:8000/analyze/url', 
                        help='URL da API (padrão: http://localhost:8000/analyze/url)')
    parser.add_argument('--image-url', type=str, required=True, 
                        help='URL da imagem na web a ser analisada')
    
    # Processar os argumentos da linha de comando
    args = parser.parse_args()
    
    # Executar o teste
    test_api_with_url(args.url, args.image_url)