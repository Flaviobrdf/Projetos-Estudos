class Produto:
    def __init__(self, nome, preco, empresa, vendedor):
        self.nome = nome
        self.preco = preco
        self.empresa = empresa
        self.vendedor = vendedor

class Produtos:
    def __init__(self, vendedores):
        self.produtos = []
        self.vendedores = vendedores

    def adicionar_produto(self):
        if not self.vendedores.vendedores:
            print("Nenhum vendedor disponível. Por favor, adicione um vendedor primeiro.")
            return

        print("Vendedores disponíveis:")
        for i, vendedor in enumerate(self.vendedores.vendedores, start=1):
            print(f"{i}. {vendedor.nome}")

        while True:
            try:
                id_vendedor = int(input("Digite o ID do vendedor para adicionar o produto: "))
                if id_vendedor < 1 or id_vendedor > len(self.vendedores.vendedores):
                    print("ID inválido. Tente novamente.")
                else:
                    break
            except ValueError:
                print("ID inválido. Tente novamente.")

        vendedor = self.vendedores.vendedores[id_vendedor - 1]

        while True:
            nome = input("Digite o nome do produto: ")
            try:
                preco = float(input("Digite o preço do produto: "))
                empresa = input("Digite a empresa do produto: ")
                produto = Produto(nome, preco, empresa, vendedor)
                self.produtos.append(produto)
                print(f"Produto adicionado com sucesso! Vendedor: {vendedor.nome}")
                break
            except ValueError:
                print("Preço inválido. Tente novamente.")

        while True:
            continuar = input("Deseja adicionar outro produto? (s/n): ")
            if continuar.lower() == 's':
                self.adicionar_produto()
                break
            elif continuar.lower() == 'n':
                break
            else:
                print("Opção inválida. Tente novamente.")

    def mostrar_produtos(self):
        if self.produtos:
            print("Produtos:")
            for i, produto in enumerate(self.produtos, start=1):
                print(f"{i}. Nome: {produto.nome}, Preço: {produto.preco}, Empresa: {produto.empresa}, Vendedor: {produto.vendedor.nome}")
        else:
            print("Nenhum produto adicionado.")