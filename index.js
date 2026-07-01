const express = require('express')
const app = express()
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ 
    mensagem: 'API SEBRAE funcionando!',
    versao: '1.0.0'
  })
})

app.get('/microempreendedor/:cpf', (req, res) => {
  const { cpf } = req.params
  
  const dados = {
    cpf: cpf,
    nome: 'João da Silva',
    status: 'Ativo',
    categoria: 'Serviços'
  }
  
  res.json(dados)
})

app.get('/status', (req, res) => {
  res.json({ status: 'online' })
})

module.exports = app

if (require.main === module) {
  app.listen(3000, () => {
    console.log('API SEBRAE rodando na porta 3000!')
  })
}