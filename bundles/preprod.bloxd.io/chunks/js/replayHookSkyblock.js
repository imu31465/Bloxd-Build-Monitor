export const id = 72;
export const ids = [72];
export const modules = {
  66467: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      SkyblockEntityFacing: () => uO,
      needsSkyblockEntityFacing: () => IO
    });
    var TO = MO(672),
      SO = MO(3911),
      HO = MO(55414);

    function IO(OO, DO) {
      if (OO.metaInfo === TO.b || "Iron Guardian" === OO.type || "Gold Guardian" === OO.type) return !0;
      if ("Pig" === OO.type) return "sitting" === OO.pose;
      if ("Person" !== OO.meshKind || void 0 === OO.meshOpts) return !1;
      let MO = null === DO || void 0 === DO ? void 0 : DO.get(OO.meshOpts);
      if (void 0 === MO) {
        var HO, IO;
        const TO = (0, SO.j)(OO);
        MO = !1, "pig_napoleon" === (null === TO || void 0 === TO || null === (HO = TO.opts.textures) || void 0 === HO ? void 0 : HO.head) ? MO = !0 : "npc_pig_head" === (null === TO || void 0 === TO || null === (IO = TO.opts.textures) || void 0 === IO ? void 0 : IO.head) && (MO = "sitting" === TO.opts.pose || "sitting"), DO && (DO.size >= 256 && DO.clear(), DO.set(OO.meshOpts, MO))
      }
      return "sitting" === MO ? "sitting" === OO.pose : MO
    }(0, HO.e)("skyblock", ((OO, DO) => {
      DO.setFacingTolerance(IO(OO) ? 0 : null)
    }));
    class uO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = OO, this.alsoVisit = DO, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = OO => {
          var DO;
          const MO = this.api.getEntityInfo(OO);
          MO && (IO(MO, this.meshFacingCache) && (this.api.setFacingTolerance(OO, 0), this.nextFacing.add(OO)), null === (DO = this.alsoVisit) || void 0 === DO || DO.call(this, OO, MO))
        }
      }
      fL() {
        const {
          api: OO
        } = this, DO = this.nextFacing;
        OO.forEachEntity(this.visit);
        for (const MO of this.facing) DO.has(MO) || OO.setFacingTolerance(MO, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = DO
      }
      dispose() {
        for (const OO of this.facing) this.api.setFacingTolerance(OO, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);