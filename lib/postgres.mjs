export function pgStore(sql){return {
async create(u){return (await sql('INSERT INTO sw_users(id,email,password_hash) VALUES($1,$2,$3) ON CONFLICT(email) DO NOTHING RETURNING id,email',[u.id,u.email,u.password_hash]))[0]},
async find(email){return (await sql('SELECT id,email,password_hash FROM sw_users WHERE email=$1',[email]))[0]},
async session(t){return (await sql('SELECT u.id,u.email FROM sw_sessions s JOIN sw_users u ON u.id=s.user_id WHERE s.token_hash=$1 AND s.expires_at>now()',[t]))[0]},
async addSession(t,id,expiry){await sql('INSERT INTO sw_sessions(token_hash,user_id,expires_at) VALUES($1,$2,$3)',[t,id,expiry.toISOString()])},
async revoke(t){await sql('DELETE FROM sw_sessions WHERE token_hash=$1',[t])},
async get(id){return (await sql('SELECT data,revision FROM sw_workspace WHERE user_id=$1',[id]))[0]||{data:null,revision:0}},
async save(id,data,rev){const args=[id,JSON.stringify(data)];const rows=rev===0?await sql('INSERT INTO sw_workspace(user_id,data) VALUES($1,$2::jsonb) ON CONFLICT(user_id) DO NOTHING RETURNING revision',args):await sql('UPDATE sw_workspace SET data=$2::jsonb,revision=revision+1,updated_at=now() WHERE user_id=$1 AND revision=$3 RETURNING revision',[...args,rev]);return rows[0]?.revision??null}
}}
