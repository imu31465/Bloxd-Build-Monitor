export const id = 230;
export const ids = [230];
export const modules = {
  44972: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux,
      e: () => bx
    });
    var Zx = gx(2414);
    let Px = !1;

    function Ux() {
      Px = !0
    }

    function bx() {
      Px && (Px = !1, (0, Zx.b)())
    }
  },
  44806: (xx, px, gx) => {
    gx.d(px, {
      A: () => Ex,
      C: () => Kx,
      G: () => ex,
      J: () => Qx,
      L: () => Bx,
      M: () => Sx,
      P: () => Gx,
      R: () => yx,
      c: () => ux,
      g: () => tx,
      h: () => Cx,
      l: () => ix,
      p: () => Hx,
      r: () => Tx,
      u: () => Wx,
      v: () => Xx,
      w: () => Jx,
      x: () => Dx
    });
    var Zx = gx(1715),
      Px = gx(32),
      Ux = gx(1540),
      bx = gx(3846),
      Fx = gx(6843),
      fx = gx(6814),
      zx = gx(5505);
    let kx, sx = !1,
      ax = !1,
      wx = !1,
      Nx = !1;
    const lx = 1300,
      Ix = 3e3;
    let cx = 0,
      vx = !1,
      dx = !1,
      Yx = 0;
    const qx = 2;
    let hx = !1,
      nx = !1;
    const ox = new Set,
      Lx = new Set;

    function Tx() {
      return sx
    }

    function Cx() {
      return dx
    }

    function Hx() {
      return nx
    }

    function Bx() {
      return (0, Ux.w)() && !nx
    }

    function ex(xx) {
      let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
      if (xx !== nx) {
        nx = xx;
        for (const xx of [...Lx]) xx(nx);
        px && Gx()
      }
    }

    function Xx(xx) {
      return Lx.add(xx), () => {
        Lx.delete(xx)
      }
    }

    function yx() {
      (0, Fx.i)(bx.y.Menu, (0, Ux.w)() ? 0 : bx.y.Menu)
    }

    function Dx() {
      dx = !1, Yx = 0, yx(), Gx()
    }

    function Jx(xx) {
      return ox.add(xx), () => {
        ox.delete(xx)
      }
    }

    function Qx(xx) {
      ax = !1, xx !== sx && (sx = xx, Nx = !1, clearTimeout(kx), wx = !sx && hx, sx ? (vx = !1, dx = !1, Yx = 0) : Bx() && !hx && (dx = !0), hx = !1, sx && !Bx() && mx(), jx(), wx && Gx())
    }

    function Kx(xx) {
      xx !== vx && (vx = xx, xx || Gx())
    }

    function Wx() {
      ax = !1, Nx || !0 !== (0, zx.k)() || (Nx = !0, clearTimeout(kx), kx = setTimeout(Ox, lx))
    }

    function tx() {
      return (!ax || performance.now() - cx > Ix) && (ax = (0, fx.L)().lockPointer(), cx = performance.now()), ax
    }

    function Ox() {
      Vx() && Mx() && tx()
    }

    function Vx() {
      return Bx() && !sx && !vx && !(0, Zx.j)()
    }

    function Mx() {
      return wx && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, zx.d)()
    }

    function Gx() {
      Bx() ? Vx() && !dx && Mx() && tx() : sx && !hx && mx()
    }

    function Sx() {
      dx ? (0, zx.h)() ? rx() : Yx = qx : Gx()
    }

    function ux() {
      Yx > 0 && 0 === --Yx && rx()
    }

    function ix() {
      Yx = 0
    }

    function rx() {
      Vx() && !0 === (0, zx.k)() && tx()
    }

    function mx() {
      hx = !0, (0, fx.L)().unlockPointer()
    }

    function Ex() {
      ax = !1, wx = !1, Nx = !1, clearTimeout(kx), vx = !1, dx = !1, Yx = 0, hx = !1;
      const xx = sx;
      sx = !1, xx && jx()
    }

    function jx() {
      for (const xx of [...ox]) xx(sx);
      Px.m.Ak("pointerLockUpdate", sx)
    }
  },
  43670: (xx, px, gx) => {
    gx.d(px, {
      d: () => ax,
      f: () => Fx,
      j: () => sx,
      k: () => zx,
      m: () => bx,
      n: () => kx,
      r: () => fx
    });
    let Zx = null,
      Px = null,
      Ux = null;

    function bx(xx) {
      Zx = xx
    }

    function Fx() {
      return Zx
    }

    function fx(xx) {
      Px = xx
    }

    function zx() {
      return Px
    }

    function kx(xx) {
      Ux = xx
    }

    function sx() {
      return Ux
    }

    function ax() {
      var xx, px;
      return !0 === (null === (xx = Px) || void 0 === xx || null === (px = xx.currentViewer) || void 0 === px ? void 0 : px.inPlayback)
    }
  },
  44963: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx,
      c: () => Ux,
      d: () => Fx
    });
    var Zx = gx(44670),
      Px = gx(39550);

    function Ux(xx) {
      if (xx.queries.drawCensus() < Zx.qb.BYTES) return null;
      const px = xx.memoryData(xx.scratch(), Zx.qb.BYTES, 4, "the draw census");
      return null === px ? null : {
        terrainOpaque: Zx.qb.terrainOpaque(px, 0),
        terrainTransparent: Zx.qb.terrainTransparent(px, 0),
        terrainPack: Zx.qb.terrainPack(px, 0),
        earthSky: Zx.qb.earthSky(px, 0),
        skyMeshes: Zx.qb.skyMeshes(px, 0),
        regular: Zx.qb.regular(px, 0),
        thin: Zx.qb.thin(px, 0),
        line: Zx.qb.line(px, 0),
        text: Zx.qb.text(px, 0),
        particles: Zx.qb.particles(px, 0),
        terrainParts: Zx.qb.terrainParts(px, 0),
        terrainCompiling: Zx.qb.terrainCompiling(px, 0),
        ringCopiesMax: Zx.qb.ringCopiesMax(px, 0),
        ringBusyWrites: Zx.qb.ringBusyWrites(px, 0),
        glCalls: Zx.qb.glCalls(px, 0),
        glDraws: Zx.qb.glDraws(px, 0),
        glBufferBinds: Zx.qb.glBufferBinds(px, 0),
        glRangeBinds: Zx.qb.glRangeBinds(px, 0),
        glAttributes: Zx.qb.glAttributes(px, 0),
        glUniforms: Zx.qb.glUniforms(px, 0),
        glBufferWrites: Zx.qb.glBufferWrites(px, 0),
        glBufferBytes: Zx.qb.glBufferBytes(px, 0),
        glTextureUploads: Zx.qb.glTextureUploads(px, 0),
        glTextureBytes: Zx.qb.glTextureBytes(px, 0),
        glPrograms: Zx.qb.glPrograms(px, 0),
        glTextureBinds: Zx.qb.glTextureBinds(px, 0)
      }
    }

    function bx(xx) {
      const {
        terrainOpaque: px,
        terrainTransparent: gx,
        earthSky: Zx,
        skyMeshes: Px,
        regular: Ux,
        thin: bx,
        line: Fx,
        text: fx,
        particles: zx
      } = xx;
      return px + gx + Zx + Px + Ux + bx + Fx + fx + zx
    }

    function Fx() {
      const xx = (0, Px.f)();
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isCoreRunning) ? function(xx) {
        const px = Ux(xx);
        if (null === px) return [];
        const {
          terrainOpaque: gx,
          terrainTransparent: Zx,
          terrainPack: Px,
          earthSky: Fx,
          skyMeshes: fx,
          regular: zx,
          thin: kx,
          line: sx,
          text: ax,
          particles: wx
        } = px;
        return [{
          label: "Drawn",
          value: `${bx(px)}`
        }, {
          label: "Terrain",
          value: `${gx} opaque / ${Zx} transparent (${Px} shader pack)`
        }, {
          label: "Meshes / Thin bases",
          value: `${zx} / ${kx}`
        }, {
          label: "Text / Lines",
          value: `${ax} / ${sx}`
        }, {
          label: "Sky / Particles",
          value: `${Fx+fx} / ${wx}`
        }]
      }(xx.api) : []
    }
  },
  44949: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      d: () => wx,
      f: () => Nx
    });
    var Zx = gx(2420),
      Px = gx(11072),
      Ux = gx(1544),
      bx = gx(39550),
      Fx = gx(44691),
      fx = gx(44695),
      zx = gx(44714);
    const kx = new Ux.d;
    let sx = !1;

    function ax(xx) {
      const px = (0, bx.f)();
      return null !== px && +xx === px.api.localId
    }

    function wx() {
      sx || (sx = !0, (0, zx.o)(Fx.m, (xx => {
        var px, gx;
        const Zx = (0, fx.e)(Fx.m, xx);
        if (!(0, fx.d)(Zx)) return;
        const Ux = Zx;
        (0, Px.c)(Ux.Sp, ax) && Nx(Ux.rp, {
          icon: Ux.gU,
          level: Ux.PU,
          displayName: null !== (px = Ux.mp) && void 0 !== px ? px : null,
          durationMs: null !== (gx = Ux.ZU) && void 0 !== gx ? gx : null
        })
      })), (0, zx.o)(Fx.R, (xx => {
        const px = (0, fx.e)(Fx.R, xx);
        if (!(0, fx.d)(px)) return;
        const gx = px;
        (0, Px.c)(gx.Sp, ax) && Zx.d.remove(gx.rp)
      })), (0, zx.h)((() => {
        Zx.d.clear()
      })), (0, Px.l)((() => {
        Zx.d.clear()
      })))
    }

    function Nx(xx, px) {
      Zx.d.update(xx, px), kx.forEach((px => {
        px(xx)
      }))
    }
    const lx = {
      localEffectUpdated: {
        watch: xx => kx.add(xx)
      }
    }
  },
  44952: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx
    });
    var Zx = gx(6830),
      Px = gx(6824),
      Ux = gx(44701),
      bx = gx(44714);
    const Fx = new Set(Zx.M),
      fx = Zx.M.map((xx => (new TextEncoder).encode(xx))),
      zx = new Map;

    function kx(xx, px) {
      var gx;
      return null === (gx = zx.get(xx)) || void 0 === gx ? void 0 : gx[px]
    }(0, bx.o)(Zx.dc.NewOtherEntitySettings, (xx => {
      xx.payloadKind === Px.yc.Msgpack && fx.some((px => function(xx, px) {
        const gx = px[0];
        for (let Zx = xx.indexOf(gx); - 1 !== Zx && Zx + px.length <= xx.length; Zx = xx.indexOf(gx, Zx + 1)) {
          let gx = 1;
          for (; gx < px.length && xx[Zx + gx] === px[gx];) gx++;
          if (gx === px.length) return !0
        }
        return !1
      }(xx.payload, px))) && function(xx) {
        if (null === xx || "object" !== typeof xx || null === xx.settings || "object" !== typeof xx.settings) return;
        const px = String(xx.eId),
          gx = xx.settings;
        let Zx = zx.get(px);
        for (const Px in gx) {
          if (!Fx.has(Px)) continue;
          const xx = gx[Px];
          null === xx || void 0 === xx ? Zx && delete Zx[Px] : (Zx ??= {}, Zx[Px] = xx)
        }
        Zx && zx.set(px, Zx)
      }((0, Ux.c)(xx.payload))
    })), (0, bx.h)((() => {
      zx.clear()
    }))
  },
  44940: (xx, px, gx) => {
    gx.d(px, {
      d: () => wx,
      h: () => zx,
      i: () => sx
    });
    var Zx = gx(42741),
      Px = gx(2411),
      Ux = gx(1544),
      bx = gx(44691),
      Fx = gx(44695),
      fx = gx(44714);
    const zx = new Zx.e;
    let kx = {};

    function sx(xx) {
      return kx[xx]
    }
    const ax = new Ux.d;

    function wx(xx) {
      return ax.add(xx)
    }

    function Nx(xx) {
      ax.callEach(xx, "a roster listener")
    }(0, fx.o)(bx.$, (xx => {
      const px = (0, Fx.e)(bx.$, xx);
      if (void 0 === px) return;
      const gx = px.XU.some((xx => {
          let {
            yU: px,
            DU: gx
          } = xx;
          return null !== gx && zx.has(px) && zx.getName(px) !== gx
        })),
        {
          added: Zx,
          removed: Ux,
          settingChanges: fx
        } = zx.apply(px),
        kx = new Set;
      for (const Px of fx)
        for (const xx in Px.settings) kx.add(xx);
      const sx = gx || Zx.length > 0 || Ux.length > 0;
      (sx || kx.has("hideNameSeed")) && function() {
        const xx = new Map;
        for (const px of zx.ids()) {
          const gx = zx.getName(px),
            Zx = zx.getSetting(px, "hideNameSeed");
          void 0 !== gx && void 0 !== Zx && null !== Zx && xx.set(gx, Zx)
        }
        Px.b.replaceAll(xx)
      }(), Nx({
        kind: "roster",
        members: sx,
        settings: kx
      })
    })), (0, fx.o)(bx.O, (xx => {
      const px = (0, Fx.e)(bx.O, xx);
      if (void 0 !== px) {
        for (const {
            jP: xx,
            RP: gx,
            AP: Zx
          }
          of px) kx[xx] = {
          ...kx[xx],
          [gx]: Zx
        };
        Nx({
          kind: "cosmetics",
          updates: px
        })
      }
    })), (0, fx.h)((() => {
      zx.clear(), kx = {}, Px.b.clear(), Nx({
        kind: "reset",
        resume: !1
      })
    })), (0, fx.k)((() => {
      zx.clear(), Nx({
        kind: "reset",
        resume: !0
      })
    }))
  },
  44955: (xx, px, gx) => {
    gx.d(px, {
      e: () => Cx,
      f: () => Ix,
      h: () => Xx,
      j: () => yx
    });
    var Zx = gx(1498),
      Px = gx(742),
      Ux = gx(110),
      bx = gx(6830),
      Fx = gx(44670),
      fx = gx(44682),
      zx = gx(39550),
      kx = gx(44952),
      sx = gx(44940),
      ax = gx(44695),
      wx = gx(44714);

    function Nx(xx) {
      let {
        deadEId: px,
        killerEId: gx,
        killerLifeformType: Zx,
        withItem: Px,
        killstreak: Ux
      } = xx;
      return {
        killer: Yx({
          eId: gx,
          lifeformType: Zx
        }),
        victim: Yx({
          eId: px
        }),
        withItem: Px,
        killstreak: Ux
      }
    }

    function lx(xx) {
      let {
        killer: px,
        victim: gx,
        withItem: Zx
      } = xx;
      return {
        killer: Yx(px),
        victim: Yx(gx),
        withItem: Zx,
        killstreak: 0
      }
    }

    function Ix(xx) {
      ox && Tx((() => "killed" === xx.kind ? Nx(xx.body) : lx(xx.body)))
    }
    const cx = "#2727f1",
      vx = "#912c2c";

    function dx(xx, px) {
      var gx;
      return sx.h.has(xx) ? null === (gx = sx.h.getSettings(xx)) || void 0 === gx ? void 0 : gx[px] : (0, kx.c)(xx, px)
    }

    function Yx(xx) {
      var px, gx, bx, Fx, kx;
      let {
        eId: ax,
        name: wx,
        colour: Nx,
        lifeformType: lx
      } = xx;
      if (void 0 === ax || null === ax || "" === ax) {
        const xx = wx || null;
        return {
          id: null,
          shownName: xx,
          lifeformType: null === xx && null !== lx && void 0 !== lx ? lx : null,
          colour: Nx || null,
          local: !1,
          realName: null
        }
      }
      const Ix = String(ax),
        Yx = null === (px = (0, zx.f)()) || void 0 === px ? void 0 : px.api,
        qx = void 0 !== Yx && String(Yx.localId) === Ix,
        hx = null !== (gx = sx.h.getName(Ix)) && void 0 !== gx ? gx : null,
        nx = null !== (bx = dx(Ix, "hideNameSeed")) && void 0 !== bx ? bx : null;
      let ox = null === hx ? null : (0, Zx.b)(hx, !Ux.featureFlags.canSeeRealPlayerNames, nx) || null,
        Lx = null;
      if (null === ox && void 0 !== Yx) {
        const xx = Yx.getEntityType(Ix);
        "Player" !== xx && (ox = (0, fx.g)(Yx, +Ix) || null), Lx = Px.h.includes(xx) ? xx : null
      }
      return {
        id: Ix,
        shownName: ox,
        lifeformType: null === ox && null !== (Fx = null !== (kx = Lx) && void 0 !== kx ? kx : lx) && void 0 !== Fx ? Fx : null,
        colour: Nx || dx(Ix, "killfeedColour") || (qx ? cx : vx),
        local: qx,
        realName: hx
      }
    }
    const qx = 32;
    let hx = [],
      nx = null,
      ox = !1,
      Lx = !1;

    function Tx(xx) {
      null === nx ? (hx.length === qx && hx.shift(), hx.push(xx)) : nx(xx())
    }

    function Cx() {
      Lx || (Lx = !0, (0, wx.o)(bx.dc.PlayerKilled, (xx => {
        const px = (0, ax.i)(xx);
        (0, ax.d)(px) && Tx((() => Nx(px)))
      })), (0, wx.o)(bx.dc.CustomKillfeed, (xx => {
        const px = (0, ax.i)(xx);
        (0, ax.d)(px) && (0, ax.d)(px.killer) && (0, ax.d)(px.victim) && Tx((() => lx(px)))
      })), (0, wx.h)((() => {
        hx = []
      })))
    }
    const Hx = Object.freeze([0, 0, 0]),
      Bx = [0, 0, 0],
      ex = [0, 0, 0],
      Xx = {
        kill: {
          watch(xx) {
            if (ox = !0, 0 === hx.length) return nx = xx, () => {
              ox = !1, nx = null
            };
            const px = setTimeout((() => {
              const px = hx;
              hx = [], nx = xx;
              for (const Zx of px) try {
                xx(Zx())
              } catch (gx) {
                console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", gx)
              }
            }), 0);
            return () => {
              clearTimeout(px), ox = !1, nx = null
            }
          }
        }
      },
      yx = {
        localPos() {
          const xx = (0, zx.f)();
          if (null === xx) return Hx;
          const px = xx.api.apiView;
          for (let gx = 0; gx < 3; gx++) Bx[gx] = Fx.s.localPos(px, 0, gx);
          return Bx
        },
        targetedBlockPos() {
          const xx = (0, zx.f)();
          if (null === xx || Fx.s.targetBlockId(xx.api.apiView, 0) === Fx.Gc) return null;
          for (let px = 0; px < 3; px++) ex[px] = Fx.s.targetBlock(xx.api.apiView, 0, px);
          return ex
        }
      }
  },
  44682: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      d: () => fx,
      g: () => Fx
    });
    var Zx = gx(1498),
      Px = gx(44670);
    const Ux = new TextDecoder,
      bx = new TextEncoder;

    function Fx(xx, px) {
      const gx = xx.queries.entityName(px);
      if (gx === Px.oc) return;
      const bx = xx.memoryData(xx.scratch(), 4 + gx, 4, "entity_name's answer");
      if (!bx) return;
      const Fx = bx.getUint32(0, !0),
        fx = Ux.decode(new Uint8Array(bx.buffer, bx.byteOffset + 4, gx));
      return (0, Zx.b)(fx, !1, Fx === Px.Ad ? null : Fx)
    }

    function fx(xx, px, gx) {
      const Zx = bx.encode(gx);
      if (Zx.length > Px.rb) return !1;
      const Ux = xx.memoryView(Uint8Array, xx.scratch(), Zx.length, "has_effect's name");
      return !!Ux && (Ux.set(Zx), 1 === xx.queries.hasEffect(px, Zx.length))
    }

    function zx(xx, px, gx, Zx) {
      const bx = xx.queries.blockData(px, gx, Zx);
      if (bx === Px.oc) return;
      const Fx = xx.memoryView(Uint8Array, xx.scratch(), bx, "block_data's answer");
      return Fx ? JSON.parse(Ux.decode(Fx)) : void 0
    }
  },
  44678: (xx, px, gx) => {
    gx.d(px, {
      $: () => vx,
      B: () => Cx,
      F: () => Lx,
      G: () => nx,
      K: () => Bx,
      L: () => Yx,
      M: () => qx,
      N: () => Ix,
      O: () => Tx,
      P: () => Xx,
      T: () => Nx,
      X: () => Qx,
      db: () => cx,
      e: () => Px,
      f: () => Dx,
      hb: () => dx,
      j: () => yx,
      kb: () => hx,
      l: () => ex,
      n: () => wx,
      q: () => lx,
      s: () => Hx,
      v: () => ox,
      x: () => Jx
    });
    var Zx = gx(3565);
    const Px = {
      Chat: 49,
      UiRequestResponded: 91,
      CodeCollab: 89,
      SetCustomLobbyBlock: 60,
      UpdateBook: 56,
      UpdateBoard: 33,
      UpdateMyCosmetic: 45,
      PlayEmote: 90,
      ReqDiscordReportKey: 9,
      UserReport: 11,
      LobbyReport: 12,
      CustomGameReport: 13,
      IgnoreUser: 34,
      ShopMenuChanged: 26,
      GeneralCookieSet: 72,
      CompleteTask: 69,
      OpenIronChest: 80,
      ChangeIronChestPasskey: 81,
      StopSleeping: 78,
      AnalyticsUpdate: 3,
      AchievementRequest: 97,
      GameCodeMessage: 98,
      UiRequestResp: 15,
      QteResponse: 16,
      ItemBought: 25,
      LeaderboardRequest: 40,
      UpdateNameTag: 53,
      LobbyManage: 96
    };

    function Ux(xx, px) {
      return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => px(xx))) : xx : Array.from(xx, (xx => px(xx)))
    }

    function bx(xx) {
      if ("string" !== typeof xx) return xx;
      for (let px = 0; px < xx.length; px++) {
        const gx = xx.charCodeAt(px);
        if (gx >= 55296 && gx <= 57343) return fx.decode(Fx.encode(xx))
      }
      return xx
    }
    const Fx = new TextEncoder,
      fx = new TextDecoder;

    function zx(xx) {
      return xx
    }
    let kx;

    function sx(xx) {
      return null === xx || "object" !== typeof xx ? xx : [bx(xx.policy), bx(xx.hz)]
    }

    function ax(xx) {
      return null === xx || "object" !== typeof xx ? xx : [Ux(xx.kp, zx), Ux(xx.hF, zx)]
    }

    function wx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.vz), bx(px.dz)];
      var px
    }

    function Nx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [px.id, px.Ik];
      var px
    }

    function lx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [px.Yp, bx(px.qp), px.hp, bx(px.Tp), px.ep, px.Xp, px.wb, bx(px.Nb), bx(px.lb)];
      var px
    }

    function Ix(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [Ux(px.bk, zx), px.Fk];
      var px
    }

    function cx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [Ux(px.ak, (xx => bx(xx))), bx(px.wk), px.Nk];
      var px
    }

    function vx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [Ux(px.ub, zx), bx(px.ib), bx(px.rb), px.mb];
      var px
    }

    function dx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.RP), bx(px.AP)];
      var px
    }

    function Yx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.dk)];
      var px
    }

    function qx(xx) {
      return bx(xx)
    }

    function hx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.Yz), bx(px.qz), bx(px.policy), bx(px.hz), Ux(px.nz, (xx => bx(xx)))];
      var px
    }

    function nx(xx) {
      return sx(xx)
    }

    function ox(xx) {
      return sx(xx)
    }

    function Lx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.vF)];
      var px
    }

    function Tx(xx) {
      return xx
    }

    function Cx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.qk), bx(px.hk)];
      var px
    }

    function Hx(xx) {
      return bx(xx)
    }

    function Bx(xx) {
      return ax(xx)
    }

    function ex(xx) {
      return ax(xx)
    }

    function Xx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.Lb)];
      var px
    }

    function yx(xx) {
      return (kx ??= (0, Zx.e)().map((xx => xx.name)), kx).map((px => {
        return "string" === typeof(gx = xx[px]) ? bx(gx) : Ux(gx, zx);
        var gx
      }))
    }

    function Dx(xx) {
      return bx(xx)
    }

    function Jx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [bx(px.mk), bx(px.Ek)];
      var px
    }

    function Qx(xx) {
      return null === (px = xx) || "object" !== typeof px ? px : [px.Ab, px.xF, px.pF];
      var px
    }
  },
  11772: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      g: () => Ux
    });
    var Zx = gx(11705);
    const Px = "Air",
      Ux = Object.freeze(new Zx.e(Px, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
  },
  42741: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {
      constructor() {
        this.members = new Map
      }
      apply(xx) {
        const px = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Zx of xx.XU) {
          let xx = this.members.get(Zx.yU);
          if (xx || (xx = {
              name: null,
              settings: {}
            }, this.members.set(Zx.yU, xx), px.added.push(Zx.yU)), null !== Zx.DU && (xx.name = Zx.DU), null !== Zx.JU || Zx.QU.length > 0) {
            const gx = null === Zx.JU ? {} : JSON.parse(Zx.JU);
            Object.assign(xx.settings, gx);
            for (const px of Zx.QU) delete xx.settings[px], gx[px] = void 0;
            px.settingChanges.push({
              playerId: Zx.yU,
              settings: gx
            })
          }
        }
        for (const Zx of xx.KU) {
          const xx = this.members.get(Zx);
          var gx;
          if (xx) this.members.delete(Zx), px.removed.push({
            playerId: Zx,
            name: null !== (gx = xx.name) && void 0 !== gx ? gx : void 0
          })
        }
        return px
      }
      has(xx) {
        return this.members.has(xx)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(xx) {
        var px, gx;
        return null !== (px = null === (gx = this.members.get(xx)) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : void 0
      }
      getSettings(xx) {
        var px;
        return null === (px = this.members.get(xx)) || void 0 === px ? void 0 : px.settings
      }
      getSetting(xx, px) {
        var gx;
        return null === (gx = this.members.get(xx)) || void 0 === gx ? void 0 : gx.settings[px]
      }
      clear() {
        this.members.clear()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);