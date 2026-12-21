export const id = 72;
export const ids = [72];
export const modules = {
  66194: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      SkyblockEntityFacing: () => Tk,
      needsSkyblockEntityFacing: () => wk
    });
    var rk = jk(774),
      Yk = jk(3992),
      Qk = jk(55196);

    function wk(kk, Rk) {
      if (kk.metaInfo === rk.b || "Iron Guardian" === kk.type || "Gold Guardian" === kk.type) return !0;
      if ("Pig" === kk.type) return "sitting" === kk.pose;
      if ("Person" !== kk.meshKind || void 0 === kk.meshOpts) return !1;
      let jk = null === Rk || void 0 === Rk ? void 0 : Rk.get(kk.meshOpts);
      if (void 0 === jk) {
        var Qk, wk;
        const rk = (0, Yk.i)(kk);
        jk = !1, "pig_napoleon" === (null === rk || void 0 === rk || null === (Qk = rk.opts.textures) || void 0 === Qk ? void 0 : Qk.head) ? jk = !0 : "npc_pig_head" === (null === rk || void 0 === rk || null === (wk = rk.opts.textures) || void 0 === wk ? void 0 : wk.head) && (jk = "sitting" === rk.opts.pose || "sitting"), Rk && (Rk.size >= 256 && Rk.clear(), Rk.set(kk.meshOpts, jk))
      }
      return "sitting" === jk ? "sitting" === kk.pose : jk
    }(0, Qk.g)("skyblock", ((kk, Rk) => {
      Rk.setFacingTolerance(wk(kk) ? 0 : null)
    }));
    class Tk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.api = kk, this.alsoVisit = Rk, this.facing = new Set, this.nextFacing = new Set, this.meshFacingCache = new Map, this.visit = kk => {
          var Rk;
          const jk = this.api.getEntityInfo(kk);
          jk && (wk(jk, this.meshFacingCache) && (this.api.setFacingTolerance(kk, 0), this.nextFacing.add(kk)), null === (Rk = this.alsoVisit) || void 0 === Rk || Rk.call(this, kk, jk))
        }
      }
      vA() {
        const {
          api: kk
        } = this, Rk = this.nextFacing;
        kk.forEachEntity(this.visit);
        for (const jk of this.facing) Rk.has(jk) || kk.setFacingTolerance(jk, null);
        this.facing.clear(), this.nextFacing = this.facing, this.facing = Rk
      }
      dispose() {
        for (const kk of this.facing) this.api.setFacingTolerance(kk, null);
        this.facing.clear(), this.meshFacingCache.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);