export const id = 346;
export const ids = [346];
export const modules = {
  44616: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      VenatusHashedEmailId: () => dk,
      hashEmailForVenatus: () => Yk,
      normaliseEmailForVenatus: () => Vk,
      startVenatusHashedEmailId: () => uk
    });
    var Xk = Ck(1092),
      Sk = Ck(1205),
      Tk = Ck(1797),
      wk = Ck(6832),
      ik = Ck(26),
      Gk = Ck(1420);

    function Vk(kk) {
      const ek = kk.trim().toLowerCase(),
        Ck = ek.lastIndexOf("@");
      return "gmail.com" !== ek.slice(Ck + 1) ? ek : `${ek.slice(0,Ck).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function Yk(kk) {
      const ek = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(Vk(kk)));
      return (0, wk.h)(new Uint8Array(ek))
    }
    class dk {
      constructor(kk, ek, Ck) {
        this.firebaseSdk = kk, this.setHashedEmail = ek, this.clearHashedEmail = Ck, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(kk) {
        const ek = ++this.latestUpdate,
          Ck = (0, Xk.i)(Sk.i, kk) ? await this.emailOf(kk) : null,
          Tk = null === Ck ? null : await Yk(Ck);
        ek === this.latestUpdate && Tk !== this.sentHash && (this.sentHash = Tk, null === Tk ? this.clearHashedEmail() : this.setHashedEmail(Tk))
      }
      async emailOf(kk) {
        var ek, Ck;
        const Xk = null !== (ek = await (null === (Ck = await this.firebaseSdk()) || void 0 === Ck ? void 0 : Ck.getCurrentUserEmail(kk))) && void 0 !== ek ? ek : null;
        return null === Xk && console.warn(`AD: The ${kk} login has no email to hash for Venatus`), Xk
      }
    }

    function uk() {
      const kk = new dk((() => Tk.bloxdSdkManager.firebase()), (kk => {
          window.__VM.push(((ek, Ck) => {
            Ck.Instances.userIdentityManager.setUserHashedUserEmail(kk), console.log("AD: Gave Venatus the hashed email ID", kk)
          }))
        }), (() => {
          window.__VM.push(((kk, ek) => {
            ek.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        ek = ek => {
          kk.onLogin(ek.type).catch((kk => {
            console.error("AD: Failed to give Venatus the hashed email ID:", kk)
          }))
        },
        Ck = Gk.userContextManager.peekCurrentUserContext();
      null !== Ck && ek(Ck), ik.k.subscribe("userContextUpdated", ek)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);