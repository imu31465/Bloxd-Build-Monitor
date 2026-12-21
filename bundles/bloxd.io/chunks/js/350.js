export const id = 350;
export const ids = [350];
export const modules = {
  43844: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      VenatusHashedEmailId: () => Ak,
      hashEmailForVenatus: () => Uk,
      normaliseEmailForVenatus: () => yk,
      startVenatusHashedEmailId: () => Ck
    });
    var rk = jk(1094),
      Yk = jk(1220),
      Qk = jk(1787),
      wk = jk(6239),
      Tk = jk(29),
      ck = jk(1463);

    function yk(kk) {
      const Rk = kk.trim().toLowerCase(),
        jk = Rk.lastIndexOf("@");
      return "gmail.com" !== Rk.slice(jk + 1) ? Rk : `${Rk.slice(0,jk).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Uk(kk) {
      const Rk = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(yk(kk)));
      return (0, wk.k)(new Uint8Array(Rk))
    }
    class Ak {
      constructor(kk, Rk, jk) {
        this.firebaseSdk = kk, this.setHashedEmail = Rk, this.clearHashedEmail = jk, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(kk) {
        const Rk = ++this.latestUpdate,
          jk = (0, rk.g)(Yk.m, kk) ? await this.emailOf(kk) : null,
          Qk = null === jk ? null : await Uk(jk);
        Rk === this.latestUpdate && Qk !== this.sentHash && (this.sentHash = Qk, null === Qk ? this.clearHashedEmail() : this.setHashedEmail(Qk))
      }
      async emailOf(kk) {
        var Rk, jk;
        const rk = null !== (Rk = await (null === (jk = await this.firebaseSdk()) || void 0 === jk ? void 0 : jk.getCurrentUserEmail(kk))) && void 0 !== Rk ? Rk : null;
        return null === rk && console.warn(`AD: The ${kk} login has no email to hash for Venatus`), rk
      }
    }

    function Ck() {
      const kk = new Ak((() => Qk.bloxdSdkManager.firebase()), (kk => {
          window.__VM.push(((Rk, jk) => {
            jk.Instances.userIdentityManager.setUserHashedUserEmail(kk), console.log("AD: Gave Venatus the hashed email ID", kk)
          }))
        }), (() => {
          window.__VM.push(((kk, Rk) => {
            Rk.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        Rk = Rk => {
          kk.onLogin(Rk.type).catch((kk => {
            console.error("AD: Failed to give Venatus the hashed email ID:", kk)
          }))
        },
        jk = ck.userContextManager.peekCurrentUserContext();
      null !== jk && Rk(jk), Tk.l.subscribe("userContextUpdated", Rk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);