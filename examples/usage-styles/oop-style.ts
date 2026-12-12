// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { crypto, randomSeed } from '@waves/ts-lib-crypto'

const seed = randomSeed()

const c = crypto({ seed, output: 'Bytes' })

c.address() // => UInt8Array

c.publicKey()

c.privateKey()

c.keyPair()