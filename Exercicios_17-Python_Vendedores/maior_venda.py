class MaiorVenda:
    def __init__(self, vendedores, produtos):
        self.vendedores = vendedores
        self.produtos = produtos

    def mostrar_maior_venda(self):
        if not self.vendedores.vendedores or not self.produtos.produtos:
            print("Nenhum vendedor ou produto adicionado.")
            return

        vendas_por_vendedor = {}
        for produto in self.produtos.produtos:
            if produto.vendedor.nome not in vendas_por_vendedor:
                vendas_por_vendedor[produto.vendedor.nome] = {
                    "total": 0, "produtos": {}
                    }
            vendas_por_vendedor[produto.vendedor.nome]["total"] += produto.preco
            
            if produto.nome not in vendas_por_vendedor[produto.vendedor.nome]["produtos"]:
                vendas_por_vendedor[produto.vendedor.nome]["produtos"][produto.nome] = 0
            vendas_por_vendedor[produto.vendedor.nome]["produtos"][produto.nome] += 1

        if vendas_por_vendedor:
            maior_venda = max(vendas_por_vendedor, key=lambda x: vendas_por_vendedor[x]["total"])

            print(f"Vendedor com maior venda: {maior_venda}")
            print(f"Valor total das vendas: R${vendas_por_vendedor[maior_venda]['total']:.2f}")
            print("Produtos vendidos:")
            for produto, quantidade in vendas_por_vendedor[maior_venda]["produtos"].items():
                print(f"- {produto}: {quantidade} unidade(s)")
        else:
            print("Nenhum produto vendido.")