//Alexandre //

export type StatusPedido = "pendente" | "pago" | "cancelado";


export interface Pedido {
  id: number; 
  cliente: string; 
  valor: number; 
  status: StatusPedido;
}


export const pedidos: Pedido[] = [
  { id: 1, cliente: "Ana", valor: 120.5, status: "pendente" }, 
  { id: 2, cliente: "Bruno", valor: 89.9, status: "pago" }, 
  { id: 3, cliente: "Carla", valor: 250, status: "cancelado" }, 
  { id: 4, cliente: "Diego", valor: 45, status: "pago" },
];

// Julia //


export function criarPedido(id: number, cliente: string, valor: number, status: StatusPedido): Pedido {
  
  const novoPedido: Pedido = { 
    id: pedidos.length++,
    cliente,
    valor,
    status: "pendente",
  };

  pedidos.push(novoPedido);
  return novoPedido;
}