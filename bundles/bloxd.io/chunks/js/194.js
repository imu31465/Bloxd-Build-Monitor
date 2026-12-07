export const id = 194;
export const ids = [194];
export const modules = {
  42828: (xx, px, gx) => {
    function Zx(xx) {
      return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
    }
    gx.d(px, {
      e: () => Zx
    })
  },
  42768: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ux
    });
    var Zx = gx(32),
      Px = gx(2431);

    function Ux(xx) {
      let {
        taskId: px,
        progress: gx
      } = xx;
      const Zx = Px.d.get("_tasks");
      null !== Zx && void 0 !== Zx && Zx[px] && Px.d.apply({
        _tasks: {
          ...Zx,
          [px]: {
            ...Zx[px],
            progress: gx
          }
        }
      })
    }
    Zx.m.subscribe("clientTaskProgress", (xx => {
      Ux(xx)
    }))
  },
  42710: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ug,
      c: () => Zg,
      g: () => Pg
    });
    var Zx = gx(2994),
      Px = gx(739),
      Ux = gx(909),
      bx = gx(766),
      Fx = gx(47),
      fx = gx(3009),
      zx = gx(3107),
      kx = gx(3073),
      sx = gx(462);
    const ax = new WeakMap;
    class wx {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          Wax: !0
        };
        this.callbacks = px, this.options = gx, this.qUx = void 0, this.sessionId = void 0, this.lT = [], this.tax = !1, this.DN = !1, this.Oax = void 0, this.aT = 0, this.tV = 0, this.Vax = (xx, px) => {
          if (this.DN) return;
          const gx = Number(xx);
          this.tax ? this.Gax(gx, px) : this.lT.push({
            id: gx,
            payload: px
          })
        }, this.dispose = () => {
          this.DN || (this.DN = !0, ax.delete(this), this.lT.length = 0, this.Oax())
        }, this.qUx = xx, this.sessionId = xx.sessionId, ax.set(this, []), this.Oax = this.Sax()
      }
      uax(xx) {
        this.Oax(), this.qUx = xx, this.sessionId = xx.sessionId, this.aT = 0, this.tV = 0, this.Oax = this.Sax()
      }
      get qL() {
        return this.tV
      }
      Sax() {
        const xx = this.qUx.RI("*", this.Vax);
        return this.options.Wax && this.qUx.Aq(this.dispose), xx
      }
      Gax(xx, px) {
        try {
          (0, zx.Ac)(xx) && (px = (0, zx.b)(xx, kx.xs.from(px)));
          const gx = ax.get(this)[xx];
          if ("function" !== typeof gx) {
            if (this.callbacks.iax) return void this.callbacks.iax(xx, px);
            throw new Error(`No onMessage handler registered for message id ${xx}`)
          }
          gx(px)
        } catch (gx) {
          this.callbacks.rax(`Error in onMessage ${xx} with payload ${JSON.stringify(px)}`, gx)
        } finally {
          this.aT++
        }
      }
      Eax() {
        for (const {
            id: xx,
            payload: px
          }
          of this.lT) {
          if (this.DN) break;
          this.Gax(xx, px)
        }
        this.lT.length = 0
      }
      Iy() {
        return this.DN
      }
      jax() {
        if (this.tax || this.DN) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          RI: (xx, px) => {
            if (this.tax || this.DN) throw new Error("Trying to call onMessage after registration finished");
            this.RI(xx, px)
          },
          finishRegistration: () => {
            if (this.DN) throw new Error("Cannot finish message registration after disposal");
            this.tax = !0, this.Eax()
          }
        }
      }
      RI(xx, px) {
        var gx, Zx;
        null === (gx = (Zx = this.callbacks).Rax) || void 0 === gx || gx.call(Zx);
        const Px = ax.get(this);
        for (; xx > Px.length;) Px[Px.length] = null;
        Px[xx] = px
      }
      send(xx, px) {
        this.Aax(), (0, sx.E)(px) ? this.qUx.fC(xx, px) : this.qUx.send(xx, px)
      }
      Aax() {
        var xx, px;
        (this.tV++, 5 === Nx++) && (!1 !== (null === (xx = (px = this.callbacks).Rax) || void 0 === xx ? void 0 : xx.call(px)) && (Nx = 0))
      }
      AI() {
        this.dispose(), this.qUx.AI()
      }
      leave() {
        this.dispose(), this.qUx.leave()
      }
    }
    let Nx = 0;
    var lx = gx(3011);
    class Ix extends wx {
      constructor(xx) {
        super(xx, {
          Rax: () => ((0, Fx.l)(!0) && (0, Zx.cL)(), !Fx.i),
          rax: (xx, px) => {
            var gx;
            null === (gx = (0, fx.g)()) || void 0 === gx || gx.Dl(xx, px)
          }
        }, {
          Wax: !1
        }), (0, lx.f)(xx)
      }
      eT(xx, px) {
        return !!(0, lx.h)((0, lx.e)(), this.qUx, xx, px) && (this.Aax(), !0)
      }
      uax(xx) {
        this.xwx(), super.uax(xx), (0, lx.f)(xx)
      }
      AI() {
        super.AI(), this.xwx()
      }
      xwx() {
        this.qUx.JY.zs.LO = void 0
      }
    }
    var cx = gx(32),
      vx = gx(2431),
      dx = gx(2157),
      Yx = gx(39933),
      qx = gx(42713),
      hx = gx(41666),
      nx = gx(41422),
      ox = gx(757),
      Lx = gx(42050);

    function Tx(xx, px, gx) {
      const Zx = function(xx) {
          const px = new Int32Array(xx.length * Lx.f);
          return xx.forEach(((xx, gx) => {
            const Zx = gx * Lx.f;
            if (4 === xx.length) {
              const [gx, Px, Ux, bx] = xx;
              px.set([gx, Px, Ux, gx, Px, Ux, bx], Zx)
            } else {
              const [gx, Px, Ux, bx, Fx, fx, zx] = xx;
              px.set([gx, Ux, Fx, Px, bx, fx, zx], Zx)
            }
          })), px
        }(gx),
        Px = (px, gx, Zx, Px) => {
          xx.setBlockNoMulti(px, gx, Zx, Px, !0)
        };
      xx.client.gameRecorder.isCapturing() ? (0, Lx.sb)(Zx, (0, Lx.pb)(Zx), Px) : xx.Va.ys.zD(Zx, {
        o_: Px,
        isHookId: px => xx.blockChangeHasHooks(px),
        watched: () => function(xx, px, gx) {
          const Zx = [],
            Px = (xx, px, gx) => {
              Zx.push(xx, px, gx)
            },
            Ux = new Set;
          for (let bx = 0; bx < gx.length; bx += Lx.f)
            for (let px = (0, ox.ab)(gx[bx]); px <= (0, ox.ab)(gx[bx + 3]); px++)
              for (let Zx = (0, ox.ab)(gx[bx + 1]); Zx <= (0, ox.ab)(gx[bx + 4]); Zx++)
                for (let Fx = (0, ox.ab)(gx[bx + 2]); Fx <= (0, ox.ab)(gx[bx + 5]); Fx++) {
                  const gx = `${px}|${Zx}|${Fx}`;
                  Ux.has(gx) || (Ux.add(gx), xx.blockDataOwner.forEachDataCell(px, Zx, Fx, Px))
                }
          return px.forEachCell(Px), Int32Array.from(Zx)
        }(xx, px, Zx)
      }), xx.Va.LZx()
    }

    function Cx(xx) {
      xx.sUx = new Set, xx.NUx = new Set, xx.aUx = new Set, xx.lUx = new Set, xx.wUx = [], xx.IUx = [], xx.b_ = new Set, xx.mZ = [], xx.F_ = []
    }
    class Hx {
      constructor(xx) {
        this.Va = xx
      }
      register(xx) {
        const px = this.Va,
          gx = (0, fx.c)();
        xx.RI(zx.Z, (xx => {
          px.ys.sUx.add(xx), px.ys.NUx.delete(xx)
        })), xx.RI(zx.fb, (xx => {
          px.ys.NUx.add(xx), px.ys.sUx.delete(xx)
        })), xx.RI(zx.te, (xx => {
          px.ys.NUx.delete(xx), px.ys.sUx.delete(xx)
        })), xx.RI(zx.db, (xx => {
          px.ys.aUx.add(xx), px.ys.lUx.delete(xx)
        })), xx.RI(zx.lb, (xx => {
          px.ys.lUx.add(xx), px.ys.aUx.delete(xx)
        })), xx.RI(zx.xe, (xx => {
          px.ys.lUx.delete(xx), px.ys.aUx.delete(xx)
        })), xx.RI(zx.bb, (xx => {
          (0, sx.jb)(xx, px.ys.IUx), (0, sx.jb)(xx, px.ys.wUx), px.ys.wUx.push(xx)
        })), xx.RI(zx.ib, (xx => {
          (0, sx.jb)(xx, px.ys.wUx), (0, sx.jb)(xx, px.ys.IUx), px.ys.IUx.push(xx)
        })), xx.RI(zx.ve, (xx => {
          (0, sx.jb)(xx, px.ys.wUx), (0, sx.jb)(xx, px.ys.IUx)
        })), xx.RI(zx.Kf, (xx => {
          let {
            Up: gx,
            bp: Zx
          } = xx;
          Zx ? px.ys.b_.delete(gx) : px.ys.b_.add(gx)
        })), xx.RI(zx.Jf, (xx => {
          let {
            mZ: Zx,
            EZ: Px
          } = xx;
          gx.updateWalkThroughRect(px.rM, Zx, Px)
        })), (0, Zx.onGameResetOnce)((() => {
          Cx(px.ys)
        })), xx.RI(zx.uc, (xx => {
          hx.c.applyServerUpdate(xx)
        })), xx.RI(zx.qb, (xx => {
          gx.applyServerBlocks((() => {
            ! function(xx, px) {
              for (const {
                  Ip: gx,
                  cp: Zx
                }
                of px) {
                const px = nx.e[Zx];
                if (px) {
                  const {
                    compX: Zx,
                    compY: Px,
                    compZ: Ux,
                    mainMultiblock: bx
                  } = px;
                  xx.Zc(gx[0] - Zx, gx[1] - Px, gx[2] - Ux, bx)
                }
              }
              for (const {
                  Ip: gx,
                  cp: Zx,
                  vp: Px
                }
                of px) xx.setBlockNoMulti(gx[0], gx[1], gx[2], Zx, !0), xx.blockDataOwner.setBlockData(gx[0], gx[1], gx[2], null === Px ? void 0 : JSON.parse(Px)), xx.blockAdded(gx[0], gx[1], gx[2], Zx)
            }(gx, xx)
          })), cx.m.Ak("changeBlockFail", xx), cx.m.Ak("blockChangeRefused"), gx.client.triggerGameCallback("onChangeBlockFail", xx), cx.m.Ak("EditBoard", {
            pos: null
          }), cx.m.Ak("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const Px = xx => {
          gx.applyServerBlocks((() => {
            Tx(gx, hx.c, xx)
          }))
        };
        xx.RI(zx.Tb, Px), xx.RI(zx.gc, Px), xx.RI(zx.Cf, (xx => {
          let {
            JP: px,
            QP: Zx
          } = xx;
          if (gx.bxx(px[0], px[1], px[2])) {
            const xx = (0, fx.c)().rY(px[0], px[1], px[2]);
            (0, fx.c)().updateMailboxContents(px[0], px[1], px[2], xx, Zx)
          }
        })), xx.RI(zx.Me, (xx => {
          let {
            pos: px,
            data: Zx
          } = xx;
          gx.blockDataOwner.setBlockData(px[0], px[1], px[2], Zx), gx.blockAdded(px[0], px[1], px[2], gx.rY(px[0], px[1], px[2]))
        }))
      }
    }
    var Bx = gx(40730),
      ex = gx(39799),
      Xx = gx(11072),
      yx = gx(41699),
      Dx = gx(41548),
      Jx = gx(41717);
    class Qx {
      constructor(xx, px) {
        this.Va = xx, this.setUpQueuedEntity = px
      }
      register(xx) {
        const px = this.Va,
          gx = (0, fx.c)();
        xx.RI(zx.V, (xx => {
          let {
            Mg: px,
            Gg: gx
          } = xx;
          this.setUpQueuedEntity(px), px = (0, ex.e)(px), (0, fx.c)().client.gameRecorder.recordBulletShot(px, gx), cx.m.Ak(`bulletShot|${px}`, {
            bulletDirections: gx
          })
        })), xx.RI(zx.wc, (xx => {
          let {
            Og: px,
            Vg: gx
          } = xx;
          cx.m.Ak("damagedByOtherPlayer", {
            Og: px,
            direction: gx
          }, !0)
        })), xx.RI(zx.Ud, (xx => {
          cx.m.Ak("playerKilled", xx, !0), (0, ex.p)(xx.killerEId) && !(0, ex.p)(xx.deadEId) && cx.m.Ak("sessionReplayPlayerKill", {
            killstreak: xx.killstreak
          }), (0, fx.c)().client.gameRecorder.recordPlayerKilled(xx.deadEId, xx.killerEId, xx.withItem, xx.killstreak)
        })), xx.RI(zx.Yb, (xx => {
          cx.m.Ak("customKillfeed", xx, !0), (0, fx.c)().client.gameRecorder.recordCustomKillfeed(xx.killer, xx.victim, xx.withItem)
        })), xx.RI(zx.ae, (xx => {
          let {
            BP: gx,
            eP: Zx
          } = xx;
          this.setUpQueuedEntity(gx);
          const Px = px.ZH.GPx(gx);
          null !== Px && void 0 !== Px && Px.isGun() && Px.reload(Date.now(), Zx)
        })), xx.RI(zx.He, (xx => {
          let {
            dp: gx,
            Mx: Zx
          } = xx;
          const Px = Zx ? (0, Jx.e)(px, Zx) : void 0;
          cx.m.Ak("sendHitmarker", {
            dp: gx,
            screenPos: Px
          }, !0)
        })), xx.RI(zx.ed, (xx => {
          let {
            Wx: Zx,
            Ox: Px,
            Gx: Ux,
            Sx: bx,
            ux: Fx,
            ix: fx,
            mx: zx
          } = xx;
          this.setUpQueuedEntity(Zx), Zx = (0, ex.e)(Zx);
          const kx = px.ZH.QPx(Zx);
          if (kx && (kx.lastHurtTime = performance.now()), (0, yx.playRigHurt)(px, Zx, fx), cx.m.Ak("lifeformHurt", {
              eId: Zx,
              mx: zx
            }), Px) {
            const xx = (0, Jx.e)(px, Px.Mx);
            cx.m.Ak("yourAttackHit", {
              dp: bx,
              screenPos: xx,
              hitSelf: Zx === px.rM
            })
          }
          Zx === px.rM && (gx.shakePlayerCamera(Zx, Fx / 40, 200), cx.m.Ak("closeShopOnDamaged", null)), (0, Xx.c)(Zx, ex.p) && cx.m.Ak("damagedByOtherPlayer", {
            Og: null,
            direction: fx,
            ux: Fx
          }, !0);
          const sx = px.ZH.Qq(Zx);
          if (sx && (Ux || bx)) {
            const xx = [sx[0], sx[1] + 1, sx[2]];
            Ux && (0, Dx.i)(px, Dx.C, xx, 15), bx && (0, Dx.i)(px, Dx.q, xx, 10)
          }
        })), xx.RI(zx.ad, (xx => {
          let {
            gb: gx,
            Zb: Zx,
            Pb: Px
          } = xx;
          (0, Bx.e)(px).setHealthFrac((0, ex.e)(gx), Px), cx.m.Ak("lifeformHealthChanged", {
            eId: (0, ex.e)(gx),
            Zb: Zx,
            Pb: Px
          })
        })), xx.RI(zx.R, (xx => {
          let {
            Cx: gx,
            Hx: Zx
          } = xx;
          (0, fx.c)().playerAttacked(px.rM, gx, Zx)
        })), xx.RI(zx.wb, (() => {
          const xx = px.ZH.GPx(px.rM);
          null !== xx && void 0 !== xx && xx.isChargeable() && xx.finishCharging(!1, Date.now())
        })), xx.RI(zx.bc, (xx => {
          let {
            Sp: px,
            rp: gx,
            mp: Zx,
            gU: Px,
            ZU: Ux,
            PU: bx
          } = xx;
          px = (0, ex.e)(px), (0, fx.c)().client.updateEffect(px, gx, {
            displayName: Zx,
            icon: Px,
            duration: Ux,
            level: bx
          })
        })), xx.RI(zx.ee, (xx => {
          let {
            Sp: px,
            rp: gx
          } = xx;
          px = (0, ex.e)(px), (0, fx.c)().client.removeEffect(px, gx)
        })), xx.RI(zx.wf, (xx => {
          cx.m.Ak("ttbEffectMultiplier", xx)
        }))
      }
    }
    var Kx = gx(42727),
      Wx = gx(40724),
      tx = gx(3580),
      Ox = gx(41729),
      Vx = gx(39780),
      Mx = gx(39782),
      Gx = gx(40650),
      Sx = gx(40755),
      ux = gx(41735),
      ix = gx(42733);
    class rx {
      constructor(xx, px) {
        this.Va = xx, this.setUpQueuedEntity = px
      }
      register(xx) {
        const px = this.Va,
          gx = (0, fx.c)();
        xx.RI(zx.td, (xx => {
          let {
            eId: gx,
            settings: Zx
          } = xx;
          (0, Sx.e)(gx);
          for (const px in Zx)(0, Sx.b)(gx, px, Zx[px]);
          if ("canSee" in Zx && px.ZH.KZx(gx, "hidingMeshManager")) {
            const xx = px.ZH.getState(gx, "hidingMeshManager");
            xx.canSee = (0, ux.d)("canSee", Zx.canSee), xx._forceUpdate = !0
          }
        })), xx.RI(zx.K, (xx => {
          let {
            FP: gx,
            fP: Zx,
            animationScript: Px,
            zP: Ux,
            kP: bx,
            sP: Fx,
            aP: zx
          } = xx;
          gx = (0, ex.e)(gx);
          const kx = null === Px && null !== Fx ? (0, Kx.d)(Fx, zx) : Px;
          (0, fx.c)().client.gameRecorder.recordAnimateEntity(gx, Zx, kx, Ux, bx), (0, Bx.e)(px).animations.animateEntity(gx, Zx, Px, Ux, bx, Fx, zx), null !== Px || gx === px.rM && Zx === Wx.g.Emote && (0, fx.c)().client.cameraController.endTemporaryThirdPerson()
        })), xx.RI(zx.Ge, (xx => {
          (0, ix.e)(xx)
        })), xx.RI(zx.Td, (xx => {
          for (const px of xx)(0, Ox.y)(px);
          cx.m.Ak("playerCosmeticsUpdated", xx, !0)
        })), xx.RI(zx.O, (xx => {
          for (const gx of xx)(0, Gx.g)(px, gx)
        })), xx.RI(zx.ud, (xx => {
          (0, Dx.m)(px, (0, sx.r)(xx))
        })), xx.RI(zx.xd, (xx => {
          tx.f[xx.FU] ? (0, Dx.m)(px, {
            ...tx.f[xx.FU],
            pos1: xx.pos1,
            pos2: xx.pos2
          }) : console.error(`Unknown preset id: ${xx.FU}`)
        })), xx.RI(zx.Rd, (xx => {
          var px, gx;
          let {
            Bx: Zx,
            Xx: Px,
            yx: Ux,
            Dx: bx
          } = xx, {
            Qx: Fx,
            Kx: zx
          } = null !== bx && void 0 !== bx ? bx : {};
          const {
            Jx: kx
          } = null !== bx && void 0 !== bx ? bx : {};
          Fx = null !== (px = Fx) && void 0 !== px ? px : void 0, zx = null !== (gx = zx) && void 0 !== gx ? gx : void 0, "string" === typeof kx && this.setUpQueuedEntity(kx), (0, fx.c)().client.gameRecorder.recordPlaySound(Zx, Px, Ux, bx), Vx.c.play((0, Mx.g)(Zx), Px, kx, Fx, zx).rate(Ux)
        })), xx.RI(zx.Ef, (xx => {
          for (const px in xx) {
            const Zx = xx[px];
            for (const xx in Zx) gx.client.meshCreator.handleParticleSystemUpdate(px, xx, Zx[xx])
          }
        }))
      }
    }
    var mx = gx(41404),
      Ex = gx(41371);
    class jx {
      constructor(xx) {
        this.Va = xx
      }
      register(xx) {
        const px = this.Va,
          gx = (0, fx.c)();

        function Zx() {
          return px.ZH.hPx(px.rM)
        }
        xx.RI(zx.Nc, (xx => {
          let {
            xg: gx,
            pg: Zx,
            gg: Px,
            Zg: Ux,
            Pg: bx,
            Ug: Fx,
            bg: fx,
            Fg: zx,
            fg: kx
          } = xx;
          if (!px.ZH.KZx(gx, "itemState")) return void(0, mx.i)(px, gx, [bx, Fx, fx], Zx, {
            amount: Px,
            attributes: JSON.parse(Ux),
            Fg: zx,
            size: kx
          });
          const sx = px.ZH.getState(gx, "itemState");
          sx.amount = Px, sx.Fg = zx, sx.creationTime = Date.now(), (0, Ex.setServerPosition)(px.ZH.getState(gx, "smoothToServerPos"), bx, Fx, fx)
        })), xx.RI(zx.nb, (xx => {
          (0, Bx.e)(px).setCantPickUp(xx, !0), px.ZH.KZx(xx, "itemState") && (px.ZH.getState(xx, "itemState").Fg = !0)
        })), xx.RI(zx.se, (xx => {
          (0, Bx.e)(px).setCantPickUp(xx, !1), px.ZH.KZx(xx, "itemState") && (px.ZH.getState(xx, "itemState").Fg = !1)
        })), xx.RI(zx.Jd, (xx => {
          let {
            pickUpItems: px,
            pickUpAckSeq: gx
          } = xx;
          for (const {
              name: Px,
              amount: Ux,
              attributes: bx
            }
            of px) Zx().pickUpItem({
            name: Px,
            amount: Ux,
            typeObj: mx.v[Px],
            attributes: bx
          });
          (0, fx.c)().client.inventoryPrediction.serverChangeApplied(gx)
        })), xx.RI(zx._e, (xx => {
          let {
            index: gx,
            name: Zx,
            amount: Px,
            attributes: Ux,
            setSlotAckSeq: bx
          } = xx;
          const Fx = px.ZH.nPx(px.rM);
          (gx < Fx.playerInventory.numSlots || Fx.lx || Fx.inCreative) && Fx.setItemSlot(gx, Zx, Px, Ux), (0, fx.c)().client.inventoryPrediction.serverChangeApplied(bx)
        })), xx.RI(zx.Kc, (xx => {
          (0, fx.c)().client.inventoryPrediction.acknowledge(xx)
        })), xx.RI(zx.G, (xx => {
          let {
            xP: px,
            pP: gx,
            gP: Zx,
            ZP: Px
          } = xx;
          (0, fx.c)().client.itemDropPrediction.onActionItemDrops(px, gx, Zx, Px)
        })), xx.RI(zx.Ob, (xx => {
          Zx().clearInventory(), (0, fx.c)().client.inventoryPrediction.serverChangeApplied(xx)
        })), xx.RI(zx.$e, (xx => {
          cx.m.Ak("setSelectedInventorySlotI", xx, !0)
        })), xx.RI(zx.Fb, (xx => {
          let {
            Fp: gx,
            fp: Zx,
            zp: Px,
            kp: Ux,
            sp: bx,
            ap: Fx,
            wp: zx,
            Np: kx
          } = xx;
          const sx = px.ZH.nPx(px.rM);
          if (Fx) {
            const {
              Nx: xx,
              hx: px
            } = kx;
            return (0, fx.c)().client.inventoryPrediction.mgx(px, (() => {
              sx.chestRefreshed(Zx, Px, Ux, zx, xx)
            })) && cx.m.Ak("chestToggleFromServer", !1, !0), void cx.m.Ak("chestRefreshedFromServer")
          }(gx || sx.lx) && (gx ? (sx.chestOpened(Zx, Px, Ux, bx, zx), null !== bx && (0, fx.c)().client.ironChestPasskeyCache.onChestOpened(Ux, bx)) : sx.chestClosed(), cx.m.Ak("chestToggleFromServer", gx, !0))
        })), xx.RI(zx.$b, (xx => {
          let {
            craftingRecipeItemName: Zx,
            recipesForItem: Px
          } = xx;
          Zx ? gx.craftingManager.editRecipesForPlayer(px.rM, Zx, Px) : gx.craftingManager.resetAllPlayerRecipes(px.rM), cx.m.Ak("craftingRecipesEdited", {
            itemName: Zx,
            recipesForItem: Px
          })
        })), xx.RI(zx.ie, (xx => {
          let {
            KP: px,
            WP: gx,
            tP: Px
          } = xx;
          Zx().removeItemName(px, gx), (0, fx.c)().client.inventoryPrediction.serverChangeApplied(Px)
        })), xx.RI(zx.ge, (xx => {
          let {
            OP: Zx
          } = xx;
          gx.craftingManager.removeRecipes(px.rM, Zx), cx.m.Ak("craftingRecipesEdited", {
            itemName: Zx,
            recipesForItem: []
          })
        }))
      }
    }
    var Rx = gx(8539),
      Ax = gx(41220),
      xp = gx(505),
      pp = gx.n(xp),
      gp = gx(6084),
      Zp = gx(41299),
      Pp = gx(41889),
      Up = gx(41212);
    class bp {
      constructor(xx, px) {
        this.Va = xx, this.setUpQueuedEntity = px
      }
      register(xx) {
        const px = this.Va,
          gx = (0, fx.c)();
        xx.RI(zx.qf, (xx => {
          let {
            Ep: gx,
            jp: Px,
            Rp: Ux,
            Ap: bx
          } = xx;
          const Fx = [Px, Ux, bx];
          px.ZH.setPosition(px.rM, Fx), (0, Zx.sendColyMessage)(zx.Sg, {
            jk: gx,
            Rk: gp.e
          }), cx.m.Ak("localPlayerTeleported", {
            pos: Fx,
            isCorrection: !1
          })
        })), xx.RI(zx.Fd, (xx => {
          let {
            LP: px,
            TP: gx,
            CP: Zx,
            HP: Px
          } = xx;
          this.setUpQueuedEntity(px);
          const Ux = [gx, Zx, Px];
          cx.m.Ak(`otherPlayerTeleported|${px}`, {
            pos: Ux
          })
        })), xx.RI(zx.Vd, (xx => {
          let {
            DZ: gx,
            JZ: Px,
            QZ: Ux,
            KZ: bx,
            WZ: Fx,
            tZ: fx,
            OZ: kx,
            MZ: sx,
            VZ: ax,
            uZ: wx
          } = xx;
          const Nx = [Px, Ux, bx];
          px.ZH.setPosition(px.rM, Nx);
          const lx = px.ZH.pPx(px.rM),
            Ix = px.ZH.k_(px.rM);
          pp().set(Ix.O4, 0, 0, 0), pp().set(Ix.N7, 0, 0, 0), pp().set(Ix.TI, Fx, fx, kx), Ix.I3(), lx._flying = null !== wx, wx ? (lx.flyAccel.iZ = wx.iZ, lx.flyAccel.rZ = wx.rZ) : lx.flyAccel.reset(), sx && lx.movementType === Rx.q.GLIDING && (lx.GZ = sx.GZ, pp().copy(lx.SZ, sx.SZ)), (0, Zx.sendColyMessage)(zx.Sg, {
            jk: gx,
            Rk: gp.e
          }), cx.m.Ak("localPlayerTeleported", {
            pos: Nx,
            isCorrection: !0
          })
        })), xx.RI(zx.bf, (xx => {
          let {
            vehicleEId: px,
            overrides: gx
          } = xx;
          (0, fx.c)().applyRiddenVehicleSettingOverrides(px, gx)
        })), xx.RI(zx.Ff, (xx => {
          let {
            Vp: gx,
            Mp: Zx,
            Gp: Px
          } = xx;
          const Ux = px.ZH.pPx(px.rM).physicsState.type === Rx.s.SLEEPING && gx === Rx.s.DEFAULT;
          (0, fx.c)().updatePositionAndPhysics(px.rM, {
            type: gx,
            tier: Zx
          }, !0, Px), Ux && (0, fx.c)().updateHeldVehicleStatus(void 0, !0)
        })), xx.RI(zx.tb, (xx => {
          let {
            UU: gx,
            bU: Zx
          } = xx;
          px.ZH.YPx(px.rM).setPose(gx, Zx)
        })), xx.RI(zx.Ne, (xx => {
          const {
            Ps: gx,
            APx: Zx
          } = (0, Ax.d)([xx[0], xx[1], xx[2]]);
          Up.d.setLookDirection(px, gx, Zx), (0, Zp.w)(gx, Zx);
          const Px = px.ZH.YPx(px.rM);
          Px && (Px.heading = gx)
        })), xx.RI(zx.Re, (xx => {
          gx.client.cameraController.setCameraZoom(xx)
        })), xx.RI(zx.gf, (xx => {
          let {
            xU: Zx,
            pU: Px
          } = xx;
          gx.shakePlayerCamera(px.rM, Zx, Px)
        })), xx.RI(zx.Tc, (xx => {
          px.ZH.YPx(px.rM).jumpMultiplier.setMultiplierType("jumpEffectAmount", xx)
        })), (0, Zx.onGameResetOnce)((() => {
          px.ZH.YPx(px.rM).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), xx.RI(zx.M, (xx => {
          px.ZH.k_(px.rM).applyImpulse(xx)
        })), xx.RI(zx.df, (xx => {
          const gx = px.ZH.k_(px.rM);
          pp().set(gx.O4, 0, 0, 0), pp().set(gx.N7, 0, 0, 0), pp().copy(gx.TI, xx), gx.I3()
        })), (0, Zx.onGameResetOnce)((() => {
          (0, Pp.setFloatingYValue)(px.ZH.getState(px.rM, "physics"), px.ZH.hxx(px.rM), null)
        })), xx.RI(zx.fc, (xx => {
          let {
            PP: gx,
            UP: Zx,
            bP: Px
          } = xx;
          const Ux = (0, ex.e)(gx);
          if (Ux === px.rM) {
            const xx = px.ZH.hxx(px.rM).position;
            Px ??= Math.floor(xx[1]) - 1, (0, Pp.setFloatingYValue)(px.ZH.getState(px.rM, "physics"), px.ZH.hxx(px.rM), Zx ? Px : null)
          }(0, Bx.e)(px).setFloating(Ux, Zx, Px);
          const bx = px.ZH.getState(Ux, "floating");
          bx && (bx.isFloating = Zx, bx.bP = Zx ? Px : null)
        }))
      }
    }

    function Fp(xx, px, gx, Zx, Px) {
      let Ux = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!xx.ZH.qPx(xx.rM)) return console.log("Got resync inven but don't have inven component"), void px.acknowledge(Zx);
      Ux && console.error("Had to sync inven"), px.mgx(Zx, Px) && gx.Ak("chestToggleFromServer", !1, !0), gx.Ak("syncedInvenFromServer")
    }
    var fp = gx(42750),
      zp = gx(11312),
      kp = gx(42753),
      sp = gx(2439);
    var ap = gx(6071);

    function wp(xx) {
      const px = xx.ys;
      let gx = 0,
        Px = -1,
        bx = -1 / 0,
        Fx = null,
        fx = !0;
      const kx = () => {
        if (++gx % 10 !== 0) return;
        const kx = (0, Zx.getLastReceivedPacketId)();
        if (kx <= Px) return;
        const [sx, ax, wx] = xx.ZH.Qq(xx.rM), Nx = ! function(xx) {
          var px;
          let gx = null === (px = xx.ZH.ZUx(xx.rM)) || void 0 === px ? void 0 : px.CN;
          if (void 0 === gx) return !1;
          const Zx = new Set;
          for (; void 0 !== gx && !Zx.has(gx);) {
            var Px;
            Zx.add(gx);
            const px = xx.ZH.getState(gx, "smoothToServerPos"),
              Ux = Array.isArray(px) ? null : null === px || void 0 === px ? void 0 : px.serverPosition;
            if (Ux) {
              const px = xx.ZH.Qq(gx);
              if (Math.abs(px[0] - Ux[0]) > 10 || Math.abs(px[1] - Ux[1]) > 10 || Math.abs(px[2] - Ux[2]) > 10) return !0
            }
            gx = null === (Px = xx.ZH.ZUx(gx)) || void 0 === Px ? void 0 : Px.CN
          }
          return !1
        }(xx) && function(xx, px, gx, Zx) {
          const Px = Ux.f.Is;
          for (let Ux = 0; Ux < xx.length; Ux++) {
            const bx = xx[Ux];
            if (!(0, ap.k)(px, gx, Zx, bx[0] * Px, bx[1] * Px, bx[2] * Px)) return !1
          }
          return !0
        }(px.zI.Us, sx, ax, wx), lx = null === Fx || Math.abs(sx - Fx[0]) > 8 || Math.abs(ax - Fx[1]) > 8 || Math.abs(wx - Fx[2]) > 8, Ix = !fx || lx || performance.now() - bx >= 1e4;
        fx = Nx, Nx && Ix && (Px = kx, bx = performance.now(), Fx = [sx, ax, wx], (0, Zx.sendColyMessage)(zx.Ag, {
          Uk: kx
        }))
      };
      return xx.on("Hs", kx), () => {
        xx.off("Hs", kx)
      }
    }
    var Np = gx(42759),
      lp = gx(1844),
      Ip = gx(4845),
      cp = gx(2268),
      vp = gx(5011),
      dp = gx(6805);
    class Yp {
      constructor(xx, px, gx) {
        this.Va = xx, this.gameNameWithVariation = px, this.connectionResume = gx, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        dp.e.reset(), (0, fp.c)()
      }
      startChunkReports() {
        const xx = function(xx) {
            let px = null,
              gx = -1 / 0,
              Px = null;
            const Ux = () => {
                Px = null;
                const Ux = Math.ceil(xx.sK[0]),
                  bx = Math.ceil(xx.sK[1]);
                px && px[0] === Ux && px[1] === bx || (px = [Ux, bx], gx = performance.now(), (0, Zx.sendColyMessage)(zx.yg, {
                  Ok: Ux,
                  Vk: bx
                }))
              },
              bx = () => {
                null === Px && (Px = setTimeout(Ux, Math.max(0, gx + 250 - performance.now())))
              };
            return Ux(), xx.on("addRemoveDistanceChanged", bx), () => {
              xx.off("addRemoveDistanceChanged", bx), null !== Px && (clearTimeout(Px), Px = null)
            }
          }(this.Va.ys),
          px = wp(this.Va);
        this.stopChunkReports = () => {
          xx(), px()
        }
      }
      restartChunkStreaming() {
        (0, Zp.l)(this.Va, (0, fx.c)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - Np.e)), this.startChunkReports()
      }
      register(xx) {
        const px = this.Va,
          gx = (0, fx.c)();
        xx.RI(zx.rd, (xx => {
          vx.d.applyNewClientOptions(xx)
        })), xx.RI(zx.Nd, (xx => {
          Ip.c.onReceiveColyseusPing(xx)
        })), xx.RI(zx.Te, (xx => {
          let {
            key: px,
            value: gx
          } = xx;
          (0, dx.setCookie)(this.gameNameWithVariation, px, gx)
        })), xx.RI(zx.Xe, (xx => {
          cx.m.Ak("setDiscordReportKey", xx)
        })), (0, Zx.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), xx.RI(zx.Cc, (Px => {
          const {
            uU: Ux,
            iU: bx
          } = Px;
          if ((0, Zx.setAdjustment)(bx), this.connectionResume.onInitialInfo(Px.rU, Px.mU), Zx.offlineInputReplay.pT(Px.EU), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Ux);
            try {
              null === Px.jU && (0, fx.c)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), Cx(px.ys), vx.d.apply({
                shopInfo: null,
                _shopVersion: sp.e
              });
              const gx = px.ZH.nPx(px.rM);
              gx.lx && (gx.chestClosed(), cx.m.Ak("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), cx.m.Ak("initInfoReceived", xx)
            } finally {
              const xx = null === Px.jU ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = xx, this.connectionResume.onResumeInitialInfo(Px.jU, (() => {
                xx.endSeq = (0, fx.c)().client.inventoryPrediction.lastActionSeq
              })), null === xx && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Ux), cx.m.Ak("sessionReplayJoinTicket", Px.pb), cp.c.markAdmitted(), (0, Zp.m)(px), cx.m.Ak("loadingScreenState", "loadingPage:loadingWorld"), px.pM = Ux, px.ZH.KZx(px.rM, px.ZH.names.entityName) && px.ZH.mG(px.rM, px.ZH.names.entityName), (0, fx.c)().setEntityName(px.pM, (0, fx.c)().getRawEntityName(px.rM)), px.gc[px.pM] = {}, px.ZH.iG(px.rM, px.ZH.names.entityName), cx.m.Ak("initInfoReceived", xx), this.startChunkReports(), gx.client.onServerConnectionFinalised()
        })), xx.RI(zx.Fe, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const xx = this.replayResume;
            if (this.replayResume = null, !xx) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: gx
            } = (0, fx.c)().client, {
              sync: Px
            } = xx, Ux = new Set(Zx.offlineInputReplay.takeDroppedActions());
            if (Px) {
              var bx;
              const Zx = null !== (bx = xx.endSeq) && void 0 !== bx ? bx : gx.lastActionSeq;
              gx.forget((xx => xx > Px.hx && xx <= Zx || Ux.has(xx))), Fp(px, gx, cx.m, Px.hx, Px.load)
            } else gx.dropPending(), gx.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), xx.RI(zx.lf, (xx => {
          let {
            wx: gx,
            qx: Zx,
            hx: Px
          } = xx;
          const {
            inventoryPrediction: Ux
          } = (0, fx.c)().client, bx = () => {
            px.ZH.nPx(px.rM).loadFromString(gx)
          };
          this.replayResume && (this.replayResume.sync = {
            hx: Px,
            load: bx
          }), Fp(px, Ux, cx.m, Px, bx, Zx)
        })), xx.RI(zx._d, (xx => {
          let {
            type: px,
            location1: gx,
            location2: Zx,
            location3: Px,
            score: Ux
          } = xx;
          (0, vp.logProgressionEvent)({
            type: px,
            location1: gx,
            location2: Zx,
            location3: Px,
            score: Ux
          })
        })), xx.RI(zx.Ee, (xx => {
          let {
            type: px,
            resourceType: gx,
            amount: Zx,
            category: Px,
            itemName: Ux
          } = xx;
          (0, vp.logResourceEvent)({
            type: px,
            resourceType: gx,
            amount: Zx,
            category: Px,
            itemName: Ux
          })
        })), xx.RI(zx.$c, (xx => {
          let {
            leaveEventType: px,
            category: gx,
            subCategory: Zx,
            value: Px
          } = xx;
          (0, vp.updateLeaveValue)({
            leaveEventType: px,
            category: gx,
            subCategory: Zx,
            value: Px
          })
        })), xx.RI(zx.Xb, (xx => {
          let {
            cat1: px,
            cat2: gx,
            cat3: Zx,
            value: Px
          } = xx;
          (0, vp.logCustomAnalyticsEvent)({
            cat1: px,
            cat2: gx,
            cat3: Zx,
            value: Px
          })
        })), xx.RI(zx.Xc, (xx => {
          (0, fx.c)().client.leaveGameUnwanted({
            reason: (0, zp.e)(xx),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, lp.navigatePreserveSearch)("/")
        })), xx.RI(zx.Ke, (xx => {
          cx.m.Ak("serverUpdating", Date.now() + xx, !0)
        })), xx.RI(zx.nd, kp.d), xx.RI(zx.gd, (xx => {
          console.error(`[logErrorToConsole]: ${xx}`)
        }))
      }
    }
    var qp = gx(42768),
      hp = gx(42776),
      np = gx(775),
      op = gx(40366),
      Lp = gx(3868),
      Tp = gx(5693);
    class Cp {
      constructor(xx, px) {
        this.Va = xx, this.clientApi = px
      }
      register(xx) {
        const px = this.Va,
          gx = (0, fx.c)();
        xx.RI(zx.Bb, (xx => {
          let {
            chatMsgId: px,
            worldCodeLineId: gx,
            content: Zx,
            chatterEId: Px,
            chatterObjectsToReplay: Ux
          } = xx;
          cx.m.Ak("chat", {
            serverChatMsgId: px,
            worldCodeLineId: gx,
            content: Zx,
            chatterEId: Px,
            chatterObjectsToReplay: Ux
          }, !0)
        })), xx.RI(zx.xb, (xx => {
          let {
            chatMsgId: px
          } = xx;
          cx.m.Ak("chatRemoved", px, !0)
        })), xx.RI(zx.tf, (xx => {
          cx.m.Ak("TopRightHelper", xx, !0)
        })), xx.RI(zx.pf, (xx => {
          (0, qp.c)(xx)
        })), xx.RI(zx.Yc, (xx => {
          let {
            category: px,
            timeframe: gx,
            data: Zx
          } = xx;
          cx.m.Ak("leaderboardResponse", {
            category: px,
            timeframe: gx,
            data: Zx
          })
        })), xx.RI(zx.if, (() => {
          cx.m.Ak("showShopTutorial", null, !0)
        })), xx.RI(zx.Zd, (xx => {
          cx.m.Ak("progressBarUpdate", xx, !0)
        })), xx.RI(zx.Gc, (xx => {
          cx.m.Ak("middleScreenBarInitiate", {
            duration: xx.XP,
            yP: xx.yP,
            horizBarRemOffset: xx.DP
          }, !0)
        })), xx.RI(zx.ke, (() => {
          cx.m.Ak("middleScreenBarRemove", !0)
        })), xx.RI(zx.Ve, (xx => {
          let {
            id: px,
            position: gx,
            style: Zx,
            xp: Px,
            Pp: Ux
          } = xx;
          cx.m.Ak("setDirectionArrow", {
            id: px,
            position: gx,
            style: Zx,
            text: (0, zx.w)(Px),
            Pp: Ux
          }, !0)
        })), xx.RI(zx.Nb, (xx => {
          let {
            id: px
          } = xx;
          cx.m.Ak("clearDirectionArrow", {
            id: px
          }, !0)
        })), xx.RI(zx.Vb, (xx => {
          (0, Tp.onCosmeticPackGranted)(xx)
        })), xx.RI(zx.Bd, (xx => {
          let {
            id: px,
            zg: gx
          } = xx;
          const {
            type: Px,
            params: Ux
          } = (0, hp.d)(gx), bx = {
            ...Ux
          };
          for (const Zx of hp.b) Zx in bx && bx[Zx] && (bx[Zx] = (0, zx.w)(bx[Zx]));
          dp.e.queueQTE(px, Px, bx).getResult().then((xx => {
            "boolean" === typeof xx && (0, Zx.sendColyMessage)(zx.wi, {
              qteId: px,
              qteResponse: xx
            })
          }))
        })), xx.RI(zx.me, (xx => {
          dp.e.cancelQTE(xx)
        })), (0, Zx.onGameResetOnce)((() => {
          dp.e.reset()
        })), xx.RI(zx.Cd, (xx => {
          let {
            id: px,
            clientParameters: gx
          } = xx;
          (0, fp.g)(px, gx)
        })), xx.RI(zx.pe, (xx => {
          (0, fp.i)(xx)
        })), xx.RI(zx.yf, (xx => {
          let {
            text: px,
            id: gx,
            destructive: Px
          } = xx;
          (0, fp.j)(gx, px, Px, (xx => {
            (0, Zx.sendColyMessage)(zx.Tj, {
              Ab: gx,
              xF: xx,
              pF: 5
            })
          }))
        })), xx.RI(zx.Hd, (xx => {
          let {
            info: px
          } = xx;
          cx.m.Ak("overShopInfo", px, !0)
        })), xx.RI(zx.oc, (xx => {
          let {
            GU: gx,
            SU: Zx
          } = xx;
          this.clientApi.openShop(px.rM, gx, Zx)
        })), xx.RI(zx.kc, (xx => {
          let {
            jZ: px,
            RZ: gx,
            AZ: Zx
          } = xx;
          cx.m.Ak("flyingMiddleMessage", {
            content: (0, zx.w)(px),
            RZ: gx,
            AZ: Zx
          }, !0)
        })), xx.RI(zx.Lf, (xx => {
          const px = xx === np.f ? null : {
            message: `Currently loaded as variation: ${xx}`,
            type: "Warning"
          };
          cx.m.Ak("showPermanentBottomMessage", px, !0)
        })), xx.RI(zx.rc, (xx => {
          let {
            messageType: px,
            data: Zx
          } = xx;
          (0, op.g)(px) ? (0, op.c)(px, Zx) : ("freeCamPerms" === px && gx.client.freeCameraController.setPerms(Zx.key, Zx.value), gx.client.triggerGameCallback("onReceivedMessageFromServer", px, Zx))
        })), xx.RI(zx.Qb, Lp.o)
      }
    }
    class Hp {
      constructor(xx, px, gx, Zx) {
        this.gameNameWithVariation = xx, this.Va = gx, this.connectionResume = Zx, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new qx.b(px, this.Va)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, Zx.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      uax(xx) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new qx.b(xx, this.Va), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(xx, px) {
        const gx = this.Va,
          Zx = xx => {
            this.stateReplicationHandler.setUpIfQueued(xx)
          };
        new Yp(gx, this.gameNameWithVariation, this.connectionResume).register(xx), new Hx(gx).register(xx), new jx(gx).register(xx), new Qx(gx, Zx).register(xx), new rx(gx, Zx).register(xx), new Cp(gx, px).register(xx), new bp(gx, Zx).register(xx)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var Bp = gx(42780),
      ep = gx(42787),
      Xp = gx(1061),
      yp = gx(2215);
    class Dp {
      constructor(xx, px, gx, Zx) {
        this.msgHandler = gx, this.listener = Zx, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new Bp.c({
          reconnect: xx,
          isLive: () => Zx.isLive(),
          onReconnected: xx => {
            this.resumeOnRoom(xx)
          },
          onGaveUp: (xx, px) => {
            Zx.onGaveUp(xx, px)
          },
          freeze: px,
          releaseSeat: px => {
            xx(px).then((xx => {
              xx.leave(!0)
            }), (xx => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", xx)
            }))
          }
        })
      }
      onInitialInfo(xx, px) {
        this.session.onInitialInfo(xx, px)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(xx, px) {
        if (this.session.onResuming(), null === xx) {
          try {
            (0, fx.c)().client.itemDropPrediction.reset()
          } catch (gx) {
            console.error("Error dropping the item drop predictions on resuming", gx)
          }
          return Zx.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, fx.c)().client.itemDropPrediction.onResumeReplayOffered(), Zx.offlineInputReplay.replayFrom(xx.AU, px)
      }
      onResumed(xx) {
        this.setSuspended(!1), (0, Zx.resendBeacons)();
        try {
          xx()
        } catch (px) {
          console.error("Error completing the resume", px)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(xx) {
        const px = (0, Xp.onVisitSessionGameServerConnected)((() => xx.connection.isOpen));
        xx.Aq(px);
        const gx = new ep.d((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(xx, "silent"), xx.leave(!1))
        }));
        xx.onStateChange((() => {
          gx.heard()
        }));
        const Zx = px => {
          px.persisted || xx.leave(!0)
        };
        window.addEventListener("pagehide", Zx), xx.Aq(((px, gx) => {
          if (xx === this.attachedRoom && this.listener.isLive()) return (0, Ux.i)(px) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${px}, reconnecting`), this.listener.onDropped(px, gx), void this.onConnectionDropped(xx, String(px))) : void this.listener.onRoomLeft(px, gx)
        })), this.attachedRoom = xx, this.detachRoomListeners = () => {
          px(), gx.dispose(), window.removeEventListener("pagehide", Zx)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(xx) {
        xx !== this.suspended && (this.suspended = xx, (0, Zx.setConnectionSuspended)(xx), (0, fx.c)().client.itemDropPrediction.setSuspended(xx))
      }
      detachRoom() {
        var xx;
        null === (xx = this.detachRoomListeners) || void 0 === xx || xx.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(xx, px) {
        (0, yp.reportClientError)("disconnect", "Left room", px), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), Zx.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(xx.reconnectionToken)
      }
      resumeOnRoom(xx) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), xx.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, ix.n)(), Zx.offlineInputReplay.onConnectionReplaced(), this.msgHandler.uax(xx), this.listener.onReconnected(xx), this.attachRoom(xx)
      }
    }
    var Jp = gx(3085),
      Qp = gx(3093),
      Kp = gx(1626),
      Wp = gx(1547),
      tp = gx(6360),
      Op = gx(5206),
      Vp = gx(1551),
      Mp = gx(41325),
      Gp = gx(42793),
      Sp = gx(11321),
      ip = gx(42797),
      rp = gx(1455),
      mp = gx(8568),
      Ep = gx(39569),
      jp = gx(2126),
      Rp = gx(4850),
      Ap = gx(1632),
      xg = gx(1834);

    function pg(xx) {
      var px, gx;
      if ("object" !== typeof xx || null === xx) return {
        errType: typeof xx
      };
      const Zx = xx;
      return {
        errType: null !== (px = null === (gx = xx.constructor) || void 0 === gx ? void 0 : gx.name) && void 0 !== px ? px : "",
        errName: "string" === typeof Zx.name ? Zx.name : "",
        eventType: "string" === typeof Zx.type ? Zx.type : "",
        errStack: "string" === typeof Zx.stack ? Zx.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function gg(xx) {
      if ("undefined" !== typeof ProgressEvent && xx instanceof ProgressEvent) return !0;
      if (!(xx instanceof Error)) return !1;
      const px = xx.code;
      return "ServerError" === xx.name && void 0 === px || "AbortError" === xx.name || "seat reservation expired." === xx.message || "early_leave" === xx.message
    }(0, lx.i)((xx => {
      (0, yp.reportClientError)("wasm_net", xx)
    }));
    let Zg = !0;

    function Pg() {
      Zg = !1
    }
    class Ug {
      constructor(xx) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Va = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = xx.gameNameWithVariation, this.lobbyName = xx.lobbyName, this.colyClient = xx.colyClient, this.userContext = xx.userContext
      }
      async connectToServer(xx, px, gx) {
        vx.d.reset(), xx.gc = {
          [xx.rM]: {}
        }, xx.pM = void 0, (0, ix.n)(), (0, fx.c)().removeAllEntityNames(), (0, fx.c)().setEntityName(xx.rM, this.userContext.getPlayerName()), (0, Kp.p)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, jp.h)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const bx = performance.now();
        gx.aborted || (0, Wp.A)("wasm_core_ready", bx);
        const Fx = (0, ip.f)(this.userContext, (() => {
          const {
            roomName: Zx,
            joinOptions: Px
          } = (0, Yx.f)(this.userContext, this.gameNameWithVariation, this.lobbyName, px, (xx => Op.c.isUsingCustomGameTexturePack(xx)));
          return Px.joinAdHold = this.joinAdHold, Px.renderBackend = (0, Rp.c)(xx.Ts), (0, Ap.n)((() => (0, Rp.c)(xx.Ts))), (0, Gp.g)((() => this.colyClient.joinOrCreateUntil(gx, Zx, Px)), gx)
        }));
        return cx.m.Ak("loadingScreenState", "loadingPage:joiningLobby"), await Fx.then((px => {
          if (this.joinedAt = performance.now(), (0, Wp.A)("wasm_joined", this.joinedAt), this.Va = xx, this.joinAdHold) {
            const xx = (0, jp.r)((() => {
              px.send(Px.d), (0, Wp.r)(), cp.c.markJoinAdEnded()
            }));
            px.Aq(xx), (0, Zx.onGameResetOnce)(xx)
          }
          const gx = new Ix(px);
          this.connectionResume = new Dp((xx => this.colyClient.reconnect(xx)), (px => {
            xx.bK(px)
          }), gx, {
            isLive: () => (0, fx.c)().client.getMsgHandler() === gx,
            onDropped: (xx, px) => {
              (0, Qp.k)(xx) || this.logUnrecognisedConnectionLoss(xx, void 0, {
                site: "drop",
                closeReason: null !== px && void 0 !== px ? px : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (xx, px) => {
              this.onRoomLeft(xx, px)
            },
            onReconnected: xx => {
              this.incomingMsgInitialisor.uax(xx), this.checkSendPath = (0, Mp.f)(gx, xx, lx.m)
            },
            onGaveUp: (xx, px) => {
              this.onResumeGaveUp(xx, px)
            }
          }), this.connectionResume.attachRoom(px), (0, Zx.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Ux = gx.send,
            bx = gx.RI,
            Fx = gx.qUx.send,
            zx = gx.qUx.RI,
            kx = gx.Gax;
          this.checkSendPath = (0, Mp.f)(gx, px, lx.m);
          const sx = setInterval((() => {
            Ux === gx.send && bx === gx.RI && Fx === gx.qUx.send && zx === gx.qUx.RI && kx === gx.Gax || Pg(), this.checkSendPath()
          }), 1e4);
          return (0, Zx.onGameResetOnce)((() => {
            clearInterval(sx)
          })), {
            success: !0,
            successDetails: gx
          }
        })).catch((px => {
          if (gx.aborted && px === (0, rp.d)(gx)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (px instanceof mp.f) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: px.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, Ep.e)(px, px.leg)
            }
          };
          xx.Dl(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${px.code}\n`, px);
          const Zx = px.code;
          return Zx !== Ux.d.serverUpdating.code || (0, Kp.h)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(Zx, px.message, {
                site: "join",
                sinceJoinStart: (0, Qp.e)(performance.now() - bx),
                ...pg(px)
              }, gg(px)),
              rematch: (0, Gp.c)(px),
              gameRefused: (0, Sp.e)(px),
              joinFailure: (0, Ep.e)(px, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Ux.d.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(xx, px, gx) {
        cx.m.Ak("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new Hp(this.gameNameWithVariation, px.qUx, xx, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const Px = px.jax();
        this.incomingMsgInitialisor.setupOnMessageListeners(Px, gx), (0, Zx.onConnectionToServerReady)(Px, px), this.joinAdHold && cp.c.markAdmissionAwaited(), Px.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(xx, px) {
        (0, Vp.Jl)(new Error("Reconnect failed"), {
          ...(0, Jp.t)(px),
          game: this.gameNameWithVariation
        }), (0, yp.reportClientError)("disconnect", "Reconnect failed", px.reason), (0, fx.c)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !xx,
          canPlayAgain: xx,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, lp.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, Qp.e)(performance.now() - this.joinedAt)
      }
      onRoomLeft(xx, px) {
        var gx;
        if (xx === Ux.d.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${xx}`), xx === Ux.d.serverUpdating.code && !(0, Kp.h)()) return (0, yp.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, fx.c)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Va.Dl(`Kicked from server with code ${xx}`, new Error);
        const Zx = Object.keys(Ux.d).find((px => Ux.d[px].code === xx));
        (0, yp.reportClientError)("disconnect", "Left room", null !== Zx && void 0 !== Zx ? Zx : String(xx)), xg.e.leftGame(this.gameNameWithVariation, xx);
        const Px = this.onConnectionToServerLost(xx, void 0, {
          site: "leave",
          closeReason: null !== px && void 0 !== px ? px : "",
          sinceJoined: this.sinceJoined()
        });
        (0, fx.c)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${Px.reason}`,
          canReconnect: Px.canReconnect,
          requiresRefresh: Px.requiresRefresh,
          automaticallyReconnect: null !== (gx = Px.automaticallyReconnect) && void 0 !== gx && gx,
          leaveCode: xx
        }), (0, lp.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, tp.B)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, lp.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(xx, px, gx) {
        var Zx;
        let Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (Zx = px) && void 0 !== Zx && Zx.endsWith(Ux.l) && (this.userContext.invalidateTrafficCode(), px = px.replace(Ux.l, "")), xx === Ux.d.outdatedVersion.code) return console.error("Outdated client with version ", bx.e, ", refreshing page"), (0, dx.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (xx === Ux.d.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, dx.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const bx in Ux.d) {
          const {
            code: gx,
            text: Zx,
            canReconnect: Px
          } = Ux.d[bx];
          if (gx === xx) {
            console.log("matched known error", xx, "leaving game");
            return {
              reason: "" !== Zx ? Zx : px || `Code: ${xx}`,
              requiresRefresh: !1,
              canReconnect: Px,
              automaticallyReconnect: (0, Jp.p)(gx)
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, Qp.h)(xx) || Px ? console.warn("Connection lost", xx, px) : this.logUnrecognisedConnectionLoss(xx, px, gx), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${xx}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: Px ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(xx, px, gx) {
        (0, Vp.Jl)(new Error("Unrecognised connection loss"), {
          code: String(xx),
          cause: null !== px && void 0 !== px ? px : "",
          ...gx,
          game: this.gameNameWithVariation,
          ...(0, Qp.l)()
        })
      }
    }
  },
  42713: (xx, px, gx) => {
    gx.d(px, {
      b: () => rg,
      e: () => xZ
    });
    var Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx, vx, dx, Yx, qx, hx, nx, ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx, Qx, Kx, Wx, tx, Ox, Vx, Mx, Gx, Sx, ux, ix, rx, mx, Ex, jx, Rx, Ax, xp, pp, gp, Zp, Pp, Up, bp, Fp, fp, zp, kp, sp, ap, wp, Np, lp, Ip, cp, vp, dp, Yp, qp, hp, np, op, Lp, Tp, Cp, Hp, Bp, ep, Xp, yp, Dp, Jp, Qp, Kp, Wp, tp, Op, Vp, Mp, Gp, Sp, ip, rp, mp, Ep, jp, Rp, Ap = gx(32),
      xg = gx(40730),
      pg = gx(42719),
      gg = gx(42723),
      Zg = gx(11549),
      Pg = gx(748),
      Ug = gx(742),
      bg = gx(39840);
    let Fg = (Zx = (0, Zg.type)("number"), Px = (0, Zg.type)("number"), Ux = (0, Zg.type)("number"), bx = (0, Zg.type)("number"), Fx = (0, Zg.type)("number"), fx = (0, Zg.type)("number"), zx = (0, Zg.type)("string"), kx = class extends Zg.Schema {
        constructor() {
          super(...arguments), (0, pg.b)(this, "id", sx, this), (0, pg.b)(this, "amount", ax, this), (0, pg.b)(this, "x", wx, this), (0, pg.b)(this, "y", Nx, this), (0, pg.b)(this, "z", lx, this), (0, pg.b)(this, "size", Ix, this), (0, pg.b)(this, "attributes", cx, this)
        }
      }, sx = (0, gg.b)(kx.prototype, "id", [Zx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ax = (0, gg.b)(kx.prototype, "amount", [Px], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), wx = (0, gg.b)(kx.prototype, "x", [Ux], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Nx = (0, gg.b)(kx.prototype, "y", [bx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), lx = (0, gg.b)(kx.prototype, "z", [Fx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ix = (0, gg.b)(kx.prototype, "size", [fx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), cx = (0, gg.b)(kx.prototype, "attributes", [zx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), kx),
      fg = (vx = (0, Zg.type)("string"), dx = (0, Zg.type)("string"), Yx = class extends Zg.Schema {
        constructor() {
          super(...arguments), (0, pg.b)(this, "itemName", qx, this), (0, pg.b)(this, "enchantmentTier", hx, this)
        }
      }, qx = (0, gg.b)(Yx.prototype, "itemName", [vx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), hx = (0, gg.b)(Yx.prototype, "enchantmentTier", [dx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Yx),
      zg = (nx = (0, Zg.type)("string"), ox = (0, Zg.type)("string"), Lx = (0, Zg.type)("number"), Tx = (0, Zg.type)("number"), Cx = (0, Zg.type)("number"), Hx = (0, Zg.type)("float32"), Bx = (0, Zg.type)("float32"), ex = (0, Zg.type)("float32"), Xx = (0, Zg.type)("string"), yx = (0, Zg.type)(["number"]), Dx = (0, Zg.type)("boolean"), Jx = class extends Zg.Schema {
        constructor() {
          super(...arguments), (0, pg.b)(this, "type", Qx, this), (0, pg.b)(this, "name", Kx, this), (0, pg.b)(this, "x", Wx, this), (0, pg.b)(this, "y", tx, this), (0, pg.b)(this, "z", Ox, this), (0, pg.b)(this, "xRotation", Vx, this), (0, pg.b)(this, "yRotation", Mx, this), (0, pg.b)(this, "zRotation", Gx, this), (0, pg.b)(this, "followingEId", Sx, this), (0, pg.b)(this, "followingOffset", ux, this), (0, pg.b)(this, "shouldMatchFollowingEntityRotation", ix, this)
        }
      }, Qx = (0, gg.b)(Jx.prototype, "type", [nx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Kx = (0, gg.b)(Jx.prototype, "name", [ox], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Wx = (0, gg.b)(Jx.prototype, "x", [Lx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), tx = (0, gg.b)(Jx.prototype, "y", [Tx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ox = (0, gg.b)(Jx.prototype, "z", [Cx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Vx = (0, gg.b)(Jx.prototype, "xRotation", [Hx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Mx = (0, gg.b)(Jx.prototype, "yRotation", [Bx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Gx = (0, gg.b)(Jx.prototype, "zRotation", [ex], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Sx = (0, gg.b)(Jx.prototype, "followingEId", [Xx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ux = (0, gg.b)(Jx.prototype, "followingOffset", [yx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Zg.ArraySchema(0, 0, 0)
        }
      }), ix = (0, gg.b)(Jx.prototype, "shouldMatchFollowingEntityRotation", [Dx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Jx),
      kg = (rx = (0, Zg.type)("float32"), mx = (0, Zg.type)("float32"), Ex = (0, Zg.type)("boolean"), jx = (0, Zg.type)("boolean"), Rx = (0, Zg.type)("float32"), Ax = (0, Zg.type)("boolean"), xp = (0, Zg.type)("string"), pp = (0, Zg.type)("string"), gp = (0, Zg.type)("string"), Zp = (0, Zg.type)("string"), Pp = (0, Zg.type)(["number"]), Up = (0, Zg.type)("number"), bp = (0, Zg.type)({
        map: fg
      }), Fp = class extends zg {
        constructor() {
          super(...arguments), (0, pg.b)(this, "scale", fp, this), (0, pg.b)(this, "speed", zp, this), (0, pg.b)(this, "jumping", kp, this), (0, pg.b)(this, "crouching", sp, this), (0, pg.b)(this, "cameraPitch", ap, this), (0, pg.b)(this, "armSwinging", wp, this), (0, pg.b)(this, "heldItemName", Np, this), (0, pg.b)(this, "heldItemEnchantmentTier", lp, this), (0, pg.b)(this, "pose", Ip, this), (0, pg.b)(this, "ridingVehicleEId", cp, this), (0, pg.b)(this, "meshOffset", vp, this), (0, pg.b)(this, "baseRenderHeading", dp, this), (0, pg.b)(this, "armour", Yp, this)
        }
      }, fp = (0, gg.b)(Fp.prototype, "scale", [rx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), zp = (0, gg.b)(Fp.prototype, "speed", [mx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kp = (0, gg.b)(Fp.prototype, "jumping", [Ex], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), sp = (0, gg.b)(Fp.prototype, "crouching", [jx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), ap = (0, gg.b)(Fp.prototype, "cameraPitch", [Rx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), wp = (0, gg.b)(Fp.prototype, "armSwinging", [Ax], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Np = (0, gg.b)(Fp.prototype, "heldItemName", [xp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), lp = (0, gg.b)(Fp.prototype, "heldItemEnchantmentTier", [pp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ip = (0, gg.b)(Fp.prototype, "pose", [gp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), cp = (0, gg.b)(Fp.prototype, "ridingVehicleEId", [Zp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), vp = (0, gg.b)(Fp.prototype, "meshOffset", [Pp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Zg.ArraySchema(0, 0, 0)
        }
      }), dp = (0, gg.b)(Fp.prototype, "baseRenderHeading", [Up], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Yp = (0, gg.b)(Fp.prototype, "armour", [bp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Zg.MapSchema
        }
      }), Fp),
      sg = (qp = (0, Zg.type)("string"), hp = (0, Zg.type)("string"), np = (0, Zg.type)("string"), op = (0, Zg.type)("uint8"), Lp = class extends kg {
        constructor() {
          super(...arguments), (0, pg.b)(this, "variation", Tp, this), (0, pg.b)(this, "ownerDbId", Cp, this), (0, pg.b)(this, "metaInfo", Hp, this), (0, pg.b)(this, "aiState", Bp, this)
        }
      }, Tp = (0, gg.b)(Lp.prototype, "variation", [qp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), Cp = (0, gg.b)(Lp.prototype, "ownerDbId", [hp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Hp = (0, gg.b)(Lp.prototype, "metaInfo", [np], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), Bp = (0, gg.b)(Lp.prototype, "aiState", [op], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Lp);
    ep = (0, Zg.type)("string"), Xp = (0, Zg.type)("string"), yp = (0, Zg.type)("string"), Dp = (0, Zg.type)("string"), Jp = class extends zg {
      constructor() {
        super(...arguments), (0, pg.b)(this, "meshKind", Qp, this), (0, pg.b)(this, "meshOpts", Kp, this), (0, pg.b)(this, "pose", Wp, this), (0, pg.b)(this, "leaderboardTop", tp, this)
      }
    }, Qp = (0, gg.b)(Jp.prototype, "meshKind", [ep], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Kp = (0, gg.b)(Jp.prototype, "meshOpts", [Xp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Wp = (0, gg.b)(Jp.prototype, "pose", [yp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), tp = (0, gg.b)(Jp.prototype, "leaderboardTop", [Dp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function ag(xx) {
      return Object.keys(Zg.Metadata.getFields(xx))
    }
    const wg = ag(sg);
    for (const pZ of Pg.r)
      if (!wg.includes(pZ)) throw new Error(`Mob Schema is missing a networked property: "${pZ}"`);
    const Ng = ag((Op = (0, Zg.type)("string"), Vp = (0, Zg.type)("float32"), Mp = (0, Zg.type)("float32"), Gp = (0, Zg.type)("float32"), Sp = (0, Zg.type)("float32"), ip = class extends zg {
      constructor() {
        super(...arguments), (0, pg.b)(this, "soundName", rp, this), (0, pg.b)(this, "volume", mp, this), (0, pg.b)(this, "refDistance", Ep, this), (0, pg.b)(this, "maxHearDist", jp, this), (0, pg.b)(this, "rate", Rp, this)
      }
    }, rp = (0, gg.b)(ip.prototype, "soundName", [Op], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), mp = (0, gg.b)(ip.prototype, "volume", [Vp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Ep = (0, gg.b)(ip.prototype, "refDistance", [Mp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return bg.h
      }
    }), jp = (0, gg.b)(ip.prototype, "maxHearDist", [Gp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return bg.c
      }
    }), Rp = (0, gg.b)(ip.prototype, "rate", [Sp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), ip));
    for (const pZ of Ug.g)
      if (!Ng.includes(pZ)) throw new Error(`AudioEntity Schema is missing a replicated property: "${pZ}"`);
    var lg = gx(42079),
      Ig = gx(792),
      cg = gx(757),
      vg = gx(41842),
      dg = gx(3595),
      Yg = gx(488),
      qg = gx(40777),
      hg = gx(41729),
      ng = gx(2935),
      og = gx(40755),
      Lg = gx(42102),
      Tg = gx(41200),
      Cg = gx(505),
      Hg = gx.n(Cg),
      Bg = gx(41576),
      eg = gx(40653),
      Xg = gx(41701),
      yg = gx(41740);
    class Dg {
      constructor(xx, px) {
        this.bloxd = xx, this.eId = px, this.Va = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.DN = !1, this.Va = xx.Va
      }
      initClient(xx) {
        var px, gx, Zx;
        this.colyseusEntity = xx, this.meshKind = xx.meshKind, this.meshOpts = xx.meshOpts, this.leaderboardTop = xx.leaderboardTop, this.Va.ZH.add([xx.x, xx.y, xx.z], 1, 1, null, null, !1, !1, this.eId), this.Va.ZH.iG(this.eId, "smoothToServerPos");
        const Px = "Person" === this.meshKind;
        this.Va.ZH.iG(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...Px ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: Px ? [{
            nodeName: "HeadMesh",
            softTolerance: Lg.n,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = Ap.m.subscribe(`otherEntitySettings|${this.eId}|canSee`, (xx => {
          this.updateHidingMeshMgr()
        }));
        const Ux = () => {
          const xx = this.Va.ZH.NPx(this.eId);
          if (!xx) return;
          const px = (0, Tg.i)(this.eId);
          if ("number" === typeof xx.vG) {
            var gx, Zx, Px, Ux;
            const bx = null === (gx = (0, ng.l)("head", null === (Px = this.getSpec()) || void 0 === Px || null === (Ux = Px.opts.textures) || void 0 === Ux ? void 0 : Ux.head)) || void 0 === gx || null === (Zx = gx.personModel) || void 0 === Zx ? void 0 : Zx.fullBody;
            return this.Va.Ts.lG.setPickable(xx.vG, px && !bx), void(0, eg.updatePersonAttachmentPickability)(this.Va, this.eId, px)
          }
          const bx = xx.mesh;
          if (bx)
            for (const Fx of [bx, ...bx.getChildMeshes(!1)]) "xI" in Fx && !Fx.name.startsWith("Cape|") && (Fx.xI = px)
        };
        this.canAttackSub = Ap.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Ux), this.interactableSub = Ap.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, Ux), this.overlayColourSub = Ap.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (xx => {
          this.updateOverlayColour(xx)
        })), this.opacitySub = Ap.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (xx => {
          this.updateOpacity(xx)
        })), this.zIndexSub = Ap.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (xx => {
          this.updateZIndex(xx)
        }));
        const bx = this.Va.gc[this.Va.rM][this.eId];
        this.updateOverlayColour(null !== (px = null === bx || void 0 === bx ? void 0 : bx.overlayColour) && void 0 !== px ? px : null), this.updateOpacity(null !== (gx = null === bx || void 0 === bx ? void 0 : bx.opacity) && void 0 !== gx ? gx : 1), this.updateZIndex(null !== (Zx = null === bx || void 0 === bx ? void 0 : bx.zIndex) && void 0 !== Zx ? Zx : 0), this.multilineTextBoxSub = (0, og.r)(this.Va, this.eId)
      }
      onChangeClient(xx, px) {
        if ("xRotation" === xx || "yRotation" === xx || "zRotation" === xx)(0, og.s)(this.Va, this.eId, xx, px);
        else if ("pose" === xx) {
          const xx = this.Va.ZH.YPx(this.eId);
          xx && (xx.pose = px || "standing")
        } else "meshKind" === xx || "meshOpts" === xx ? (this[xx] = px, this.queueMeshRebuild()) : "name" === xx && "" !== px ? this.updateHidingMeshMgr() : "leaderboardTop" === xx && (this.leaderboardTop = px, Ap.m.Ak(`leaderboardTop|${this.eId}`, px))
      }
      disposeClient() {
        this.DN = !0, this.Va.ZH.deleteEntity(this.eId), Ap.m.unsubscribe(this.canSeeSub), Ap.m.unsubscribe(this.canAttackSub), Ap.m.unsubscribe(this.interactableSub), Ap.m.unsubscribe(this.overlayColourSub), Ap.m.unsubscribe(this.opacitySub), Ap.m.unsubscribe(this.zIndexSub), Ap.m.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var xx, px;
        return {
          canSee: null !== (xx = null === (px = this.Va.gc[this.Va.rM][this.eId]) || void 0 === px ? void 0 : px.canSee) && void 0 !== xx && xx,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var xx, px, gx;
        const {
          Va: Zx
        } = this, {
          ZH: Px
        } = Zx, Ux = this.getCurrentHidingMeshMgrState();
        if ((0, Yg.qe)(this.previousHidingMeshManagerState, Ux)) return;
        if (this.previousHidingMeshManagerState = Ux, Px.mG(this.eId, "hidingMeshManager"), null === (xx = Zx.gc[Zx.rM][this.eId]) || void 0 === xx || !xx.canSee) return;
        const bx = this.getSpec();
        if (!bx) return;
        const {
          type: Fx,
          opts: fx
        } = bx;
        "Person" === Fx && (fx.textures = (0, ng.v)(fx.textures)), fx.eId = this.eId, Px.iG(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var xx, px, gx;
            "Leaderboard" === Fx && (fx.leaderboardTop = this.leaderboardTop);
            const Ux = this.bloxd.client.meshCreator.getEntityMesh(Fx, fx, (xx => {
              var px, gx;
              if ("number" === typeof xx) {
                var Px, Ux, bx;
                const px = Zx.Ts.lG;
                px.setEntityId(xx, this.eId);
                const gx = "Person" === Fx && (null === (Px = (0, ng.l)("head", null === (bx = fx.textures) || void 0 === bx ? void 0 : bx.head)) || void 0 === Px || null === (Ux = Px.personModel) || void 0 === Ux ? void 0 : Ux.fullBody);
                return void px.setPickable(xx, (0, Tg.i)(this.eId) && !gx)
              }
              const zx = xx;
              for (const Fx of [zx, ...zx.getChildMeshes(!1)]) void 0 === Fx.xI || Fx.name.startsWith("Cape|") || (Fx.xI = (0, Tg.i)(this.eId), Fx.metadata ??= new Zx.Ts.pI, Fx.metadata.eId = this.eId);
              this.updateOpacity(null !== (px = null === (gx = Zx.gc[Zx.rM][this.eId]) || void 0 === gx ? void 0 : gx.opacity) && void 0 !== px ? px : 1)
            }));
            if (!Ux) return;
            const {
              vG: bx,
              mesh: zx,
              meshOffset: kx,
              nameYOffset: sx,
              modelLoaded: ax
            } = Ux;
            null === ax || void 0 === ax || ax.then((() => {
              var xx;
              (null === (xx = Px.NPx(this.eId)) || void 0 === xx ? void 0 : xx.mesh) === zx && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const wx = null === bx ? null : Zx.Ts.lG.VUx(bx, 0);
            if (Px.iG(this.eId, Px.names.mesh, {
                vG: bx,
                CUx: wx,
                mesh: zx,
                kkx: !1,
                skx: "Leaderboard" !== Fx,
                offset: kx.slice(),
                zkx: "ParticleEmitter" === Fx && fx.followTargetMeshOffset ? xx => {
                  var px;
                  Hg().copy(xx, kx);
                  const gx = null === (px = Px.ZUx(this.eId)) || void 0 === px ? void 0 : px.CN,
                    Zx = void 0 === gx ? null : Px.YPx(gx);
                  if (Zx) {
                    var Ux, bx;
                    const px = this.bloxd.getEntityHeading(null !== (Ux = Zx.ridingVehicleEId) && void 0 !== Ux ? Ux : gx, !0),
                      Px = Math.sin(px),
                      Fx = Math.cos(px);
                    xx[0] += Zx.meshOffset[0] * Fx + Zx.meshOffset[2] * Px, xx[1] += Zx.meshOffset[1], xx[2] += Zx.meshOffset[2] * Fx - Zx.meshOffset[0] * Px;
                    const fx = null !== (bx = Zx.ridingVehicleEId) && void 0 !== bx ? bx : null;
                    null !== fx && (0, yg.d)(this.Va, fx, xx)
                  }
                } : null
              }), "Person" === Fx) {
              var Nx, lx, Ix, cx;
              Px.iG(this.eId, Px.names.meshAttachments, {
                personFullBody: null !== (Nx = null === (lx = (0, ng.l)("head", null === (cx = fx.textures) || void 0 === cx ? void 0 : cx.head)) || void 0 === lx || null === (Ix = lx.personModel) || void 0 === Ix ? void 0 : Ix.fullBody) && void 0 !== Nx && Nx
              });
              for (const xx of Ig.n) {
                var vx, dx, Yx;
                const px = null === (vx = fx.textures) || void 0 === vx ? void 0 : vx[xx];
                px && null !== (dx = (0, ng.l)(xx, px)) && void 0 !== dx && null !== (Yx = dx.attachments) && void 0 !== Yx && Yx.length && hg.c.Player.meshApi.updatePlayerCosmetic(this.eId, bx, xx, px)
              }
              Px.iG(this.eId, Px.names.moveState), Px.iG(this.eId, "updateWalkingState", {
                vG: bx,
                CUx: wx,
                walkingLegSwingDuration: Lg.w
              }), Px.iG(this.eId, "humanoidMesh", {
                vG: bx,
                CUx: wx,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), Px.iG(this.eId, "animator", {
                vG: bx,
                CUx: wx,
                modelLifeformType: "Player"
              }), Xg.h.hasAnimation("Person") && Px.iG(this.eId, "rigAnimation", {
                target: "Person",
                vG: bx
              }), Px.YPx(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Fx && null !== bx) {
              Px.iG(this.eId, "animator", {
                vG: bx,
                CUx: wx,
                modelLifeformType: null
              });
              const xx = (0, vg.w)(fx.blockName);
              null !== xx && Px.iG(this.eId, "rigAnimation", {
                target: xx,
                vG: bx
              })
            }
            Px.ykx(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: sx
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === fx.autoRotate && (Px.mG(this.eId, "meshRotation"), Px.iG(this.eId, "autoRotate"));
            const {
              lineToEId: qx
            } = fx;
            (0, cg.P)(qx) || Px.iG(this.eId, "lineToEntity", {
              lineToEId: qx
            });
            const hx = Zx.gc[Zx.rM][this.eId];
            this.updateOverlayColour(null !== (xx = null === hx || void 0 === hx ? void 0 : hx.overlayColour) && void 0 !== xx ? xx : null), this.updateOpacity(null !== (px = null === hx || void 0 === hx ? void 0 : hx.opacity) && void 0 !== px ? px : 1), this.updateZIndex(null !== (gx = null === hx || void 0 === hx ? void 0 : hx.zIndex) && void 0 !== gx ? gx : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Fx && "BloxdBlock" !== Fx || Px.mG(this.eId, "rigAnimation"), Px.mG(this.eId, Px.names.mesh), Px.KZx(this.eId, Px.names.meshAttachments) && Px.mG(this.eId, Px.names.meshAttachments), Px.mG(this.eId, "entityName"), Px.mG(this.eId, "autoRotate"), Px.mG(this.eId, "lineToEntity"), "Person" === Fx ? (Px.mG(this.eId, Px.names.moveState), Px.mG(this.eId, "updateWalkingState"), Px.mG(this.eId, "humanoidMesh"), Px.mG(this.eId, "animator")) : "BloxdBlock" === Fx && Px.mG(this.eId, "animator")
          },
          hideDist: null !== (px = fx.hideDist) && void 0 !== px ? px : 80,
          movingHideDist: null !== (gx = fx.hideDist) && void 0 !== gx ? gx : 120,
          displayOutsideLoadedChunk: fx.hideDist > 100,
          immediatelyUpdate: !0,
          kk: "BloxdBlock" === Fx ? fx.blockName : Fx
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.DN || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, dg.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(xx) {
        var px, gx;
        if ("Person" !== this.meshKind) return;
        let Zx = new qg.b(0, 0, 0, 0);
        if (null !== xx) {
          const px = (0, Yg.R)(xx);
          Zx = new qg.b(px[0] / 255, px[1] / 255, px[2] / 255, .5)
        }
        const Px = null !== (px = null === (gx = this.Va.ZH.NPx(this.eId)) || void 0 === gx ? void 0 : gx.vG) && void 0 !== px ? px : null;
        null !== Px && hg.c.Player.meshApi.updateMeshOverlayColour(Px, Zx)
      }
      updateZIndex(xx) {
        var px;
        if ("Person" !== this.meshKind) return;
        const gx = null === (px = this.Va.ZH.NPx(this.eId)) || void 0 === px ? void 0 : px.vG;
        "number" === typeof gx && this.Va.Ts.lG.setRenderingGroupId(gx, xx)
      }
      updateOpacity(xx) {
        const px = this.Va.ZH.NPx(this.eId);
        px && ("number" !== typeof px.vG ? px.mesh && "ParticleEmitter" !== this.meshKind && (0, Bg.e)(px.mesh, xx) : hg.c.Player.meshApi.updateMeshOpacity(px.vG, xx))
      }
    }
    var Jg = gx(42715);
    class Qg {
      constructor(xx, px) {
        this.eId = px, this.Va = void 0, this.schema = void 0, this.Va = xx.Va
      }
      initClient(xx) {
        this.schema = xx, this.Va.ZH.add([xx.x, xx.y, xx.z], .1, .1, null, null, !1, !1, this.eId), this.Va.ZH.iG(this.eId, "smoothToServerPos"), Jg.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(xx) {
        Ug.g.includes(xx) && Jg.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        Jg.e.remove(this.eId), this.Va.ZH.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: xx,
          volume: px,
          refDistance: gx,
          maxHearDist: Zx,
          rate: Px
        } = this.schema;
        return {
          soundName: xx,
          volume: px,
          refDistance: gx,
          maxHearDist: Zx,
          rate: Px
        }
      }
    }
    var Kg = gx(2994),
      Wg = gx(39799),
      tg = gx(8539),
      Og = gx(41404),
      Vg = gx(3009),
      Mg = gx(41781),
      Gg = gx(11517),
      Sg = gx(42115),
      ug = gx(41371),
      ig = gx(2215);
    class rg {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.qUx = xx, this.Va = px, this.setupBudgetMs = gx, this.now = Zx, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.DN = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.Iq = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const xx of this.promotedSetups) {
            this.promotedSetups.delete(xx);
            const px = this.queuedSetups.get(xx);
            px && (this.queuedSetups.delete(xx), this.timedSetup(px, xx))
          }
        }, this.createStateCallbacks = (0, Gg.getStateCallbacks)(xx), this.roomStateCallbacks = this.createStateCallbacks(xx.state), this.roomState = xx.state, this.setupBudgetLeftMs = gx, this.lastRefillMs = Zx()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.qUx.onStateChange(this.setUpPromoted), this.Va.on("beforeInputs", this.onFrame), this.Va.on("Hs", this.Iq)
      }
      setUpQueuedEntities(xx) {
        var px;
        if ((null === (px = (0, Vg.c)().client.getMsgHandler()) || void 0 === px ? void 0 : px.qUx) !== this.qUx) return this.Va.off("beforeInputs", this.onFrame), this.Va.off("Hs", this.Iq), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (xx && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Hg().copy(mg, this.Va.ZH.Qq(this.Va.rM)); this.setupBudgetLeftMs > 0;) {
            const xx = this.nearestQueued(mg);
            if (null === xx) return;
            this.setUpIfQueued(xx), this.setUpPromoted()
          }
      }
      nearestQueued(xx) {
        let px = null,
          gx = 1 / 0;
        return this.queuedSetups.forEach(((Zx, Px) => {
          const Ux = function(xx, px) {
            return (px.x - xx[0]) ** 2 + (px.y - xx[1]) ** 2 + (px.z - xx[2]) ** 2
          }(xx, Zx);
          (null === px || Ux < gx) && (px = Px, gx = Ux)
        })), px
      }
      setUpOrQueue(xx, px) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(xx, px) ? this.timedSetup(xx, px) : this.queuedSetups.set(px, xx)
      }
      mustSetUpNow(xx, px) {
        const gx = this.Va.pM;
        if (px === gx) return !0;
        const Zx = this.roomState.entities.get(gx);
        return !(!Zx || Zx.ridingVehicleEId !== px && Zx.followingEId !== px) || (Eg(xx.type) === lg.d || (0, Vg.c)().getFollowingEntities(px).length > 0)
      }
      setUpIfQueued(xx) {
        const px = this.queuedSetups.get(xx);
        px && (this.queuedSetups.delete(xx), this.timedSetup(px, xx))
      }
      promoteIfQueued(xx) {
        null !== xx && this.queuedSetups.has(xx) && this.promotedSetups.add(xx)
      }
      timedSetup(xx, px) {
        const gx = this.now();
        this.setupEntity(xx, px), this.setupBudgetLeftMs -= this.now() - gx
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.mC(((xx, px) => {
          this.Va.pM ? this.setUpOrQueue(xx, px) : this.deferEntitySetupUntilInitInfo(xx, px)
        })), this.roomStateCallbacks.entities.fW(((xx, px) => {
          const gx = this.deferredSetups.get(px);
          gx && (Ap.m.unsubscribe(gx), this.deferredSetups.delete(px)), this.queuedSetups.delete(px), this.detach(px), (0, Vg.c)().client.disposeEntity(px)
        }))
      }
      deferEntitySetupUntilInitInfo(xx, px) {
        const gx = Ap.m.kY("initInfoReceived", (() => {
          this.deferredSetups.delete(px), this.setUpOrQueue(xx, px)
        }));
        this.deferredSetups.set(px, gx), (0, Kg.onGameResetOnce)((() => {
          this.deferredSetups.get(px) === gx && (Ap.m.unsubscribe(gx), this.deferredSetups.delete(px)), (0, Vg.c)().updatePositionAndPhysics(this.Va.rM, {
            type: tg.s.DEFAULT,
            tier: null
          }, !0), (0, Vg.c)().takeHeldPlayerBodySize(this.Va.rM);
          const xx = this.Va.ZH.pPx(this.Va.rM);
          xx && (xx.movementType = tg.q.NORMAL)
        }))
      }
      setupEntity(xx, px) {
        const gx = px === this.Va.pM;
        if (gx)(0, Vg.c)().client.qxx(this.Va.rM, null, null);
        else {
          const {
            type: gx
          } = xx, Zx = Eg(gx);
          if (void 0 === Zx) return void
          function(xx, px) {
            const gx = String(xx);
            if (jg.has(gx)) return;
            jg.add(gx);
            const Zx = gx.length > 80 ? `${gx.slice(0,80)}...` : gx,
              Px = `No client handler for entity type ${JSON.stringify(Zx)}, so entity ${px} is not set up`;
            console.warn(Px), (0, ig.reportClientError)("uncaught", Px, "unknown_entity_type")
          }(gx, px);
          (0, Vg.c)().client.qxx(px, xx, new Zx((0, Vg.c)(), px, gx))
        }
        const Zx = this.createStateCallbacks(xx);
        if (gx) return this.setupMapSchemaCallbacks(px, xx, Zx, "armour"), this.setupScalarField(px, xx, Zx, "scale"), this.setupScalarField(px, xx, Zx, "ridingVehicleEId"), this.setupScalarField(px, xx, Zx, "followingEId"), this.setupScalarField(px, xx, Zx, "followingOffset"), void this.setupScalarField(px, xx, Zx, "shouldMatchFollowingEntityRotation");
        for (const Px of ag(xx.constructor)) xx[Px] instanceof Zg.MapSchema ? this.setupMapSchemaCallbacks(px, xx, Zx, Px) : this.setupScalarField(px, xx, Zx, Px)
      }
      setupMapSchemaCallbacks(xx, px, gx, Zx) {
        const Px = gx[Zx],
          Ux = new Map;
        Px.mC(((gx, Px) => {
          if (this.onEntityFieldChange(xx, px, Zx, {
              key: Px,
              value: gx
            }), !(gx instanceof Zg.Schema)) return;
          const bx = this.createStateCallbacks(gx),
            Fx = [];
          for (const Ux of ag(gx.constructor)) Fx.push(this.listenForFutureChanges(bx, Ux, (() => {
            this.onEntityFieldChange(xx, px, Zx, {
              key: Px,
              value: gx
            })
          })));
          Ux.set(Px, (() => {
            for (const xx of Fx) xx()
          }))
        })), Px.fW(((gx, Px) => {
          var bx;
          null === (bx = Ux.get(Px)) || void 0 === bx || bx(), Ux.delete(Px), this.onEntityFieldChange(xx, px, Zx, {
            key: Px,
            value: null
          })
        })), this.addDetacher(xx, (() => {
          for (const xx of Ux.values()) xx();
          Ux.clear()
        }))
      }
      setupScalarField(xx, px, gx, Zx) {
        this.onEntityFieldChange(xx, px, Zx, px[Zx]);
        const Px = this.listenForFutureChanges(gx, Zx, (gx => {
          this.onEntityFieldChange(xx, px, Zx, gx)
        }));
        this.addDetacher(xx, Px)
      }
      addDetacher(xx, px) {
        let gx = this.detachers.get(xx);
        gx || (gx = [], this.detachers.set(xx, gx)), gx.push(px)
      }
      detach(xx) {
        for (const gx of null !== (px = this.detachers.get(xx)) && void 0 !== px ? px : []) {
          var px;
          gx()
        }
        this.detachers.delete(xx)
      }
      listenForFutureChanges(xx, px, gx) {
        return xx.listen(px, gx, !1)
      }
      onEntityFieldChange(xx, px, gx, Zx) {
        switch (gx) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(Zx);
            const px = this.Va.ZH.YPx((0, Wg.e)(xx));
            px && (px.ridingVehicleEId = Zx);
            break
          }
          case "armour":
            this.handleArmourChange(xx, Zx);
            break;
          case "followingEId":
            this.promoteIfQueued(Zx), this.handleFollowingEIdChange(xx, px, Zx);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(xx, gx, Zx);
            break;
          case "scale":
            this.handleScaleChange(xx, Zx);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(xx, Zx);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(xx, Zx);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(xx, Zx);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(xx, gx, Zx)
        }(0, Vg.c)().client.updateEntityField(xx, gx, Zx)
      }
      handleArmourChange(xx, px) {
        var gx, Zx;
        const {
          key: Px,
          value: Ux
        } = px;
        (0, hg.x)(xx, Px, null !== (gx = null === Ux || void 0 === Ux ? void 0 : Ux.itemName) && void 0 !== gx ? gx : null, null !== (Zx = null === Ux || void 0 === Ux ? void 0 : Ux.enchantmentTier) && void 0 !== Zx ? Zx : null)
      }
      handleFollowingEIdChange(xx, px, gx) {
        const Zx = (0, Wg.e)(xx),
          Px = Zx === this.Va.rM;
        if (this.Va.ZH.mG(Zx, this.Va.ZH.names.uC), gx) this.Va.ZH.mG(Zx, "smoothToServerPos"), this.Va.ZH.iG(Zx, this.Va.ZH.names.uC, {
          CN: (0, Wg.e)(gx),
          offset: Array.from(px.followingOffset),
          PUx: px.shouldMatchFollowingEntityRotation,
          fUx: !0,
          zUx: (xx, Zx) => {
            if (Hg().copy(xx, px.followingOffset), px.ridingVehicleEId === gx) {
              const px = (0, Wg.e)(gx),
                Px = (0, Vg.c)().getEntityHeading(px, Zx);
              Hg().aI(xx, xx, Hg().ZERO, Px)
            }
          }
        });
        else if (!Px) {
          this.Va.ZH.KZx(Zx, "smoothToServerPos") || this.Va.ZH.iG(Zx, "smoothToServerPos");
          const xx = this.Va.ZH.getState(Zx, "smoothToServerPos"),
            px = this.Va.ZH.hxx(Zx).position;
          (0, ug.setServerPosition)(xx, px[0], px[1], px[2])
        }
      }
      handleRotationChange(xx, px, gx) {
        const Zx = "xRotation" === px ? 0 : "yRotation" === px ? 1 : 2;
        for (const Px of (0, Vg.c)().getFollowingEntities(xx)) {
          const xx = this.Va.ZH.getState(Px, "meshRotation"),
            px = this.Va.ZH.ZUx(Px);
          xx && px.PUx && (xx.serverSetRotation[Zx] = gx)
        }
      }
      handleScaleChange(xx, px) {
        const gx = (0, Wg.e)(xx);
        if (Ap.m.Ak(`entityScale|${gx}`, px), gx === this.Va.rM) {
          var Zx;
          (0, Vg.c)().removeFromEyeHeightCache(gx);
          const xx = this.Va.ZH.pPx(this.Va.rM),
            px = null !== (Zx = null === xx || void 0 === xx ? void 0 : xx.physicsState) && void 0 !== Zx ? Zx : {
              type: tg.s.DEFAULT,
              tier: null
            };
          return void(0, Vg.c)().updatePositionAndPhysics(this.Va.rM, px, !1)
        }
        const Px = (0, Vg.c)().getLifeformType(gx);
        if (null === Px) return;
        const {
          physicsBodyWidth: Ux,
          physicsBodyHeight: bx
        } = (0, Sg.f)(px, Px);
        this.Va.ZH.pUx(gx, Ux, bx, Ux)
      }
      handleBaseRenderHeadingChange(xx, px) {
        const gx = this.Va.ZH.getState(xx, "meshRotation");
        gx && (gx.baseRenderRotation[1] = px);
        for (const Zx of (0, Vg.c)().getFollowingEntities(xx)) {
          const xx = this.Va.ZH.getState(Zx, "meshRotation"),
            gx = this.Va.ZH.ZUx(Zx);
          xx && gx.PUx && (xx.baseRenderRotation[1] = px)
        }
      }
      handleFollowingOffsetChange(xx, px) {
        const gx = this.Va.ZH.ZUx((0, Wg.e)(xx));
        if (gx && gx.offset) {
          const xx = px ? Array.from(px) : Hg().ZERO;
          gx.offset[0] = xx[0], gx.offset[1] = xx[1], gx.offset[2] = xx[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(xx, px) {
        const gx = this.Va.ZH.ZUx((0, Wg.e)(xx));
        gx && (gx.PUx = null === px || void 0 === px || px)
      }
      handlePositionChange(xx, px, gx) {
        if (this.Va.ZH.KZx(xx, "smoothToServerPos")) {
          const Zx = this.Va.ZH.getState(xx, "smoothToServerPos");
          (0, ug.setServerPositionAxis)(Zx, Rg[px], gx)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.mC(((xx, px) => {
          this.allItems[px] = xx, (0, Og.i)(this.Va, px, [xx.x, xx.y, xx.z], xx.id, {
            amount: xx.amount,
            attributes: JSON.parse(xx.attributes),
            Fg: (0, xg.e)(this.Va).cantPickUpItem(px),
            size: xx.size,
            predictedAt: (0, Vg.c)().client.itemDropPrediction.onServerItemAdded(px)
          });
          const gx = this.createStateCallbacks(xx);
          for (const Zx of ag(Fg)) this.onItemFieldChange(px, Zx, xx[Zx]), this.addDetacher(px, this.listenForFutureChanges(gx, Zx, (xx => {
            this.onItemFieldChange(px, Zx, xx)
          })))
        })), this.roomStateCallbacks.items.fW(((xx, px) => {
          delete this.allItems[px], this.detach(px), (0, Vg.c)().client.itemDropPrediction.onServerItemRemoved(px), this.Va.ZH.KZx(px, this.Va.ZH.names.itemState) && this.Va.ZH.deleteEntity(px), (0, xg.e)(this.Va).disposeEntity(px)
        }))
      }
      onItemFieldChange(xx, px, gx) {
        if (px in Rg) {
          if (this.Va.ZH.KZx(xx, "itemState")) {
            const Zx = this.Va.ZH.getState(xx, "smoothToServerPos");
            (0, ug.setServerPositionAxis)(Zx, Rg[px], gx), (0, Vg.c)().client.itemDropPrediction.onServerItemMoved(xx)
          }
          return
        }
        if (!this.Va.ZH.KZx(xx, "itemState")) return;
        const Zx = this.Va.ZH.getState(xx, "itemState");
        "amount" === px && gx !== Zx.amount && (Zx.creationTime = Date.now()), Zx[px] = "attributes" === px ? JSON.parse(gx) : gx
      }
      dispose() {
        if (!this.DN) {
          this.DN = !0, this.Va.off("beforeInputs", this.onFrame), this.Va.off("Hs", this.Iq), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const xx of this.deferredSetups.values()) Ap.m.unsubscribe(xx);
          this.deferredSetups.clear(), this.Va.ZH.mG(this.Va.rM, this.Va.ZH.names.uC);
          for (const xx in this.allItems) this.Va.ZH.deleteEntity(xx), delete this.allItems[xx];
          for (const xx of [...this.detachers.keys()]) this.detach(xx);
          (0, xg.e)(this.Va).clear();
          for (const xx of (0, Vg.c)().client.iterateEntityIds())(0, Vg.c)().client.disposeEntity(xx)
        }
      }
    }
    const mg = [0, 0, 0];

    function Eg(xx) {
      if ("string" !== typeof xx) return;
      const px = xx.indexOf("|"),
        gx = -1 === px ? xx : xx.slice(0, px),
        Zx = xZ();
      return Object.hasOwn(Zx, gx) ? Zx[gx] : void 0
    }
    const jg = new Set;
    const Rg = {
      x: 0,
      y: 1,
      z: 2
    };
    let Ag = null;

    function xZ() {
      return null !== Ag || (Ag = {
        ...Object.fromEntries(Ug.h.map((xx => {
          const {
            kk: px
          } = (0, Mg.b)(xx);
          return [xx, px]
        }))),
        Pebble: lg.d,
        Snowball: lg.d,
        "Snowball Launcher": lg.d,
        "Reinforced Pebble": lg.d,
        Bullet: lg.d,
        "Reinforced Ball": lg.d,
        Ball: lg.d,
        Mango: lg.d,
        "Moonstone Orb": lg.d,
        ...Object.fromEntries(Pg.t.map((xx => [(0, Yg.lc)(xx), lg.d]))),
        Arrow: lg.d,
        "Arrow of Speed": lg.d,
        "Arrow of Poison": lg.d,
        "Arrow of Slowness": lg.d,
        "Arrow of Weakness": lg.d,
        "Arrow of Knockback": lg.d,
        "Arrow of Strength": lg.d,
        "Arrow of Invisibility": lg.d,
        "Arrow of Jumping": lg.d,
        "Arrow of Defense": lg.d,
        "Arrow of Instant Healing": lg.d,
        "Arrow of Instant Damage": lg.d,
        "Arrow of Regeneration": lg.d,
        "Arrow of Haste": lg.d,
        "Arrow of Shield": lg.d,
        "Arrow of Double Jump": lg.d,
        "Arrow of Heat Resistance": lg.d,
        "Arrow of X-Ray Vision": lg.d,
        "Arrow of Mining Yield": lg.d,
        "Arrow of Brain Rot": lg.d,
        "Arrow of Milk": lg.d,
        Fireball: lg.d,
        "Bouncy Bomb": lg.d,
        RPG: lg.d,
        "Obby RPG": lg.d,
        "Super RPG": lg.d,
        "Grenade Launcher": lg.d,
        Iceball: lg.d,
        Coconut: lg.d,
        "Splash Speed Potion": lg.d,
        "Splash Defense Potion": lg.d,
        "Splash Strength Potion": lg.d,
        "Splash Invisibility Potion": lg.d,
        "Splash Jump Potion": lg.d,
        "Splash Knockback Potion": lg.d,
        "Splash Poison Potion": lg.d,
        "Splash Speed Potion II": lg.d,
        "Splash Defense Potion II": lg.d,
        "Splash Strength Potion II": lg.d,
        "Splash Jump Potion II": lg.d,
        "Splash Knockback Potion II": lg.d,
        "Splash Poison Potion II": lg.d,
        "Splash Slowness Potion": lg.d,
        "Splash Slowness Potion II": lg.d,
        "Splash Weakness Potion": lg.d,
        "Splash Weakness Potion II": lg.d,
        "Splash Milk Potion": lg.d,
        "Splash Instant Damage Potion": lg.d,
        "Splash Instant Damage Potion II": lg.d,
        "Splash Instant Healing Potion": lg.d,
        "Splash Instant Healing Potion II": lg.d,
        "Splash Regeneration Potion": lg.d,
        "Splash Regeneration Potion II": lg.d,
        "Splash Haste Potion": lg.d,
        "Splash Haste Potion II": lg.d,
        "Splash Shield Potion": lg.d,
        "Splash Shield Potion II": lg.d,
        "Splash Double Jump Potion": lg.d,
        "Splash Heat Resistance Potion": lg.d,
        "Splash X-Ray Vision Potion": lg.d,
        "Splash Mining Yield Potion": lg.d,
        "Splash Mining Yield Potion II": lg.d,
        "Splash Brain Rot Potion": lg.d,
        "Yellow Paintball Gun": lg.d,
        "White Paintball Gun": lg.d,
        "Red Paintball Gun": lg.d,
        "Purple Paintball Gun": lg.d,
        "Pink Paintball Gun": lg.d,
        "Orange Paintball Gun": lg.d,
        "Magenta Paintball Gun": lg.d,
        "Lime Paintball Gun": lg.d,
        "Light Gray Paintball Gun": lg.d,
        "Light Blue Paintball Gun": lg.d,
        "Green Paintball Gun": lg.d,
        "Gray Paintball Gun": lg.d,
        "Cyan Paintball Gun": lg.d,
        "Brown Paintball Gun": lg.d,
        "Blue Paintball Gun": lg.d,
        "Black Paintball Gun": lg.d,
        "Yellow Heavy Paintball Gun": lg.d,
        "White Heavy Paintball Gun": lg.d,
        "Red Heavy Paintball Gun": lg.d,
        "Purple Heavy Paintball Gun": lg.d,
        "Pink Heavy Paintball Gun": lg.d,
        "Orange Heavy Paintball Gun": lg.d,
        "Magenta Heavy Paintball Gun": lg.d,
        "Lime Heavy Paintball Gun": lg.d,
        "Light Gray Heavy Paintball Gun": lg.d,
        "Light Blue Heavy Paintball Gun": lg.d,
        "Green Heavy Paintball Gun": lg.d,
        "Gray Heavy Paintball Gun": lg.d,
        "Cyan Heavy Paintball Gun": lg.d,
        "Brown Heavy Paintball Gun": lg.d,
        "Blue Heavy Paintball Gun": lg.d,
        "Black Heavy Paintball Gun": lg.d,
        "Toxin Ball": lg.d,
        "Splash Aura XP Potion": lg.d,
        "Splash Aura XP Potion II": lg.d,
        "Arrow of Aura XP": lg.d,
        Firecracker: lg.d,
        "Rainbow Firecracker": lg.d,
        "White Firecracker": lg.d,
        "Orange Firecracker": lg.d,
        "Magenta Firecracker": lg.d,
        "Light Blue Firecracker": lg.d,
        "Yellow Firecracker": lg.d,
        "Lime Firecracker": lg.d,
        "Pink Firecracker": lg.d,
        "Gray Firecracker": lg.d,
        "Light Gray Firecracker": lg.d,
        "Cyan Firecracker": lg.d,
        "Purple Firecracker": lg.d,
        "Blue Firecracker": lg.d,
        "Brown Firecracker": lg.d,
        "Green Firecracker": lg.d,
        "Red Firecracker": lg.d,
        "Black Firecracker": lg.d,
        "Firecracker Pebble": lg.d,
        "Rainbow Firecracker Pebble": lg.d,
        "White Firecracker Pebble": lg.d,
        "Orange Firecracker Pebble": lg.d,
        "Magenta Firecracker Pebble": lg.d,
        "Light Blue Firecracker Pebble": lg.d,
        "Yellow Firecracker Pebble": lg.d,
        "Lime Firecracker Pebble": lg.d,
        "Pink Firecracker Pebble": lg.d,
        "Gray Firecracker Pebble": lg.d,
        "Light Gray Firecracker Pebble": lg.d,
        "Cyan Firecracker Pebble": lg.d,
        "Purple Firecracker Pebble": lg.d,
        "Blue Firecracker Pebble": lg.d,
        "Brown Firecracker Pebble": lg.d,
        "Green Firecracker Pebble": lg.d,
        "Red Firecracker Pebble": lg.d,
        "Black Firecracker Pebble": lg.d,
        "Blinding Pebble": lg.d,
        Poop: lg.d,
        "Wood Boomerang": lg.d,
        "Stone Boomerang": lg.d,
        "Iron Boomerang": lg.d,
        "Gold Boomerang": lg.d,
        "Diamond Boomerang": lg.d,
        "Amethite Boomerang": lg.d,
        "Magmasteel Boomerang": lg.d,
        "Rubellite Boomerang": lg.d,
        "Serpentite Boomerang": lg.d,
        "Moonstone Boomerang": lg.d,
        "67 Base Projectile": lg.d,
        "67 Boosted Projectile": lg.d,
        "Capitano Grenade": lg.d,
        "Scatter Pellet": lg.d,
        "Lucky Bomb": lg.d,
        "Unlucky Bomb": lg.d,
        "Swap Orb": lg.d,
        Mesh: Dg,
        AudioEntity: Qg
      }), Ag
    }
  },
  42759: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => bx
    });
    var Zx = gx(757),
      Px = gx(41336);
    const Ux = 4e4;
    class bx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = xx, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(xx, px, gx) {
        const Ux = (0, Zx.ab)(xx),
          bx = (0, Zx.ab)(px),
          Fx = (0, Zx.ab)(gx),
          fx = this.now();
        if (Ux !== this.lastChunkX || bx !== this.lastChunkY || Fx !== this.lastChunkZ) {
          this.lastChunkX = Ux, this.lastChunkY = bx, this.lastChunkZ = Fx, this.lastChunkId = (0, Px.c)(Ux, bx, Fx), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, fx);
          for (const [xx, px] of this.editedAt) {
            if (px >= fx - 3e5) break;
            this.editedAt.delete(xx)
          }
        } else this.editedAt.set(this.lastChunkId, fx)
      }
      chunksEditedSince(xx) {
        const px = [];
        for (const [gx, Zx] of this.editedAt) Zx >= xx && px.push(gx);
        return px
      }
    }
  },
  42800: (xx, px, gx) => {
    gx.d(px, {
      e: () => Np,
      i: () => Mp,
      j: () => yp,
      k: () => Gp
    });
    var Zx = gx(2994),
      Px = gx(11121),
      Ux = gx(40243),
      bx = gx(40245),
      Fx = gx(1754),
      fx = gx(39780),
      zx = gx(42715),
      kx = gx(42710),
      sx = gx(3107),
      ax = gx(41488),
      wx = gx(42809),
      Nx = gx(792),
      lx = gx(475),
      Ix = gx(32),
      cx = gx(2431),
      vx = gx(3914),
      dx = gx(47),
      Yx = gx(2378),
      qx = gx(2355),
      hx = gx(5109);
    class nx {
      constructor(xx) {
        this.storeForMs = xx, this.clicks = new hx.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const xx = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < xx;) this.clicks.dequeue()
      }
      getNumClicksInMs(xx) {
        let px = 0;
        return this.clicks.forEach((gx => {
          gx > Date.now() - xx && px++
        })), px
      }
      getMaxClickSeparationInMs(xx) {
        if (0 === this.clicks.size) return this.storeForMs;
        let px = 0,
          gx = Date.now() - xx;
        this.clicks.forEach((Zx => {
          Zx < Date.now() - xx || (px = Math.max(px, Math.abs(Zx - gx)), gx = Zx)
        }));
        const Zx = Math.abs(Date.now() - gx);
        return Math.max(px, Zx)
      }
    }
    class ox {
      constructor(xx) {
        this.storeForMs = xx, this.clickDownDurations = new hx.d
      }
      registerClickDownDuration(xx) {
        this.clickDownDurations.enqueue({
          dur: xx,
          atTime: Date.now()
        });
        const px = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < px;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(xx) {
        if (xx > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let px = 0,
          gx = 0;
        return this.clickDownDurations.forEach((Zx => {
          Zx.atTime > Date.now() - xx && (px++, gx = Math.max(gx, Zx.dur))
        })), `${px}:${gx}`
      }
    }
    var Lx = gx(39961),
      Tx = gx(42813),
      Cx = gx(24),
      Hx = gx(3009),
      Bx = gx(1626),
      ex = gx(3868),
      Xx = gx(5999),
      yx = gx(825),
      Dx = gx(41784),
      Jx = gx(42011),
      Qx = gx(757),
      Kx = gx(39953),
      Wx = gx(12),
      tx = gx(11659),
      Ox = gx(462),
      Vx = gx(909),
      Mx = gx(42822),
      Gx = gx(42824),
      Sx = gx(42826),
      ux = gx(41822),
      ix = gx(42836),
      rx = gx(41717),
      mx = gx(5448),
      Ex = gx(1980),
      jx = gx(3903),
      Rx = gx(4468),
      Ax = gx(39758),
      xp = gx(39762),
      pp = gx(42828),
      gp = gx(41578);
    const Zp = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function Pp() {
      var xx, px;
      return !(null === (xx = (0, Hx.c)().client) || void 0 === xx || null === (px = xx.freeCameraController) || void 0 === px || !px.movesFly())
    }

    function Up(xx) {
      const px = xx.on.bind(xx);
      xx.on = (xx, gx) => {
        Yx.C.has(xx) ? px(xx, gx) : px(xx, (px => {
          var Zx;
          return null !== (Zx = (0, Hx.c)().client) && void 0 !== Zx && Zx.isReplayMode() ? function(xx) {
            return xx in Zp
          }(xx) && Pp() ? gx(px) : void 0 : gx(px)
        }))
      }
    }
    const bp = 5e3,
      Fp = 1;
    let fp, zp = Fp,
      kp = 0;
    const sp = !0;
    let ap = sp;
    cx.d.subscribe("_ignoreBasicBoards", (xx => {
      ap = xx
    })), (0, Zx.onGameReset)((() => {
      ap = sp
    }));
    let wp = null;
    const Np = () => wp;
    let lp, Ip, cp;
    var vp, dp, Yp, qp, hp, np, op, Lp, Tp;
    const Cp = [2, 0, 1, 43, "c", "a", 9, "g", 5, "f", 4, 8, 255, "length", "b", "d", 94, "e", "undefined", void 0, 63, 6, "fromCodePoint", 7, 12, "push", null, 3, !1, 75, 91, 8191, 88, 13, 14, 231, 188, 103, 143, 140, !0, 19, "i", 104, 72, 248, 24, 115, 70, 166, "h", 61, 11, 137, 10, 139];

    function Hp(xx) {
      return typeof vp[xx] === Cp[18] ? vp[xx] = function(...xx) {
        for (Xp(xx[Cp[13]] = Cp[2], xx[Cp[5]] = '&LXnG/l^zQVD:fi97[Mj5#,4_@PH{pUEKyFk;%O=od$31+xS}YR|b?80g2w(v>aBcZAJ*Cq].et!I6Nsh~m)urW"<`T', xx[Cp[0]] = "" + (xx[Cp[1]] || ""), xx[Cp[4]] = xx[Cp[0]].length, xx[Cp[10]] = [], xx[Cp[8]] = Cp[1], xx[Cp[9]] = Cp[1], xx[Cp[7]] = -Cp[2]), xx[Cp[3]] = Cp[1]; xx[Cp[3]] < xx[Cp[4]]; xx[Cp[3]]++)
          if (xx[Cp[6]] = xx[Cp[5]].indexOf(xx[Cp[0]][xx[Cp[3]]]), xx[Cp[6]] !== -Cp[2])
            if (xx[Cp[7]] < Cp[1]) xx[Cp[7]] = xx[Cp[6]];
            else {
              Xp(xx[Cp[7]] += xx[Cp[6]] * Cp[30], xx[Cp[8]] |= xx[Cp[7]] << xx[Cp[9]], xx[Cp[9]] += (xx[Cp[7]] & Cp[31]) > Cp[32] ? Cp[33] : Cp[34]);
              do {
                Xp(xx[Cp[10]].push(xx[Cp[8]] & Cp[12]), xx[Cp[8]] >>= Cp[11], xx[Cp[9]] -= Cp[11])
              } while (xx[Cp[9]] > Cp[23]);
              xx[Cp[7]] = -Cp[2]
            } return xx[Cp[7]] > -Cp[2] && xx[Cp[10]].push((xx[Cp[8]] | xx[Cp[7]] << xx[Cp[9]]) & Cp[12]), Bp(xx[Cp[10]])
      }(dp[xx]) : vp[xx]
    }

    function Bp(...xx) {
      return xx[Cp[13]] = Cp[2], typeof qp !== Cp[18] && qp ? (new qp).decode(new hp(xx[Cp[1]])) : typeof np !== Cp[18] && np ? np.from(xx[Cp[1]]).toString("utf-8") : Tp(xx[Cp[1]])
    }

    function ep() {}

    function Xp() {
      Xp = function() {}
    }

    function yp(xx) {
      function px() {
        return xx.ZH.GPx(xx.rM)
      }
      Up(xx.inputs.down), Up(xx.inputs.up);
      for (const Zx of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const px = (px, gx) => {
          var Px, Ux;
          if (Pp()) {
            var bx;
            const Px = Zp[Zx];
            var Fx, fx;
            if (Px) null === (Fx = (0, Hx.c)().client) || void 0 === Fx || null === (fx = Fx.freeCameraController) || void 0 === fx || fx.handlefreeCamKeyPress(Px, px, gx);
            return void(gx || null !== (bx = (0, Hx.c)().client) && void 0 !== bx && bx.isReplayMode() || (xx.ZH.mPx()[Zx] = !1))
          }
          if (null !== (Px = (0, Hx.c)().client) && void 0 !== Px && null !== (Ux = Px.freeCameraController) && void 0 !== Ux && Ux.isKeyPressOverriden(px)) return;
          xx.ZH.mPx()[Zx] = gx
        };
        xx.inputs.down.on(Zx, (xx => px(xx, !0))), xx.inputs.up.on(Zx, (xx => px(xx, !1)))
      }
      xx.inputs.down.on("crouch", (() => {
        if (Pp()) return;
        if (!xx.lL.canCrouch) return;
        const px = xx.ZH.mPx();
        Cx.e.get("clientEscMenuOptions").crouchIsToggle && (px.crouchToggled = !px.crouchToggled && !px.padSneakToggled), px.padSneakToggled = !1
      }));
      const gx = () => {
        const xx = px();
        xx.isGun() && xx.inaccuracyCalculator.jump()
      };
      xx.inputs.down.on("jump", (xx => {
        Pp() || (gx(), lp(xx))
      }));
      for (const Zx of Yx.j) xx.inputs.down.on(Zx, (xx => {
        var px, gx;
        null !== (px = (0, Hx.c)().client) && void 0 !== px && null !== (gx = px.freeCameraController) && void 0 !== gx && gx.handlefreeCamKeyPress(Zx, xx, !0) && (xx.preventDefault(), xx.stopPropagation())
      })), xx.inputs.up.on(Zx, (xx => {
        var px, gx;
        null !== (px = (0, Hx.c)().client) && void 0 !== px && null !== (gx = px.freeCameraController) && void 0 !== gx && gx.handlefreeCamKeyPress(Zx, xx, !1) && (xx.preventDefault(), xx.stopPropagation())
      }));
      xx.inputs.down.on("recordGame", (() => {
        var xx, px;
        null === (xx = (0, Hx.c)().client) || void 0 === xx || null === (px = xx.gameRecorder) || void 0 === px || px.toggleRecording()
      })), xx.inputs.down.on("recordClip", (() => {
        var xx, px;
        (0, Lx.d)() || null === (xx = (0, Hx.c)().client) || void 0 === xx || null === (px = xx.gameRecorder) || void 0 === px || px.saveClip()
      }));
      for (const Zx of Yx.C) xx.inputs.down.on(Zx, (() => {
        var xx;
        if ((0, Tx.c)()) return;
        if ("replayViewerOpen" === Zx) return void Ix.m.Ak("replayViewer|requested", "toggle");
        const px = null === (xx = (0, Hx.c)().client) || void 0 === xx ? void 0 : xx.gameReplayer;
        ((0, Lx.d)() || null !== px && void 0 !== px && px.isReplayMode()) && (null === px || void 0 === px || px.handleAction(Zx))
      }));
      const Fx = new nx(3e4),
        ax = new ox(4e4);
      let wx = 0;
      const dx = xx => {
          let px = 0,
            gx = null;
          const Zx = px => null !== px && px === gx && (gx = null, xx(), !0);
          return {
            press: () => (px++, (0, Mx.b)() || (Zx(gx), gx = px), px),
            owns: xx => xx === gx,
            release: Zx
          }
        },
        hx = (xx, gx) => {
          gx && Gp(Nx.b.TouchDownFirePrimary), xx ? tx() : ((0, Jx.e)(), px().WUx()), gx || Gp(Nx.b.DownFirePrimary), Mp(!0), Fx.click();
          const Px = Fx.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Ux = Fx.getMaxClickSeparationInMs(1e4) < 20,
            bx = Fx.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (Px || Ux || bx) {
            let xx;
            if (Px) xx = 30;
            else if (Ux) xx = 50;
            else {
              if (!bx) throw new Error("???");
              xx = 70
            }(0, Zx.sendColyMessage)(sx.ik, xx)
          }
        },
        Xx = new Gx.d,
        yx = dx((() => {
          Gx.d.stopRunning();
          const xx = Date.now() - wx;
          ax.registerClickDownDuration(xx), px().JUx(), Gp(Nx.b.UpFirePrimary), Mp(!1);
          const gx = ax.clickDownDurationsCheck(4e4);
          (0, Zx.sendColyMessage)(sx.Bg, gx)
        }));
      let Dx = 0;
      xx.inputs.down.on("primary-fire", (function(xx) {
        Dx = yx.press(), yx.owns(Dx) && (wx = Date.now(), Math.abs(performance.now() - xx.timeStamp) > 5e3 || (hx(xx.altKey, "changedTouches" in xx), lp(xx)))
      })), xx.inputs.up.on("primary-fire", (function(xx) {
        yx.release(Dx) && lp(xx, !0)
      }));
      const Qx = () => {
          px().Dax(), Gp(Nx.b.DownFireSecondary), Mp(!0), xx.nZx && !xx.nZx.position && (0, kx.g)()
        },
        Kx = dx((() => {
          px().DUx(), Gp(Nx.b.UpFireSecondary), Mp(!1)
        }));
      let Wx = 0;
      xx.inputs.down.on("alt-fire", (function(xx) {
        Wx = Kx.press(), Kx.owns(Wx) && (Qx(), lp(xx))
      })), xx.inputs.up.on("alt-fire", (function(xx) {
        Kx.release(Wx) && lp(xx, !0)
      }));
      const tx = () => px().Kax();
      xx.inputs.down.on("mid-fire", (() => {
        (0, Mx.b)() || tx()
      }));
      const ix = xx => {
          (0, Zx.sendColyMessage)(sx.Gh, xx, !0)
        },
        fp = xx => {
          (0, Zx.sendColyMessage)(sx.Jh, {
            ck: xx,
            vk: sp()
          }, !0)
        };
      for (const Zx of ["SpecialAction1", "SpecialAction2"]) xx.inputs.down.on(Zx, (() => {
        ix(Zx)
      })), xx.inputs.up.on(Zx, (() => {
        fp(Zx)
      }));
      const kp = () => {
        const xx = px();
        xx.isGun() && xx.reload(Date.now())
      };
      xx.inputs.down.on("ReloadGun", kp);
      const sp = () => {
        let px = "a";
        return xx.physics.testSolid.toString().includes("bw") || (px = "b"), px
      };
      xx.inputs.down.on("OpenInventory", (xx => {
        (0, Ex.J)() || xx.preventDefault(), (0, Ex.P)(xx, "inventory", (0, Sx.d)((0, Hx.g)()))
      })), xx.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const ap = xx => {
        Ix.m.Ak("DropItemKeyPressed", xx)
      };
      xx.inputs.down.on("DropItem", (() => {
        ap(xx.ZH.mPx().crouch)
      })), xx.inputs.down.on("OpenShop", (px => {
        (0, Lx.d)() || "inGame" === Cx.e.get("gameState") && (0, Ex.N)(px, lx.k.SHOP, !(0, Px.b)(xx.lL.shopInfo))
      })), xx.inputs.down.on("OpenLobbyLeaderboard", (px => {
        (0, Lx.d)() || "inGame" === Cx.e.get("gameState") && (0, Ex.S)(px, (0, pp.e)(xx.lL), (0, jx.w)())
      })), xx.inputs.down.on("HideUi", (() => {
        Ix.m.Ak("showUi", !1)
      })), xx.inputs.up.on("HideUi", (() => {
        Ix.m.Ak("showUi", !0)
      }));
      const Np = xx => {
        0 === xx && (xx = 10), Ix.m.Ak("setSelectedInventorySlotI", xx - 1), Ix.m.Ak("numkeyPressed", xx)
      };
      for (let Zx = 1; Zx <= 10; Zx++) xx.inputs.down.on("HotBarSlot" + Zx.toString(), (() => {
        Np(Zx)
      }));
      xx.inputs.down.on("OpenTasksAndLeaderboard", (px => {
        const gx = (0, jx.z)();
        gx ? (0, Ex.W)(px, !0, gx) : (0, Ex.P)(px, "retentionFeatures", !(!xx.lL._tasks && !xx.lL._availableLeaderboards))
      })), xx.inputs.down.on("OpenCodeEditor", (px => {
        (0, Ex.W)(px, (0, ex.e)((0, Bx.c)()), (() => {
          (0, ex.l)(xx.ZH.Qq(xx.rM), "key")
        }))
      })), xx.inputs.bind("ToggleFullCoordinateOverlay", "F3"), xx.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Ix.m.Ak("toggleFullCoordinateOverlay")
      }));
      const cp = () => {
        (0, Hx.c)().client.cameraController.swapCameraZoom()
      };
      xx.inputs.down.on("SwapCameraZoom", cp), xx.inputs.down.on("OpenInviteLink", vx.e), xx.inputs.bind("Y", "KeyY"), xx.inputs.down.on("Y", (xx => {
        (0, Lx.d)() || Ix.m.Ak("YKeyPressed")
      })), xx.inputs.bind("X", "KeyX"), xx.inputs.down.on("X", (xx => {
        (0, Lx.d)() || Ix.m.Ak("XKeyPressed")
      })), xx.inputs.down.on("OpenEmoteWheel", (() => {
        Ix.m.Ak("requestEmoteWheelHoldOpen")
      })), xx.inputs.up.on("OpenEmoteWheel", (() => {
        Ix.m.Ak("requestEmoteWheelHoldRelease")
      })), xx.inputs.down.on("Zoom", (() => {
        "inGame" === Cx.e.get("gameState") && (0, Hx.c)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), xx.inputs.up.on("Zoom", (() => {
        (0, Hx.c)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), Dp();
      const vp = xx => function() {
        return Ip(), xx(...arguments)
      };

      function dp(xx) {
        "inGame" !== Cx.e.get("gameState") || (0, Ex.u)() || (Ix.m.Ak("ctrlCrouchWithoutFullscreen"), xx.preventDefault())
      }
      wp = {
        primaryFireDown: vp((xx => {
          const px = yx.press();
          return yx.owns(px) && (wx = Date.now(), hx(!1, !1), xx && Xx.start()), px
        })),
        primaryFireUp: vp((xx => {
          yx.release(xx)
        })),
        altFireDown: vp((() => {
          const xx = Kx.press();
          return Kx.owns(xx) && Qx(), xx
        })),
        altFireUp: vp((xx => {
          Kx.release(xx)
        })),
        jumpDown: vp(gx),
        specialActionDown: vp(ix),
        specialActionUp: vp(fp),
        reloadGun: vp(kp),
        dropItem: vp(ap),
        swapCameraZoom: vp(cp),
        zoom: vp((xx => {
          (0, Hx.c)().client.cameraController.setZoomKeyHeld("pad", xx)
        })),
        pickBlock: vp(tx)
      }, xx.inputs.down.on("ctrlCrouch", dp), xx.inputs.up.on("ctrlCrouch", dp), xx.inputs.bind("ctrlCrouch", "ControlLeft");
      const Yp = xx => {
        "inGame" === Cx.e.get("gameState") && xx.ctrlKey && !(0, Ex.u)() && xx.preventDefault()
      };
      document.addEventListener("keydown", Yp), document.addEventListener("keyup", Yp), document.addEventListener("keypress", Yp), xx.inputs.bind("Alt", "AltLeft", "AltRight"), xx.inputs.down.on("Alt", (xx => {
        xx.preventDefault()
      }));
      const qp = px => (0, rx.f)(xx, px),
        hp = px => (0, rx.g)(xx, px),
        np = [0, 0, 0],
        op = [0, 0, 1];
      xx.on("afterRender", (px => {
        xp.j.frame(px, xx.camera.heading, xx.camera.pitch, xp.h.drawn), (0, Ux.f)(xx.camera.heading), (0, bx.g)(xx.camera.heading), (0, rx.i)(xx, np, op), (0, Hx.c)().client.triggerGameCallback("onAfterRender", px, {
          cameraHeading: xx.camera.heading,
          cameraPitch: xx.camera.pitch,
          cameraPosition: np,
          cameraDirection: op,
          tanHalfFovX: (0, rx.b)(xx),
          tanHalfFovY: Math.tan(xx.Ts.Fpx().fov / 2),
          screenBandPct: {
            x: mx.b,
            y: (0, mx.j)()
          },
          projectWorldPosToScreenPos: qp,
          projectWorldPosToViewport: hp
        })
      })), xx.camera.cV = (0, Ax.startLookDebug)("js"), xx.inputs.RV = Ax.noteLookDroppedCopy, (0, Rx.k)("remesh") && (0, gp.l)(xx), xx.on("beforeInputs", (() => {
        if ((0, Tx.c)()) return xx.inputs.gxx.dx = 0, void(xx.inputs.gxx.dy = 0);
        if (xx.camera.gxx.dx += xx.inputs.gxx.dx, xx.camera.gxx.dy += xx.inputs.gxx.dy, 0 !== xx.inputs.gxx.dx || 0 !== xx.inputs.gxx.dy) {
          xx.ZH.getState(xx.rM, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        xx.inputs.gxx.dx = 0, xx.inputs.gxx.dy = 0
      }));
      let Lp = 0;
      const Tp = [0, 0, 0],
        Cp = [0, 0, 0],
        Hp = {
          base: Tp,
          max: Cp
        },
        Bp = xx => {
          const px = Vx.f.droppedBlockSize / 2;
          return [0, 1, 2].every((gx => xx[gx] >= Tp[gx] - px && xx[gx] <= Cp[gx] + px))
        };
      xx.on("Hs", (function(px) {
        Ix.m.Ak("noaTick", px);
        const gx = (0, Hx.c)().client;
        if (gx.triggerGameCallback("Hs", px), gx.isClientGameSessionActive()) try {
          zx.e.Hs(px)
        } catch (bx) {
          console.error("Error ticking audio entities", bx)
        }
        if (!xx.ZH.VPx(xx.rM).isAlive) return;
        Date.now() - Lp > 9e3 && (! function() {
          const xx = (0, Hx.g)();
          "number" === typeof xx.lL.speedMultiplier && "number" === typeof xx.lL.jumpAmount && (0, Zx.sendColyMessage)(sx.ki, {
            Tb: (0, Ox.d)(xx.lL.speedMultiplier),
            Cb: (0, Ox.b)(xx.lL.jumpAmount),
            Hb: (0, Ox.d)(xx.lL.crouchingSpeed),
            Bb: (0, Ox.d)(xx.lL.walkingSpeed),
            eb: (0, Ox.d)(xx.lL.runningSpeed),
            Xb: (0, Ox.b)(xx.IZx),
            yb: xx.ZH.pPx(xx.rM).jumpForce,
            Db: xx.ZH.hxx(1).width,
            Jb: xx.ZH.hxx(1).height,
            Qb: xx.ZH.k_(1).Qb
          }, !0)
        }(), Lp = Date.now());
        const Px = xx.ZH.mPx();
        if ((Px.jump || Px.forward || Px.backward || Px.left || Px.right || Px.sprint) && Ix.m.Ak("usedKeyboard"), xx.ZH.oPx(xx.rM) && !0 === xx.lL.canPickUpItems) {
          const px = xx.ZH.Qq(xx.rM),
            gx = (0, qx.q)(zp),
            Px = (0, qx.s)(zp);
          Tp[0] = px[0] - gx, Tp[1] = px[1] - .6 * Px, Tp[2] = px[2] - gx, Cp[0] = px[0] + gx, Cp[1] = px[1] + Vx.f.hc + .6 * Px, Cp[2] = px[2] + gx;
          const Ux = xx.ZH.Jkx(Hp, xx.ZH.names.autoRotate),
            {
              itemDropPrediction: bx
            } = (0, Hx.c)().client,
            Fx = Zx.offlineInputReplay.holdsInput();
          if (Ux.length > 0)
            for (const zx of Ux) {
              const px = xx.ZH.getState(zx, "itemState");
              if (void 0 === px || Date.now() - px.creationTime < 500) continue;
              let gx = zx,
                Px = null;
              if (px.Fg) {
                const xx = bx.pickupTarget(zx, Bp, Fx);
                if (null === xx) continue;
                ({
                  Ub: gx,
                  zb: Px
                } = xx)
              }
              const Ux = xx.ZH.getState(gx, "itemState");
              if (Ux.Fg && null === Px) continue;
              let ax = 0,
                wx = null,
                Nx = !1;
              if (0 === Ux.amount) Nx = !0;
              else {
                const {
                  amountPickedUp: px
                } = xx.ZH.hPx(xx.rM).pickUpItem({
                  name: Ux.name,
                  typeObj: Ux.typeObj,
                  amount: Ux.amount,
                  attributes: Ux.attributes
                });
                if (ax = px, 0 === ax) continue;
                wx = ux.b.pickUp(Ux, ax), Ux.amount -= ax, Ux.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Ux.amount ? Nx = !0 : Ux.creationTime = Date.now() + bp
              }
              const lx = (0, Hx.c)().client.inventoryPrediction.record(wx);
              (0, Zx.sendColyMessage)(sx.Ah, {
                Ub: null === Px ? gx : "",
                bb: ax,
                Fb: kx.c,
                fb: lx,
                zb: Px
              }, !0), Nx && (Fx && bx.onPickedUpOffline(gx, lx, Px), null === Px && xx.ZH.deleteEntity(gx));
              fx.c.play("pickUp", Vx.f.pickupSoundVol).rate(1 + Math.random() * Vx.f.pickupSoundRateVariation)
            }
        }
        if (!xx.ZH.NPx(xx.rM)) return;
        const Ux = xx.inputs.gxx.bPx;
        if (0 !== Ux) {
          const px = Ux > 0 ? 1 : -1;
          xx.inputs.state["mid-fire"] || xx.inputs.state.Alt || !xx.lL.useInventory ? (xx.inputs.state["mid-fire"] && Ix.m.Ak("requestEmoteWheelClose"), (0, Hx.c)().client.cameraController.handleScrollZoom(px)) : Ix.m.Ak("ScrollInventorySlot", px)
        }
      })), cx.d.subscribe("droppedItemScale", (xx => {
        zp = "number" === typeof xx && isFinite(xx) ? xx : Fp
      }))
    }

    function Dp() {
      const xx = (0, Hx.g)();
      if (xx)
        for (const px in Yx.r) {
          xx.inputs.unbind(px);
          for (const gx of Yx.r[px]) xx.inputs.bind(px, gx)
        }
    }
    Xp(vp = {}, dp = [")FwK5I$o![45.]IP}5zQxB/?M8gg,>_k_pzUtCKtGc&Z#}D==n>EjCk^1ZP", "sDwz~2/!Ta,wt~[=vZiEFbDfh9", ';*"{O>hl7M2GSw0pv4"bP83f}:', "^BoQQ;boUM", "1ll0b=~k&B&N9P^jXG%0<RAwZ9X8L", "C+Z|h2^!NM", "?8El+|CBPi)6^P*E", "IgKY9a6|s:v(G=]OTz9I6I&", "/kQ8?g[fPaZiM><,w%0b$k/^ABV!AYAUc[IPl}YLY:Sb)P7o92K|lt+fsM3", ";8_U{ShFBv6vvnbF", 'j]^bO8"[D(gIv_B%g*|z)O?kVZ]hJH:ON@?0[)Pb*j_}9m)FP9X', "va@Upe8U}9FHYv,d`5W]l0fjIz}CuG", "b8G0W2Mc0fTJZ@9Ht[*V&0Il)v]e6@L_A*&|2?7zSvN,r_B%QK`l", "VG7y:t9L@5eY&9hPX#b65]RX", ")n0b>u+jxBsg9X", "Q:$|V2&", "mZOI,Oc:Wj,|GnLEh|)6laJfZB*K(mTdb}pVf", "J}X|zWr[B?:4c9,FI%ft(.W*;cps1SJUp*m|}|XWjj]eHSPd~Z6IhO^?:#", '04sGk(Lk*ccYDXa_"ZYlU]_X', "nBa{Vad2:a)Dw%6jx:[|KoppX2t6~G", "/BtzuR&_s?tp:S%_8Qf0h;I_#js,Z;U$ga78Z.ixQ[y", "bZdHBuUM[2(D9i&3UL", "@]/IFr^Lm9", "$a,^IauFLQ+C+7K%JQEGG0Df&9>BEPio3:SeGsN_>zKskHQMxaNbLvoU^", '~(aQY=#?!aXl0OU_"e#^3Y"pw[p5=iapl3<e5)IW([%FEig$.*b?Zx+jw[cxL', 'daVKPb"4n', 'I50eKb^"e[(D%7]Ei:;V$%dB>Dy.y}2d(Q?VN0Zpi(giK)_k5v8Y{', "G4Z8oS|^E9qKl%&$1FAz<]uxHa:.V/Vjm+Q||=1Mkvttlm[=%}t?(=`k;8$0L", "^PO^A;jk7MuzsOW{>%p^Y=B|iBdV8@^MKQjp5(/Ct5eJ5H$j%9X", 'V4"eLuTbG2"j)PL3i2IR06/jL9.qvv<7YPdUUh8*NM*hL', "`+kVjODjeasqkP%U<(78&.&", ",|m?hb|L", "/2Y.H)zx]wm96G/O.Dn", "G4j.zI=^9:n|R@>$h(BGZ.bo_f)x|OgF=4V!1k0Sa(zZukT$qaX", "H8Qls2Cp5jcY,>,{8FGVs]YL", "8Flbc0~2;j$bcHE%3ajKTI1Mh:vh|H7oyFn", "tlYH@]zxta%s99T7l4S{p>ZL", "Y5}Q6C(pHixGo)v;5vX!60Q@>DY", "9M:tCstU$i#mkXB;t*sbk!=~D[deJnW7;tx0K8sse[MnV/i", 'Pxoe;S^"&Aag1]b{$]Eb*}/~=f;0afU$d|Llwq~L', "c4hl4]Ib_foe&.,dT&", ')5FHjO9L6zrJZf/jW5=G]C;:z0)tlR8opx,{HO/fKvK}v)&3"qBYlR5X', "4o5Vb.!^hBT;w>,o8]i0Fe`rzVab<kL[$:Jz", "d[8^3|%S6i_s:n", "aZEb~2MWt5tt3)c$J%r]talM)c.v4PeM", "dlIPXu$xt(r;(qc$r5.Q2q@?_wvbkmcM%|wz^R:xL:_IDmpp4p|z", "m(2|JaCphvLy}9;%gnd!BwooLQ", "Ron.qs.WQ[.,~_<$`an", "Q:>E$kVwAvfHTCzEE*sl", "9Bc8b|toofthL", "p]8YPOL?t[!JbnGOCe]IVt&", "!Z#{{k&", 'XM)6N+&;6gqG"Pw;[8}ecx8U)c=eTC;_:o/RVaAwu8XN2>G3mq_l', "tZJKvvoUIib(GHFMTFBQxmDLn:|h1}z", "}54ydkvxP(Wtc(ho%9q{7I.xLv6z:(sPV4$HA~$otZm?.(>;K|9lWbT:Di", "6lEY3g!B.5`ci/hFLouP!~_b+(xA^R*_", "h|Ne6tuW+?#lWC=E@*PK%oxoKBg", "(PN^F>wozVx{dG?o", '4pXH/?D^lwQl:nej:]y8`e5;"c!YWC{U~ln', "[KRKLvtlm2xei/a;r|AzevjfujZM:=?kHQupxB+^c?TLC.C@", ";9EYa.Z4aB0I?Yl_NlRzyetw|8+0#7H;H8,{Om~^^00G$f*EH*DV", ":xX/)(u_C8%^fvq@hnGR7b0^e5rqz9({;:[lP(LjqfR_|mgk1azU%k[?l", ".nlIgs>SK9ZG>_l_T}mK+B8oaMpCs((p!*<8/?lza9y.=(;Eq8PKyhKtG", "sqIpR632E9qY/uMo{L", "X32|it>S,fJhn]ojPF&y38=L", "]878,b1U1i#shn|{9lut7O0d~M,51HoEKQzl>6/?s?bkon", "2}o8H)^fS:iaK]]jw5X", "i9I?;StxX8tM[}y4*Q/E[~RXK9", 'JnN^bx"4S:!6zneM?}*VdSp^ID8C2v_{r|u?J.U_Cj', "Bi.YP)*lz[9[@7g$<e`lu+tx`ade}(F[EopV", "M9K84]Txy2<,4ie@IZTzR*XMTDZK~G", "1EQ!>uj?I[[[R>oEDGp^=Y/f$56Ml/Up!ZdU5(&", "Ht}Q3gDd+Dg(3qu{ML", "}]LUXxzMR2Ai1n/O[vMpe}A:vZ_a>.oMy2r]y8j?}9sLdG", "w%pt%ev_*82K=m?kd2_ySwYrL9O{5nG3<5/E!}0SD[sGP/", "O*AKmbmFBv[C9HeMl3X", "Z%a{2s)L", "02G0ry)L", "ay?U_JVu", "O>PhdUb1", '9UY+&,"u', "Q#*n<,d", "I~Y++,Ou", "394_9KgO", "Xs*D", "X{^=4?l>"]), Xp(Yp = function(...xx) {
      Xp(xx[Cp[13]] = Cp[1], xx[-Cp[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], xx[Cp[14]] = Cp[19], xx[Cp[0]] = []);
      try {
        Xp(xx[Cp[14]] = Object, xx[Cp[0]][Cp[25]]("".__proto__.constructor.name))
      } catch (dp) {}
      xx: for (xx[Cp[15]] = Cp[1]; xx[Cp[15]] < xx[-Cp[16]][Cp[13]]; xx[Cp[15]]++) try {
        for (xx[Cp[14]] = xx[-Cp[16]][xx[Cp[15]]](), xx[Cp[17]] = Cp[1]; xx[Cp[17]] < xx[Cp[0]][Cp[13]]; xx[Cp[17]]++)
          if (typeof xx[Cp[14]][xx[Cp[0]][xx[Cp[17]]]] === Cp[18]) continue xx;
        return xx[Cp[14]]
      } catch (dp) {}
      return xx[Cp[14]] || this
    }() || {}, qp = Yp.TextDecoder, hp = Yp.Uint8Array, np = Yp.xs, op = Yp.String || String, Lp = Yp.Array || Array, Tp = function(...xx) {
      return Xp(xx[Cp[13]] = Cp[1], xx[Cp[5]] = new Lp(128), xx[Cp[14]] = op[Cp[22]] || op.fromCharCode, xx[Cp[0]] = []),
        function(...px) {
          for (Xp(px[Cp[13]] = Cp[2], px[Cp[5]] = Cp[19], px[Cp[14]] = Cp[19], px[Cp[4]] = px[Cp[1]][Cp[13]], xx[Cp[0]][Cp[13]] = Cp[1]), px[Cp[10]] = Cp[1]; px[Cp[10]] < px[Cp[4]];) Xp(px[Cp[14]] = px[Cp[1]][px[Cp[10]]++], px[Cp[14]] <= 127 ? px[Cp[5]] = px[Cp[14]] : px[Cp[14]] <= 223 ? px[Cp[5]] = (31 & px[Cp[14]]) << Cp[21] | px[Cp[1]][px[Cp[10]]++] & Cp[20] : px[Cp[14]] <= 239 ? px[Cp[5]] = (15 & px[Cp[14]]) << Cp[24] | (px[Cp[1]][px[Cp[10]]++] & Cp[20]) << Cp[21] | px[Cp[1]][px[Cp[10]]++] & Cp[20] : op[Cp[22]] ? px[Cp[5]] = (px[Cp[14]] & Cp[23]) << 18 | (px[Cp[1]][px[Cp[10]]++] & Cp[20]) << Cp[24] | (px[Cp[1]][px[Cp[10]]++] & Cp[20]) << Cp[21] | px[Cp[1]][px[Cp[10]]++] & Cp[20] : (px[Cp[5]] = Cp[20], px[Cp[10]] += Cp[27]), xx[Cp[0]][Cp[25]](xx[Cp[5]][px[Cp[5]]] || (xx[Cp[5]][px[Cp[5]]] = xx[Cp[14]](px[Cp[5]]))));
          return xx[Cp[0]].join("")
        }
    }()), Xp(cp = (...xx) => {
      Xp(xx[Cp[13]] = Cp[2], xx[Cp[5]] = Cp[1]);
      for (const px in xx[Cp[1]]) {
        function gx(...xx) {
          xx[Cp[13]] = Cp[1]
        }
        Hp(76) in ep && gx(), xx[Cp[5]]++
      }
      return xx[Cp[5]]
    }, Ip = (...xx) => {
      if (xx[Cp[13]] = Cp[1], Hp(77) in ep && function(...xx) {
          Xp(xx[Cp[13]] = Cp[1], xx[Cp[4]] = function(...px) {
            return Xp(px[Cp[13]] = Cp[27], px[-Cp[29]] = {}), px[Cp[0]].length !== px[Cp[1]].length + px[Cp[2]].length ? Cp[28] : xx[Cp[2]](px[Cp[1]], px[Cp[2]], px[Cp[0]], Cp[1], Cp[1], Cp[1], px[-Cp[29]])
          }, xx[Cp[2]] = function(...px) {
            return Xp(px[Cp[13]] = Cp[23], px[Cp[23]] = Cp[28]), px[Cp[8]] >= px[Cp[0]].length ? Cp[40] : px[Cp[21]]["" + px[Cp[27]] + px[Cp[10]] + px[Cp[8]]] !== Cp[19] ? px[Cp[21]]["" + px[Cp[27]] + px[Cp[10]] + px[Cp[8]]] : (px[Cp[0]][px[Cp[8]]] === px[Cp[1]][px[Cp[27]]] && px[Cp[0]][px[Cp[8]]] === px[Cp[2]][px[Cp[10]]] ? px[Cp[23]] = xx[Cp[2]](px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]] + Cp[2], px[Cp[10]], px[Cp[8]] + Cp[2], px[Cp[21]]) || xx[Cp[2]](px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]], px[Cp[10]] + Cp[2], px[Cp[8]] + Cp[2], px[Cp[21]]) : px[Cp[0]][px[Cp[8]]] === px[Cp[1]][px[Cp[27]]] ? px[Cp[23]] = xx[Cp[2]](px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]] + Cp[2], px[Cp[10]], px[Cp[8]] + Cp[2], px[Cp[21]]) : px[Cp[0]][px[Cp[8]]] === px[Cp[2]][px[Cp[10]]] && (px[Cp[23]] = xx[Cp[2]](px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]], px[Cp[10]] + Cp[2], px[Cp[8]] + Cp[2], px[Cp[21]])), px[Cp[21]]["" + px[Cp[27]] + px[Cp[10]] + px[Cp[8]]] = px[Cp[23]], px[Cp[23]])
          }, console.log(xx[Cp[4]]))
        }(), kp++ === Cp[8]) {
        if ((0, dx.l)()) {
          function px(xx) {
            var px, gx, Zx, Px, Ux, bx, Fx;
            for (Xp(px = "" + (xx || ""), gx = px.length, Zx = [], Px = Cp[1], Ux = Cp[1], bx = -Cp[2]), Fx = Cp[1]; Fx < gx; Fx++) {
              var fx = ';u$1Ms[EkPm]v.DC%I!~YBtbdFS/+o><L`A,i3x#h2"n:JXf&Hp9@z|ZweWQr({KNy}Vl6^gaRTU0O4G?c=5_*7q)j8'.indexOf(px[Fx]);
              if (fx !== -Cp[2])
                if (bx < Cp[1]) bx = fx;
                else {
                  Xp(bx += fx * Cp[30], Px |= bx << Ux, Ux += (bx & Cp[31]) > Cp[32] ? Cp[33] : Cp[34]);
                  do {
                    Xp(Zx.push(Px & Cp[12]), Px >>= Cp[11], Ux -= Cp[11])
                  } while (Ux > Cp[23]);
                  bx = -Cp[2]
                }
            }
            return bx > -Cp[2] && Zx.push((Px | bx << Ux) & Cp[12]), Bp(Zx)
          }

          function gx(...xx) {
            return xx[Cp[13]] = Cp[2], typeof vp[xx[Cp[1]]] === Cp[18] ? vp[xx[Cp[1]]] = px(dp[xx[Cp[1]]]) : vp[xx[Cp[1]]]
          }

          function Zx(...xx) {
            xx[Cp[13]] = Cp[1]
          }
          gx(78) + "5" in ep && Zx(), (0, ax[Cp[14]])("4 ")
        }
        if (!dx[Cp[42]]) {
          function Px(...xx) {
            for (Xp(xx[Cp[13]] = Cp[2], xx[Cp[5]] = '(13]5)7=@!0uz{}>txfbQ[dSXv`Zoq|DTOs,RGIeV"62~*wc<;UFY&_pNM$EaL+r4j:Jkm9l?/H8h.PgBy^AKi#WC%n', xx[Cp[10]] = "" + (xx[Cp[1]] || ""), xx[Cp[35]] = xx[Cp[10]].length, xx[Cp[15]] = [], xx[Cp[17]] = Cp[1], xx[Cp[38]] = Cp[1], xx[Cp[37]] = -Cp[2]), xx[Cp[11]] = Cp[1]; xx[Cp[11]] < xx[Cp[35]]; xx[Cp[11]]++)
              if (xx[-Cp[36]] = xx[Cp[5]].indexOf(xx[Cp[10]][xx[Cp[11]]]), xx[-Cp[36]] !== -Cp[2])
                if (xx[Cp[37]] < Cp[1]) xx[Cp[37]] = xx[-Cp[36]];
                else {
                  Xp(xx[Cp[37]] += xx[-Cp[36]] * Cp[30], xx[Cp[17]] |= xx[Cp[37]] << xx[Cp[38]], xx[Cp[38]] += (xx[Cp[37]] & Cp[31]) > Cp[32] ? Cp[33] : Cp[34]);
                  do {
                    Xp(xx[Cp[15]].push(xx[Cp[17]] & Cp[12]), xx[Cp[17]] >>= Cp[11], xx[Cp[38]] -= Cp[11])
                  } while (xx[Cp[38]] > Cp[23]);
                  xx[Cp[37]] = -Cp[2]
                } return xx[Cp[37]] > -Cp[2] && xx[Cp[15]].push((xx[Cp[17]] | xx[Cp[37]] << xx[Cp[38]]) & Cp[12]), Bp(xx[Cp[15]])
          }

          function Ux(...xx) {
            return xx[Cp[13]] = Cp[2], typeof vp[xx[Cp[1]]] === Cp[18] ? vp[xx[Cp[1]]] = Px(dp[xx[Cp[1]]]) : vp[xx[Cp[1]]]
          }

          function bx() {
            var xx;
            Xp(xx = function(...px) {
              return Xp(px[Cp[13]] = Cp[23], px[Cp[23]] = Cp[28]), px[Cp[8]] >= px[Cp[0]].length ? Cp[40] : px[Cp[21]]["" + px[Cp[27]] + px[Cp[10]] + px[Cp[8]]] !== Cp[19] ? px[Cp[21]]["" + px[Cp[27]] + px[Cp[10]] + px[Cp[8]]] : (px[Cp[0]][px[Cp[8]]] === px[Cp[1]][px[Cp[27]]] && px[Cp[0]][px[Cp[8]]] === px[Cp[2]][px[Cp[10]]] ? px[Cp[23]] = xx(px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]] + Cp[2], px[Cp[10]], px[Cp[8]] + Cp[2], px[Cp[21]]) || xx(px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]], px[Cp[10]] + Cp[2], px[Cp[8]] + Cp[2], px[Cp[21]]) : px[Cp[0]][px[Cp[8]]] === px[Cp[1]][px[Cp[27]]] ? px[Cp[23]] = xx(px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]] + Cp[2], px[Cp[10]], px[Cp[8]] + Cp[2], px[Cp[21]]) : px[Cp[0]][px[Cp[8]]] === px[Cp[2]][px[Cp[10]]] && (px[Cp[23]] = xx(px[Cp[1]], px[Cp[2]], px[Cp[0]], px[Cp[27]], px[Cp[10]] + Cp[2], px[Cp[8]] + Cp[2], px[Cp[21]])), px[Cp[21]]["" + px[Cp[27]] + px[Cp[10]] + px[Cp[8]]] = px[Cp[23]], px[Cp[23]])
            }, console.log((function(...px) {
              return Xp(px[Cp[13]] = Cp[27], px[Cp[39]] = {}), px[Cp[0]].length !== px[Cp[1]].length + px[Cp[2]].length ? Cp[28] : xx(px[Cp[1]], px[Cp[2]], px[Cp[0]], Cp[1], Cp[1], Cp[1], px[Cp[39]])
            })))
          }
          Ux(79) in ep && bx(), kp = Cp[1]
        }
      }
    }), lp = function(xx) {
      function px(...xx) {
        return xx[Cp[13]] = Cp[2], typeof vp[xx[Cp[1]]] === Cp[18] ? vp[xx[Cp[1]]] = function(...xx) {
          for (Xp(xx[Cp[13]] = Cp[2], xx[Cp[2]] = 'dTu=k?^fA@vFaPMUx[ImYe89g}")O7cr_tZ>3hqj;s0wo!y]4`DV/npJBz6Q~1#:C$Li{%H2(lSRb+&5<,E.*XWGNK|', xx[Cp[0]] = "" + (xx[Cp[1]] || ""), xx[Cp[27]] = xx[Cp[0]].length, xx[-Cp[44]] = [], xx[Cp[8]] = Cp[1], xx[Cp[21]] = Cp[1], xx[-Cp[43]] = -Cp[2]), xx[-Cp[41]] = Cp[1]; xx[-Cp[41]] < xx[Cp[27]]; xx[-Cp[41]]++)
            if (xx[Cp[42]] = xx[Cp[2]].indexOf(xx[Cp[0]][xx[-Cp[41]]]), xx[Cp[42]] !== -Cp[2])
              if (xx[-Cp[43]] < Cp[1]) xx[-Cp[43]] = xx[Cp[42]];
              else {
                Xp(xx[-Cp[43]] += xx[Cp[42]] * Cp[30], xx[Cp[8]] |= xx[-Cp[43]] << xx[Cp[21]], xx[Cp[21]] += (xx[-Cp[43]] & Cp[31]) > Cp[32] ? Cp[33] : Cp[34]);
                do {
                  Xp(xx[-Cp[44]].push(xx[Cp[8]] & Cp[12]), xx[Cp[8]] >>= Cp[11], xx[Cp[21]] -= Cp[11])
                } while (xx[Cp[21]] > Cp[23]);
                xx[-Cp[43]] = -Cp[2]
              } return xx[-Cp[43]] > -Cp[2] && xx[-Cp[44]].push((xx[Cp[8]] | xx[-Cp[43]] << xx[Cp[21]]) & Cp[12]), Bp(xx[-Cp[44]])
        }(dp[xx[Cp[1]]]) : vp[xx[Cp[1]]]
      }
      if ((arguments[px(80)] > Cp[2] && arguments[Cp[2]] !== Cp[19] ? arguments[Cp[2]] : Cp[28]) && (0, ix[Cp[9]])(xx)) return;
      const gx = window[px(81)];
      if (typeof gx !== px(82) + "on" || xx instanceof gx || (0, Wx.F)(xx)) {
        function Zx(...xx) {
          for (Xp(xx[Cp[13]] = Cp[2], xx[Cp[5]] = '>eOtNRkCDqGYJSIshdPp/#=Wf86[2uQXvz~wx|`4j$;7n]Z"gy@!_,93r:F0<LT%)B}H1&5(?M.*caAoE+KbU{i^Vml', xx[-Cp[45]] = "" + (xx[Cp[1]] || ""), xx[Cp[4]] = xx[-Cp[45]].length, xx[Cp[10]] = [], xx[Cp[17]] = Cp[1], xx[-Cp[46]] = Cp[1], xx[Cp[23]] = -Cp[2]), xx[Cp[11]] = Cp[1]; xx[Cp[11]] < xx[Cp[4]]; xx[Cp[11]]++)
            if (xx[Cp[6]] = xx[Cp[5]].indexOf(xx[-Cp[45]][xx[Cp[11]]]), xx[Cp[6]] !== -Cp[2])
              if (xx[Cp[23]] < Cp[1]) xx[Cp[23]] = xx[Cp[6]];
              else {
                Xp(xx[Cp[23]] += xx[Cp[6]] * Cp[30], xx[Cp[17]] |= xx[Cp[23]] << xx[-Cp[46]], xx[-Cp[46]] += (xx[Cp[23]] & Cp[31]) > Cp[32] ? Cp[33] : Cp[34]);
                do {
                  Xp(xx[Cp[10]].push(xx[Cp[17]] & Cp[12]), xx[Cp[17]] >>= Cp[11], xx[-Cp[46]] -= Cp[11])
                } while (xx[-Cp[46]] > Cp[23]);
                xx[Cp[23]] = -Cp[2]
              } return xx[Cp[23]] > -Cp[2] && xx[Cp[10]].push((xx[Cp[17]] | xx[Cp[23]] << xx[-Cp[46]]) & Cp[12]), Bp(xx[Cp[10]])
        }

        function Px(...xx) {
          return xx[Cp[13]] = Cp[2], typeof vp[xx[Cp[1]]] === Cp[18] ? vp[xx[Cp[1]]] = Zx(dp[xx[Cp[1]]]) : vp[xx[Cp[1]]]
        }
        if (xx[Px(83) + Px(84)] === Cp[28])(0, ax[Cp[14]])("2 " + (0, wx[Cp[4]])(xx));
        else {
          function Ux(...xx) {
            for (Xp(xx[Cp[13]] = Cp[2], xx[Cp[5]] = 'D0>U~g^&A<fYz`:KBijT{ob%9N+ECwS4;V7d!n]qlsJMp8r?vZWhmF1=$.L(X[6kG5yI|*tRce_/xHOa#)Q}@2,"u3P', xx[Cp[0]] = "" + (xx[Cp[1]] || ""), xx[Cp[4]] = xx[Cp[0]].length, xx[Cp[10]] = [], xx[Cp[47]] = Cp[1], xx[-Cp[48]] = Cp[1], xx[Cp[30]] = -Cp[2]), xx[Cp[11]] = Cp[1]; xx[Cp[11]] < xx[Cp[4]]; xx[Cp[11]]++)
              if (xx[Cp[42]] = xx[Cp[5]].indexOf(xx[Cp[0]][xx[Cp[11]]]), xx[Cp[42]] !== -Cp[2])
                if (xx[Cp[30]] < Cp[1]) xx[Cp[30]] = xx[Cp[42]];
                else {
                  Xp(xx[Cp[30]] += xx[Cp[42]] * Cp[30], xx[Cp[47]] |= xx[Cp[30]] << xx[-Cp[48]], xx[-Cp[48]] += (xx[Cp[30]] & Cp[31]) > Cp[32] ? Cp[33] : Cp[34]);
                  do {
                    Xp(xx[Cp[10]].push(xx[Cp[47]] & Cp[12]), xx[Cp[47]] >>= Cp[11], xx[-Cp[48]] -= Cp[11])
                  } while (xx[-Cp[48]] > Cp[23]);
                  xx[Cp[30]] = -Cp[2]
                } return xx[Cp[30]] > -Cp[2] && xx[Cp[10]].push((xx[Cp[47]] | xx[Cp[30]] << xx[-Cp[48]]) & Cp[12]), Bp(xx[Cp[10]])
          }

          function bx(...xx) {
            return xx[Cp[13]] = Cp[2], typeof vp[xx[Cp[1]]] === Cp[18] ? vp[xx[Cp[1]]] = Ux(dp[xx[Cp[1]]]) : vp[xx[Cp[1]]]
          }

          function Fx(...xx) {
            Xp(xx[Cp[13]] = Cp[1], xx[-Cp[55]] = function(...xx) {
              if (Xp(xx[Cp[13]] = Cp[2], xx[-Cp[49]] = xx[Cp[1]].length), xx[-Cp[49]] < Cp[0]) return Cp[1];
              if (Xp(xx[Cp[0]] = Math.max(...xx[Cp[1]]), xx[Cp[4]] = Math.min(...xx[Cp[1]])), xx[Cp[0]] === xx[Cp[4]]) return Cp[1];
              for (Xp(xx[Cp[21]] = Array(xx[-Cp[49]] - Cp[2]).fill(Number.MAX_SAFE_INTEGER), xx[Cp[8]] = Array(xx[-Cp[49]] - Cp[2]).fill(Number.MIN_SAFE_INTEGER), xx[Cp[51]] = Math.ceil((xx[Cp[0]] - xx[Cp[4]]) / (xx[-Cp[49]] - Cp[2])), xx[Cp[50]] = Cp[1]), xx[Cp[42]] = Cp[1]; xx[Cp[42]] < xx[-Cp[49]]; xx[Cp[42]]++) xx[Cp[1]][xx[Cp[42]]] !== xx[Cp[4]] && xx[Cp[1]][xx[Cp[42]]] !== xx[Cp[0]] && Xp(xx[Cp[50]] = Math.floor((xx[Cp[1]][xx[Cp[42]]] - xx[Cp[4]]) / xx[Cp[51]]), xx[Cp[21]][xx[Cp[50]]] = Math.min(xx[Cp[21]][xx[Cp[50]]], xx[Cp[1]][xx[Cp[42]]]), xx[Cp[8]][xx[Cp[50]]] = Math.max(xx[Cp[8]][xx[Cp[50]]], xx[Cp[1]][xx[Cp[42]]]));
              for (Xp(xx[-Cp[53]] = Number.MIN_SAFE_INTEGER, xx[Cp[54]] = xx[Cp[4]]), xx[Cp[52]] = Cp[1]; xx[Cp[52]] < xx[-Cp[49]] - Cp[2]; xx[Cp[52]]++) xx[Cp[21]][xx[Cp[52]]] === Number.MAX_SAFE_INTEGER && xx[Cp[8]][xx[Cp[52]]] === Number.MIN_SAFE_INTEGER || Xp(xx[-Cp[53]] = Math.max(xx[-Cp[53]], xx[Cp[21]][xx[Cp[52]]] - xx[Cp[54]]), xx[Cp[54]] = xx[Cp[8]][xx[Cp[52]]]);
              return xx[-Cp[53]] = Math.max(xx[-Cp[53]], xx[Cp[0]] - xx[Cp[54]]), xx[-Cp[53]]
            }, console.log(xx[-Cp[55]]))
          }
          bx(85) in ep && Fx(), cp(xx) < Cp[54] ? (0, ax[Cp[14]])("3 ") : Ip()
        }
      } else(0, ax[Cp[14]])("5 ")
    }, Ix.m.subscribe("customBindingsChanged", (() => {
      Dp()
    }));
    let Jp = !1,
      Qp = !1;
    const Kp = () => Jp || Qp && Xx.d.isInGame(),
      Wp = xx => {
        Kp() && xx.preventDefault()
      };
    Ix.m.subscribe("displaymodeFullscreenChange", (xx => {
      tp()
    })), Ix.m.subscribe("pointerLockUpdate", (xx => {
      Jp = xx, tp(), Op()
    })), Ix.m.subscribe("freeCursorUpdate", (xx => {
      Qp = xx, tp(), Op()
    }));
    const tp = () => {
        window.removeEventListener("wheel", Wp), yx.isIframed && !(0, Fx.r)() && (Jp || Qp) && window.addEventListener("wheel", Wp, {
          passive: !1
        })
      },
      Op = () => {
        window.removeEventListener("wheel", Vp), (Jp || Qp) && window.addEventListener("wheel", Vp, {
          passive: !1
        })
      },
      Vp = xx => {
        !0 === xx.ctrlKey && Kp() && xx.preventDefault()
      };

    function Mp(xx) {
      Ix.m.Ak("QTEMouseState", {
        isDown: xx
      })
    }

    function Gp(xx) {
      var px, gx, Px, Ux, bx, Fx, fx, zx;
      const kx = (0, Hx.g)();
      kx.nZx = null !== (px = function(xx, px) {
        var gx, Zx;
        if (!ap) return null;
        const Px = xx.bloxd;
        fp ??= Px.getMetaInfo("Board").rootId;
        const Ux = null !== (gx = null === px || void 0 === px ? void 0 : px.hpx) && void 0 !== gx ? gx : null;
        if (!Ux || Px.getMetaInfo(Ux).rootId !== fp) return null;
        const bx = null !== (Zx = null === px || void 0 === px ? void 0 : px.position) && void 0 !== Zx ? Zx : null;
        if (Px.playerCanChangePos(xx.rM, bx[0], bx[1], bx[2])) return null;
        const Fx = (xx, px, gx) => {
          const Zx = Px.blockDataOwner.getBlockData(xx, px, gx),
            Ux = null === Zx || void 0 === Zx ? void 0 : Zx.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return Dx.singleLineBoardActions.has(Ux)
        };
        if (Fx(bx[0], bx[1], bx[2])) return null;
        let fx;
        xx.tZx && (fx = [...xx.tZx], xx.ixx(fx, fx));
        const zx = (fx ? xx.camera.nxx : 0) + Px.getBlockReach(xx.rM);
        return xx.pickBlock(fx, xx.OZx, zx, ((px, gx, Zx, Ux) => 0 !== px && ("Board" !== Px.getMetaInfo(px).rootName || Px.playerCanChangePos(xx.rM, gx, Zx, Ux) || Fx(gx, Zx, Ux))))
      }(kx, kx.nZx)) && void 0 !== px ? px : kx.nZx;
      const ax = null !== (gx = null === (Px = kx.nZx) || void 0 === Px ? void 0 : Px.position) && void 0 !== gx ? gx : null,
        wx = null !== (Ux = kx.OZx) && void 0 !== Ux ? Ux : kx.camera.jxx(),
        lx = Hx.h.localPlayerPickActionHelper.getPickEntityResult(wx),
        cx = null !== (bx = kx.nZx) && void 0 !== bx && bx.hpx ? (0, tx.h)(kx.nZx.hpx) : "Air",
        vx = xx === Nx.b.UpFirePrimary || xx === Nx.b.UpFireSecondary,
        dx = vx ? "onPlayerClickUp" : "onPlayerClick",
        Yx = vx ? xx === Nx.b.UpFireSecondary : xx === Nx.b.DownFireSecondary,
        qx = !vx && (0, Zx.getWasDoubleClick)();
      Ix.m.Ak("mouseState", {
        qb: xx,
        isDown: !vx
      }), (0, Zx.sendColyMessage)(sx.th, {
        qb: xx,
        hb: qx,
        nb: ax,
        ob: lx
      }, !0), (0, Hx.c)().client.triggerGameCallback(dx, kx.rM, Yx, null !== (Fx = null === ax || void 0 === ax ? void 0 : ax[0]) && void 0 !== Fx ? Fx : null, null !== (fx = null === ax || void 0 === ax ? void 0 : ax[1]) && void 0 !== fx ? fx : null, null !== (zx = null === ax || void 0 === ax ? void 0 : ax[2]) && void 0 !== zx ? zx : null, cx, lx)
    }
    window.addEventListener("keydown", (xx => {
      ["ArrowUp", "ArrowDown"].includes(xx.key) && xx.preventDefault()
    })), document.addEventListener("keydown", (xx => {
      (0, Kx.b)(xx, (() => {
        const xx = (0, Hx.g)();
        return (0, Qx.P)(xx) || !1 !== xx.lL.canCustomiseChar
      }))
    }))
  },
  42822: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      d: () => bx
    });
    var Zx = gx(42070);
    let Px = !1;

    function Ux() {
      return Px
    }

    function bx(xx) {
      Px = xx, xx ? Zx.d.setMultiplierType("emoteWheel", 0) : Zx.d.removeMultiplier("emoteWheel")
    }
  },
  42826: (xx, px, gx) => {
    function Zx(xx) {
      return Boolean(xx.lL.useInventory && xx.lL.useFullInventory && xx.ZH.oPx(xx.rM))
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42727: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      d: () => Px
    });
    var Zx = gx(40724);

    function Px(xx, px) {
      return {
        replayedClipName: xx,
        replayedClipAgeSeconds: px
      }
    }

    function Ux(xx, px, gx, Px, Ux) {
      const bx = function(xx) {
          if ("object" !== typeof xx || null === xx) return null;
          const {
            replayedClipName: px,
            replayedClipAgeSeconds: gx
          } = xx;
          return "string" === typeof px && "number" === typeof gx ? {
            sP: px,
            aP: gx
          } : null
        }(gx),
        Fx = null === bx ? gx : null,
        {
          sP: fx = null,
          aP: zx = 0
        } = null !== bx && void 0 !== bx ? bx : {};
      xx.animateEntity(px, Zx.g.Custom, Fx, Px, Ux, fx, zx)
    }
  },
  42824: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx
    });
    var Zx = gx(42011),
      Px = gx(488),
      Ux = gx(3009);

    function bx() {
      var xx, px, gx, Zx;
      const bx = (0, Ux.g)(),
        Fx = null !== (xx = null === (px = bx.ZH.qPx(bx.rM)) || void 0 === px ? void 0 : px.selectedItem) && void 0 !== xx ? xx : null,
        fx = Fx ? (0, Ux.c)().getItemStat(bx.rM, Fx.name, "attackCooldownMs") : null,
        zx = (0, Px.zd)(fx, null === Fx || void 0 === Fx || null === (gx = Fx.attributes.customAttributes) || void 0 === gx || null === (Zx = gx.enchantments) || void 0 === Zx ? void 0 : Zx["Attack Speed"]);
      return Math.max(56, Math.ceil((zx + 30) / 3))
    }
    class Fx {
      constructor(xx, px) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [xx], this.dueMs = xx, this.intervalMs = px
      }
      spacedBy(xx, px) {
        if (xx === this.intervalMs) return this;
        const gx = this.tries[this.tries.length - 1],
          Zx = new Fx(gx, xx);
        return Zx.dueMs = Math.max(gx, px - xx), Zx
      }
      nextDueMs() {
        const xx = this.tries[this.tries.length - 1];
        return Math.max(xx + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(xx, px) {
        this.tries.push(xx), this.tries.length > 3 && this.tries.shift(), this.dueMs = px
      }
    }
    var fx = gx(42822),
      zx = gx(1540);
    class kx {
      constructor() {
        this.timer = null, this.tries = new Fx(0, 0), this.check = () => {
          const xx = Date.now(),
            px = this.tries.spacedBy(bx(), xx),
            gx = px.nextDueMs();
          if (xx < gx) this.schedule();
          else {
            if (px.noteTry(xx, gx), this.tries = px, (0, zx.w)() && !(0, fx.b)()) {
              var Px, Fx;
              (0, Zx.e)();
              const xx = (0, Ux.g)();
              null === (Px = xx.ZH.MPx(xx.rM)) || void 0 === Px || null === (Fx = Px.WC) || void 0 === Fx || Fx.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var xx;
        null === (xx = kx.running) || void 0 === xx || xx.stop(), kx.running = this, this.tries = new Fx(Date.now(), bx()), this.schedule()
      }
      static stopRunning() {
        var xx;
        null === (xx = kx.running) || void 0 === xx || xx.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, kx.running === this && (kx.running = null)
      }
      schedule() {
        const xx = Date.now(),
          px = this.tries.spacedBy(bx(), xx).nextDueMs() - xx;
        this.timer = setTimeout(this.check, Math.min(px, 100))
      }
    }
    kx.running = null
  },
  42733: (xx, px, gx) => {
    gx.d(px, {
      e: () => Nx,
      f: () => kx,
      g: () => wx,
      i: () => ax,
      l: () => lx,
      n: () => sx
    });
    var Zx = gx(42741),
      Px = gx(40755),
      Ux = gx(2994),
      bx = gx(2411),
      Fx = gx(32),
      fx = gx(3009);
    const zx = new Zx.e;

    function kx() {
      return zx
    }

    function sx() {
      zx.clear()
    }

    function ax() {
      for (const xx of zx.ids()) {
        const px = zx.getName(xx);
        void 0 !== px && bx.b.delete(px)
      }
      sx(), Fx.m.Ak("playerRosterChanged", zx.ids())
    }

    function wx(xx, px) {
      var gx, Zx;
      if (zx.has(xx)) return zx.getSetting(xx, px);
      const Px = (0, fx.g)();
      return null === (gx = Px.gc[Px.rM]) || void 0 === gx || null === (Zx = gx[xx]) || void 0 === Zx ? void 0 : Zx[px]
    }

    function Nx(xx) {
      const {
        added: px,
        removed: gx,
        settingChanges: Zx
      } = zx.apply(xx);
      for (const {
          playerId: Px,
          name: Ux
        }
        of gx) void 0 === Ux || Ix(Px) || bx.b.delete(Ux);
      for (const {
          playerId: Ux,
          settings: bx
        }
        of Zx)
        if (Ix(Ux)) lx(Ux, bx);
        else
          for (const xx in bx)(0, Px.j)(Ux, xx, bx[xx]);
      (px.length > 0 || gx.length > 0) && Fx.m.Ak("playerRosterChanged", zx.ids())
    }

    function lx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zx.getSettings(xx);
      if (px) {
        (0, Px.e)(xx);
        for (const gx in px)(0, Px.b)(xx, gx, px[gx])
      }
    }

    function Ix(xx) {
      return xx === (0, fx.g)().pM || (0, fx.c)().client.hasEntity(xx)
    }(0, Ux.onGameReset)(sx)
  },
  41717: (xx, px, gx) => {
    gx.d(px, {
      b: () => Tx,
      e: () => hx,
      f: () => ox,
      g: () => Lx,
      i: () => Cx
    });
    var Zx = gx(40660),
      Px = gx(41721),
      Ux = gx(505),
      bx = gx.n(Ux),
      Fx = gx(5448);
    const fx = new Zx.rN,
      zx = new Zx.rN,
      kx = new Zx.rN,
      sx = new Zx.rN,
      ax = new Zx.rN,
      wx = [0, 0, 0],
      Nx = {
        x: 0,
        y: 0
      },
      lx = new Zx.rN(1, 0, 0),
      Ix = new Zx.rN(0, 1, 0),
      cx = Zx.Matrix.Identity(),
      vx = new Zx.Matrix,
      dx = new Zx.Matrix,
      Yx = new Zx.rN,
      qx = new Px.d(0, 0, 0, 0);

    function hx(xx, px) {
      var gx, Px;
      const Ux = nx(xx, px);
      if (Ux) {
        const xx = Ux.x,
          px = Ux.y,
          gx = xx - 50,
          Zx = px - 50;
        return Math.abs(gx) <= Fx.b && Math.abs(Zx) <= (0, Fx.j)() ? {
          x: xx,
          y: px
        } : Bx(gx, Zx)
      }
      kx.Egx(px[0], px[1], px[2]),
        function(xx) {
          const px = xx.Ts.XUx(),
            gx = px ? Zx.Matrix.FromArrayToRef(px.worldMatrix, 0, dx) : xx.Ts.pG().activeCamera.getWorldMatrix();
          Zx.rN.TransformNormalToRef(lx, gx, sx), sx.normalize(), Zx.rN.TransformNormalToRef(Ix, gx, ax), ax.normalize()
        }(xx);
      const bx = Zx.rN.Dot(kx, sx);
      let fx = -Zx.rN.Dot(kx, ax);
      Math.abs(bx) < .001 && Math.abs(fx) < .001 && (fx = -1);
      const zx = null !== (gx = null === (Px = xx.Ts.XUx()) || void 0 === Px ? void 0 : Px.projectionMatrix) && void 0 !== gx ? gx : xx.Ts.pG().activeCamera.getProjectionMatrix().m;
      return Bx(bx * zx[0], fx * zx[5])
    }

    function nx(xx, px) {
      const gx = xx.Ts.pG(),
        Px = gx.uN(),
        Ux = Px.getRenderWidth(),
        bx = Px.getRenderHeight();
      qx.width = Ux, qx.height = bx;
      const Fx = xx.Ts.XUx(),
        kx = Fx ? Yx.Egx(Fx.eye[0], Fx.eye[1], Fx.eye[2]) : xx.Ts.camera.globalPosition;
      fx.Egx(kx.x + 10 * px[0], kx.y + 10 * px[1], kx.z + 10 * px[2]);
      const sx = Fx ? Zx.Matrix.FromArrayToRef(Fx.viewProjectionMatrix, 0, vx) : gx.getTransformMatrix();
      return Zx.rN.ProjectToRef(fx, cx, sx, qx, zx), zx.z < 0 || zx.z > 1 ? null : (Nx.x = zx.x / Ux * 100, Nx.y = zx.y / bx * 100, Nx)
    }

    function ox(xx, px) {
      return hx(xx, Hx(xx, px))
    }

    function Lx(xx, px) {
      const gx = nx(xx, Hx(xx, px));
      return gx && {
        x: gx.x,
        y: gx.y
      }
    }

    function Tx(xx) {
      var px, gx;
      return 1 / (null !== (px = null === (gx = xx.Ts.XUx()) || void 0 === gx ? void 0 : gx.projectionMatrix[0]) && void 0 !== px ? px : xx.Ts.pG().activeCamera.getProjectionMatrix().m[0])
    }

    function Cx(xx, px, gx) {
      const Zx = xx.Ts.XUx(),
        Px = Zx ? Zx.worldMatrix : xx.Ts.pG().activeCamera.getWorldMatrix().m,
        Ux = xx.Pw;
      for (let bx = 0; bx < 3; bx++) px[bx] = Px[12 + bx] + Ux[bx], gx[bx] = Px[8 + bx];
      bx().normalize(gx, gx)
    }

    function Hx(xx, px) {
      const gx = xx.Pw,
        Zx = xx.Ts.XUx(),
        Px = Zx ? Yx.Egx(Zx.eye[0], Zx.eye[1], Zx.eye[2]) : xx.Ts.camera.globalPosition;
      return wx[0] = px[0] - gx[0] - Px.x, wx[1] = px[1] - gx[1] - Px.y, wx[2] = px[2] - gx[2] - Px.z, bx().normalize(wx, wx), wx
    }

    function Bx(xx, px) {
      return (0, Fx.d)(xx, px, Fx.b, (0, Fx.j)())
    }
  },
  42715: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax
    });
    var Zx = gx(909),
      Px = gx(505),
      Ux = gx.n(Px),
      bx = gx(39780),
      Fx = gx(39782),
      fx = gx(3009);
    const zx = Zx.f.hc * Zx.f.playerEyeToHeightRatio,
      kx = 250,
      sx = 1.1,
      ax = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(xx, px) {
          this.entities.set(xx, px)
        }
        update(xx, px) {
          const gx = this.entities.get(xx);
          this.entities.set(xx, px);
          const Zx = this.playing.get(xx);
          Zx && (gx && gx.soundName === px.soundName ? (Zx.sound.setRelativeVolume(px.volume), Zx.sound.rate(px.rate), Zx.sound.setPannerAttr({
            refDistance: px.refDistance
          })) : this.stopEntity(xx))
        }
        remove(xx) {
          this.stopEntity(xx), this.entities.delete(xx)
        }
        Hs(xx) {
          this.msSinceLastScan += xx, this.msSinceLastScan < kx || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(xx) {
          const px = this.playing.get(xx);
          px && (px.sound.stop(), this.playing.delete(xx))
        }
        startEntity(xx, px, gx) {
          const Zx = (0, Fx.g)(px.soundName);
          if (!Zx) return console.error(`AudioEntityManager: no sound found for "${px.soundName}", dropping audio entity ${xx}`), void this.remove(xx);
          const Px = bx.c.play(Zx, px.volume, gx, px.maxHearDist, px.refDistance, !0);
          Px.rate(px.rate), this.playing.set(xx, {
            sound: Px,
            lastPos: Ux().clone(gx)
          })
        }
        scan() {
          const xx = (0, fx.g)();
          if (!xx) return;
          const px = xx.ZH.Qq(xx.rM);
          if (px)
            for (const [gx, Zx] of this.entities) {
              if (!xx.ZH.KZx(gx, "position")) continue;
              const Px = xx.ZH.Qq(gx),
                bx = Ux().sqrDist(px, Px),
                Fx = this.playing.get(gx);
              if (Fx) {
                const xx = Zx.maxHearDist * sx;
                bx > xx * xx ? this.stopEntity(gx) : Ux().equals(Px, Fx.lastPos) || (Fx.sound.setPosition([Px[0], Px[1] + zx, Px[2]]), Ux().copy(Fx.lastPos, Px))
              } else bx <= Zx.maxHearDist * Zx.maxHearDist && this.startEntity(gx, Zx, Px)
            }
        }
      }
  },
  39569: (xx, px, gx) => {
    gx.d(px, {
      e: () => fx
    });
    var Zx = gx(11321),
      Px = gx(8568),
      Ux = gx(39577);
    const bx = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Fx = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function fx(xx, px) {
      if (xx instanceof Px.f) return {
        at: bx[px],
        code: 0
      };
      const gx = (0, Zx.h)(xx),
        fx = "number" === typeof gx ? gx : 0;
      return null !== (0, Ux.f)(fx).name ? {
        at: "refused",
        code: fx
      } : {
        at: Fx[px],
        code: fx
      }
    }
  },
  11321: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => fx,
      h: () => bx,
      i: () => kx,
      l: () => sx,
      o: () => wx,
      p: () => ax
    });
    var Zx = gx(909),
      Px = gx(6198);

    function Ux(xx) {
      return bx(xx) === Zx.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function bx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }
    const Fx = new Set([Zx.d.failedConnectionArgs.code, Zx.d.failedConnectionArgs2.code, Zx.d.failedConnectionArgs4.code, Zx.d.failedConnectionArgs5.code]);

    function fx(xx) {
      return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && Fx.has(xx.code)
    }
    let zx = 0;

    function kx() {
      return zx++, 1 === zx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function sx(xx) {
      var px;
      return null !== (px = Object.keys(Px.e).find((px => Px.e[px] === xx))) && void 0 !== px ? px : null
    }

    function ax(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const wx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42753: (xx, px, gx) => {
    gx.d(px, {
      d: () => kx
    });
    var Zx = gx(462),
      Px = gx(133),
      Ux = gx(24),
      bx = gx(1620),
      Fx = gx(1626),
      fx = gx(1844),
      zx = gx(39935);

    function kx(xx) {
      let {
        WU: px,
        tU: gx
      } = xx;
      const kx = null !== px && void 0 !== px ? px : (0, Fx.c)().gameNameWithVariation;
      (0, Zx.H)(kx) && ((0, zx.j)(), (0, bx.T)((() => {
        console.log("Received matchmaking order from game server to game", px), (0, Ux.l)("inGameReplay"), (0, fx.navigatePreserveSearch)((0, Px.b)(kx, null !== gx && void 0 !== gx ? gx : void 0))
      }), "video_start"))
    }
  },
  42750: (xx, px, gx) => {
    gx.d(px, {
      c: () => kx,
      g: () => fx,
      i: () => zx,
      j: () => sx
    });
    var Zx = gx(2406),
      Px = gx(32),
      Ux = gx(1648),
      bx = gx(1495);
    const Fx = new Map;

    function fx(xx, px) {
      Px.m.Ak("newUiRequest", {
        id: xx,
        clientParameters: px
      }, !0)
    }

    function zx(xx) {
      Px.m.Ak("removeUiRequest", xx, !0);
      const px = Fx.get(xx);
      px && (px.tearDownNotification(), Fx.delete(xx))
    }

    function kx() {
      Px.m.Ak("clearUiRequests");
      for (const xx of Fx.values()) xx.tearDownNotification();
      Fx.clear()
    }

    function sx(xx, px, gx, Px) {
      const fx = "string" === typeof px ? {
          translationKey: px
        } : px,
        zx = Ux.NotificationProvider.showPromptPopup({
          title: fx.translationKey,
          textOpts: {
            title: (0, bx.h)(fx.params, Zx.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: gx,
          unlockPointerKey: "uiRequestPopup"
        });
      Fx.set(xx, zx), zx.getResult().then((px => {
        Fx.delete(xx), "notificationTornDown" !== px && Px(px)
      }))
    }
  },
  39577: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => zx,
      j: () => Fx,
      n: () => Ux
    });
    var Zx = gx(909),
      Px = gx(3085);

    function Ux(xx) {
      const px = xx.endsWith(Zx.l);
      return {
        text: (px ? xx.slice(0, -Zx.l.length) : xx) || null,
        dropsCache: px
      }
    }
    const bx = "Either your internet isn't working or this is a bug.";

    function Fx(xx, px) {
      const gx = zx(xx);
      return null !== gx.name && "" === Zx.d[gx.name].text && null !== px ? px : gx.reason
    }
    const fx = "You were removed from the game.";

    function zx(xx) {
      var px;
      let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Ux = null !== (px = Object.keys(Zx.d).find((px => Zx.d[px].code === xx))) && void 0 !== px ? px : null;
      if (null === Ux) return {
        code: xx,
        name: Ux,
        reason: null !== gx && void 0 !== gx ? gx : `${bx}\nCode: ${xx}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Fx,
        canReconnect: zx = !1
      } = Zx.d[Ux], kx = xx === Zx.d.outdatedVersion.code || xx === Zx.d.loadRecaptchaError.code;
      return {
        code: xx,
        name: Ux,
        reason: "" !== Fx ? Fx : null !== gx && void 0 !== gx ? gx : xx === Zx.d.gameOrPluginKick.code ? fx : `Code: ${xx}`,
        canReconnect: zx,
        automaticallyReconnect: (0, Px.p)(xx),
        requiresRefresh: kx
      }
    }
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
  },
  42776: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx,
      d: () => Px
    });
    const Zx = ["description", "label"];

    function Px(xx) {
      const px = xx.type;
      return {
        type: px,
        params: xx[px]
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);