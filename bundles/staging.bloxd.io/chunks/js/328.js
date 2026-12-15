export const id = 328;
export const ids = [328];
export const modules = {
  42776: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      VenatusHashedEmailId: () => hO,
      hashEmailForVenatus: () => QO,
      normaliseEmailForVenatus: () => HO,
      startVenatusHashedEmailId: () => VO
    });
    var kO = EO(993),
      LO = EO(1118),
      zO = EO(1603),
      nO = EO(5745),
      dO = EO(24),
      BO = EO(1286);

    function HO(OO) {
      const yO = OO.trim().toLowerCase(),
        EO = yO.lastIndexOf("@");
      return "gmail.com" !== yO.slice(EO + 1) ? yO : `${yO.slice(0,EO).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function QO(OO) {
      const yO = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(HO(OO)));
      return (0, nO.j)(new Uint8Array(yO))
    }
    class hO {
      constructor(OO, yO, EO) {
        this.firebaseSdk = OO, this.setHashedEmail = yO, this.clearHashedEmail = EO, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(OO) {
        const yO = ++this.latestUpdate,
          EO = (0, kO.f)(LO.o, OO) ? await this.emailOf(OO) : null,
          zO = null === EO ? null : await QO(EO);
        yO === this.latestUpdate && zO !== this.sentHash && (this.sentHash = zO, null === zO ? this.clearHashedEmail() : this.setHashedEmail(zO))
      }
      async emailOf(OO) {
        var yO, EO;
        const kO = null !== (yO = await (null === (EO = await this.firebaseSdk()) || void 0 === EO ? void 0 : EO.getCurrentUserEmail(OO))) && void 0 !== yO ? yO : null;
        return null === kO && console.warn(`AD: The ${OO} login has no email to hash for Venatus`), kO
      }
    }

    function VO() {
      const OO = new hO((() => zO.bloxdSdkManager.firebase()), (OO => {
          window.__VM.push(((yO, EO) => {
            EO.Instances.userIdentityManager.setUserHashedUserEmail(OO), console.log("AD: Gave Venatus the hashed email ID", OO)
          }))
        }), (() => {
          window.__VM.push(((OO, yO) => {
            yO.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        yO = yO => {
          OO.onLogin(yO.type).catch((OO => {
            console.error("AD: Failed to give Venatus the hashed email ID:", OO)
          }))
        },
        EO = BO.userContextManager.peekCurrentUserContext();
      null !== EO && yO(EO), dO.l.subscribe("userContextUpdated", yO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);