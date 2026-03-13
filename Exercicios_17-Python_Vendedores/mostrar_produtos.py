class MostrarProdutos:
    def __init__(self, produtos):
        self.produtos = produtos

    def mostrar_produtos(self):
        if self.produtos.produtos:
            print("Produtos:")
            
            vendedores = {}
            for produto in self.produtos.produtos:
                if produto.vendedor.nome not in vendedores:
                    vendedores[produto.vendedor.nome] = []
                vendedores[produto.vendedor.nome].append(produto)

            for vendedor, produtos in vendedores.items():
                print(f"Vendedor: {vendedor}")
                for i, produto in enumerate(produtos, start=1):
                    print(f"{i}. Nome: {produto.nome}, Preço: {produto.preco}, Empresa: {produto.empresa}")
                print()
                
        else:
            print("Nenhum produto adicionado.")