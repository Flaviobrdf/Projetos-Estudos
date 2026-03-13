class MostrarVendedores:
    def __init__(self, vendedores, produtos):
        self.vendedores = vendedores
        self.produtos = produtos

    def mostrar_vendedores(self):
        if self.vendedores.vendedores:
            
            for vendedor in self.vendedores.vendedores:
                produtos_do_vendedor = [produto for produto in self.produtos.produtos if produto.vendedor == vendedor]
                print(f"Vendedor: {vendedor.nome} - Quantidade de produtos: {len(produtos_do_vendedor)}")
                
                if produtos_do_vendedor:
                    total_valor = sum(produto.preco for produto in produtos_do_vendedor)
                    print("Produtos adicionados:")
                    produtos_por_nome = {}
                    
                    for produto in produtos_do_vendedor:
                        
                        if produto.nome in produtos_por_nome:
                            produtos_por_nome[produto.nome]["quantidade"] += 1
                            produtos_por_nome[produto.nome]["total"] += produto.preco
                        
                        else:
                            produtos_por_nome[produto.nome] = {"quantidade": 1, "preco": produto.preco, "total": produto.preco}
                    
                    for nome, info in produtos_por_nome.items():
                        print(f"- {nome}: Quantidade: {info['quantidade']}, Valor total: R${info['total']:.2f}, Preço unitário: R${info['preco']:.2f}")
                    print(f"Valor total dos produtos: R${total_valor:.2f}")
                
                else:
                    print("Nenhum produto adicionado.")
                
                print()  
        
        else:
            print("Nenhum vendedor adicionado.")