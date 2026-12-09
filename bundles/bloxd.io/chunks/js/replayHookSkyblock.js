export const id = 66;
export const ids = [66];
export const modules = {
  42639: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      SkyblockEntityFacing: () => ne,
      needsSkyblockEntityFacing: () => Re
    });
    var le = je(726),
      Me = je(3600),
      ae = je(42643);

    function Re(ee, Qe) {
      if (ee.metaInfo === le.e || "Iron Guardian" === ee.type || "Gold Guardian" === ee.type) return !0;
      if ("Pig" === ee.type) return "sitting" === ee.pose;
      if ("Person" !== ee.meshKind || void 0 === ee.meshOpts) return !1;
      let je = null === Qe || void 0 === Qe ? void 0 : Qe.get(ee.meshOpts);
      if (void 0 === je) {
        var ae, Re;
        const le = (0, Me.h)(ee);
        je = !1, "pig_napoleon" === (null === le || void 0 === le || null === (ae = le.opts.textures) || void 0 === ae ? void 0 : ae.head) ? je = !0 : "npc_pig_head" === (null === le || void 0 === le || null === (Re = le.opts.textures) || void 0 === Re ? void 0 : Re.head) && (je = "sitting" === le.opts.pose || "sitting"), Qe && (Qe.size >= 256 && Qe.clear(), Qe.set(ee.meshOpts, je))
      }
      return "sitting" === je ? "sitting" === ee.pose : je
    }(0, ae.d)("skyblock", ((ee, Qe) => {
      Qe.setFacingTolerance(Re(ee) ? 0 : null)
    }));
    class ne {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = ee, this.alsoVisit = Qe, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = ee => {
          var Qe;
          const je = this.api.getEntityInfo(ee);
          je && (Re(je, this.meshFacingCache) && (this.api.setFacingTolerance(ee, 0), this.nextFacing.add(ee)), null === (Qe = this.alsoVisit) || void 0 === Qe || Qe.call(this, ee, je))
        }
      }
      IK() {
        const {
          api: ee
        } = this, Qe = this.nextFacing;
        ee.forEachEntity(this.visit);
        for (const je of this.facing) Qe.has(je) || ee.setFacingTolerance(je, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Qe
      }
      dispose() {
        for (const ee of this.facing) this.api.setFacingTolerance(ee, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);