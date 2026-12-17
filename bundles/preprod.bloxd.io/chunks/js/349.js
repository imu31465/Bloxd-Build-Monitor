export const id = 349;
export const ids = [349];
export const modules = {
  43768: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      VenatusHashedEmailId: () => LO,
      hashEmailForVenatus: () => QO,
      normaliseEmailForVenatus: () => aO,
      startVenatusHashedEmailId: () => gO
    });
    var TO = MO(1027),
      SO = MO(1150),
      HO = MO(1770),
      IO = MO(6120),
      uO = MO(18),
      kO = MO(1415);

    function aO(OO) {
      const DO = OO.trim().toLowerCase(),
        MO = DO.lastIndexOf("@");
      return "gmail.com" !== DO.slice(MO + 1) ? DO : `${DO.slice(0,MO).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function QO(OO) {
      const DO = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(aO(OO)));
      return (0, IO.h)(new Uint8Array(DO))
    }
    class LO {
      constructor(OO, DO, MO) {
        this.firebaseSdk = OO, this.setHashedEmail = DO, this.clearHashedEmail = MO, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(OO) {
        const DO = ++this.latestUpdate,
          MO = (0, TO.j)(SO.k, OO) ? await this.emailOf(OO) : null,
          HO = null === MO ? null : await QO(MO);
        DO === this.latestUpdate && HO !== this.sentHash && (this.sentHash = HO, null === HO ? this.clearHashedEmail() : this.setHashedEmail(HO))
      }
      async emailOf(OO) {
        var DO, MO;
        const TO = null !== (DO = await (null === (MO = await this.firebaseSdk()) || void 0 === MO ? void 0 : MO.getCurrentUserEmail(OO))) && void 0 !== DO ? DO : null;
        return null === TO && console.warn(`AD: The ${OO} login has no email to hash for Venatus`), TO
      }
    }

    function gO() {
      const OO = new LO((() => HO.bloxdSdkManager.firebase()), (OO => {
          window.__VM.push(((DO, MO) => {
            MO.Instances.userIdentityManager.setUserHashedUserEmail(OO), console.log("AD: Gave Venatus the hashed email ID", OO)
          }))
        }), (() => {
          window.__VM.push(((OO, DO) => {
            DO.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        DO = DO => {
          OO.onLogin(DO.type).catch((OO => {
            console.error("AD: Failed to give Venatus the hashed email ID:", OO)
          }))
        },
        MO = kO.userContextManager.peekCurrentUserContext();
      null !== MO && DO(MO), uO.k.subscribe("userContextUpdated", DO)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);