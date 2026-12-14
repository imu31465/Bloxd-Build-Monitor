export const id = 321;
export const ids = [321];
export const modules = {
  41822: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      VenatusHashedEmailId: () => hT,
      hashEmailForVenatus: () => VT,
      normaliseEmailForVenatus: () => oT,
      startVenatusHashedEmailId: () => mT
    });
    var dT = NT(1056),
      yT = NT(1180),
      rT = NT(1693),
      xT = NT(5755),
      YT = NT(32),
      GT = NT(1345);

    function oT(TT) {
      const wT = TT.trim().toLowerCase(),
        NT = wT.lastIndexOf("@");
      return "gmail.com" !== wT.slice(NT + 1) ? wT : `${wT.slice(0,NT).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function VT(TT) {
      const wT = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(oT(TT)));
      return (0, xT.j)(new Uint8Array(wT))
    }
    class hT {
      constructor(TT, wT, NT) {
        this.firebaseSdk = TT, this.setHashedEmail = wT, this.clearHashedEmail = NT, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(TT) {
        const wT = ++this.latestUpdate,
          NT = (0, dT.j)(yT.o, TT) ? await this.emailOf(TT) : null,
          rT = null === NT ? null : await VT(NT);
        wT === this.latestUpdate && rT !== this.sentHash && (this.sentHash = rT, null === rT ? this.clearHashedEmail() : this.setHashedEmail(rT))
      }
      async emailOf(TT) {
        var wT, NT;
        const dT = null !== (wT = await (null === (NT = await this.firebaseSdk()) || void 0 === NT ? void 0 : NT.getCurrentUserEmail(TT))) && void 0 !== wT ? wT : null;
        return null === dT && console.warn(`AD: The ${TT} login has no email to hash for Venatus`), dT
      }
    }

    function mT() {
      const TT = new hT((() => rT.bloxdSdkManager.firebase()), (TT => {
          window.__VM.push(((wT, NT) => {
            NT.Instances.userIdentityManager.setUserHashedUserEmail(TT), console.log("AD: Gave Venatus the hashed email ID", TT)
          }))
        }), (() => {
          window.__VM.push(((TT, wT) => {
            wT.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        wT = wT => {
          TT.onLogin(wT.type).catch((TT => {
            console.error("AD: Failed to give Venatus the hashed email ID:", TT)
          }))
        },
        NT = GT.userContextManager.peekCurrentUserContext();
      null !== NT && wT(NT), YT.h.subscribe("userContextUpdated", wT)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);