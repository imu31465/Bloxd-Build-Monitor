export const id = 126;
export const ids = [126];
export const modules = {
  7210: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => gx,
      f: () => qx
    });
    var Kx = Hx(7218),
      rx = Hx(452);
    const vx = 120,
      Bx = 260,
      ox = 1.15,
      fx = 1.2,
      cx = 2,
      Tx = 1.08,
      px = .8,
      hx = .95,
      Px = 8,
      Zx = "[\"')\\]\u300d\u300f\uff09]*",
      jx = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Zx}$`),
      Yx = new RegExp(`[?\uff1f]${Zx}$`),
      Sx = new RegExp(`[!\uff01]${Zx}$`),
      dx = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Gx = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      ux = new RegExp(`[${Gx}]`),
      ax = new RegExp(`[${Gx}]|[^${Gx}]+`, "g"),
      Rx = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function tx(xx) {
      let Ex = 2166136261;
      for (let Hx = 0; Hx < xx.length; Hx++) Ex ^= xx.charCodeAt(Hx), Ex = Math.imul(Ex, 16777619);
      return (Ex >>> 0) / 4294967295 * 2 - 1
    }

    function Ax(xx) {
      var Ex;
      if (ux.test(xx)) return 1;
      const Hx = xx.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        Kx = Hx.replace(/[^0-9]/g, "");
      if (Kx.length > 0 && !/\p{L}/u.test(Hx)) return Math.min(Kx.length, 4);
      const rx = null !== (Ex = Hx.match(Rx)) && void 0 !== Ex ? Ex : [];
      if (0 === rx.length) {
        var vx, Bx;
        const xx = null !== (vx = null === (Bx = Hx.match(/\p{L}/gu)) || void 0 === Bx ? void 0 : Bx.length) && void 0 !== vx ? vx : 0;
        return 0 === xx ? 0 : Math.min(Math.max(1, Math.round(xx / 2.5)), Px)
      }
      const ox = Hx.replace(/[^\p{L}]/gu, ""),
        fx = rx.length > 1 && "e" === rx.at(-1) && ox.endsWith("e") && !ox.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(xx.replace(/[^\p{L}]/gu, ""));
      return Math.min(rx.length - (fx ? 1 : 0), Px)
    }

    function bx(xx) {
      return xx.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Qx(xx) {
      const Ex = xx.replace(/[^\p{L}]/gu, "");
      return Ex.length >= 2 && Ex === Ex.toUpperCase() && Ex !== Ex.toLowerCase()
    }

    function nx(xx, Ex) {
      var Hx;
      const Px = Ex && (0, Kx.j)(Ex),
        Zx = null !== (Hx = null === Px || void 0 === Px ? void 0 : Px.syllableMs) && void 0 !== Hx ? Hx : Kx.c,
        Gx = function(xx) {
          const Ex = [];
          for (const Kx of (0, rx.hc)(xx))
            if ("string" === typeof Kx)
              for (const xx of Kx.split(/(\s+)/)) {
                if ("" === xx) continue;
                if (/^\s+$/.test(xx)) {
                  Ex.push({
                    kind: "space",
                    text: xx
                  });
                  continue
                }
                if (!ux.test(xx)) {
                  Ex.push({
                    kind: "word",
                    text: xx,
                    delayMs: 0
                  });
                  continue
                }
                let Kx = !0;
                for (const rx of null !== (Hx = xx.match(ax)) && void 0 !== Hx ? Hx : []) {
                  var Hx;
                  const xx = Ex.at(-1);
                  Kx || "word" !== (null === xx || void 0 === xx ? void 0 : xx.kind) || ux.test(rx) || /[\p{L}\p{N}]/u.test(rx) ? (Kx || Ex.push({
                    kind: "space",
                    text: "\u200b"
                  }), Ex.push({
                    kind: "word",
                    text: rx,
                    delayMs: 0
                  }), Kx = !1) : xx.text += rx
                }
              } else Ex.push({
                kind: "icon",
                text: Kx.icon,
                delayMs: 0
              });
          return Ex
        }(xx),
        Rx = [];
      let nx = [];
      for (const Kx of Gx) "space" !== Kx.kind && (nx.push(Kx), jx.test(Kx.text) && (Rx.push(nx), nx = []));
      Rx.push(nx);
      const wx = [];
      let Dx = 0;
      for (const Kx of Rx) {
        var Fx, Xx;
        const xx = null !== (Fx = null === (Xx = Kx.at(-1)) || void 0 === Xx ? void 0 : Xx.text) && void 0 !== Fx ? Fx : "",
          Ex = Yx.test(xx),
          Hx = Sx.test(xx),
          rx = Kx.map((xx => "word" === xx.kind ? Ax(xx.text) : 1)),
          Gx = rx.findLastIndex((xx => xx > 0));
        for (const [Yx, Sx] of Kx.entries()) {
          const xx = "word" === Sx.kind,
            Kx = rx[Yx];
          Sx.delayMs = Dx;
          for (let rx = 0; Px && rx < Kx; rx++) {
            const {
              intonation: vx
            } = Px;
            let Bx = Gx > 0 ? -vx.declineSemitones * (Yx / Gx) : 0;
            Bx += tx(`${bx(Sx.text)}|${rx}`) * vx.variationSemitones;
            const jx = Math.min(1, vx.variationSemitones);
            let dx = Px.glideSemitones,
              ux = 1;
            Hx && (Bx += vx.exclaimLiftSemitones, ux *= ox), Ex && Yx === Gx && (Bx += vx.questionRiseSemitones * (Kx > 1 ? .5 + .5 * rx / (Kx - 1) : 1), rx === Kx - 1 && (dx = Math.abs(dx) + vx.questionRiseSemitones / 2)), xx && Qx(Sx.text) && (Bx += cx * jx, ux *= fx), Kx > 1 && 0 === rx && (Bx += px * jx, ux *= Tx), wx.push({
              atMs: Dx + rx * Zx,
              semitones: Bx,
              glideSemitones: dx,
              durationMs: rx < Kx - 1 ? Math.min(Px.durationMs, Zx * hx) : Px.durationMs,
              level: ux
            })
          }
          Dx += Kx * Zx + (jx.test(Sx.text) ? Bx : dx.test(Sx.text) ? vx : 0)
        }
      }
      return {
        pieces: Gx.map((xx => "space" === xx.kind ? xx : "icon" === xx.kind ? {
          kind: "icon",
          icon: xx.text,
          delayMs: xx.delayMs
        } : {
          kind: "word",
          text: xx.text,
          delayMs: xx.delayMs
        })),
        blips: wx
      }
    }
    var wx = Hx(1391),
      Dx = Hx(1435),
      Fx = Hx(2440);

    function Xx(xx) {
      if ("string" === typeof xx) return xx;
      const Ex = Dx.c.get().getCurrentLanguageCode();
      return (0, wx.z)(Ex, xx.translationKey, (0, wx.v)(xx.params, Fx.c.shown))
    }

    function qx(xx) {
      const Ex = void 0 === xx.voice ? null : (0, Kx.m)(xx.voice),
        Hx = Ex && (0, Kx.j)(Ex);
      return {
        plan: nx(Xx(xx.line), Hx),
        synth: Hx
      }
    }

    function gx(xx) {
      const Ex = [];
      let Hx = [];
      for (const [rx, vx] of xx.entries()) {
        var Kx;
        "space" === vx.kind && (" " !== vx.text || "icon" !== (null === (Kx = xx[rx + 1]) || void 0 === Kx ? void 0 : Kx.kind)) ? (Hx.length > 0 && Ex.push(Hx), Ex.push([vx]), Hx = []) : Hx.push(vx)
      }
      return Hx.length > 0 && Ex.push(Hx), Ex
    }
  },
  64134: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ex
    });
    var Kx = Hx(911),
      rx = Hx(113),
      vx = Hx(3722),
      Bx = Hx(43289),
      ox = Hx(64128),
      fx = Hx(873),
      cx = Hx(12032),
      Tx = Hx(30);
    const px = [.5, .75],
      hx = [.9, 1.1],
      Px = fx.f.oP * fx.f.playerEyeToHeightRatio;
    class Zx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yx;
        this.localPlayerId = xx, this.ambientLoops = Ex, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Cx: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var xx, Ex;
          null === (xx = this.loops[0]) || void 0 === xx || xx.setRelativeVolume(this.levels[0]), null === (Ex = this.loops[1]) || void 0 === Ex || Ex.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(xx, Ex, Hx) {
        Gx(this.ear, xx[0], xx[1] + Px, xx[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - Ex, .001)), this.upStretch = Math.max(1, 9 / Math.max(Hx + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(xx, Ex, Hx, Kx) {
        if (!this.loopsOn) return;
        const rx = this.earSq(xx + .5, Ex + 1, Hx + .5);
        rx < this.nearestSq && (this.nearestSq = rx, Gx(this.nearest, xx + .5, Ex + 1, Hx + .5), Gx(this.nearestCell, xx, Ex, Hx), this.nearestId = Kx)
      }
      endSweep(xx, Ex, Hx) {
        !this.loopsOn || this.nearestSq >= 81 ? this.stop() : (this.loops[1] && Sx(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Sx(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), dx(this.secondCell, this.firstCell), this.secondId = this.firstId, dx(this.second, this.placed[1])), this.place(xx, 0, this.nearest), dx(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(xx, Ex, Hx) ? this.place(xx, 1, this.second) : this.stopLoop(1))
      }
      pop(xx, Ex) {
        var Hx;
        if (Sx(Ex[0], Ex[1], Ex[2], this.ear) > 36) return;
        const Kx = (0, cx.i)("lavaPop");
        Kx && (dx(this.popAt, Ex), null === (Hx = xx.playSound(this.localPlayerId, Kx, ux(px), ux(hx), this.popSettings)) || void 0 === Hx || Hx.setPannerAttr(jx))
      }
      loopAt(xx) {
        return this.loops[xx] ? this.placed[xx] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Tx.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Tx.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(xx, Ex, Hx) {
        let {
          xs: Kx,
          ys: rx,
          zs: vx,
          blockIds: Bx
        } = Ex, ox = -1, fx = 81;
        for (let jx = 0; jx < Hx; jx++) {
          const xx = Kx[jx] + .5,
            Ex = rx[jx] + 1,
            Hx = vx[jx] + .5;
          if (Sx(xx, Ex, Hx, this.nearest) < 25) continue;
          const Bx = this.earSq(xx, Ex, Hx);
          Bx < fx && (fx = Bx, ox = jx)
        }
        const [cx, Tx, px] = this.secondCell, [hx, Px, Zx] = this.second;
        return !!(this.loops[1] && xx.getBlockId(cx, Tx, px) === this.secondId && 0 === xx.getBlockId(cx, Tx + 1, px) && Sx(hx, Px, Zx, this.nearest) >= 25 && Math.sqrt(this.earSq(hx, Px, Zx)) < Math.min(9, Math.sqrt(fx) + 2)) || !(ox < 0) && (Gx(this.secondCell, Kx[ox], rx[ox], vx[ox]), this.secondId = Bx[ox], Gx(this.second, Kx[ox] + .5, rx[ox] + 1, vx[ox] + .5), !0)
      }
      place(xx, Ex, Hx) {
        const Kx = Math.sqrt(this.earSq(Hx[0], Hx[1], Hx[2])),
          rx = Math.max(0, Math.min(1, (9 - Kx) / 5)),
          vx = Math.sqrt(Sx(Hx[0], Hx[1] + Px, Hx[2], this.ear)),
          Bx = .6 * rx * Math.min(1, 4 / vx);
        dx(this.placed[Ex], Hx);
        const ox = this.loops[Ex];
        ox ? Math.abs(Bx - this.levels[Ex]) > .002 && (this.levels[Ex] = Bx, ox.setRelativeVolume(Bx)) : (this.levels[Ex] = Bx, this.loops[Ex] = xx.playSound(this.localPlayerId, "lavaNear", Bx, 1, void 0, !0), this.volumeWatch ??= Tx.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Tx.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(xx, Ex, Hx) {
        const Kx = Ex - this.ear[1];
        return (xx - this.ear[0]) ** 2 + (Kx * (Kx > 0 ? this.upStretch : this.downStretch)) ** 2 + (Hx - this.ear[2]) ** 2
      }
      stopLoop(xx) {
        var Ex;
        null === (Ex = this.loops[xx]) || void 0 === Ex || Ex.stop(), this.loops[xx] = null
      }
    }
    const jx = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Yx() {
      return !0
    }

    function Sx(xx, Ex, Hx, Kx) {
      return (xx - Kx[0]) ** 2 + (Ex - Kx[1]) ** 2 + (Hx - Kx[2]) ** 2
    }

    function dx(xx, Ex) {
      xx[0] = Ex[0], xx[1] = Ex[1], xx[2] = Ex[2]
    }

    function Gx(xx, Ex, Hx, Kx) {
      xx[0] = Ex, xx[1] = Hx, xx[2] = Kx
    }

    function ux(xx) {
      let [Ex, Hx] = xx;
      return Ex + Math.random() * (Hx - Ex)
    }
    const ax = 17,
      Rx = Math.ceil(4.25),
      tx = 64,
      Ax = 6 - .3 * Math.SQRT2,
      bx = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: vx.f.Add,
        soft: !1
      },
      Qx = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: vx.f.Add,
        soft: !1
      },
      nx = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: vx.f.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      wx = {
        ...nx,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Dx = [.45, 0, .45],
      Fx = [.04, 0, .04],
      Xx = [.08, 0, .08],
      qx = [.35, 0, .35];

    function gx(xx, Ex) {
      return Math.ceil((Ex * xx.life[1] + 1) * xx.count)
    }
    const Vx = gx(bx, 4),
      Ix = gx(Qx, .5),
      lx = gx(nx, .5),
      yx = gx(wx, .6);

    function Ux(xx, Ex, Hx, Kx, rx, vx, Bx) {
      xx.xs[Ex] = Hx, xx.ys[Ex] = Kx, xx.zs[Ex] = rx, xx.blockIds[Ex] = vx, xx.surfaceYs[Ex] = Bx
    }

    function kx() {
      return {
        xs: new Int32Array(tx),
        ys: new Int32Array(tx),
        zs: new Int32Array(tx),
        blockIds: new Uint16Array(tx),
        surfaceYs: new Float32Array(tx)
      }
    }
    class Mx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = xx, this.sounds = Ex, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Bx.o)(), this.embers = new ox.c(bx, Vx, Dx), this.pops = new ox.c(Qx, Ix, Fx), this.popSmoke = new ox.c(nx, lx, Xx), this.smoke = new ox.c(wx, yx, qx), this.live = kx(), this.count = 0, this.next = kx(), this.seen = 0, this.nearLive = kx(), this.nearCount = 0, this.nearNext = kx(), this.nearSeen = 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Rx * ax), this.heights = new Int32Array(Rx * ax), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0];
        for (const Hx of (0, Bx.g)("lava")) this.lava[Hx] = 1
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.smoke.hide()
      }
      onAfterRender(xx, Ex) {
        this.frame++;
        const Hx = xx.particlesEnabled();
        if (Hx || this.sounds) {
          if (this.band < 4) this.sweepBand(xx);
          else {
            const Ex = performance.now();
            if (Ex - this.lastSweepMs >= 500) {
              const Hx = xx.getPositionView(this.localPlayerId);
              if (!Hx) return void this.reset();
              this.lastSweepMs = Ex, this.startSweep(Hx), this.sweepBand(xx)
            }
          }
          this.emit(xx, Math.min(Ex, 250) / 1e3, Hx)
        } else this.reset()
      }
      dispose() {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset()
      }
      reset() {
        var xx;
        this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, null === (xx = this.sounds) || void 0 === xx || xx.stop()
      }
      startSweep(xx) {
        var Ex;
        this.x0 = Math.floor(xx[0]) - 8, this.y0 = Math.floor(xx[1]) - 5, this.z0 = Math.floor(xx[2]) - 8, this.seen = 0, this.nearSeen = 0, this.ear[0] = xx[0], this.ear[1] = xx[1] + Px, this.ear[2] = xx[2], this.feetY = xx[1], this.band = 0, null === (Ex = this.sounds) || void 0 === Ex || Ex.beginSweep(xx, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(xx) {
        const {
          ids: Ex,
          heights: Hx,
          next: Kx,
          nearNext: rx,
          ear: vx,
          x0: ox,
          y0: fx
        } = this, cx = this.z0 + this.band * Rx, Tx = Math.min(cx + Rx, this.z0 + ax), px = (Tx - cx) * ax;
        xx.readColumnTops(ox, cx, ox + ax, Tx, fx, fx + 5 + 3 + 1, this.lava, Ex, Hx);
        const hx = xx.drawsLoweredFluidTops();
        for (let jx = 0; jx < px; jx++) {
          var Px;
          const fx = Ex[jx];
          if (0 === fx) continue;
          const Tx = ox + jx % ax,
            px = Hx[jx],
            Zx = cx + Math.floor(jx / ax);
          if (!xx.isBlockInLoadedChunk(Tx, px + 1, Zx) || 0 !== xx.getBlockId(Tx, px + 1, Zx)) continue;
          null === (Px = this.sounds) || void 0 === Px || Px.offer(Tx, px, Zx, fx), this.seen++;
          const Yx = this.seen <= tx ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Sx = px + 1 - (hx ? (this.fluidColumn[fx] & Bx.e) / 16 : 0);
          Yx < tx && Ux(Kx, Yx, Tx, px, Zx, fx, Sx);
          const dx = Tx + .5 - vx[0],
            Gx = Zx + .5 - vx[2],
            ux = Math.max(Math.abs(Sx - vx[1]), Math.abs(Sx - this.feetY));
          if (dx * dx + ux * ux + Gx * Gx <= Ax * Ax) {
            this.nearSeen++;
            const xx = this.nearSeen <= tx ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            xx < tx && Ux(rx, xx, Tx, px, Zx, fx, Sx)
          }
        }
        var Zx;
        (this.band++, 4 === this.band) && (this.count = Math.min(this.seen, tx), this.next = this.live, this.live = Kx, this.nearCount = Math.min(this.nearSeen, tx), this.nearNext = this.nearLive, this.nearLive = rx, null === (Zx = this.sounds) || void 0 === Zx || Zx.endSweep(xx, Kx, this.count))
      }
      emit(xx, Ex, Hx) {
        const Kx = this.count;
        if (0 === Kx) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var rx;
        (this.emberBudget = Jx(this.emberBudget, Kx, 3, 4, Ex), this.popBudget = Jx(this.popBudget, this.nearCount, 14, .5, Ex), this.smokeBudget = Jx(this.smokeBudget, Kx, 6, .6, Ex), Hx && this.emberBudget >= 1 && this.pickCell(xx, this.live, Kx, 0) && this.embers.emit(xx, this.centre, this.frame) && this.emberBudget--, Hx && this.smokeBudget >= 1 && this.pickCell(xx, this.live, Kx, 0) && this.smoke.emit(xx, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(xx, this.nearLive, this.nearCount, .3) && (!Hx || this.pops.emit(xx, this.centre, this.frame))) && (Hx && this.popSmoke.emit(xx, this.centre, this.frame), null === (rx = this.sounds) || void 0 === rx || rx.pop(xx, this.centre), this.popBudget--)
      }
      pickCell(xx, Ex, Hx, Kx) {
        const rx = Math.floor(Math.random() * Hx),
          vx = Ex.xs[rx],
          Bx = Ex.ys[rx],
          ox = Ex.zs[rx];
        if (xx.getBlockId(vx, Bx, ox) !== Ex.blockIds[rx] || 0 !== xx.getBlockId(vx, Bx + 1, ox)) return !1;
        const fx = this.centre;
        return fx[0] = vx + .5 + Kx * (2 * Math.random() - 1), fx[1] = Ex.surfaceYs[rx], fx[2] = ox + .5 + Kx * (2 * Math.random() - 1), !0
      }
    }

    function Jx(xx, Ex, Hx, Kx, rx) {
      return Math.min(xx + Math.min(Ex / Hx, Kx) * rx, 2)
    }

    function ex(xx, Ex) {
      let Hx;
      const vx = new Mx(xx, new Zx(xx, Ex));
      return {
        onCreate(xx) {
          Hx = xx,
            function() {
              return "undefined" !== typeof window && (xx = (0, rx.isMobile)(), Ex = (0, Kx.c)(), xx && null !== Ex && mx.has(Ex));
              var xx, Ex
            }() && vx.drawNoParticles()
        },
        onAfterRender(xx) {
          vx.onAfterRender(Hx, xx)
        },
        onClose() {
          vx.dispose()
        }
      }
    }
    const mx = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
  },
  64128: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      c: () => vx
    });
    const Kx = 1 / .6,
      rx = {
        kind: "smokePuff"
      };
    class vx {
      constructor(xx, Ex, Hx) {
        this.style = xx, this.capacity = Ex, this.half = Hx, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(xx, Ex, Hx) {
        var Kx;
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Hx === this.lastFrame) return !1;
        if (this.lastFrame = Hx, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const vx = null !== (Kx = this.particles) && void 0 !== Kx ? Kx : this.make(xx, Ex, Hx);
        return vx && (vx.moveTo(Ex, this.half), vx.emit(rx)), !0
      }
      make(xx, Ex, Hx) {
        if (Hx - this.failedFrame < this.retryFrames && Hx >= this.failedFrame) return null;
        const vx = xx.createParticles(function(xx, Ex) {
          var Hx;
          const [
            [vx, Bx, ox],
            [fx, cx, Tx]
          ] = xx.colours, [px, hx] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
          return {
            texture: null !== (Hx = xx.texture) && void 0 !== Hx ? Hx : xx.soft ? rx : "square_particle",
            capacity: Ex,
            minLifeTime: xx.life[0] / Kx,
            maxLifeTime: xx.life[1] / Kx,
            minEmitPower: xx.power[0] * Kx,
            maxEmitPower: xx.power[1] * Kx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * Kx * Kx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [vx, Bx, ox, px],
              maxColor: [fx, cx, Tx, hx]
            }, {
              timeFraction: 1,
              minColor: [vx, Bx, ox, 0],
              maxColor: [fx, cx, Tx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.capacity), {
          pos: Ex,
          half: this.half
        });
        return vx.isLive() ? (this.retryFrames = 0, this.particles = vx, vx) : (vx.dispose(), this.failedFrame = Hx, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43289: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => jx,
      g: () => Px,
      k: () => px,
      n: () => ox,
      o: () => Yx,
      r: () => fx,
      t: () => hx
    });
    var Kx = Hx(12151),
      rx = Hx(12047);
    const vx = Kx.h.map((xx => {
        const Ex = (0, Kx.d)(xx.source, xx.reach).map((xx => rx.h[xx].id)),
          Hx = "water" === xx.family;
        return Object.freeze({
          name: xx.kind,
          family: xx.family,
          reach: xx.reach,
          stepTicks: Hx ? 5 : 10,
          slopeDistance: Hx ? 4 : 2,
          sourceId: rx.h[xx.source].id,
          fallingId: rx.h[(0, Kx.b)(xx.source)].id,
          flowingIds: Object.freeze(Ex),
          makesSources: Hx,
          stillId: rx.h[xx.still].id
        })
      })),
      Bx = new Map;
    for (const Sx of vx) Bx.set(Sx.sourceId, Object.freeze({
      kind: Sx,
      state: "source",
      distance: 0
    })), Bx.set(Sx.fallingId, Object.freeze({
      kind: Sx,
      state: "falling",
      distance: 0
    })), Sx.flowingIds.forEach(((xx, Ex) => {
      Bx.set(xx, Object.freeze({
        kind: Sx,
        state: "flowing",
        distance: Ex + 1
      }))
    }));

    function ox(xx) {
      return vx.find((Ex => Ex.name === xx))
    }

    function fx(xx) {
      return null === xx ? void 0 : Bx.get(xx)
    }
    const cx = new Uint8Array(65536);
    for (const [Sx, dx] of Bx) cx[Sx] = "source" === dx.state ? 1 : 2;
    const Tx = new Map;
    for (const Sx of vx) Tx.set(Sx.stillId, Sx.family);

    function px(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = fx(xx)) || void 0 === Hx ? void 0 : Hx.kind.family) && void 0 !== Ex ? Ex : hx(xx)
    }

    function hx(xx) {
      var Ex;
      return null === xx ? null : null !== (Ex = Tx.get(xx)) && void 0 !== Ex ? Ex : null
    }
    rx.h.Obsidian.id, rx.h["Messy Stone"].id;

    function Px(xx) {
      return vx.filter((Ex => Ex.family === xx)).flatMap((xx => [xx.stillId, xx.sourceId, xx.fallingId, ...xx.flowingIds]))
    }
    const Zx = 64,
      jx = 15;

    function Yx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : function() {
        let xx = 0;
        for (const Ex of vx) xx = Math.max(xx, Ex.stillId, Ex.sourceId, Ex.fallingId, ...Ex.flowingIds);
        return xx
      }() + 1;
      const Ex = new Uint8Array(xx);
      for (const Kx of vx) {
        const rx = ("water" === Kx.family ? 1 : 2) << 4;
        for (const Hx of [Kx.stillId, Kx.sourceId]) Hx < xx && (Ex[Hx] = rx);
        for (const vx of [Kx.fallingId, ...Kx.flowingIds]) vx < xx && (Ex[vx] = rx | Zx | ("flowing" !== (Hx = Bx.get(vx)).state ? 0 : 2 + Math.round(12 * Hx.distance / Hx.kind.reach)))
      }
      var Hx;
      return Ex
    }
  },
  7218: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => rx,
      e: () => Kx,
      i: () => vx,
      j: () => fx,
      m: () => Bx
    });
    const Kx = ["sine", "triangle", "square", "sawtooth"],
      rx = 55,
      vx = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function Bx(xx) {
      return "string" !== typeof xx ? xx : Object.hasOwn(vx, xx) ? vx[xx] : null
    }

    function ox(xx, Ex, Hx) {
      return Math.min(Hx, Math.max(Ex, xx))
    }

    function fx(xx) {
      const Ex = ox(xx.durationMs, 10, 500),
        Hx = ox(xx.attackMs, 0, Ex),
        {
          intonation: rx
        } = xx;
      return {
        waveform: Kx.includes(xx.waveform) ? xx.waveform : "sine",
        pitchHz: ox(xx.pitchHz, 20, 4e3),
        glideSemitones: ox(xx.glideSemitones, -24, 24),
        durationMs: Ex,
        attackMs: Hx,
        releaseMs: ox(xx.releaseMs, 0, Ex - Hx),
        lowpassHz: null === xx.lowpassHz ? null : ox(xx.lowpassHz, 20, 2e4),
        volume: ox(xx.volume, 0, 2),
        intonation: {
          variationSemitones: ox(rx.variationSemitones, 0, 6),
          declineSemitones: ox(rx.declineSemitones, 0, 12),
          questionRiseSemitones: ox(rx.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: ox(rx.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: ox(xx.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);