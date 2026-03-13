class Vendedor:
    def __init__(self, nome, empresa):
        self.nome = nome
        self.empresa = empresa

class Vendedores:
    def __init__(self):
        self.vendedores = []

    def adicionar_vendedor(self):
        while True:
            continuar = input("Deseja adicionar um vendedor? (s/n): ")
            
            if continuar.lower() == 's':
                nome = input("Digite o nome do vendedor: ")
                empresa = input("Digite a empresa do vendedor: ")
                vendedor = Vendedor(nome, empresa)
                self.vendedores.append(vendedor)
                print("Vendedor adicionado com sucesso!")
                self.mostrar_vendedores()
                
            elif continuar.lower() == 'n':\
                break
            else:
                print("Opção inválida. Tente novamente.")

    def mostrar_vendedores(self):
        if self.vendedores:
            print("Vendedores:")
            for i, vendedor in enumerate(self.vendedores, start=1):
                print(f"{i}. Nome: {vendedor.nome}, Empresa: {vendedor.empresa}")
                
        else:
            print("Nenhum vendedor adicionado.")