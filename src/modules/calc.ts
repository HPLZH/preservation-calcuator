export type D4 = 0 | 1 | 2 | 3 | 4
export type D6 = D4 | 5 | 6
export type Dices = [D4, D4, D4, D6]

export enum Environment {
    Default,
    NoMax,
    NoMin
}

export function asD4(d: number): D4 {
    if (d === 0 || d === 1 || d === 2 || d === 3 || d === 4) return d
    else return 0
}

export function asD6(d: number): D6 {
    if (d === 0 || d === 1 || d === 2 || d === 3 || d === 4 || d === 5 || d === 6) return d
    else return 0
}

export function check(dices: Dices) {
    const c = [0, 0, 0, 0, 0, 0, 0]
    dices.forEach(d => c[d]++)
    for (let i = 0; i < 4; i++) {
        if (c[i] > 0 && c[i + 1] > 0 && c[i + 2] > 0) return true
    }
    return false
}

function range4(d: D4, env: Environment): D4[] {
    if (d == 0) {
        switch (env) {
            case Environment.NoMax:
                return [1, 2, 3]
            case Environment.NoMin:
                return [2, 3, 4]
            case Environment.Default:
            default:
                return [1, 2, 3, 4]
        }
    }
    else return [d]
}

function range6(d: D6, env: Environment): D6[] {
    if (d == 0) {
        switch (env) {
            case Environment.NoMax:
                return [1, 2, 3, 4, 5]
            case Environment.NoMin:
                return [2, 3, 4, 5, 6]
            case Environment.Default:
            default:
                return [1, 2, 3, 4, 5, 6]
        }
    }
    else return [d]
}

export function set0(dices: Dices, sel: boolean[]) {
    const cp: Dices = [...dices]
    for (let i = 0; i < 4; i++) {
        if (sel[i]) cp[i] = 0
    }
    return cp
}

export function p(dices: Dices, env: Environment) {
    let t = 0
    let n = 0
    for (const d0 of range4(dices[0], env)) {
        for (const d1 of range4(dices[1], env)) {
            for (const d2 of range4(dices[2], env)) {
                for (const d3 of range6(dices[3], env)) {
                    n++
                    if (check([d0, d1, d2, d3])) t++
                }
            }
        }
    }
    return t / n
}

export function best(dices: Dices, env: Environment): boolean[] {
    const tf = [false, true]
    let cur = dices.map(d => d == 0)
    let cp: number = 0
    if (check(dices)) return cur
    for (const s0 of dices[0] == 0 ? [true] : tf) {
        for (const s1 of dices[1] == 0 ? [true] : tf) {
            for (const s2 of dices[2] == 0 ? [true] : tf) {
                for (const s3 of dices[3] == 0 ? [true] : tf) {
                    const s = [s0, s1, s2, s3]
                    const np = p(set0(dices, s), env)
                    if (np > cp) {
                        cp = np
                        cur = s
                    }
                }
            }
        }
    }
    return cur
}
