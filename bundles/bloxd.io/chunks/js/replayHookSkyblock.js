export const id = 60;
export const ids = [60];
export const modules = {
  40165: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      SkyblockEntityFacing: () => Dt,
      needsSkyblockEntityFacing: () => Wt
    });
    var dt = bt(637),
      qt = bt(2957),
      Kt = bt(40174);

    function Wt(tt, jt) {
      if (tt.metaInfo === dt.b || "Iron Guardian" === tt.type || "Gold Guardian" === tt.type) return !0;
      if ("Pig" === tt.type) return "sitting" === tt.pose;
      if ("Person" !== tt.meshKind || void 0 === tt.meshOpts) return !1;
      let bt = null === jt || void 0 === jt ? void 0 : jt.get(tt.meshOpts);
      if (void 0 === bt) {
        var Kt, Wt;
        const dt = (0, qt.i)(tt);
        bt = !1, "pig_napoleon" === (null === dt || void 0 === dt || null === (Kt = dt.opts.textures) || void 0 === Kt ? void 0 : Kt.head) ? bt = !0 : "npc_pig_head" === (null === dt || void 0 === dt || null === (Wt = dt.opts.textures) || void 0 === Wt ? void 0 : Wt.head) && (bt = "sitting" === dt.opts.pose || "sitting"), jt && (jt.size >= 256 && jt.clear(), jt.set(tt.meshOpts, bt))
      }
      return "sitting" === bt ? "sitting" === tt.pose : bt
    }(0, Kt.e)("skyblock", ((tt, jt) => {
      jt.setFacingTolerance(Wt(tt) ? 0 : null)
    }));
    class Dt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = tt, this.alsoVisit = jt, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = tt => {
          var jt;
          const bt = this.api.getEntityInfo(tt);
          bt && (Wt(bt, this.meshFacingCache) && (this.api.setFacingTolerance(tt, 0), this.nextFacing.add(tt)), null === (jt = this.alsoVisit) || void 0 === jt || jt.call(this, tt, bt))
        }
      }
      BJ() {
        const {
          api: tt
        } = this, jt = this.nextFacing;
        tt.forEachEntity(this.visit);
        for (const bt of this.facing) jt.has(bt) || tt.setFacingTolerance(bt, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = jt
      }
      dispose() {
        for (const tt of this.facing) this.api.setFacingTolerance(tt, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);