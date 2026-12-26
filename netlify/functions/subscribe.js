exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') return {statusCode:405, body:'Method not allowed'};
  const params = new URLSearchParams(event.body || '');
  const email = params.get('email');
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return {statusCode:400, body:JSON.stringify({error:'Correo inválido'})};
  if (params.get('bot-field')) return {statusCode:200, body:JSON.stringify({ok:true})};
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) return {statusCode:500, body:JSON.stringify({error:'Falta BREVO_API_KEY en Netlify'})};
  const response = await fetch('https://api.brevo.com/v3/contacts', {
    method:'POST',
    headers:{'api-key':apiKey,'Content-Type':'application/json','Accept':'application/json'},
    body:JSON.stringify({email, listIds:[2], updateEnabled:true})
  });
  if (!response.ok && response.status !== 400) return {statusCode:502, body:JSON.stringify({error:'Brevo rechazó el registro'})};
  return {statusCode:200, body:JSON.stringify({ok:true})};
};
