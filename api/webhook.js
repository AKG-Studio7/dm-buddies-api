export default function handler(req, res) {
  if (req.method === 'GET') {
    const mode = req.query['hub.mode'];
    const token = req.query['hub.verify_token'];
    const challenge = req.query['hub.challenge'];

    // This is your secret password
    const myVerifyToken = "zelex_loves_money"; 

    if (mode && token) {
      if (mode === 'subscribe' && token === myVerifyToken) {
        res.status(200).send(challenge);
      } else {
        res.status(403).send('Forbidden');
      }
    }
  } else {
    res.status(200).send('EVENT_RECEIVED');
  }
}


