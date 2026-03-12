StoreFlow — Gestión de Pedidos
==============================

ESTRUCTURA
----------
src/
  structures/LinkedList.ts   <- Lista enlazada implementada desde cero
  models/Order.ts            <- Clase Order, tipos, interfaces
  services/OrderService.ts   <- Lógica de negocio usando LinkedList
  main.ts                    <- Punto de entrada TypeScript
index.html                   <- Interfaz gráfica completa (abrir en navegador)
tsconfig.json

CÓMO USAR
----------
1. Abrir index.html en el navegador — funciona sin instalar nada

Para compilar el TypeScript:
  npm install -g typescript
  tsc
  node dist/main.js

ESTRUCTURA DE DATOS
-------------------
LinkedList<T> — lista simplemente enlazada genérica
  - append(value)     O(n) — agrega al final
  - prepend(value)    O(1) — agrega al inicio
  - removeAt(index)   O(n) — elimina por índice
  - findIndex(pred)   O(n) — busca por predicado
  - toArray()         O(n) — convierte a array
  - size, isEmpty, first

Los pedidos se almacenan en un LinkedList<Order>.
Cada llamada al servicio recorre la lista para encontrar el pedido por ID.

FLUJO DEL DIAGRAMA
------------------
1. Shipping Office  → Prepara requisición
2. Buyer Agent      → Envía RFQ (¿necesita revisión?)
3. Supervisor       → Evalúa y aprueba/rechaza
4. Seller           → Prepara cotización (¿decide cotizar?)
5. Buyer Agent      → Revisa cotización (¿aceptable?)
6. Seller           → Prepara orden
7. Seller           → Revisa orden (¿aceptable?)
8. Seller           → Despacha — recibe pago
9. Receive Agent    → Recibe producto
