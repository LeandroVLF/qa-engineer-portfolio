# API Testing — projeto demonstrativo

Espaço para coleções Postman e exemplos de testes de API REST.

## O que será demonstrado
- Validação de códigos HTTP.
- Validação de estrutura e tipos do JSON.
- Regras de negócio e cenários negativos.
- Verificação de campos obrigatórios.
- Uso de variáveis de ambiente sem armazenar segredos no repositório.

## Exemplo de teste Postman

```javascript
pm.test("Retorna status 200", function () {
  pm.response.to.have.status(200);
});

pm.test("Resposta é um objeto JSON", function () {
  pm.response.to.be.json;
  pm.expect(pm.response.json()).to.be.an("object");
});
```

Não inclua tokens, senhas, dados pessoais ou endpoints privados nas coleções públicas.
