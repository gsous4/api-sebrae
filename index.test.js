const request = require('supertest')
const app = require('./index')

describe('API SEBRAE', () => {

  test('Rota principal retorna mensagem', async () => {
    const res = await request(app).get('/')
    expect(res.status).toBe(200)
    expect(res.body.mensagem).toBe('API SEBRAE funcionando!')
  })

  test('Rota status retorna online', async () => {
    const res = await request(app).get('/status')
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('online')
  })

  test('Rota microempreendedor retorna dados do CPF', async () => {
    const res = await request(app).get('/microempreendedor/123.456.789-00')
    expect(res.status).toBe(200)
    expect(res.body.cpf).toBe('123.456.789-00')
    expect(res.body.nome).toBe('João da Silva')
  })

})