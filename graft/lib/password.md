# lib/password.js

- scrypt · function · L4-L7 — scrypt = (password, salt, keylen, opts)
- normalise · function · L11-L11 — normalise = (s)
- hashPassword · function · L17-L21 — async function hashPassword(password, { N = 2 ** 17, r = 8, p = 1 } = {})
- verifyScrypt · function · L23-L35 — async function verifyScrypt(password, stored)
- passwordMode · function · L37-L41 — function passwordMode()
- verifyPassword · function · L43-L53 — async function verifyPassword(input)
- base32Encode · function · L58-L72 — function base32Encode(buf)
- base32Decode · function · L74-L88 — function base32Decode(str)
- hotp · function · L90-L97 — function hotp(key, counter)
- totpEnabled · function · L99-L101 — function totpEnabled()
- verifyTotp · function · L105-L119 — function verifyTotp(code)
- currentTotp · function · L121-L123 — function currentTotp(secret)
