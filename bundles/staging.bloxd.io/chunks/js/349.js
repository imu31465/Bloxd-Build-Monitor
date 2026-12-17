export const id = 349;
export const ids = [349];
export const modules = {
  44121: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      VenatusHashedEmailId: () => uU,
      hashEmailForVenatus: () => qU,
      normaliseEmailForVenatus: () => wU,
      startVenatusHashedEmailId: () => AU
    });
    var nU = eU(1101),
      FU = eU(1215),
      OU = eU(1812),
      pU = eU(6323),
      KU = eU(22),
      TU = eU(1475);

    function wU(UU) {
      const jU = UU.trim().toLowerCase(),
        eU = jU.lastIndexOf("@");
      return "gmail.com" !== jU.slice(eU + 1) ? jU : `${jU.slice(0,eU).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
    }
    async function qU(UU) {
      const jU = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(wU(UU)));
      return (0, pU.g)(new Uint8Array(jU))
    }
    class uU {
      constructor(UU, jU, eU) {
        this.firebaseSdk = UU, this.setHashedEmail = jU, this.clearHashedEmail = eU, this.sentHash = null, this.latestUpdate = 0
      }
      async onLogin(UU) {
        const jU = ++this.latestUpdate,
          eU = (0, nU.e)(FU.o, UU) ? await this.emailOf(UU) : null,
          OU = null === eU ? null : await qU(eU);
        jU === this.latestUpdate && OU !== this.sentHash && (this.sentHash = OU, null === OU ? this.clearHashedEmail() : this.setHashedEmail(OU))
      }
      async emailOf(UU) {
        var jU, eU;
        const nU = null !== (jU = await (null === (eU = await this.firebaseSdk()) || void 0 === eU ? void 0 : eU.getCurrentUserEmail(UU))) && void 0 !== jU ? jU : null;
        return null === nU && console.warn(`AD: The ${UU} login has no email to hash for Venatus`), nU
      }
    }

    function AU() {
      const UU = new uU((() => OU.bloxdSdkManager.firebase()), (UU => {
          window.__VM.push(((jU, eU) => {
            eU.Instances.userIdentityManager.setUserHashedUserEmail(UU), console.log("AD: Gave Venatus the hashed email ID", UU)
          }))
        }), (() => {
          window.__VM.push(((UU, jU) => {
            jU.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
          }))
        })),
        jU = jU => {
          UU.onLogin(jU.type).catch((UU => {
            console.error("AD: Failed to give Venatus the hashed email ID:", UU)
          }))
        },
        eU = TU.userContextManager.peekCurrentUserContext();
      null !== eU && jU(eU), KU.m.subscribe("userContextUpdated", jU)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);