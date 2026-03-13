from vendedores import Vendedores
from produtos import Produtos
from maior_venda import MaiorVenda


def menu():
    vendedores = Vendedores()
    produtos = Produtos(vendedores)
    maior_venda = MaiorVenda(vendedores, produtos)
    
    while True:
        print("\n=== Menu Principal ===")
        print("1 - Adicionar vendedor")
        print("2 - Adicionar produto")
        print("3 - Mostrar produtos")
        print("4 - Mostrar vendedores")
        print("5 - Mostrar maior venda")
        print("6 - Sair")

        try:
            opcao = input("Escolha uma opção: ")
        except Exception as e:
            print("Erro ao ler entrada:", e)
            break

        if opcao == '1':
            vendedores.adicionar_vendedor()
        elif opcao == '2':
            produtos.adicionar_produto()
        elif opcao == '3':
            produtos.mostrar_produtos()
        elif opcao == '4':
            vendedores.mostrar_vendedores()
        elif opcao == '5':
            maior_venda.mostrar_maior_venda()
        elif opcao == '6':
            print("Saindo do programa.")
            break
        else:
            print("Opção inválida. Tente novamente.")

menu()