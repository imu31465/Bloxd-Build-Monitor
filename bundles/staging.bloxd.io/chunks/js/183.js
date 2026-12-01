export const id = 183;
export const ids = [183];
export const modules = {
  41473: (xx, Hx, Ox) => {
    function rx(xx) {
      return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  41397: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(21),
      Kx = Ox(2336);

    function hx(xx) {
      let {
        taskId: Hx,
        progress: Ox
      } = xx;
      const rx = Kx.b.get("_tasks");
      null !== rx && void 0 !== rx && rx[Hx] && Kx.b.apply({
        _tasks: {
          ...rx,
          [Hx]: {
            ...rx[Hx],
            progress: Ox
          }
        }
      })
    }
    rx.j.subscribe("clientTaskProgress", (xx => {
      hx(xx)
    }))
  },
  41348: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rO,
      i: () => HO,
      j: () => OO
    });
    var rx = Ox(2631),
      Kx = Ox(170),
      hx = Ox(212),
      cx = Ox(737),
      Jx = Ox(29),
      tx = Ox(2650),
      Sx = Ox(2760),
      Dx = Ox(2722),
      ox = Ox(1399);
    const ix = new WeakMap;
    class Xx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          nox: !0
        };
        this.callbacks = Hx, this.options = Ox, this.zKx = void 0, this.sessionId = void 0, this.bY = [], this.pox = !1, this.wI = !1, this.Eox = void 0, this.FY = 0, this.jJx = 0, this.Rox = (xx, Hx) => {
          if (this.wI) return;
          const Ox = Number(xx);
          this.pox ? this.Uox(Ox, Hx) : this.bY.push({
            id: Ox,
            payload: Hx
          })
        }, this.dispose = () => {
          this.wI || (this.wI = !0, ix.delete(this), this.bY.length = 0, this.Eox())
        }, this.zKx = xx, this.sessionId = xx.sessionId, ix.set(this, []), this.Eox = this.qox()
      }
      Lox(xx) {
        this.Eox(), this.zKx = xx, this.sessionId = xx.sessionId, this.FY = 0, this.jJx = 0, this.Eox = this.qox()
      }
      get TY() {
        return this.jJx
      }
      qox() {
        const xx = this.zKx.xA("*", this.Rox);
        return this.options.nox && this.zKx.pW(this.dispose), xx
      }
      Uox(xx, Hx) {
        try {
          (0, Sx.tc)(xx) && (Hx = (0, Sx.d)(xx, Dx.Po.from(Hx)));
          const Ox = ix.get(this)[xx];
          if ("function" !== typeof Ox) {
            if (this.callbacks.Vox) return void this.callbacks.Vox(xx, Hx);
            throw new Error(`No onMessage handler registered for message id ${xx}`)
          }
          Ox(Hx)
        } catch (Ox) {
          this.callbacks.wox(`Error in onMessage ${xx} with payload ${JSON.stringify(Hx)}`, Ox)
        } finally {
          this.FY++
        }
      }
      Zox() {
        for (const {
            id: xx,
            payload: Hx
          }
          of this.bY) {
          if (this.wI) break;
          this.Uox(xx, Hx)
        }
        this.bY.length = 0
      }
      pM() {
        return this.wI
      }
      gox() {
        if (this.pox || this.wI) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          xA: (xx, Hx) => {
            if (this.pox || this.wI) throw new Error("Trying to call onMessage after registration finished");
            this.xA(xx, Hx)
          },
          finishRegistration: () => {
            if (this.wI) throw new Error("Cannot finish message registration after disposal");
            this.pox = !0, this.Zox()
          }
        }
      }
      xA(xx, Hx) {
        var Ox, rx;
        null === (Ox = (rx = this.callbacks).Cox) || void 0 === Ox || Ox.call(rx);
        const Kx = ix.get(this);
        for (; xx > Kx.length;) Kx[Kx.length] = null;
        Kx[xx] = Hx
      }
      send(xx, Hx) {
        this.yox(), (0, ox.z)(Hx) ? this.zKx.VY(xx, Hx) : this.zKx.send(xx, Hx)
      }
      yox() {
        var xx, Hx;
        (this.jJx++, 5 === Ix++) && (null === (xx = (Hx = this.callbacks).Cox) || void 0 === xx || xx.call(Hx), Ix = 0)
      }
      HA() {
        this.dispose(), this.zKx.HA()
      }
      leave() {
        this.dispose(), this.zKx.leave()
      }
    }
    let Ix = 0;
    var jx = Ox(2659);
    class Nx extends Xx {
      constructor(xx) {
        super(xx, {
          Cox: () => {
            (0, Jx.k)(!0) && (0, rx.hY)()
          },
          wox: (xx, Hx) => {
            var Ox;
            null === (Ox = (0, tx.f)()) || void 0 === Ox || Ox.Zj(xx, Hx)
          }
        }, {
          nox: !1
        }), (0, jx.i)(xx)
      }
      mY(xx, Hx) {
        return !!(0, jx.m)((0, jx.e)(), this.zKx, xx, Hx) && (this.yox(), !0)
      }
      Lox(xx) {
        this.vox(), super.Lox(xx), (0, jx.i)(xx)
      }
      HA() {
        super.HA(), this.vox()
      }
      vox() {
        this.zKx.RP.Mo.Aq = void 0
      }
    }
    var Ax = Ox(21),
      fx = Ox(2336),
      Tx = Ox(2082),
      ax = Ox(38910),
      Px = Ox(41352),
      zx = Ox(40391),
      Wx = Ox(40164),
      Yx = Ox(730),
      Fx = Ox(40748);

    function ux(xx, Hx, Ox) {
      const rx = function(xx) {
          const Hx = new Int32Array(xx.length * Fx.h);
          return xx.forEach(((xx, Ox) => {
            const rx = Ox * Fx.h;
            if (4 === xx.length) {
              const [Ox, Kx, hx, cx] = xx;
              Hx.set([Ox, Kx, hx, Ox, Kx, hx, cx], rx)
            } else {
              const [Ox, Kx, hx, cx, Jx, tx, Sx] = xx;
              Hx.set([Ox, hx, Jx, Kx, cx, tx, Sx], rx)
            }
          })), Hx
        }(Ox),
        Kx = (Hx, Ox, rx, Kx) => {
          xx.setBlockNoMulti(Hx, Ox, rx, Kx, !0)
        };
      xx.client.gameRecorder.isCapturing() ? (0, Fx.Bb)(rx, (0, Fx.yb)(rx), Kx) : xx.xX.Ki.Rm(rx, {
        Dv: Kx,
        isHookId: Hx => xx.blockChangeHasHooks(Hx),
        watched: () => function(xx, Hx, Ox) {
          const rx = [],
            Kx = (xx, Hx, Ox) => {
              rx.push(xx, Hx, Ox)
            },
            hx = new Set;
          for (let cx = 0; cx < Ox.length; cx += Fx.h)
            for (let Hx = (0, Yx._)(Ox[cx]); Hx <= (0, Yx._)(Ox[cx + 3]); Hx++)
              for (let rx = (0, Yx._)(Ox[cx + 1]); rx <= (0, Yx._)(Ox[cx + 4]); rx++)
                for (let Jx = (0, Yx._)(Ox[cx + 2]); Jx <= (0, Yx._)(Ox[cx + 5]); Jx++) {
                  const Ox = `${Hx}|${rx}|${Jx}`;
                  hx.has(Ox) || (hx.add(Ox), xx.blockDataOwner.forEachDataCell(Hx, rx, Jx, Kx))
                }
          return Hx.forEachCell(Kx), Int32Array.from(rx)
        }(xx, Hx, rx)
      }), xx.xX.uOx()
    }

    function dx(xx) {
      xx.oKx = new Set, xx.IKx = new Set, xx.iKx = new Set, xx.jKx = new Set, xx.XKx = [], xx.NKx = [], xx.Zk = new Set, xx.Kc = [], xx.Sy = []
    }
    class Gx {
      constructor(xx) {
        this.xX = xx
      }
      register(xx) {
        const Hx = this.xX,
          Ox = (0, tx.b)();
        xx.xA(Sx.Z, (xx => {
          Hx.Ki.oKx.add(xx), Hx.Ki.IKx.delete(xx)
        })), xx.xA(Sx.eb, (xx => {
          Hx.Ki.IKx.add(xx), Hx.Ki.oKx.delete(xx)
        })), xx.xA(Sx.qe, (xx => {
          Hx.Ki.IKx.delete(xx), Hx.Ki.oKx.delete(xx)
        })), xx.xA(Sx.cb, (xx => {
          Hx.Ki.iKx.add(xx), Hx.Ki.jKx.delete(xx)
        })), xx.xA(Sx.kb, (xx => {
          Hx.Ki.jKx.add(xx), Hx.Ki.iKx.delete(xx)
        })), xx.xA(Sx.ve, (xx => {
          Hx.Ki.jKx.delete(xx), Hx.Ki.iKx.delete(xx)
        })), xx.xA(Sx.bb, (xx => {
          (0, ox.eb)(xx, Hx.Ki.NKx), (0, ox.eb)(xx, Hx.Ki.XKx), Hx.Ki.XKx.push(xx)
        })), xx.xA(Sx.hb, (xx => {
          (0, ox.eb)(xx, Hx.Ki.XKx), (0, ox.eb)(xx, Hx.Ki.NKx), Hx.Ki.NKx.push(xx)
        })), xx.xA(Sx.te, (xx => {
          (0, ox.eb)(xx, Hx.Ki.XKx), (0, ox.eb)(xx, Hx.Ki.NKx)
        })), xx.xA(Sx.Lf, (xx => {
          let {
            UH: Ox,
            qH: rx
          } = xx;
          rx ? Hx.Ki.Zk.delete(Ox) : Hx.Ki.Zk.add(Ox)
        })), xx.xA(Sx.If, (xx => {
          let {
            Kc: rx,
            hc: Kx
          } = xx;
          Ox.updateWalkThroughRect(Hx.sL, rx, Kx)
        })), (0, rx.onGameResetOnce)((() => {
          dx(Hx.Ki)
        })), xx.xA(Sx.nc, (xx => {
          zx.d.applyServerUpdate(xx)
        })), xx.xA(Sx.pb, (xx => {
          Ox.applyServerBlocks((() => {
            ! function(xx, Hx) {
              for (const {
                  Nr: Ox,
                  Ar: rx
                }
                of Hx) {
                const Hx = Wx.d[rx];
                if (Hx) {
                  const {
                    compX: rx,
                    compY: Kx,
                    compZ: hx,
                    mainMultiblock: cx
                  } = Hx;
                  xx.rA(Ox[0] - rx, Ox[1] - Kx, Ox[2] - hx, cx)
                }
              }
              for (const {
                  Nr: Ox,
                  Ar: rx,
                  Tr: Kx
                }
                of Hx) xx.setBlockNoMulti(Ox[0], Ox[1], Ox[2], rx, !0), xx.blockDataOwner.setBlockData(Ox[0], Ox[1], Ox[2], null === Kx ? void 0 : JSON.parse(Kx)), xx.blockAdded(Ox[0], Ox[1], Ox[2], rx)
            }(Ox, xx)
          })), Ax.j.ao("changeBlockFail", xx), Ax.j.ao("blockChangeRefused"), Ox.client.triggerGameCallback("onChangeBlockFail", xx), Ax.j.ao("EditBoard", {
            pos: null
          }), Ax.j.ao("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const Kx = xx => {
          Ox.applyServerBlocks((() => {
            ux(Ox, zx.d, xx)
          }))
        };
        xx.xA(Sx.Nb, Kx), xx.xA(Sx.cc, Kx), xx.xA(Sx.Df, (xx => {
          let {
            Mh: Hx,
            Qh: rx
          } = xx;
          if (Ox.J_(Hx[0], Hx[1], Hx[2])) {
            const xx = (0, tx.b)().oW(Hx[0], Hx[1], Hx[2]);
            (0, tx.b)().updateMailboxContents(Hx[0], Hx[1], Hx[2], xx, rx)
          }
        })), xx.xA(Sx.Ne, (xx => {
          let {
            pos: Hx,
            data: rx
          } = xx;
          Ox.blockDataOwner.setBlockData(Hx[0], Hx[1], Hx[2], rx), Ox.blockAdded(Hx[0], Hx[1], Hx[2], Ox.oW(Hx[0], Hx[1], Hx[2]))
        }))
      }
    }
    var bx = Ox(39492),
      Mx = Ox(38790),
      Qx = Ox(40420),
      mx = Ox(40276),
      sx = Ox(40442);
    class nx {
      constructor(xx, Hx) {
        this.xX = xx, this.setUpQueuedEntity = Hx
      }
      register(xx) {
        const Hx = this.xX,
          Ox = (0, tx.b)();
        xx.xA(Sx.W, (xx => {
          let {
            aH: Hx,
            PH: Ox
          } = xx;
          this.setUpQueuedEntity(Hx), Hx = (0, Mx.c)(Hx), (0, tx.b)().client.gameRecorder.recordBulletShot(Hx, Ox), Ax.j.ao(`bulletShot|${Hx}`, {
            bulletDirections: Ox
          })
        })), xx.xA(Sx.pc, (xx => {
          let {
            Pr: Hx,
            zr: Ox
          } = xx;
          Ax.j.ao("damagedByOtherPlayer", {
            Pr: Hx,
            direction: Ox
          }, !0)
        })), xx.xA(Sx.Od, (xx => {
          Ax.j.ao("playerKilled", xx, !0), (0, Mx.g)(xx.killerEId) && !(0, Mx.g)(xx.deadEId) && Ax.j.ao("sessionReplayPlayerKill", {
            killstreak: xx.killstreak
          }), (0, tx.b)().client.gameRecorder.recordPlayerKilled(xx.deadEId, xx.killerEId, xx.withItem, xx.killstreak)
        })), xx.xA(Sx.Vb, (xx => {
          Ax.j.ao("customKillfeed", xx, !0), (0, tx.b)().client.gameRecorder.recordCustomKillfeed(xx.killer, xx.victim, xx.withItem)
        })), xx.xA(Sx.Xd, (xx => {
          let {
            wH: Ox,
            BH: rx
          } = xx;
          this.setUpQueuedEntity(Ox);
          const Kx = Hx.kF.Vrx(Ox);
          null !== Kx && void 0 !== Kx && Kx.isGun() && Kx.reload(Date.now(), rx)
        })), xx.xA(Sx.Je, (xx => {
          let {
            qh: Ox,
            cK: rx
          } = xx;
          const Kx = rx ? (0, sx.h)(Hx, rx) : void 0;
          Ax.j.ao("sendHitmarker", {
            qh: Ox,
            screenPos: Kx
          }, !0)
        })), xx.xA(Sx.Uc, (xx => {
          let {
            rK: rx,
            KK: Kx,
            JK: hx,
            tK: cx,
            SK: Jx,
            DK: tx,
            oK: Sx
          } = xx;
          this.setUpQueuedEntity(rx), rx = (0, Mx.c)(rx);
          const Dx = Hx.kF.erx(rx);
          if (Dx && (Dx.lastHurtTime = performance.now()), (0, Qx.playRigHurt)(Hx, rx, tx), Ax.j.ao("lifeformHurt", {
              eId: rx,
              oK: Sx
            }), Kx) {
            const xx = (0, sx.h)(Hx, Kx.cK);
            Ax.j.ao("yourAttackHit", {
              qh: cx,
              screenPos: xx,
              hitSelf: rx === Hx.sL
            })
          }
          rx === Hx.sL && (Ox.shakePlayerCamera(rx, Jx / 40, 200), Ax.j.ao("closeShopOnDamaged", null), Ax.j.ao("damagedByOtherPlayer", {
            Pr: null,
            direction: tx,
            SK: Jx
          }, !0));
          const ox = Hx.kF.fW(rx);
          if (ox && (hx || cx)) {
            const xx = [ox[0], ox[1] + 1, ox[2]];
            hx && (0, mx.l)(Hx, mx.B, xx, 15), cx && (0, mx.l)(Hx, mx.q, xx, 10)
          }
        })), xx.xA(Sx.Rc, (xx => {
          let {
            bx: Ox,
            Mx: rx,
            Qx: Kx
          } = xx;
          (0, bx.c)(Hx).setHealthFrac((0, Mx.c)(Ox), Kx), Ax.j.ao("lifeformHealthChanged", {
            eId: (0, Mx.c)(Ox),
            Mx: rx,
            Qx: Kx
          })
        })), xx.xA(Sx.P, (xx => {
          let {
            Jc: Ox,
            tc: rx
          } = xx;
          (0, tx.b)().playerAttacked(Hx.sL, Ox, rx)
        })), xx.xA(Sx.sb, (() => {
          const xx = Hx.kF.Vrx(Hx.sL);
          null !== xx && void 0 !== xx && xx.isChargeable() && xx.finishCharging(!1, Date.now())
        })), xx.xA(Sx._b, (xx => {
          let {
            xx: Hx,
            Hx: Ox,
            Ox: rx,
            Kx: Kx,
            hx: hx,
            Jx: cx
          } = xx;
          Hx = (0, Mx.c)(Hx), (0, tx.b)().client.updateEffect(Hx, Ox, {
            displayName: rx,
            icon: Kx,
            duration: hx,
            level: cx
          })
        })), xx.xA(Sx.$d, (xx => {
          let {
            xx: Hx,
            Hx: Ox
          } = xx;
          Hx = (0, Mx.c)(Hx), (0, tx.b)().client.removeEffect(Hx, Ox)
        })), xx.xA(Sx.zf, (xx => {
          Ax.j.ao("ttbEffectMultiplier", xx)
        }))
      }
    }
    var lx = Ox(41368),
      ex = Ox(39487),
      px = Ox(3215),
      Ex = Ox(40454),
      Rx = Ox(38770),
      Ux = Ox(38772),
      qx = Ox(39408),
      Lx = Ox(39521),
      Vx = Ox(40457),
      wx = Ox(41372);
    class Bx {
      constructor(xx, Hx) {
        this.xX = xx, this.setUpQueuedEntity = Hx
      }
      register(xx) {
        const Hx = this.xX,
          Ox = (0, tx.b)();
        xx.xA(Sx.ld, (xx => {
          let {
            eId: Ox,
            settings: rx
          } = xx;
          (0, Lx.h)(Ox);
          for (const Hx in rx)(0, Lx.e)(Ox, Hx, rx[Hx]);
          if ("canSee" in rx && Hx.kF.pOx(Ox, "hidingMeshManager")) {
            const xx = Hx.kF.getState(Ox, "hidingMeshManager");
            xx.canSee = (0, Vx.c)("canSee", rx.canSee), xx._forceUpdate = !0
          }
        })), xx.xA(Sx.G, (xx => {
          let {
            ih: Ox,
            Xh: rx,
            animationScript: Kx,
            Ih: hx,
            jh: cx,
            Nh: Jx,
            Ah: Sx
          } = xx;
          Ox = (0, Mx.c)(Ox);
          const Dx = null === Kx && null !== Jx ? (0, lx.c)(Jx, Sx) : Kx;
          (0, tx.b)().client.gameRecorder.recordAnimateEntity(Ox, rx, Dx, hx, cx), (0, bx.c)(Hx).animations.animateEntity(Ox, rx, Kx, hx, cx, Jx, Sx), null !== Kx || Ox === Hx.sL && rx === ex.d.Emote && (0, tx.b)().client.cameraController.endTemporaryThirdPerson()
        })), xx.xA(Sx.He, (xx => {
          (0, wx.b)(xx)
        })), xx.xA(Sx.Ld, (xx => {
          for (const Hx of xx)(0, Ex.E)(Hx);
          Ax.j.ao("playerCosmeticsUpdated", xx, !0)
        })), xx.xA(Sx.L, (xx => {
          for (const Ox of xx)(0, qx.g)(Hx, Ox)
        })), xx.xA(Sx.nd, (xx => {
          (0, mx.o)(Hx, (0, ox.u)(xx))
        })), xx.xA(Sx.qd, (xx => {
          px.h[xx.Bh] ? (0, mx.o)(Hx, {
            ...px.h[xx.Bh],
            pos1: xx.pos1,
            pos2: xx.pos2
          }) : console.error(`Unknown preset id: ${xx.Bh}`)
        })), xx.xA(Sx.Jd, (xx => {
          var Hx, Ox;
          let {
            Ux: rx,
            qx: Kx,
            Lx: hx,
            Vx: cx
          } = xx, {
            Bx: Jx,
            Zx: Sx
          } = null !== cx && void 0 !== cx ? cx : {};
          const {
            wx: Dx
          } = null !== cx && void 0 !== cx ? cx : {};
          Jx = null !== (Hx = Jx) && void 0 !== Hx ? Hx : void 0, Sx = null !== (Ox = Sx) && void 0 !== Ox ? Ox : void 0, "string" === typeof Dx && this.setUpQueuedEntity(Dx), (0, tx.b)().client.gameRecorder.recordPlaySound(rx, Kx, hx, cx), Rx.b.play((0, Ux.f)(rx), Kx, Dx, Jx, Sx).rate(hx)
        })), xx.xA(Sx.Ff, (xx => {
          for (const Hx in xx) {
            const rx = xx[Hx];
            for (const xx in rx) Ox.client.meshCreator.handleParticleSystemUpdate(Hx, xx, rx[xx])
          }
        }))
      }
    }
    var Zx = Ox(40133),
      gx = Ox(40106);
    class Cx {
      constructor(xx) {
        this.xX = xx
      }
      register(xx) {
        const Hx = this.xX,
          Ox = (0, tx.b)();

        function rx() {
          return Hx.kF.Wrx(Hx.sL)
        }
        xx.xA(Sx.Dc, (xx => {
          let {
            zH: Ox,
            WH: rx,
            YH: Kx,
            FH: hx,
            uH: cx,
            dH: Jx,
            GH: tx,
            bH: Sx,
            QH: Dx
          } = xx;
          if (!Hx.kF.pOx(Ox, "itemState")) return void(0, Zx.k)(Hx, Ox, [cx, Jx, tx], rx, {
            amount: Kx,
            attributes: JSON.parse(hx),
            bH: Sx,
            size: Dx
          });
          const ox = Hx.kF.getState(Ox, "itemState");
          ox.amount = Kx, ox.bH = Sx, ox.creationTime = Date.now(), (0, gx.setServerPosition)(Hx.kF.getState(Ox, "smoothToServerPos"), cx, Jx, tx)
        })), xx.xA(Sx.ob, (xx => {
          (0, bx.c)(Hx).setCantPickUp(xx, !0), Hx.kF.pOx(xx, "itemState") && (Hx.kF.getState(xx, "itemState").bH = !0)
        })), xx.xA(Sx.oe, (xx => {
          (0, bx.c)(Hx).setCantPickUp(xx, !1), Hx.kF.pOx(xx, "itemState") && (Hx.kF.getState(xx, "itemState").bH = !1)
        })), xx.xA(Sx.Dd, (xx => {
          let {
            pickUpItems: Hx,
            pickUpAckSeq: Ox
          } = xx;
          for (const {
              name: Kx,
              amount: hx,
              attributes: cx
            }
            of Hx) rx().pickUpItem({
            name: Kx,
            amount: hx,
            typeObj: Zx.u[Kx],
            attributes: cx
          });
          (0, tx.b)().client.inventoryPrediction.serverChangeApplied(Ox)
        })), xx.xA(Sx._e, (xx => {
          let {
            index: Ox,
            name: rx,
            amount: Kx,
            attributes: hx,
            setSlotAckSeq: cx
          } = xx;
          const Jx = Hx.kF.Yrx(Hx.sL);
          (Ox < Jx.playerInventory.numSlots || Jx.ox || Jx.inCreative) && Jx.setItemSlot(Ox, rx, Kx, hx), (0, tx.b)().client.inventoryPrediction.serverChangeApplied(cx)
        })), xx.xA(Sx.Ac, (xx => {
          (0, tx.b)().client.inventoryPrediction.acknowledge(xx)
        })), xx.xA(Sx.D, (xx => {
          let {
            qr: Hx,
            Lr: Ox,
            Vr: rx,
            wr: Kx
          } = xx;
          (0, tx.b)().client.itemDropPrediction.onActionItemDrops(Hx, Ox, rx, Kx)
        })), xx.xA(Sx.Gb, (xx => {
          rx().clearInventory(), (0, tx.b)().client.inventoryPrediction.serverChangeApplied(xx)
        })), xx.xA(Sx.af, (xx => {
          Ax.j.ao("setSelectedInventorySlotI", xx, !0)
        })), xx.xA(Sx.yb, (xx => {
          let {
            Ax: Ox,
            Tx: rx,
            Px: Kx,
            zx: hx,
            Wx: cx,
            Yx: Jx,
            Fx: Sx,
            ux: Dx
          } = xx;
          const ox = Hx.kF.Yrx(Hx.sL);
          if (Jx) {
            const {
              Dx: xx,
              Nx: Hx
            } = Dx;
            return (0, tx.b)().client.inventoryPrediction.wHx(Hx, (() => {
              ox.chestRefreshed(rx, Kx, hx, Sx, xx)
            })) && Ax.j.ao("chestToggleFromServer", !1, !0), void Ax.j.ao("chestRefreshedFromServer")
          }(Ox || ox.ox) && (Ox ? (ox.chestOpened(rx, Kx, hx, cx, Sx), null !== cx && (0, tx.b)().client.ironChestPasskeyCache.onChestOpened(hx, cx)) : ox.chestClosed(), Ax.j.ao("chestToggleFromServer", Ox, !0))
        })), xx.xA(Sx.Zb, (xx => {
          let {
            craftingRecipeItemName: rx,
            recipesForItem: Kx
          } = xx;
          rx ? Ox.craftingManager.editRecipesForPlayer(Hx.sL, rx, Kx) : Ox.craftingManager.resetAllPlayerRecipes(Hx.sL), Ax.j.ao("craftingRecipesEdited", {
            itemName: rx,
            recipesForItem: Kx
          })
        })), xx.xA(Sx.ee, (xx => {
          let {
            Hc: Hx,
            Oc: Ox,
            rc: Kx
          } = xx;
          rx().removeItemName(Hx, Ox), (0, tx.b)().client.inventoryPrediction.serverChangeApplied(Kx)
        })), xx.xA(Sx.ae, (xx => {
          let {
            VH: rx
          } = xx;
          Ox.craftingManager.removeRecipes(Hx.sL, rx), Ax.j.ao("craftingRecipesEdited", {
            itemName: rx,
            recipesForItem: []
          })
        }))
      }
    }
    var kx = Ox(7781),
      yx = Ox(39976),
      vx = Ox(422),
      xH = Ox.n(vx),
      HH = Ox(5616),
      OH = Ox(40042),
      rH = Ox(40588),
      KH = Ox(39968);
    class hH {
      constructor(xx, Hx) {
        this.xX = xx, this.setUpQueuedEntity = Hx
      }
      register(xx) {
        const Hx = this.xX,
          Ox = (0, tx.b)();
        xx.xA(Sx.uf, (xx => {
          let {
            mh: Ox,
            sh: Kx,
            nh: hx,
            eh: cx
          } = xx;
          const Jx = [Kx, hx, cx];
          Hx.kF.setPosition(Hx.sL, Jx), (0, rx.sendColyMessage)(Sx.eh, {
            cJ: Ox,
            JJ: HH.i
          }), Ax.j.ao("localPlayerTeleported", {
            pos: Jx,
            isCorrection: !1
          })
        })), xx.xA(Sx.Ad, (xx => {
          let {
            Zh: Hx,
            gh: Ox,
            Ch: rx,
            kh: Kx
          } = xx;
          this.setUpQueuedEntity(Hx);
          const hx = [Ox, rx, Kx];
          Ax.j.ao(`otherPlayerTeleported|${Hx}`, {
            pos: hx
          })
        })), xx.xA(Sx.Pd, (xx => {
          let {
            Wr: Ox,
            Yr: Kx,
            Fr: hx,
            ur: cx,
            dr: Jx,
            Gr: tx,
            br: Dx,
            Qr: ox,
            Mr: ix,
            nr: Xx
          } = xx;
          const Ix = [Kx, hx, cx];
          Hx.kF.setPosition(Hx.sL, Ix);
          const jx = Hx.kF.Hrx(Hx.sL),
            Nx = Hx.kF.Ay(Hx.sL);
          xH().set(Nx.eC, 0, 0, 0), xH().set(Nx.gC, 0, 0, 0), xH().set(Nx.sN, Jx, tx, Dx), Nx.Nk(), jx._flying = null !== Xx, Xx ? (jx.flyAccel.lr = Xx.lr, jx.flyAccel.er = Xx.er) : jx.flyAccel.reset(), ox && jx.movementType === kx.q.GLIDING && (jx.mr = ox.mr, xH().copy(jx.sr, ox.sr)), (0, rx.sendColyMessage)(Sx.eh, {
            cJ: Ox,
            JJ: HH.i
          }), Ax.j.ao("localPlayerTeleported", {
            pos: Ix,
            isCorrection: !0
          })
        })), xx.xA(Sx.df, (xx => {
          let {
            vehicleEId: Hx,
            overrides: Ox
          } = xx;
          (0, tx.b)().applyRiddenVehicleSettingOverrides(Hx, Ox)
        })), xx.xA(Sx.Gf, (xx => {
          let {
            vr: Ox,
            xK: rx,
            HK: Kx
          } = xx;
          const hx = Hx.kF.Hrx(Hx.sL).physicsState.type === kx.s.SLEEPING && Ox === kx.s.DEFAULT;
          (0, tx.b)().updatePositionAndPhysics(Hx.sL, {
            type: Ox,
            tier: rx
          }, !0, Kx), hx && (0, tx.b)().updateHeldVehicleStatus()
        })), xx.xA(Sx.qb, (xx => {
          let {
            oc: Ox,
            Xc: rx
          } = xx;
          Hx.kF.Prx(Hx.sL).setPose(Ox, rx)
        })), xx.xA(Sx.Oe, (xx => {
          const {
            Fo: Ox,
            xKx: rx
          } = (0, yx.i)([xx[0], xx[1], xx[2]]);
          KH.e.setLookDirection(Hx, Ox, rx), (0, OH.w)(Ox, rx);
          const Kx = Hx.kF.Prx(Hx.sL);
          Kx && (Kx.heading = Ox)
        })), xx.xA(Sx.Re, (xx => {
          Ox.client.cameraController.setCameraZoom(xx)
        })), xx.xA(Sx.jf, (xx => {
          let {
            Sc: rx,
            Dc: Kx
          } = xx;
          Ox.shakePlayerCamera(Hx.sL, rx, Kx)
        })), xx.xA(Sx.Gc, (xx => {
          Hx.kF.Prx(Hx.sL).jumpMultiplier.setMultiplierType("jumpEffectAmount", xx)
        })), (0, rx.onGameResetOnce)((() => {
          Hx.kF.Prx(Hx.sL).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), xx.xA(Sx.I, (xx => {
          Hx.kF.Ay(Hx.sL).applyImpulse(xx)
        })), xx.xA(Sx.gf, (xx => {
          const Ox = Hx.kF.Ay(Hx.sL);
          xH().set(Ox.eC, 0, 0, 0), xH().set(Ox.gC, 0, 0, 0), xH().copy(Ox.sN, xx), Ox.Nk()
        })), (0, rx.onGameResetOnce)((() => {
          (0, rH.setFloatingYValue)(Hx.kF.getState(Hx.sL, "physics"), Hx.kF.n_(Hx.sL), null)
        })), xx.xA(Sx.ac, (xx => {
          let {
            gx: Ox,
            Cx: rx,
            kx: Kx
          } = xx;
          const hx = (0, Mx.c)(Ox);
          if (hx === Hx.sL) {
            const xx = Hx.kF.n_(Hx.sL).position;
            Kx ??= Math.floor(xx[1]) - 1, (0, rH.setFloatingYValue)(Hx.kF.getState(Hx.sL, "physics"), Hx.kF.n_(Hx.sL), rx ? Kx : null)
          }(0, bx.c)(Hx).setFloating(hx, rx, Kx);
          const cx = Hx.kF.getState(hx, "floating");
          cx && (cx.isFloating = rx, cx.kx = rx ? Kx : null)
        }))
      }
    }

    function cH(xx, Hx, Ox, rx, Kx) {
      let hx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!xx.kF.zrx(xx.sL)) return console.log("Got resync inven but don't have inven component"), void Hx.acknowledge(rx);
      hx && console.error("Had to sync inven"), Hx.wHx(rx, Kx) && Ox.ao("chestToggleFromServer", !1, !0), Ox.ao("syncedInvenFromServer")
    }
    var JH = Ox(41380),
      tH = Ox(10426),
      SH = Ox(41385),
      DH = Ox(2343);
    var oH = Ox(5597);

    function iH(xx) {
      const Hx = xx.Ki;
      let Ox = 0,
        Kx = -1,
        cx = -1 / 0,
        Jx = null,
        tx = !0;
      const Dx = () => {
        if (++Ox % 10 !== 0) return;
        const Dx = (0, rx.getLastReceivedPacketId)();
        if (Dx <= Kx) return;
        const [ox, ix, Xx] = xx.kF.fW(xx.sL), Ix = ! function(xx) {
          var Hx;
          let Ox = null === (Hx = xx.kF.rKx(xx.sL)) || void 0 === Hx ? void 0 : Hx.EI;
          if (void 0 === Ox) return !1;
          const rx = new Set;
          for (; void 0 !== Ox && !rx.has(Ox);) {
            var Kx;
            rx.add(Ox);
            const Hx = xx.kF.getState(Ox, "smoothToServerPos"),
              hx = Array.isArray(Hx) ? null : null === Hx || void 0 === Hx ? void 0 : Hx.serverPosition;
            if (hx) {
              const Hx = xx.kF.fW(Ox);
              if (Math.abs(Hx[0] - hx[0]) > 10 || Math.abs(Hx[1] - hx[1]) > 10 || Math.abs(Hx[2] - hx[2]) > 10) return !0
            }
            Ox = null === (Kx = xx.kF.rKx(Ox)) || void 0 === Kx ? void 0 : Kx.EI
          }
          return !1
        }(xx) && function(xx, Hx, Ox, rx) {
          const Kx = hx.i.Ro;
          for (let hx = 0; hx < xx.length; hx++) {
            const cx = xx[hx];
            if (!(0, oH.l)(Hx, Ox, rx, cx[0] * Kx, cx[1] * Kx, cx[2] * Kx)) return !1
          }
          return !0
        }(Hx.PN.uo, ox, ix, Xx), jx = null === Jx || Math.abs(ox - Jx[0]) > 8 || Math.abs(ix - Jx[1]) > 8 || Math.abs(Xx - Jx[2]) > 8, Nx = !tx || jx || performance.now() - cx >= 1e4;
        tx = Ix, Ix && Nx && (Kx = Dx, cx = performance.now(), Jx = [ox, ix, Xx], (0, rx.sendColyMessage)(Sx.Eg, {
          nt: Dx
        }))
      };
      return xx.on("xi", Dx), () => {
        xx.off("xi", Dx)
      }
    }
    var XH = Ox(41388),
      IH = Ox(1844),
      jH = Ox(4116),
      NH = Ox(2179),
      AH = Ox(4259),
      fH = Ox(5930);
    class TH {
      constructor(xx, Hx, Ox) {
        this.xX = xx, this.gameNameWithVariation = Hx, this.connectionResume = Ox, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        fH.b.reset(), (0, JH.c)()
      }
      startChunkReports() {
        const xx = function(xx) {
            let Hx = null,
              Ox = -1 / 0,
              Kx = null;
            const hx = () => {
                Kx = null;
                const hx = Math.ceil(xx.pR[0]),
                  cx = Math.ceil(xx.pR[1]);
                Hx && Hx[0] === hx && Hx[1] === cx || (Hx = [hx, cx], Ox = performance.now(), (0, rx.sendColyMessage)(Sx.Cg, {
                  tJ: hx,
                  SJ: cx
                }))
              },
              cx = () => {
                null === Kx && (Kx = setTimeout(hx, Math.max(0, Ox + 250 - performance.now())))
              };
            return hx(), xx.on("addRemoveDistanceChanged", cx), () => {
              xx.off("addRemoveDistanceChanged", cx), null !== Kx && (clearTimeout(Kx), Kx = null)
            }
          }(this.xX.Ki),
          Hx = iH(this.xX);
        this.stopChunkReports = () => {
          xx(), Hx()
        }
      }
      restartChunkStreaming() {
        (0, OH.n)(this.xX, (0, tx.b)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - XH.c)), this.startChunkReports()
      }
      register(xx) {
        const Hx = this.xX,
          Ox = (0, tx.b)();
        xx.xA(Sx.hd, (xx => {
          fx.b.applyNewClientOptions(xx)
        })), xx.xA(Sx.Hd, (xx => {
          jH.d.onReceiveColyseusPing(xx)
        })), xx.xA(Sx.Se, (xx => {
          let {
            key: Hx,
            value: Ox
          } = xx;
          (0, Tx.setCookie)(this.gameNameWithVariation, Hx, Ox)
        })), xx.xA(Sx.We, (xx => {
          Ax.j.ao("setDiscordReportKey", xx)
        })), (0, rx.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), xx.xA(Sx.wc, (Kx => {
          const {
            VK: hx,
            wK: cx
          } = Kx;
          if ((0, rx.setAdjustment)(cx), this.connectionResume.onInitialInfo(Kx.BK, Kx.ZK), rx.offlineInputReplay.aY(Kx.gK), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", hx);
            try {
              null === Kx.CK && (0, tx.b)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), dx(Hx.Ki), fx.b.apply({
                shopInfo: null,
                _shopVersion: DH.c
              });
              const Ox = Hx.kF.Yrx(Hx.sL);
              Ox.ox && (Ox.chestClosed(), Ax.j.ao("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), Ax.j.ao("initInfoReceived", xx)
            } finally {
              const xx = null === Kx.CK ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = xx, this.connectionResume.onResumeInitialInfo(Kx.CK, (() => {
                xx.endSeq = (0, tx.b)().client.inventoryPrediction.lastActionSeq
              })), null === xx && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", hx), Ax.j.ao("sessionReplayJoinTicket", Kx.xh), NH.b.markAdmitted(), (0, OH.r)(Hx), Ax.j.ao("loadingScreenState", "loadingPage:loadingWorld"), Hx.dL = hx, Hx.kF.pOx(Hx.sL, Hx.kF.names.entityName) && Hx.kF.mV(Hx.sL, Hx.kF.names.entityName), (0, tx.b)().setEntityName(Hx.dL, (0, tx.b)().getRawEntityName(Hx.sL)), Hx.OA[Hx.dL] = {}, Hx.kF.YV(Hx.sL, Hx.kF.names.entityName), Ax.j.ao("initInfoReceived", xx), this.startChunkReports(), Ox.client.onServerConnectionFinalised()
        })), xx.xA(Sx.Ee, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const xx = this.replayResume;
            if (this.replayResume = null, !xx) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: Ox
            } = (0, tx.b)().client, {
              sync: Kx
            } = xx, hx = new Set(rx.offlineInputReplay.takeDroppedActions());
            if (Kx) {
              var cx;
              const rx = null !== (cx = xx.endSeq) && void 0 !== cx ? cx : Ox.lastActionSeq;
              Ox.forget((xx => xx > Kx.Nx && xx <= rx || hx.has(xx))), cH(Hx, Ox, Ax.j, Kx.Nx, Kx.load)
            } else Ox.dropPending(), Ox.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), xx.xA(Sx.rf, (xx => {
          let {
            Sx: Ox,
            jx: rx,
            Nx: Kx
          } = xx;
          const {
            inventoryPrediction: hx
          } = (0, tx.b)().client, cx = () => {
            Hx.kF.Yrx(Hx.sL).loadFromString(Ox)
          };
          this.replayResume && (this.replayResume.sync = {
            Nx: Kx,
            load: cx
          }), cH(Hx, hx, Ax.j, Kx, cx, rx)
        })), xx.xA(Sx.Ud, (xx => {
          let {
            type: Hx,
            location1: Ox,
            location2: rx,
            location3: Kx,
            score: hx
          } = xx;
          (0, AH.logProgressionEvent)({
            type: Hx,
            location1: Ox,
            location2: rx,
            location3: Kx,
            score: hx
          })
        })), xx.xA(Sx.Ae, (xx => {
          let {
            type: Hx,
            resourceType: Ox,
            amount: rx,
            category: Kx,
            itemName: hx
          } = xx;
          (0, AH.logResourceEvent)({
            type: Hx,
            resourceType: Ox,
            amount: rx,
            category: Kx,
            itemName: hx
          })
        })), xx.xA(Sx.Pc, (xx => {
          let {
            leaveEventType: Hx,
            category: Ox,
            subCategory: rx,
            value: Kx
          } = xx;
          (0, AH.updateLeaveValue)({
            leaveEventType: Hx,
            category: Ox,
            subCategory: rx,
            value: Kx
          })
        })), xx.xA(Sx.Ub, (xx => {
          let {
            cat1: Hx,
            cat2: Ox,
            cat3: rx,
            value: Kx
          } = xx;
          (0, AH.logCustomAnalyticsEvent)({
            cat1: Hx,
            cat2: Ox,
            cat3: rx,
            value: Kx
          })
        })), xx.xA(Sx.Ic, (xx => {
          (0, tx.b)().client.leaveGameUnwanted({
            reason: (0, tH.d)(xx),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, IH.navigatePreserveSearch)("/")
        })), xx.xA(Sx.Ke, (xx => {
          Ax.j.ao("serverUpdating", Date.now() + xx, !0)
        })), xx.xA(Sx.ed, SH.d), xx.xA(Sx.Yc, (xx => {
          console.error(`[logErrorToConsole]: ${xx}`)
        }))
      }
    }
    var aH = Ox(41397),
      PH = Ox(41406),
      zH = Ox(1235),
      WH = Ox(41404),
      YH = Ox(3624),
      FH = Ox(5223);
    class uH {
      constructor(xx, Hx) {
        this.xX = xx, this.clientApi = Hx
      }
      register(xx) {
        const Hx = this.xX,
          Ox = (0, tx.b)();
        xx.xA(Sx.xb, (xx => {
          let {
            chatMsgId: Hx,
            worldCodeLineId: Ox,
            content: rx,
            chatterEId: Kx,
            chatterObjectsToReplay: hx
          } = xx;
          Ax.j.ao("chat", {
            serverChatMsgId: Hx,
            worldCodeLineId: Ox,
            content: rx,
            chatterEId: Kx,
            chatterObjectsToReplay: hx
          }, !0)
        })), xx.xA(Sx.wb, (xx => {
          let {
            chatMsgId: Hx
          } = xx;
          Ax.j.ao("chatRemoved", Hx, !0)
        })), xx.xA(Sx.wf, (xx => {
          Ax.j.ao("TopRightHelper", xx, !0)
        })), xx.xA(Sx.tf, (xx => {
          (0, aH.d)(xx)
        })), xx.xA(Sx.Mc, (xx => {
          let {
            category: Hx,
            timeframe: Ox,
            data: rx
          } = xx;
          Ax.j.ao("leaderboardResponse", {
            category: Hx,
            timeframe: Ox,
            data: rx
          })
        })), xx.xA(Sx.nf, (() => {
          Ax.j.ao("showShopTutorial", null, !0)
        })), xx.xA(Sx.Td, (xx => {
          Ax.j.ao("progressBarUpdate", xx, !0)
        })), xx.xA(Sx.xc, (xx => {
          Ax.j.ao("middleScreenBarInitiate", {
            duration: xx.Lh,
            Vh: xx.Vh,
            horizBarRemOffset: xx.wh
          }, !0)
        })), xx.xA(Sx.ie, (() => {
          Ax.j.ao("middleScreenBarRemove", !0)
        })), xx.xA(Sx.Ve, (xx => {
          let {
            id: Hx,
            position: Ox,
            style: rx,
            lH: Kx,
            pH: hx
          } = xx;
          Ax.j.ao("setDirectionArrow", {
            id: Hx,
            position: Ox,
            style: rx,
            text: (0, Sx.u)(Kx),
            pH: hx
          }, !0)
        })), xx.xA(Sx.Db, (xx => {
          let {
            id: Hx
          } = xx;
          Ax.j.ao("clearDirectionArrow", {
            id: Hx
          }, !0)
        })), xx.xA(Sx.Rb, (xx => {
          (0, FH.onCosmeticPackGranted)(xx)
        })), xx.xA(Sx.td, (xx => {
          let {
            id: Hx,
            EO: Ox
          } = xx;
          const {
            type: Kx,
            params: hx
          } = (0, PH.e)(Ox), cx = {
            ...hx
          };
          for (const rx of PH.b) rx in cx && cx[rx] && (cx[rx] = (0, Sx.u)(cx[rx]));
          fH.b.queueQTE(Hx, Kx, cx).getResult().then((xx => {
            "boolean" === typeof xx && (0, rx.sendColyMessage)(Sx.pi, {
              qteId: Hx,
              qteResponse: xx
            })
          }))
        })), xx.xA(Sx.je, (xx => {
          fH.b.cancelQTE(xx)
        })), (0, rx.onGameResetOnce)((() => {
          fH.b.reset()
        })), xx.xA(Sx.wd, (xx => {
          let {
            id: Hx,
            clientParameters: Ox
          } = xx;
          (0, JH.d)(Hx, Ox)
        })), xx.xA(Sx.me, (xx => {
          (0, JH.f)(xx)
        })), xx.xA(Sx.Af, (xx => {
          let {
            text: Hx,
            id: Ox,
            destructive: Kx
          } = xx;
          (0, JH.i)(Ox, Hx, Kx, (xx => {
            (0, rx.sendColyMessage)(Sx.Lj, {
              Ft: Ox,
              ut: xx,
              dt: 5
            })
          }))
        })), xx.xA(Sx.Cd, (xx => {
          let {
            info: Hx
          } = xx;
          Ax.j.ao("overShopInfo", Hx, !0)
        })), xx.xA(Sx.ic, (xx => {
          let {
            yh: Ox,
            xc: rx
          } = xx;
          this.clientApi.openShop(Hx.sL, Ox, rx)
        })), xx.xA(Sx.fc, (xx => {
          let {
            mx: Hx,
            Ex: Ox,
            Rx: rx
          } = xx;
          Ax.j.ao("flyingMiddleMessage", {
            content: (0, Sx.u)(Hx),
            Ex: Ox,
            Rx: rx
          }, !0)
        })), xx.xA(Sx.Pf, (xx => {
          const Hx = xx === zH.f ? null : {
            message: `Currently loaded as variation: ${xx}`,
            type: "Warning"
          };
          Ax.j.ao("showPermanentBottomMessage", Hx, !0)
        })), xx.xA(Sx.jc, (xx => {
          let {
            messageType: Hx,
            data: rx
          } = xx;
          (0, WH.h)(Hx) ? (0, WH.e)(Hx, rx) : ("freeCamPerms" === Hx && Ox.client.freeCameraController.setPerms(rx.key, rx.value), Ox.client.triggerGameCallback("onReceivedMessageFromServer", Hx, rx))
        })), xx.xA(Sx.Kb, YH.k)
      }
    }
    class dH {
      constructor(xx, Hx, Ox, rx) {
        this.gameNameWithVariation = xx, this.xX = Ox, this.connectionResume = rx, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new Px.b(Hx, this.xX)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, rx.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      Lox(xx) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new Px.b(xx, this.xX), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(xx, Hx) {
        const Ox = this.xX,
          rx = xx => {
            this.stateReplicationHandler.setUpIfQueued(xx)
          };
        new TH(Ox, this.gameNameWithVariation, this.connectionResume).register(xx), new Gx(Ox).register(xx), new Cx(Ox).register(xx), new nx(Ox, rx).register(xx), new Bx(Ox, rx).register(xx), new uH(Ox, Hx).register(xx), new hH(Ox, rx).register(xx)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var GH = Ox(41411),
      bH = Ox(41414),
      MH = Ox(786),
      QH = Ox(2119);
    class mH {
      constructor(xx, Hx, Ox, rx) {
        this.msgHandler = Ox, this.listener = rx, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new GH.b({
          reconnect: xx,
          isLive: () => rx.isLive(),
          onReconnected: xx => {
            this.resumeOnRoom(xx)
          },
          onGaveUp: (xx, Hx) => {
            rx.onGaveUp(xx, Hx)
          },
          freeze: Hx,
          releaseSeat: Hx => {
            xx(Hx).then((xx => {
              xx.leave(!0)
            }), (xx => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", xx)
            }))
          }
        })
      }
      onInitialInfo(xx, Hx) {
        this.session.onInitialInfo(xx, Hx)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(xx, Hx) {
        if (this.session.onResuming(), null === xx) {
          try {
            (0, tx.b)().client.itemDropPrediction.reset()
          } catch (Ox) {
            console.error("Error dropping the item drop predictions on resuming", Ox)
          }
          return rx.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, tx.b)().client.itemDropPrediction.onResumeReplayOffered(), rx.offlineInputReplay.replayFrom(xx.yK, Hx)
      }
      onResumed(xx) {
        this.setSuspended(!1), (0, rx.resendBeacons)();
        try {
          xx()
        } catch (Hx) {
          console.error("Error completing the resume", Hx)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(xx) {
        const Hx = (0, MH.onVisitSessionGameServerConnected)((() => xx.connection.isOpen));
        xx.pW(Hx);
        const Ox = new bH.e((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(xx, "silent"), xx.leave(!1))
        }));
        xx.onStateChange((() => {
          Ox.heard()
        }));
        const rx = Hx => {
          Hx.persisted || xx.leave(!0)
        };
        window.addEventListener("pagehide", rx), xx.pW(((Hx, Ox) => {
          if (xx === this.attachedRoom && this.listener.isLive()) return (0, hx.k)(Hx) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Hx}, reconnecting`), this.listener.onDropped(Hx, Ox), void this.onConnectionDropped(xx, String(Hx))) : void this.listener.onRoomLeft(Hx, Ox)
        })), this.attachedRoom = xx, this.detachRoomListeners = () => {
          Hx(), Ox.dispose(), window.removeEventListener("pagehide", rx)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(xx) {
        xx !== this.suspended && (this.suspended = xx, (0, rx.setConnectionSuspended)(xx), (0, tx.b)().client.itemDropPrediction.setSuspended(xx))
      }
      detachRoom() {
        var xx;
        null === (xx = this.detachRoomListeners) || void 0 === xx || xx.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(xx, Hx) {
        (0, QH.reportClientError)("disconnect", "Left room", Hx), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), rx.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(xx.reconnectionToken)
      }
      resumeOnRoom(xx) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), xx.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, wx.l)(), rx.offlineInputReplay.onConnectionReplaced(), this.msgHandler.Lox(xx), this.listener.onReconnected(xx), this.attachRoom(xx)
      }
    }
    var sH = Ox(2738),
      nH = Ox(2744),
      lH = Ox(1602),
      eH = Ox(1510),
      pH = Ox(5822),
      EH = Ox(4662),
      RH = Ox(1518),
      UH = Ox(40075),
      qH = Ox(41421),
      LH = Ox(10444),
      VH = Ox(41430),
      wH = Ox(1379),
      BH = Ox(38547),
      ZH = Ox(38617),
      gH = Ox(2058),
      CH = Ox(4119),
      kH = Ox(1611),
      yH = Ox(1824);

    function vH(xx) {
      var Hx, Ox;
      if ("object" !== typeof xx || null === xx) return {
        errType: typeof xx
      };
      const rx = xx;
      return {
        errType: null !== (Hx = null === (Ox = xx.constructor) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : "",
        errName: "string" === typeof rx.name ? rx.name : "",
        eventType: "string" === typeof rx.type ? rx.type : "",
        errStack: "string" === typeof rx.stack ? rx.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function xO(xx) {
      if ("undefined" !== typeof ProgressEvent && xx instanceof ProgressEvent) return !0;
      if (!(xx instanceof Error)) return !1;
      const Hx = xx.code;
      return "ServerError" === xx.name && void 0 === Hx || "AbortError" === xx.name || "seat reservation expired." === xx.message || "early_leave" === xx.message
    }(0, jx.o)((xx => {
      (0, QH.reportClientError)("wasm_net", xx)
    }));
    let HO = !0;

    function OO() {
      HO = !1
    }
    class rO {
      constructor(xx) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.xX = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = xx.gameNameWithVariation, this.lobbyName = xx.lobbyName, this.colyClient = xx.colyClient, this.userContext = xx.userContext
      }
      async connectToServer(xx, Hx, Ox) {
        fx.b.reset(), xx.OA = {
          [xx.sL]: {}
        }, xx.dL = void 0, (0, wx.l)(), (0, tx.b)().removeAllEntityNames(), (0, tx.b)().setEntityName(xx.sL, this.userContext.getPlayerName()), (0, lH.p)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, gH.e)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const cx = performance.now();
        Ox.aborted || (0, eH.B)("wasm_core_ready", cx);
        const Jx = (0, VH.i)(this.userContext, (() => {
          const {
            roomName: rx,
            joinOptions: Kx
          } = (0, ax.i)(this.userContext, this.gameNameWithVariation, this.lobbyName, Hx, (xx => EH.c.isUsingCustomGameTexturePack(xx)));
          return Kx.joinAdHold = this.joinAdHold, Kx.renderBackend = (0, CH.d)(xx.yo), (0, kH.o)((() => (0, CH.d)(xx.yo))), (0, qH.f)((() => this.colyClient.joinOrCreateUntil(Ox, rx, Kx)), Ox)
        }));
        return Ax.j.ao("loadingScreenState", "loadingPage:joiningLobby"), await Jx.then((Hx => {
          if (this.joinedAt = performance.now(), (0, eH.B)("wasm_joined", this.joinedAt), this.xX = xx, this.joinAdHold) {
            const xx = (0, gH.p)((() => {
              Hx.send(Kx.g), (0, eH.v)(), NH.b.markJoinAdEnded()
            }));
            Hx.pW(xx), (0, rx.onGameResetOnce)(xx)
          }
          const Ox = new Nx(Hx);
          this.connectionResume = new mH((xx => this.colyClient.reconnect(xx)), (Hx => {
            xx.bR(Hx)
          }), Ox, {
            isLive: () => (0, tx.b)().client.getMsgHandler() === Ox,
            onDropped: (xx, Hx) => {
              (0, nH.f)(xx) || this.logUnrecognisedConnectionLoss(xx, void 0, {
                site: "drop",
                closeReason: null !== Hx && void 0 !== Hx ? Hx : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (xx, Hx) => {
              this.onRoomLeft(xx, Hx)
            },
            onReconnected: xx => {
              this.incomingMsgInitialisor.Lox(xx), this.checkSendPath = (0, UH.h)(Ox, xx, jx.s)
            },
            onGaveUp: (xx, Hx) => {
              this.onResumeGaveUp(xx, Hx)
            }
          }), this.connectionResume.attachRoom(Hx), (0, rx.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const hx = Ox.send,
            cx = Ox.xA,
            Jx = Ox.zKx.send,
            Sx = Ox.zKx.xA,
            Dx = Ox.Uox;
          this.checkSendPath = (0, UH.h)(Ox, Hx, jx.s);
          const ox = setInterval((() => {
            hx === Ox.send && cx === Ox.xA && Jx === Ox.zKx.send && Sx === Ox.zKx.xA && Dx === Ox.Uox || OO(), this.checkSendPath()
          }), 1e4);
          return (0, rx.onGameResetOnce)((() => {
            clearInterval(ox)
          })), {
            success: !0,
            successDetails: Ox
          }
        })).catch((Hx => {
          if (Ox.aborted && Hx === (0, wH.g)(Ox)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Hx instanceof BH.e) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Hx.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, ZH.d)(Hx, Hx.leg)
            }
          };
          xx.Zj(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Hx.code}\n`, Hx);
          const rx = Hx.code;
          return rx === hx.e.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: hx.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(rx, Hx.message, {
                site: "join",
                sinceJoinStart: (0, nH.c)(performance.now() - cx),
                ...vH(Hx)
              }, xO(Hx)),
              rematch: (0, qH.d)(Hx),
              gameRefused: (0, LH.e)(Hx),
              joinFailure: (0, ZH.d)(Hx, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(xx, Hx, Ox) {
        Ax.j.ao("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new dH(this.gameNameWithVariation, Hx.zKx, xx, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const Kx = Hx.gox();
        this.incomingMsgInitialisor.setupOnMessageListeners(Kx, Ox), (0, rx.onConnectionToServerReady)(Kx, Hx), this.joinAdHold && NH.b.markAdmissionAwaited(), Kx.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(xx, Hx) {
        (0, RH.gj)(new Error("Reconnect failed"), {
          ...(0, sH.t)(Hx),
          game: this.gameNameWithVariation
        }), (0, QH.reportClientError)("disconnect", "Reconnect failed", Hx.reason), (0, tx.b)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !xx,
          canPlayAgain: xx,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, IH.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, nH.c)(performance.now() - this.joinedAt)
      }
      onRoomLeft(xx, Hx) {
        var Ox;
        if (xx === hx.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${xx}`), xx === hx.e.serverUpdating.code) return (0, QH.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, tx.b)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.xX.Zj(`Kicked from server with code ${xx}`, new Error);
        const rx = Object.keys(hx.e).find((Hx => hx.e[Hx].code === xx));
        (0, QH.reportClientError)("disconnect", "Left room", null !== rx && void 0 !== rx ? rx : String(xx)), yH.b.leftGame(this.gameNameWithVariation, xx);
        const Kx = this.onConnectionToServerLost(xx, void 0, {
          site: "leave",
          closeReason: null !== Hx && void 0 !== Hx ? Hx : "",
          sinceJoined: this.sinceJoined()
        });
        (0, tx.b)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${Kx.reason}`,
          canReconnect: Kx.canReconnect,
          requiresRefresh: Kx.requiresRefresh,
          automaticallyReconnect: null !== (Ox = Kx.automaticallyReconnect) && void 0 !== Ox && Ox
        }), (0, IH.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, pH.z)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, IH.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(xx, Hx, Ox) {
        var rx;
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (rx = Hx) && void 0 !== rx && rx.endsWith(hx.n) && (this.userContext.invalidateTrafficCode(), Hx = Hx.replace(hx.n, "")), xx === hx.e.outdatedVersion.code) return console.error("Outdated client with version ", cx.c, ", refreshing page"), (0, Tx.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (xx === hx.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, Tx.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const cx in hx.e) {
          const {
            code: Ox,
            text: rx,
            canReconnect: Kx
          } = hx.e[cx];
          if (Ox === xx) {
            console.log("matched known error", xx, "leaving game");
            return {
              reason: "" !== rx ? rx : Hx || `Code: ${xx}`,
              requiresRefresh: !1,
              canReconnect: Kx,
              automaticallyReconnect: Ox === hx.e.customGameUpdated.code || Ox === hx.e.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, nH.e)(xx) || Kx ? console.warn("Connection lost", xx, Hx) : this.logUnrecognisedConnectionLoss(xx, Hx, Ox), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${xx}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: Kx ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(xx, Hx, Ox) {
        (0, RH.gj)(new Error("Unrecognised connection loss"), {
          code: String(xx),
          cause: null !== Hx && void 0 !== Hx ? Hx : "",
          ...Ox,
          game: this.gameNameWithVariation,
          ...(0, nH.i)()
        })
      }
    }
  },
  41352: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => BO,
      e: () => vO
    });
    var rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax, fx, Tx, ax, Px, zx, Wx, Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx, lx, ex, px, Ex, Rx, Ux, qx, Lx, Vx, wx, Bx, Zx, gx, Cx, kx, yx, vx, xH, HH, OH, rH, KH, hH, cH, JH, tH, SH, DH, oH, iH, XH, IH, jH, NH, AH, fH, TH, aH, PH, zH, WH, YH, FH, uH, dH, GH, bH, MH, QH, mH, sH, nH, lH, eH, pH, EH, RH, UH, qH, LH, VH, wH, BH, ZH, gH, CH, kH, yH = Ox(21),
      vH = Ox(39492),
      xO = Ox(41364),
      HO = Ox(41366),
      OO = Ox(10684),
      rO = Ox(724),
      KO = Ox(722),
      hO = Ox(38831);
    let cO = (rx = (0, OO.type)("number"), Kx = (0, OO.type)("number"), hx = (0, OO.type)("number"), cx = (0, OO.type)("number"), Jx = (0, OO.type)("number"), tx = (0, OO.type)("number"), Sx = (0, OO.type)("string"), Dx = class extends OO.Schema {
        constructor() {
          super(...arguments), (0, xO.c)(this, "id", ox, this), (0, xO.c)(this, "amount", ix, this), (0, xO.c)(this, "x", Xx, this), (0, xO.c)(this, "y", Ix, this), (0, xO.c)(this, "z", jx, this), (0, xO.c)(this, "size", Nx, this), (0, xO.c)(this, "attributes", Ax, this)
        }
      }, ox = (0, HO.d)(Dx.prototype, "id", [rx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ix = (0, HO.d)(Dx.prototype, "amount", [Kx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Xx = (0, HO.d)(Dx.prototype, "x", [hx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ix = (0, HO.d)(Dx.prototype, "y", [cx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), jx = (0, HO.d)(Dx.prototype, "z", [Jx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Nx = (0, HO.d)(Dx.prototype, "size", [tx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), Ax = (0, HO.d)(Dx.prototype, "attributes", [Sx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), Dx),
      JO = (fx = (0, OO.type)("string"), Tx = (0, OO.type)("string"), ax = class extends OO.Schema {
        constructor() {
          super(...arguments), (0, xO.c)(this, "itemName", Px, this), (0, xO.c)(this, "enchantmentTier", zx, this)
        }
      }, Px = (0, HO.d)(ax.prototype, "itemName", [fx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), zx = (0, HO.d)(ax.prototype, "enchantmentTier", [Tx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ax),
      tO = (Wx = (0, OO.type)("string"), Yx = (0, OO.type)("string"), Fx = (0, OO.type)("number"), ux = (0, OO.type)("number"), dx = (0, OO.type)("number"), Gx = (0, OO.type)("float32"), bx = (0, OO.type)("float32"), Mx = (0, OO.type)("float32"), Qx = (0, OO.type)("string"), mx = (0, OO.type)(["number"]), sx = (0, OO.type)("boolean"), nx = class extends OO.Schema {
        constructor() {
          super(...arguments), (0, xO.c)(this, "type", lx, this), (0, xO.c)(this, "name", ex, this), (0, xO.c)(this, "x", px, this), (0, xO.c)(this, "y", Ex, this), (0, xO.c)(this, "z", Rx, this), (0, xO.c)(this, "xRotation", Ux, this), (0, xO.c)(this, "yRotation", qx, this), (0, xO.c)(this, "zRotation", Lx, this), (0, xO.c)(this, "followingEId", Vx, this), (0, xO.c)(this, "followingOffset", wx, this), (0, xO.c)(this, "shouldMatchFollowingEntityRotation", Bx, this)
        }
      }, lx = (0, HO.d)(nx.prototype, "type", [Wx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ex = (0, HO.d)(nx.prototype, "name", [Yx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), px = (0, HO.d)(nx.prototype, "x", [Fx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ex = (0, HO.d)(nx.prototype, "y", [ux], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Rx = (0, HO.d)(nx.prototype, "z", [dx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ux = (0, HO.d)(nx.prototype, "xRotation", [Gx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qx = (0, HO.d)(nx.prototype, "yRotation", [bx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Lx = (0, HO.d)(nx.prototype, "zRotation", [Mx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Vx = (0, HO.d)(nx.prototype, "followingEId", [Qx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), wx = (0, HO.d)(nx.prototype, "followingOffset", [mx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new OO.ArraySchema(0, 0, 0)
        }
      }), Bx = (0, HO.d)(nx.prototype, "shouldMatchFollowingEntityRotation", [sx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), nx),
      SO = (Zx = (0, OO.type)("float32"), gx = (0, OO.type)("float32"), Cx = (0, OO.type)("boolean"), kx = (0, OO.type)("boolean"), yx = (0, OO.type)("float32"), vx = (0, OO.type)("boolean"), xH = (0, OO.type)("string"), HH = (0, OO.type)("string"), OH = (0, OO.type)("string"), rH = (0, OO.type)("string"), KH = (0, OO.type)(["number"]), hH = (0, OO.type)("number"), cH = (0, OO.type)({
        map: JO
      }), JH = class extends tO {
        constructor() {
          super(...arguments), (0, xO.c)(this, "scale", tH, this), (0, xO.c)(this, "speed", SH, this), (0, xO.c)(this, "jumping", DH, this), (0, xO.c)(this, "crouching", oH, this), (0, xO.c)(this, "cameraPitch", iH, this), (0, xO.c)(this, "armSwinging", XH, this), (0, xO.c)(this, "heldItemName", IH, this), (0, xO.c)(this, "heldItemEnchantmentTier", jH, this), (0, xO.c)(this, "pose", NH, this), (0, xO.c)(this, "ridingVehicleEId", AH, this), (0, xO.c)(this, "meshOffset", fH, this), (0, xO.c)(this, "baseRenderHeading", TH, this), (0, xO.c)(this, "armour", aH, this)
        }
      }, tH = (0, HO.d)(JH.prototype, "scale", [Zx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), SH = (0, HO.d)(JH.prototype, "speed", [gx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), DH = (0, HO.d)(JH.prototype, "jumping", [Cx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), oH = (0, HO.d)(JH.prototype, "crouching", [kx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), iH = (0, HO.d)(JH.prototype, "cameraPitch", [yx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), XH = (0, HO.d)(JH.prototype, "armSwinging", [vx], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), IH = (0, HO.d)(JH.prototype, "heldItemName", [xH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), jH = (0, HO.d)(JH.prototype, "heldItemEnchantmentTier", [HH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), NH = (0, HO.d)(JH.prototype, "pose", [OH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), AH = (0, HO.d)(JH.prototype, "ridingVehicleEId", [rH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), fH = (0, HO.d)(JH.prototype, "meshOffset", [KH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new OO.ArraySchema(0, 0, 0)
        }
      }), TH = (0, HO.d)(JH.prototype, "baseRenderHeading", [hH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), aH = (0, HO.d)(JH.prototype, "armour", [cH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new OO.MapSchema
        }
      }), JH),
      DO = (PH = (0, OO.type)("string"), zH = (0, OO.type)("string"), WH = (0, OO.type)("string"), YH = (0, OO.type)("uint8"), FH = class extends SO {
        constructor() {
          super(...arguments), (0, xO.c)(this, "variation", uH, this), (0, xO.c)(this, "ownerDbId", dH, this), (0, xO.c)(this, "metaInfo", GH, this), (0, xO.c)(this, "aiState", bH, this)
        }
      }, uH = (0, HO.d)(FH.prototype, "variation", [PH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), dH = (0, HO.d)(FH.prototype, "ownerDbId", [zH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), GH = (0, HO.d)(FH.prototype, "metaInfo", [WH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), bH = (0, HO.d)(FH.prototype, "aiState", [YH], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), FH);
    MH = (0, OO.type)("string"), QH = (0, OO.type)("string"), mH = (0, OO.type)("string"), sH = (0, OO.type)("string"), nH = class extends tO {
      constructor() {
        super(...arguments), (0, xO.c)(this, "meshKind", lH, this), (0, xO.c)(this, "meshOpts", eH, this), (0, xO.c)(this, "pose", pH, this), (0, xO.c)(this, "leaderboardTop", EH, this)
      }
    }, lH = (0, HO.d)(nH.prototype, "meshKind", [MH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), eH = (0, HO.d)(nH.prototype, "meshOpts", [QH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), pH = (0, HO.d)(nH.prototype, "pose", [mH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), EH = (0, HO.d)(nH.prototype, "leaderboardTop", [sH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function oO(xx) {
      return Object.keys(OO.Metadata.getFields(xx))
    }
    const iO = oO(DO);
    for (const xr of rO.q)
      if (!iO.includes(xr)) throw new Error(`Mob Schema is missing a networked property: "${xr}"`);
    const XO = oO((RH = (0, OO.type)("string"), UH = (0, OO.type)("float32"), qH = (0, OO.type)("float32"), LH = (0, OO.type)("float32"), VH = (0, OO.type)("float32"), wH = class extends tO {
      constructor() {
        super(...arguments), (0, xO.c)(this, "soundName", BH, this), (0, xO.c)(this, "volume", ZH, this), (0, xO.c)(this, "refDistance", gH, this), (0, xO.c)(this, "maxHearDist", CH, this), (0, xO.c)(this, "rate", kH, this)
      }
    }, BH = (0, HO.d)(wH.prototype, "soundName", [RH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), ZH = (0, HO.d)(wH.prototype, "volume", [UH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), gH = (0, HO.d)(wH.prototype, "refDistance", [qH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return hO.d
      }
    }), CH = (0, HO.d)(wH.prototype, "maxHearDist", [LH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return hO.b
      }
    }), kH = (0, HO.d)(wH.prototype, "rate", [VH], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), wH));
    for (const xr of KO.l)
      if (!XO.includes(xr)) throw new Error(`AudioEntity Schema is missing a replicated property: "${xr}"`);
    var IO = Ox(40772),
      jO = Ox(1419),
      NO = Ox(730),
      AO = Ox(40548),
      fO = Ox(3229),
      TO = Ox(409),
      aO = Ox(39549),
      PO = Ox(40454),
      zO = Ox(3316),
      WO = Ox(39521),
      YO = Ox(40803),
      FO = Ox(39962),
      uO = Ox(422),
      dO = Ox.n(uO),
      GO = Ox(40290),
      bO = Ox(39413),
      MO = Ox(40428),
      QO = Ox(40470);
    class mO {
      constructor(xx, Hx) {
        this.bloxd = xx, this.eId = Hx, this.xX = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.wI = !1, this.xX = xx.xX
      }
      initClient(xx) {
        var Hx, Ox, rx;
        this.colyseusEntity = xx, this.meshKind = xx.meshKind, this.meshOpts = xx.meshOpts, this.leaderboardTop = xx.leaderboardTop, this.xX.kF.add([xx.x, xx.y, xx.z], 1, 1, null, null, !1, !1, this.eId), this.xX.kF.YV(this.eId, "smoothToServerPos");
        const Kx = "Person" === this.meshKind;
        this.xX.kF.YV(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...Kx ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: Kx ? [{
            nodeName: "HeadMesh",
            softTolerance: YO.i,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = yH.j.subscribe(`otherEntitySettings|${this.eId}|canSee`, (xx => {
          this.updateHidingMeshMgr()
        }));
        const hx = () => {
          const xx = this.xX.kF.Irx(this.eId);
          if (!xx) return;
          const Hx = (0, FO.l)(this.eId);
          if ("number" === typeof xx.KV) {
            var Ox, rx, Kx, hx;
            const cx = null === (Ox = (0, zO.f)("head", null === (Kx = this.getSpec()) || void 0 === Kx || null === (hx = Kx.opts.textures) || void 0 === hx ? void 0 : hx.head)) || void 0 === Ox || null === (rx = Ox.personModel) || void 0 === rx ? void 0 : rx.fullBody;
            return this.xX.yo.rV.setPickable(xx.KV, Hx && !cx), void(0, bO.updatePersonAttachmentPickability)(this.xX, this.eId, Hx)
          }
          const cx = xx.mesh;
          if (cx)
            for (const Jx of [cx, ...cx.getChildMeshes(!1)]) "XN" in Jx && !Jx.name.startsWith("Cape|") && (Jx.XN = Hx)
        };
        this.canAttackSub = yH.j.subscribe(`otherEntitySettings|${this.eId}|canAttack`, hx), this.interactableSub = yH.j.subscribe(`otherEntitySettings|${this.eId}|interactable`, hx), this.overlayColourSub = yH.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (xx => {
          this.updateOverlayColour(xx)
        })), this.opacitySub = yH.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (xx => {
          this.updateOpacity(xx)
        })), this.zIndexSub = yH.j.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (xx => {
          this.updateZIndex(xx)
        }));
        const cx = this.xX.OA[this.xX.sL][this.eId];
        this.updateOverlayColour(null !== (Hx = null === cx || void 0 === cx ? void 0 : cx.overlayColour) && void 0 !== Hx ? Hx : null), this.updateOpacity(null !== (Ox = null === cx || void 0 === cx ? void 0 : cx.opacity) && void 0 !== Ox ? Ox : 1), this.updateZIndex(null !== (rx = null === cx || void 0 === cx ? void 0 : cx.zIndex) && void 0 !== rx ? rx : 0), this.multilineTextBoxSub = (0, WO.v)(this.xX, this.eId)
      }
      onChangeClient(xx, Hx) {
        if ("xRotation" === xx || "yRotation" === xx || "zRotation" === xx)(0, WO.w)(this.xX, this.eId, xx, Hx);
        else if ("pose" === xx) {
          const xx = this.xX.kF.Prx(this.eId);
          xx && (xx.pose = Hx || "standing")
        } else "meshKind" === xx || "meshOpts" === xx ? (this[xx] = Hx, this.queueMeshRebuild()) : "name" === xx && "" !== Hx ? this.updateHidingMeshMgr() : "leaderboardTop" === xx && (this.leaderboardTop = Hx, yH.j.ao(`leaderboardTop|${this.eId}`, Hx))
      }
      disposeClient() {
        this.wI = !0, this.xX.kF.deleteEntity(this.eId), yH.j.unsubscribe(this.canSeeSub), yH.j.unsubscribe(this.canAttackSub), yH.j.unsubscribe(this.interactableSub), yH.j.unsubscribe(this.overlayColourSub), yH.j.unsubscribe(this.opacitySub), yH.j.unsubscribe(this.zIndexSub), yH.j.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var xx, Hx;
        return {
          canSee: null !== (xx = null === (Hx = this.xX.OA[this.xX.sL][this.eId]) || void 0 === Hx ? void 0 : Hx.canSee) && void 0 !== xx && xx,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var xx, Hx, Ox;
        const {
          xX: rx
        } = this, {
          kF: Kx
        } = rx, hx = this.getCurrentHidingMeshMgrState();
        if ((0, TO.Yd)(this.previousHidingMeshManagerState, hx)) return;
        if (this.previousHidingMeshManagerState = hx, Kx.mV(this.eId, "hidingMeshManager"), null === (xx = rx.OA[rx.sL][this.eId]) || void 0 === xx || !xx.canSee) return;
        const cx = this.getSpec();
        if (!cx) return;
        const {
          type: Jx,
          opts: tx
        } = cx;
        "Person" === Jx && (tx.textures = (0, zO.m)(tx.textures)), tx.eId = this.eId, Kx.YV(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var xx, Hx, Ox;
            "Leaderboard" === Jx && (tx.leaderboardTop = this.leaderboardTop);
            const hx = this.bloxd.client.meshCreator.getEntityMesh(Jx, tx, (xx => {
              var Hx, Ox;
              if ("number" === typeof xx) {
                var Kx, hx, cx;
                const Hx = rx.yo.rV;
                Hx.setEntityId(xx, this.eId);
                const Ox = "Person" === Jx && (null === (Kx = (0, zO.f)("head", null === (cx = tx.textures) || void 0 === cx ? void 0 : cx.head)) || void 0 === Kx || null === (hx = Kx.personModel) || void 0 === hx ? void 0 : hx.fullBody);
                return void Hx.setPickable(xx, (0, FO.l)(this.eId) && !Ox)
              }
              const Sx = xx;
              for (const Jx of [Sx, ...Sx.getChildMeshes(!1)]) void 0 === Jx.XN || Jx.name.startsWith("Cape|") || (Jx.XN = (0, FO.l)(this.eId), Jx.metadata ??= new rx.yo.IN, Jx.metadata.eId = this.eId);
              this.updateOpacity(null !== (Hx = null === (Ox = rx.OA[rx.sL][this.eId]) || void 0 === Ox ? void 0 : Ox.opacity) && void 0 !== Hx ? Hx : 1)
            }));
            if (!hx) return;
            const {
              KV: cx,
              mesh: Sx,
              meshOffset: Dx,
              nameYOffset: ox,
              modelLoaded: ix
            } = hx;
            null === ix || void 0 === ix || ix.then((() => {
              var xx;
              (null === (xx = Kx.Irx(this.eId)) || void 0 === xx ? void 0 : xx.mesh) === Sx && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const Xx = null === cx ? null : rx.yo.rV.qKx(cx, 0);
            if (Kx.YV(this.eId, Kx.names.mesh, {
                KV: cx,
                dKx: Xx,
                mesh: Sx,
                iSx: !1,
                XSx: "Leaderboard" !== Jx,
                offset: Dx.slice(),
                oSx: "ParticleEmitter" === Jx && tx.followTargetMeshOffset ? xx => {
                  var Hx;
                  dO().copy(xx, Dx);
                  const Ox = null === (Hx = Kx.rKx(this.eId)) || void 0 === Hx ? void 0 : Hx.EI,
                    rx = void 0 === Ox ? null : Kx.Prx(Ox);
                  if (rx) {
                    var hx, cx;
                    const Hx = this.bloxd.getEntityHeading(null !== (hx = rx.ridingVehicleEId) && void 0 !== hx ? hx : Ox, !0),
                      Kx = Math.sin(Hx),
                      Jx = Math.cos(Hx);
                    xx[0] += rx.meshOffset[0] * Jx + rx.meshOffset[2] * Kx, xx[1] += rx.meshOffset[1], xx[2] += rx.meshOffset[2] * Jx - rx.meshOffset[0] * Kx;
                    const tx = null !== (cx = rx.ridingVehicleEId) && void 0 !== cx ? cx : null;
                    null !== tx && (0, QO.c)(this.xX, tx, xx)
                  }
                } : null
              }), "Person" === Jx) {
              var Ix, jx, Nx, Ax;
              Kx.YV(this.eId, Kx.names.meshAttachments, {
                personFullBody: null !== (Ix = null === (jx = (0, zO.f)("head", null === (Ax = tx.textures) || void 0 === Ax ? void 0 : Ax.head)) || void 0 === jx || null === (Nx = jx.personModel) || void 0 === Nx ? void 0 : Nx.fullBody) && void 0 !== Ix && Ix
              });
              for (const xx of jO.x) {
                var fx, Tx, ax;
                const Hx = null === (fx = tx.textures) || void 0 === fx ? void 0 : fx[xx];
                Hx && null !== (Tx = (0, zO.f)(xx, Hx)) && void 0 !== Tx && null !== (ax = Tx.attachments) && void 0 !== ax && ax.length && PO.d.Player.meshApi.updatePlayerCosmetic(this.eId, cx, xx, Hx)
              }
              Kx.YV(this.eId, Kx.names.moveState), Kx.YV(this.eId, "updateWalkingState", {
                KV: cx,
                dKx: Xx,
                walkingLegSwingDuration: YO.m
              }), Kx.YV(this.eId, "humanoidMesh", {
                KV: cx,
                dKx: Xx,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), Kx.YV(this.eId, "animator", {
                KV: cx,
                dKx: Xx,
                modelLifeformType: "Player"
              }), MO.g.hasAnimation("Person") && Kx.YV(this.eId, "rigAnimation", {
                target: "Person",
                KV: cx
              }), Kx.Prx(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Jx && null !== cx) {
              Kx.YV(this.eId, "animator", {
                KV: cx,
                dKx: Xx,
                modelLifeformType: null
              });
              const xx = (0, AO.w)(tx.blockName);
              null !== xx && Kx.YV(this.eId, "rigAnimation", {
                target: xx,
                KV: cx
              })
            }
            Kx.nSx(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: ox
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === tx.autoRotate && (Kx.mV(this.eId, "meshRotation"), Kx.YV(this.eId, "autoRotate"));
            const {
              lineToEId: Px
            } = tx;
            (0, NO.O)(Px) || Kx.YV(this.eId, "lineToEntity", {
              lineToEId: Px
            });
            const zx = rx.OA[rx.sL][this.eId];
            this.updateOverlayColour(null !== (xx = null === zx || void 0 === zx ? void 0 : zx.overlayColour) && void 0 !== xx ? xx : null), this.updateOpacity(null !== (Hx = null === zx || void 0 === zx ? void 0 : zx.opacity) && void 0 !== Hx ? Hx : 1), this.updateZIndex(null !== (Ox = null === zx || void 0 === zx ? void 0 : zx.zIndex) && void 0 !== Ox ? Ox : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Jx && "BloxdBlock" !== Jx || Kx.mV(this.eId, "rigAnimation"), Kx.mV(this.eId, Kx.names.mesh), Kx.pOx(this.eId, Kx.names.meshAttachments) && Kx.mV(this.eId, Kx.names.meshAttachments), Kx.mV(this.eId, "entityName"), Kx.mV(this.eId, "autoRotate"), Kx.mV(this.eId, "lineToEntity"), "Person" === Jx ? (Kx.mV(this.eId, Kx.names.moveState), Kx.mV(this.eId, "updateWalkingState"), Kx.mV(this.eId, "humanoidMesh"), Kx.mV(this.eId, "animator")) : "BloxdBlock" === Jx && Kx.mV(this.eId, "animator")
          },
          hideDist: null !== (Hx = tx.hideDist) && void 0 !== Hx ? Hx : 80,
          movingHideDist: null !== (Ox = tx.hideDist) && void 0 !== Ox ? Ox : 120,
          displayOutsideLoadedChunk: tx.hideDist > 100,
          immediatelyUpdate: !0,
          ot: "BloxdBlock" === Jx ? tx.blockName : Jx
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.wI || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, fO.d)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(xx) {
        var Hx, Ox;
        if ("Person" !== this.meshKind) return;
        let rx = new aO.e(0, 0, 0, 0);
        if (null !== xx) {
          const Hx = (0, TO.U)(xx);
          rx = new aO.e(Hx[0] / 255, Hx[1] / 255, Hx[2] / 255, .5)
        }
        const Kx = null !== (Hx = null === (Ox = this.xX.kF.Irx(this.eId)) || void 0 === Ox ? void 0 : Ox.KV) && void 0 !== Hx ? Hx : null;
        null !== Kx && PO.d.Player.meshApi.updateMeshOverlayColour(Kx, rx)
      }
      updateZIndex(xx) {
        var Hx;
        if ("Person" !== this.meshKind) return;
        const Ox = null === (Hx = this.xX.kF.Irx(this.eId)) || void 0 === Hx ? void 0 : Hx.KV;
        "number" === typeof Ox && this.xX.yo.rV.setRenderingGroupId(Ox, xx)
      }
      updateOpacity(xx) {
        const Hx = this.xX.kF.Irx(this.eId);
        Hx && ("number" !== typeof Hx.KV ? Hx.mesh && "ParticleEmitter" !== this.meshKind && (0, GO.h)(Hx.mesh, xx) : PO.d.Player.meshApi.updateMeshOpacity(Hx.KV, xx))
      }
    }
    var sO = Ox(41355);
    class nO {
      constructor(xx, Hx) {
        this.eId = Hx, this.xX = void 0, this.schema = void 0, this.xX = xx.xX
      }
      initClient(xx) {
        this.schema = xx, this.xX.kF.add([xx.x, xx.y, xx.z], .1, .1, null, null, !1, !1, this.eId), this.xX.kF.YV(this.eId, "smoothToServerPos"), sO.d.add(this.eId, this.copyOpts())
      }
      onChangeClient(xx) {
        KO.l.includes(xx) && sO.d.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        sO.d.remove(this.eId), this.xX.kF.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: xx,
          volume: Hx,
          refDistance: Ox,
          maxHearDist: rx,
          rate: Kx
        } = this.schema;
        return {
          soundName: xx,
          volume: Hx,
          refDistance: Ox,
          maxHearDist: rx,
          rate: Kx
        }
      }
    }
    var lO = Ox(2631),
      eO = Ox(38790),
      pO = Ox(7781),
      EO = Ox(40133),
      RO = Ox(2650),
      UO = Ox(40497),
      qO = Ox(10638),
      LO = Ox(40812),
      VO = Ox(40106),
      wO = Ox(2119);
    class BO {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.zKx = xx, this.xX = Hx, this.setupBudgetMs = Ox, this.now = rx, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.wI = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.iW = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const xx of this.promotedSetups) {
            this.promotedSetups.delete(xx);
            const Hx = this.queuedSetups.get(xx);
            Hx && (this.queuedSetups.delete(xx), this.timedSetup(Hx, xx))
          }
        }, this.createStateCallbacks = (0, qO.getStateCallbacks)(xx), this.roomStateCallbacks = this.createStateCallbacks(xx.state), this.roomState = xx.state, this.setupBudgetLeftMs = Ox, this.lastRefillMs = rx()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.zKx.onStateChange(this.setUpPromoted), this.xX.on("beforeInputs", this.onFrame), this.xX.on("xi", this.iW)
      }
      setUpQueuedEntities(xx) {
        var Hx;
        if ((null === (Hx = (0, RO.b)().client.getMsgHandler()) || void 0 === Hx ? void 0 : Hx.zKx) !== this.zKx) return this.xX.off("beforeInputs", this.onFrame), this.xX.off("xi", this.iW), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (xx && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (dO().copy(ZO, this.xX.kF.fW(this.xX.sL)); this.setupBudgetLeftMs > 0;) {
            const xx = this.nearestQueued(ZO);
            if (null === xx) return;
            this.setUpIfQueued(xx), this.setUpPromoted()
          }
      }
      nearestQueued(xx) {
        let Hx = null,
          Ox = 1 / 0;
        return this.queuedSetups.forEach(((rx, Kx) => {
          const hx = function(xx, Hx) {
            return (Hx.x - xx[0]) ** 2 + (Hx.y - xx[1]) ** 2 + (Hx.z - xx[2]) ** 2
          }(xx, rx);
          (null === Hx || hx < Ox) && (Hx = Kx, Ox = hx)
        })), Hx
      }
      setUpOrQueue(xx, Hx) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(xx, Hx) ? this.timedSetup(xx, Hx) : this.queuedSetups.set(Hx, xx)
      }
      mustSetUpNow(xx, Hx) {
        const Ox = this.xX.dL;
        if (Hx === Ox) return !0;
        const rx = this.roomState.entities.get(Ox);
        return !(!rx || rx.ridingVehicleEId !== Hx && rx.followingEId !== Hx) || (gO(xx.type) === IO.e || (0, RO.b)().getFollowingEntities(Hx).length > 0)
      }
      setUpIfQueued(xx) {
        const Hx = this.queuedSetups.get(xx);
        Hx && (this.queuedSetups.delete(xx), this.timedSetup(Hx, xx))
      }
      promoteIfQueued(xx) {
        null !== xx && this.queuedSetups.has(xx) && this.promotedSetups.add(xx)
      }
      timedSetup(xx, Hx) {
        const Ox = this.now();
        this.setupEntity(xx, Hx), this.setupBudgetLeftMs -= this.now() - Ox
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.lF(((xx, Hx) => {
          this.xX.dL ? this.setUpOrQueue(xx, Hx) : this.deferEntitySetupUntilInitInfo(xx, Hx)
        })), this.roomStateCallbacks.entities.aU(((xx, Hx) => {
          const Ox = this.deferredSetups.get(Hx);
          Ox && (yH.j.unsubscribe(Ox), this.deferredSetups.delete(Hx)), this.queuedSetups.delete(Hx), this.detach(Hx), (0, RO.b)().client.disposeEntity(Hx)
        }))
      }
      deferEntitySetupUntilInitInfo(xx, Hx) {
        const Ox = yH.j.pT("initInfoReceived", (() => {
          this.deferredSetups.delete(Hx), this.setUpOrQueue(xx, Hx)
        }));
        this.deferredSetups.set(Hx, Ox), (0, lO.onGameResetOnce)((() => {
          this.deferredSetups.get(Hx) === Ox && (yH.j.unsubscribe(Ox), this.deferredSetups.delete(Hx)), (0, RO.b)().updatePositionAndPhysics(this.xX.sL, {
            type: pO.s.DEFAULT,
            tier: null
          }, !0), (0, RO.b)().takeHeldPlayerBodySize(this.xX.sL);
          const xx = this.xX.kF.Hrx(this.xX.sL);
          xx && (xx.movementType = pO.q.NORMAL)
        }))
      }
      setupEntity(xx, Hx) {
        const Ox = Hx === this.xX.dL;
        if (Ox)(0, RO.b)().client.m_(this.xX.sL, null, null);
        else {
          const {
            type: Ox
          } = xx, rx = gO(Ox);
          if (void 0 === rx) return void
          function(xx, Hx) {
            const Ox = String(xx);
            if (CO.has(Ox)) return;
            CO.add(Ox);
            const rx = Ox.length > 80 ? `${Ox.slice(0,80)}...` : Ox,
              Kx = `No client handler for entity type ${JSON.stringify(rx)}, so entity ${Hx} is not set up`;
            console.warn(Kx), (0, wO.reportClientError)("uncaught", Kx, "unknown_entity_type")
          }(Ox, Hx);
          (0, RO.b)().client.m_(Hx, xx, new rx((0, RO.b)(), Hx, Ox))
        }
        const rx = this.createStateCallbacks(xx);
        if (Ox) return this.setupMapSchemaCallbacks(Hx, xx, rx, "armour"), this.setupScalarField(Hx, xx, rx, "scale"), this.setupScalarField(Hx, xx, rx, "ridingVehicleEId"), this.setupScalarField(Hx, xx, rx, "followingEId"), this.setupScalarField(Hx, xx, rx, "followingOffset"), void this.setupScalarField(Hx, xx, rx, "shouldMatchFollowingEntityRotation");
        for (const Kx of oO(xx.constructor)) xx[Kx] instanceof OO.MapSchema ? this.setupMapSchemaCallbacks(Hx, xx, rx, Kx) : this.setupScalarField(Hx, xx, rx, Kx)
      }
      setupMapSchemaCallbacks(xx, Hx, Ox, rx) {
        const Kx = Ox[rx],
          hx = new Map;
        Kx.lF(((Ox, Kx) => {
          if (this.onEntityFieldChange(xx, Hx, rx, {
              key: Kx,
              value: Ox
            }), !(Ox instanceof OO.Schema)) return;
          const cx = this.createStateCallbacks(Ox),
            Jx = [];
          for (const hx of oO(Ox.constructor)) Jx.push(this.listenForFutureChanges(cx, hx, (() => {
            this.onEntityFieldChange(xx, Hx, rx, {
              key: Kx,
              value: Ox
            })
          })));
          hx.set(Kx, (() => {
            for (const xx of Jx) xx()
          }))
        })), Kx.aU(((Ox, Kx) => {
          var cx;
          null === (cx = hx.get(Kx)) || void 0 === cx || cx(), hx.delete(Kx), this.onEntityFieldChange(xx, Hx, rx, {
            key: Kx,
            value: null
          })
        })), this.addDetacher(xx, (() => {
          for (const xx of hx.values()) xx();
          hx.clear()
        }))
      }
      setupScalarField(xx, Hx, Ox, rx) {
        this.onEntityFieldChange(xx, Hx, rx, Hx[rx]);
        const Kx = this.listenForFutureChanges(Ox, rx, (Ox => {
          this.onEntityFieldChange(xx, Hx, rx, Ox)
        }));
        this.addDetacher(xx, Kx)
      }
      addDetacher(xx, Hx) {
        let Ox = this.detachers.get(xx);
        Ox || (Ox = [], this.detachers.set(xx, Ox)), Ox.push(Hx)
      }
      detach(xx) {
        for (const Ox of null !== (Hx = this.detachers.get(xx)) && void 0 !== Hx ? Hx : []) {
          var Hx;
          Ox()
        }
        this.detachers.delete(xx)
      }
      listenForFutureChanges(xx, Hx, Ox) {
        return xx.listen(Hx, Ox, !1)
      }
      onEntityFieldChange(xx, Hx, Ox, rx) {
        switch (Ox) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(rx);
            const Hx = this.xX.kF.Prx((0, eO.c)(xx));
            Hx && (Hx.ridingVehicleEId = rx);
            break
          }
          case "armour":
            this.handleArmourChange(xx, rx);
            break;
          case "followingEId":
            this.promoteIfQueued(rx), this.handleFollowingEIdChange(xx, Hx, rx);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(xx, Ox, rx);
            break;
          case "scale":
            this.handleScaleChange(xx, rx);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(xx, rx);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(xx, rx);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(xx, rx);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(xx, Ox, rx)
        }(0, RO.b)().client.updateEntityField(xx, Ox, rx)
      }
      handleArmourChange(xx, Hx) {
        var Ox, rx;
        const {
          key: Kx,
          value: hx
        } = Hx;
        (0, PO.A)(xx, Kx, null !== (Ox = null === hx || void 0 === hx ? void 0 : hx.itemName) && void 0 !== Ox ? Ox : null, null !== (rx = null === hx || void 0 === hx ? void 0 : hx.enchantmentTier) && void 0 !== rx ? rx : null)
      }
      handleFollowingEIdChange(xx, Hx, Ox) {
        const rx = (0, eO.c)(xx),
          Kx = rx === this.xX.sL;
        if (this.xX.kF.mV(rx, this.xX.kF.names.uF), Ox) this.xX.kF.mV(rx, "smoothToServerPos"), this.xX.kF.YV(rx, this.xX.kF.names.uF, {
          EI: (0, eO.c)(Ox),
          offset: Array.from(Hx.followingOffset),
          KKx: Hx.shouldMatchFollowingEntityRotation,
          tKx: !0,
          SKx: (xx, rx) => {
            if (dO().copy(xx, Hx.followingOffset), Hx.ridingVehicleEId === Ox) {
              const Hx = (0, eO.c)(Ox),
                Kx = (0, RO.b)().getEntityHeading(Hx, rx);
              dO().cj(xx, xx, dO().ZERO, Kx)
            }
          }
        });
        else if (!Kx) {
          this.xX.kF.pOx(rx, "smoothToServerPos") || this.xX.kF.YV(rx, "smoothToServerPos");
          const xx = this.xX.kF.getState(rx, "smoothToServerPos"),
            Hx = this.xX.kF.n_(rx).position;
          (0, VO.setServerPosition)(xx, Hx[0], Hx[1], Hx[2])
        }
      }
      handleRotationChange(xx, Hx, Ox) {
        const rx = "xRotation" === Hx ? 0 : "yRotation" === Hx ? 1 : 2;
        for (const Kx of (0, RO.b)().getFollowingEntities(xx)) {
          const xx = this.xX.kF.getState(Kx, "meshRotation"),
            Hx = this.xX.kF.rKx(Kx);
          xx && Hx.KKx && (xx.serverSetRotation[rx] = Ox)
        }
      }
      handleScaleChange(xx, Hx) {
        const Ox = (0, eO.c)(xx);
        if (yH.j.ao(`entityScale|${Ox}`, Hx), Ox === this.xX.sL) {
          var rx;
          (0, RO.b)().removeFromEyeHeightCache(Ox);
          const xx = this.xX.kF.Hrx(this.xX.sL),
            Hx = null !== (rx = null === xx || void 0 === xx ? void 0 : xx.physicsState) && void 0 !== rx ? rx : {
              type: pO.s.DEFAULT,
              tier: null
            };
          return void(0, RO.b)().updatePositionAndPhysics(this.xX.sL, Hx, !1)
        }
        const Kx = (0, RO.b)().getLifeformType(Ox);
        if (null === Kx) return;
        const {
          physicsBodyWidth: hx,
          physicsBodyHeight: cx
        } = (0, LO.e)(Hx, Kx);
        this.xX.kF.HKx(Ox, hx, cx, hx)
      }
      handleBaseRenderHeadingChange(xx, Hx) {
        const Ox = this.xX.kF.getState(xx, "meshRotation");
        Ox && (Ox.baseRenderRotation[1] = Hx);
        for (const rx of (0, RO.b)().getFollowingEntities(xx)) {
          const xx = this.xX.kF.getState(rx, "meshRotation"),
            Ox = this.xX.kF.rKx(rx);
          xx && Ox.KKx && (xx.baseRenderRotation[1] = Hx)
        }
      }
      handleFollowingOffsetChange(xx, Hx) {
        const Ox = this.xX.kF.rKx((0, eO.c)(xx));
        if (Ox && Ox.offset) {
          const xx = Hx ? Array.from(Hx) : dO().ZERO;
          Ox.offset[0] = xx[0], Ox.offset[1] = xx[1], Ox.offset[2] = xx[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(xx, Hx) {
        const Ox = this.xX.kF.rKx((0, eO.c)(xx));
        Ox && (Ox.KKx = null === Hx || void 0 === Hx || Hx)
      }
      handlePositionChange(xx, Hx, Ox) {
        if (this.xX.kF.pOx(xx, "smoothToServerPos")) {
          const rx = this.xX.kF.getState(xx, "smoothToServerPos");
          (0, VO.setServerPositionAxis)(rx, kO[Hx], Ox)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.lF(((xx, Hx) => {
          this.allItems[Hx] = xx, (0, EO.k)(this.xX, Hx, [xx.x, xx.y, xx.z], xx.id, {
            amount: xx.amount,
            attributes: JSON.parse(xx.attributes),
            bH: (0, vH.c)(this.xX).cantPickUpItem(Hx),
            size: xx.size,
            predictedAt: (0, RO.b)().client.itemDropPrediction.onServerItemAdded(Hx)
          });
          const Ox = this.createStateCallbacks(xx);
          for (const rx of oO(cO)) this.onItemFieldChange(Hx, rx, xx[rx]), this.addDetacher(Hx, this.listenForFutureChanges(Ox, rx, (xx => {
            this.onItemFieldChange(Hx, rx, xx)
          })))
        })), this.roomStateCallbacks.items.aU(((xx, Hx) => {
          delete this.allItems[Hx], this.detach(Hx), (0, RO.b)().client.itemDropPrediction.onServerItemRemoved(Hx), this.xX.kF.pOx(Hx, this.xX.kF.names.itemState) && this.xX.kF.deleteEntity(Hx), (0, vH.c)(this.xX).disposeEntity(Hx)
        }))
      }
      onItemFieldChange(xx, Hx, Ox) {
        if (Hx in kO) {
          if (this.xX.kF.pOx(xx, "itemState")) {
            const rx = this.xX.kF.getState(xx, "smoothToServerPos");
            (0, VO.setServerPositionAxis)(rx, kO[Hx], Ox), (0, RO.b)().client.itemDropPrediction.onServerItemMoved(xx)
          }
          return
        }
        if (!this.xX.kF.pOx(xx, "itemState")) return;
        const rx = this.xX.kF.getState(xx, "itemState");
        "amount" === Hx && Ox !== rx.amount && (rx.creationTime = Date.now()), rx[Hx] = "attributes" === Hx ? JSON.parse(Ox) : Ox
      }
      dispose() {
        if (!this.wI) {
          this.wI = !0, this.xX.off("beforeInputs", this.onFrame), this.xX.off("xi", this.iW), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const xx of this.deferredSetups.values()) yH.j.unsubscribe(xx);
          this.deferredSetups.clear(), this.xX.kF.mV(this.xX.sL, this.xX.kF.names.uF);
          for (const xx in this.allItems) this.xX.kF.deleteEntity(xx), delete this.allItems[xx];
          for (const xx of [...this.detachers.keys()]) this.detach(xx);
          (0, vH.c)(this.xX).clear();
          for (const xx of (0, RO.b)().client.iterateEntityIds())(0, RO.b)().client.disposeEntity(xx)
        }
      }
    }
    const ZO = [0, 0, 0];

    function gO(xx) {
      if ("string" !== typeof xx) return;
      const Hx = xx.indexOf("|"),
        Ox = -1 === Hx ? xx : xx.slice(0, Hx),
        rx = vO();
      return Object.hasOwn(rx, Ox) ? rx[Ox] : void 0
    }
    const CO = new Set;
    const kO = {
      x: 0,
      y: 1,
      z: 2
    };
    let yO = null;

    function vO() {
      return null !== yO || (yO = {
        ...Object.fromEntries(KO.p.map((xx => {
          const {
            ot: Hx
          } = (0, UO.c)(xx);
          return [xx, Hx]
        }))),
        Pebble: IO.e,
        Snowball: IO.e,
        "Snowball Launcher": IO.e,
        "Reinforced Pebble": IO.e,
        Bullet: IO.e,
        "Reinforced Ball": IO.e,
        Ball: IO.e,
        Mango: IO.e,
        "Moonstone Orb": IO.e,
        ...Object.fromEntries(rO.s.map((xx => [(0, TO.dc)(xx), IO.e]))),
        Arrow: IO.e,
        "Arrow of Speed": IO.e,
        "Arrow of Poison": IO.e,
        "Arrow of Slowness": IO.e,
        "Arrow of Weakness": IO.e,
        "Arrow of Knockback": IO.e,
        "Arrow of Strength": IO.e,
        "Arrow of Invisibility": IO.e,
        "Arrow of Jumping": IO.e,
        "Arrow of Defense": IO.e,
        "Arrow of Instant Healing": IO.e,
        "Arrow of Instant Damage": IO.e,
        "Arrow of Regeneration": IO.e,
        "Arrow of Haste": IO.e,
        "Arrow of Shield": IO.e,
        "Arrow of Double Jump": IO.e,
        "Arrow of Heat Resistance": IO.e,
        "Arrow of X-Ray Vision": IO.e,
        "Arrow of Mining Yield": IO.e,
        "Arrow of Brain Rot": IO.e,
        "Arrow of Milk": IO.e,
        Fireball: IO.e,
        "Bouncy Bomb": IO.e,
        RPG: IO.e,
        "Obby RPG": IO.e,
        "Super RPG": IO.e,
        "Grenade Launcher": IO.e,
        Iceball: IO.e,
        Coconut: IO.e,
        "Splash Speed Potion": IO.e,
        "Splash Defense Potion": IO.e,
        "Splash Strength Potion": IO.e,
        "Splash Invisibility Potion": IO.e,
        "Splash Jump Potion": IO.e,
        "Splash Knockback Potion": IO.e,
        "Splash Poison Potion": IO.e,
        "Splash Speed Potion II": IO.e,
        "Splash Defense Potion II": IO.e,
        "Splash Strength Potion II": IO.e,
        "Splash Jump Potion II": IO.e,
        "Splash Knockback Potion II": IO.e,
        "Splash Poison Potion II": IO.e,
        "Splash Slowness Potion": IO.e,
        "Splash Slowness Potion II": IO.e,
        "Splash Weakness Potion": IO.e,
        "Splash Weakness Potion II": IO.e,
        "Splash Milk Potion": IO.e,
        "Splash Instant Damage Potion": IO.e,
        "Splash Instant Damage Potion II": IO.e,
        "Splash Instant Healing Potion": IO.e,
        "Splash Instant Healing Potion II": IO.e,
        "Splash Regeneration Potion": IO.e,
        "Splash Regeneration Potion II": IO.e,
        "Splash Haste Potion": IO.e,
        "Splash Haste Potion II": IO.e,
        "Splash Shield Potion": IO.e,
        "Splash Shield Potion II": IO.e,
        "Splash Double Jump Potion": IO.e,
        "Splash Heat Resistance Potion": IO.e,
        "Splash X-Ray Vision Potion": IO.e,
        "Splash Mining Yield Potion": IO.e,
        "Splash Mining Yield Potion II": IO.e,
        "Splash Brain Rot Potion": IO.e,
        "Yellow Paintball Gun": IO.e,
        "White Paintball Gun": IO.e,
        "Red Paintball Gun": IO.e,
        "Purple Paintball Gun": IO.e,
        "Pink Paintball Gun": IO.e,
        "Orange Paintball Gun": IO.e,
        "Magenta Paintball Gun": IO.e,
        "Lime Paintball Gun": IO.e,
        "Light Gray Paintball Gun": IO.e,
        "Light Blue Paintball Gun": IO.e,
        "Green Paintball Gun": IO.e,
        "Gray Paintball Gun": IO.e,
        "Cyan Paintball Gun": IO.e,
        "Brown Paintball Gun": IO.e,
        "Blue Paintball Gun": IO.e,
        "Black Paintball Gun": IO.e,
        "Yellow Heavy Paintball Gun": IO.e,
        "White Heavy Paintball Gun": IO.e,
        "Red Heavy Paintball Gun": IO.e,
        "Purple Heavy Paintball Gun": IO.e,
        "Pink Heavy Paintball Gun": IO.e,
        "Orange Heavy Paintball Gun": IO.e,
        "Magenta Heavy Paintball Gun": IO.e,
        "Lime Heavy Paintball Gun": IO.e,
        "Light Gray Heavy Paintball Gun": IO.e,
        "Light Blue Heavy Paintball Gun": IO.e,
        "Green Heavy Paintball Gun": IO.e,
        "Gray Heavy Paintball Gun": IO.e,
        "Cyan Heavy Paintball Gun": IO.e,
        "Brown Heavy Paintball Gun": IO.e,
        "Blue Heavy Paintball Gun": IO.e,
        "Black Heavy Paintball Gun": IO.e,
        "Toxin Ball": IO.e,
        "Splash Aura XP Potion": IO.e,
        "Splash Aura XP Potion II": IO.e,
        "Arrow of Aura XP": IO.e,
        Firecracker: IO.e,
        "Rainbow Firecracker": IO.e,
        "White Firecracker": IO.e,
        "Orange Firecracker": IO.e,
        "Magenta Firecracker": IO.e,
        "Light Blue Firecracker": IO.e,
        "Yellow Firecracker": IO.e,
        "Lime Firecracker": IO.e,
        "Pink Firecracker": IO.e,
        "Gray Firecracker": IO.e,
        "Light Gray Firecracker": IO.e,
        "Cyan Firecracker": IO.e,
        "Purple Firecracker": IO.e,
        "Blue Firecracker": IO.e,
        "Brown Firecracker": IO.e,
        "Green Firecracker": IO.e,
        "Red Firecracker": IO.e,
        "Black Firecracker": IO.e,
        "Firecracker Pebble": IO.e,
        "Rainbow Firecracker Pebble": IO.e,
        "White Firecracker Pebble": IO.e,
        "Orange Firecracker Pebble": IO.e,
        "Magenta Firecracker Pebble": IO.e,
        "Light Blue Firecracker Pebble": IO.e,
        "Yellow Firecracker Pebble": IO.e,
        "Lime Firecracker Pebble": IO.e,
        "Pink Firecracker Pebble": IO.e,
        "Gray Firecracker Pebble": IO.e,
        "Light Gray Firecracker Pebble": IO.e,
        "Cyan Firecracker Pebble": IO.e,
        "Purple Firecracker Pebble": IO.e,
        "Blue Firecracker Pebble": IO.e,
        "Brown Firecracker Pebble": IO.e,
        "Green Firecracker Pebble": IO.e,
        "Red Firecracker Pebble": IO.e,
        "Black Firecracker Pebble": IO.e,
        "Blinding Pebble": IO.e,
        Poop: IO.e,
        "Wood Boomerang": IO.e,
        "Stone Boomerang": IO.e,
        "Iron Boomerang": IO.e,
        "Gold Boomerang": IO.e,
        "Diamond Boomerang": IO.e,
        "Amethite Boomerang": IO.e,
        "Magmasteel Boomerang": IO.e,
        "Rubellite Boomerang": IO.e,
        "Serpentite Boomerang": IO.e,
        "Moonstone Boomerang": IO.e,
        "67 Base Projectile": IO.e,
        "67 Boosted Projectile": IO.e,
        "Capitano Grenade": IO.e,
        "Scatter Pellet": IO.e,
        "Lucky Bomb": IO.e,
        "Unlucky Bomb": IO.e,
        "Swap Orb": IO.e,
        Mesh: mO,
        AudioEntity: nO
      }), yO
    }
  },
  41388: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      e: () => cx
    });
    var rx = Ox(730),
      Kx = Ox(40079);
    const hx = 4e4;
    class cx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = xx, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(xx, Hx, Ox) {
        const hx = (0, rx._)(xx),
          cx = (0, rx._)(Hx),
          Jx = (0, rx._)(Ox),
          tx = this.now();
        if (hx !== this.lastChunkX || cx !== this.lastChunkY || Jx !== this.lastChunkZ) {
          this.lastChunkX = hx, this.lastChunkY = cx, this.lastChunkZ = Jx, this.lastChunkId = (0, Kx.b)(hx, cx, Jx), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, tx);
          for (const [xx, Hx] of this.editedAt) {
            if (Hx >= tx - 3e5) break;
            this.editedAt.delete(xx)
          }
        } else this.editedAt.set(this.lastChunkId, tx)
      }
      chunksEditedSince(xx) {
        const Hx = [];
        for (const [Ox, rx] of this.editedAt) rx >= xx && Hx.push(Ox);
        return Hx
      }
    }
  },
  41437: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => IH,
      f: () => LH,
      i: () => sH,
      l: () => VH
    });
    var rx = Ox(2631),
      Kx = Ox(10235),
      hx = Ox(39075),
      cx = Ox(39082),
      Jx = Ox(1755),
      tx = Ox(38770),
      Sx = Ox(41355),
      Dx = Ox(41348),
      ox = Ox(2760),
      ix = Ox(40226),
      Xx = Ox(41440),
      Ix = Ox(1419),
      jx = Ox(390),
      Nx = Ox(21),
      Ax = Ox(2336),
      fx = Ox(99),
      Tx = Ox(29),
      ax = Ox(2379),
      Px = Ox(2282),
      zx = Ox(4356);
    class Wx {
      constructor(xx) {
        this.storeForMs = xx, this.clicks = new zx.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const xx = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < xx;) this.clicks.dequeue()
      }
      getNumClicksInMs(xx) {
        let Hx = 0;
        return this.clicks.forEach((Ox => {
          Ox > Date.now() - xx && Hx++
        })), Hx
      }
      getMaxClickSeparationInMs(xx) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Hx = 0,
          Ox = Date.now() - xx;
        this.clicks.forEach((rx => {
          rx < Date.now() - xx || (Hx = Math.max(Hx, Math.abs(rx - Ox)), Ox = rx)
        }));
        const rx = Math.abs(Date.now() - Ox);
        return Math.max(Hx, rx)
      }
    }
    class Yx {
      constructor(xx) {
        this.storeForMs = xx, this.clickDownDurations = new zx.c
      }
      registerClickDownDuration(xx) {
        this.clickDownDurations.enqueue({
          dur: xx,
          atTime: Date.now()
        });
        const Hx = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Hx;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(xx) {
        if (xx > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Hx = 0,
          Ox = 0;
        return this.clickDownDurations.forEach((rx => {
          rx.atTime > Date.now() - xx && (Hx++, Ox = Math.max(Ox, rx.dur))
        })), `${Hx}:${Ox}`
      }
    }
    var Fx = Ox(38934),
      ux = Ox(41449),
      dx = Ox(17),
      Gx = Ox(2650),
      bx = Ox(1602),
      Mx = Ox(3624),
      Qx = Ox(5533),
      mx = Ox(142),
      sx = Ox(40501),
      nx = Ox(40715),
      lx = Ox(730),
      ex = Ox(38932),
      px = Ox(8),
      Ex = Ox(10785),
      Rx = Ox(1399),
      Ux = Ox(212),
      qx = Ox(41456),
      Lx = Ox(41461),
      Vx = Ox(41469),
      wx = Ox(40529),
      Bx = Ox(41476),
      Zx = Ox(40442),
      gx = Ox(4943),
      Cx = Ox(1975),
      kx = Ox(3663),
      yx = Ox(4160),
      vx = Ox(38725),
      xH = Ox(38729),
      HH = Ox(41473),
      OH = Ox(40295);
    const rH = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function KH() {
      var xx, Hx;
      return !(null === (xx = (0, Gx.b)().client) || void 0 === xx || null === (Hx = xx.freeCameraController) || void 0 === Hx || !Hx.movesFly())
    }

    function hH(xx) {
      const Hx = xx.on.bind(xx);
      xx.on = (xx, Ox) => {
        ax.C.has(xx) ? Hx(xx, Ox) : Hx(xx, (Hx => {
          var rx;
          return null !== (rx = (0, Gx.b)().client) && void 0 !== rx && rx.isReplayMode() ? function(xx) {
            return xx in rH
          }(xx) && KH() ? Ox(Hx) : void 0 : Ox(Hx)
        }))
      }
    }
    const cH = 5e3,
      JH = 1;
    let tH, SH = JH,
      DH = 0;
    const oH = !0;
    let iH = oH;
    Ax.b.subscribe("_ignoreBasicBoards", (xx => {
      iH = xx
    })), (0, rx.onGameReset)((() => {
      iH = oH
    }));
    let XH = null;
    const IH = () => XH;
    let jH, NH, AH;
    var fH, TH, aH, PH, zH, WH, YH, FH, uH;
    const dH = [1, "b", 0, "h", 3, 104, 7, "e", 179, 4, 8, 255, "length", "undefined", void 0, 29, "d", 2, "a", 63, 6, "fromCodePoint", 12, "push", 250, 175, 91, 8191, 88, 13, 14, 5, "i", "c", 171, "j", 59, "f", 137, 196, 15, 70, 172, 212, 34, 152, 236, 147, 117, 224, 9, 188, 218, 16, 200, "S", 512, 195, 61, 150, 95, 201, 112, 1023, 127, 67, 31, 128, 18, 221, 32, 24, 10, 19, 64, 197, 65535, "g", 17, 83, 153, 26, 176, !1, 149, 30, 130, 219, 232, null, 89];

    function GH(...xx) {
      return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = function(...xx) {
        for (mH(xx[dH[12]] = dH[0], xx[dH[0]] = 'D?6823%@*|y0>}<_1,aeTqk!iZEQr[BPg(ObACYoR4ztHuSd)M`~Fh:.U"GNs+X5c#pW/JlKL]wf7=$9Imxj{Vnv;^&', xx[dH[1]] = "" + (xx[dH[2]] || ""), xx[dH[4]] = xx[dH[1]].length, xx[dH[9]] = [], xx[dH[7]] = dH[2], xx[-dH[8]] = dH[2], xx[dH[6]] = -dH[0]), xx[dH[3]] = dH[2]; xx[dH[3]] < xx[dH[4]]; xx[dH[3]]++)
          if (xx[dH[5]] = xx[dH[0]].indexOf(xx[dH[1]][xx[dH[3]]]), xx[dH[5]] !== -dH[0])
            if (xx[dH[6]] < dH[2]) xx[dH[6]] = xx[dH[5]];
            else {
              mH(xx[dH[6]] += xx[dH[5]] * dH[26], xx[dH[7]] |= xx[dH[6]] << xx[-dH[8]], xx[-dH[8]] += (xx[dH[6]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
              do {
                mH(xx[dH[9]].push(xx[dH[7]] & dH[11]), xx[dH[7]] >>= dH[10], xx[-dH[8]] -= dH[10])
              } while (xx[-dH[8]] > dH[6]);
              xx[dH[6]] = -dH[0]
            } return xx[dH[6]] > -dH[0] && xx[dH[9]].push((xx[dH[7]] | xx[dH[6]] << xx[-dH[8]]) & dH[11]), bH(xx[dH[9]])
      }(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
    }

    function bH(...xx) {
      return xx[dH[12]] = dH[0], typeof PH !== dH[13] && PH ? (new PH).decode(new zH(xx[dH[2]])) : typeof WH !== dH[13] && WH ? WH.from(xx[dH[2]]).toString("utf-8") : uH(xx[dH[2]])
    }

    function MH(...xx) {
      if (xx[dH[12]] = dH[4], xx[dH[2]] === function(...xx) {
          return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = function(xx) {
            var Hx, Ox, rx, Kx, hx, cx, Jx;
            for (mH(Hx = "" + (xx || ""), Ox = Hx.length, rx = [], Kx = dH[2], hx = dH[2], cx = -dH[0]), Jx = dH[2]; Jx < Ox; Jx++) {
              var tx = 'a1fE+gzxPnsNRO{VvoCG7XiU*="t~5cdT_SK6%)D/@wZ,0(uyB!&;:Qe<>Jhlq}`9bYI^W#2A3pHMjL|kF]m.r4?8[$'.indexOf(Hx[Jx]);
              if (tx !== -dH[0])
                if (cx < dH[2]) cx = tx;
                else {
                  mH(cx += tx * dH[26], Kx |= cx << hx, hx += (cx & dH[27]) > dH[28] ? dH[29] : dH[30]);
                  do {
                    mH(rx.push(Kx & dH[11]), Kx >>= dH[10], hx -= dH[10])
                  } while (hx > dH[6]);
                  cx = -dH[0]
                }
            }
            return cx > -dH[0] && rx.push((Kx | cx << hx) & dH[11]), bH(rx)
          }(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
        }(78) + dH[55]) return xx[dH[0]] + xx[dH[17]]
    }

    function QH() {}

    function mH() {
      mH = function() {}
    }

    function sH(xx) {
      function Hx() {
        return xx.kF.Vrx(xx.sL)
      }
      hH(xx.inputs.down), hH(xx.inputs.up);
      for (const rx of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Hx = (Hx, Ox) => {
          var Kx, hx;
          if (KH()) {
            var cx;
            const Kx = rH[rx];
            var Jx, tx;
            if (Kx) null === (Jx = (0, Gx.b)().client) || void 0 === Jx || null === (tx = Jx.freeCameraController) || void 0 === tx || tx.handlefreeCamKeyPress(Kx, Hx, Ox);
            return void(Ox || null !== (cx = (0, Gx.b)().client) && void 0 !== cx && cx.isReplayMode() || (xx.kF.Crx()[rx] = !1))
          }
          if (null !== (Kx = (0, Gx.b)().client) && void 0 !== Kx && null !== (hx = Kx.freeCameraController) && void 0 !== hx && hx.isKeyPressOverriden(Hx)) return;
          xx.kF.Crx()[rx] = Ox
        };
        xx.inputs.down.on(rx, (xx => Hx(xx, !0))), xx.inputs.up.on(rx, (xx => Hx(xx, !1)))
      }
      xx.inputs.down.on("crouch", (() => {
        if (KH()) return;
        if (!xx.rY.canCrouch) return;
        const Hx = xx.kF.Crx();
        dx.b.get("clientEscMenuOptions").crouchIsToggle && (Hx.crouchToggled = !Hx.crouchToggled && !Hx.padSneakToggled), Hx.padSneakToggled = !1
      }));
      const Ox = () => {
        const xx = Hx();
        xx.isGun() && xx.inaccuracyCalculator.jump()
      };
      xx.inputs.down.on("jump", (xx => {
        KH() || (Ox(), jH(xx))
      }));
      for (const rx of ax.n) xx.inputs.down.on(rx, (xx => {
        var Hx, Ox;
        null !== (Hx = (0, Gx.b)().client) && void 0 !== Hx && null !== (Ox = Hx.freeCameraController) && void 0 !== Ox && Ox.handlefreeCamKeyPress(rx, xx, !0) && (xx.preventDefault(), xx.stopPropagation())
      })), xx.inputs.up.on(rx, (xx => {
        var Hx, Ox;
        null !== (Hx = (0, Gx.b)().client) && void 0 !== Hx && null !== (Ox = Hx.freeCameraController) && void 0 !== Ox && Ox.handlefreeCamKeyPress(rx, xx, !1) && (xx.preventDefault(), xx.stopPropagation())
      }));
      xx.inputs.down.on("recordGame", (() => {
        var xx, Hx;
        null === (xx = (0, Gx.b)().client) || void 0 === xx || null === (Hx = xx.gameRecorder) || void 0 === Hx || Hx.toggleRecording()
      })), xx.inputs.down.on("recordClip", (() => {
        var xx, Hx;
        (0, Fx.d)() || null === (xx = (0, Gx.b)().client) || void 0 === xx || null === (Hx = xx.gameRecorder) || void 0 === Hx || Hx.saveClip()
      }));
      for (const rx of ax.C) xx.inputs.down.on(rx, (() => {
        var xx;
        if ((0, ux.b)()) return;
        if ("replayViewerOpen" === rx) return void Nx.j.ao("replayViewer|requested", "toggle");
        const Hx = null === (xx = (0, Gx.b)().client) || void 0 === xx ? void 0 : xx.gameReplayer;
        ((0, Fx.d)() || null !== Hx && void 0 !== Hx && Hx.isReplayMode()) && (null === Hx || void 0 === Hx || Hx.handleAction(rx))
      }));
      const Jx = new Wx(3e4),
        ix = new Yx(4e4);
      let Xx = 0;
      const Tx = xx => {
          let Hx = 0,
            Ox = null;
          const rx = Hx => null !== Hx && Hx === Ox && (Ox = null, xx(), !0);
          return {
            press: () => (Hx++, (0, qx.b)() || (rx(Ox), Ox = Hx), Hx),
            owns: xx => xx === Ox,
            release: rx
          }
        },
        zx = (xx, Ox) => {
          Ox && VH(Ix.c.TouchDownFirePrimary), xx ? Ex() : ((0, nx.h)(), Hx().EKx()), Ox || VH(Ix.c.DownFirePrimary), LH(!0), Jx.click();
          const Kx = Jx.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            hx = Jx.getMaxClickSeparationInMs(1e4) < 20,
            cx = Jx.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (Kx || hx || cx) {
            let xx;
            if (Kx) xx = 30;
            else if (hx) xx = 50;
            else {
              if (!cx) throw new Error("???");
              xx = 70
            }(0, rx.sendColyMessage)(ox.ck, xx)
          }
        },
        Qx = new Lx.e,
        mx = Tx((() => {
          Lx.e.stopRunning();
          const xx = Date.now() - Xx;
          ix.registerClickDownDuration(xx), Hx().nKx(), VH(Ix.c.UpFirePrimary), LH(!1);
          const Ox = ix.clickDownDurationsCheck(4e4);
          (0, rx.sendColyMessage)(ox.Hg, Ox)
        }));
      let sx = 0;
      xx.inputs.down.on("primary-fire", (function(xx) {
        sx = mx.press(), mx.owns(sx) && (Xx = Date.now(), Math.abs(performance.now() - xx.timeStamp) > 5e3 || (zx(xx.altKey, "changedTouches" in xx), jH(xx)))
      })), xx.inputs.up.on("primary-fire", (function(xx) {
        mx.release(sx) && jH(xx, !0)
      }));
      const lx = () => {
          Hx().Mox(), VH(Ix.c.DownFireSecondary), LH(!0), xx.WOx && !xx.WOx.position && (0, Dx.j)()
        },
        ex = Tx((() => {
          Hx().sKx(), VH(Ix.c.UpFireSecondary), LH(!1)
        }));
      let px = 0;
      xx.inputs.down.on("alt-fire", (function(xx) {
        px = ex.press(), ex.owns(px) && (lx(), jH(xx))
      })), xx.inputs.up.on("alt-fire", (function(xx) {
        ex.release(px) && jH(xx, !0)
      }));
      const Ex = () => Hx().sox();
      xx.inputs.down.on("mid-fire", (() => {
        (0, qx.b)() || Ex()
      }));
      const Bx = xx => {
          (0, rx.sendColyMessage)(ox.Sh, xx, !0)
        },
        tH = xx => {
          (0, rx.sendColyMessage)(ox.Th, {
            RJ: xx,
            UJ: oH()
          }, !0)
        };
      for (const rx of ["SpecialAction1", "SpecialAction2"]) xx.inputs.down.on(rx, (() => {
        Bx(rx)
      })), xx.inputs.up.on(rx, (() => {
        tH(rx)
      }));
      const DH = () => {
        const xx = Hx();
        xx.isGun() && xx.reload(Date.now())
      };
      xx.inputs.down.on("ReloadGun", DH);
      const oH = () => {
        let Hx = "a";
        return xx.physics.testSolid.toString().includes("fX") || (Hx = "b"), Hx
      };
      xx.inputs.down.on("OpenInventory", (xx => {
        (0, Cx.w)() || xx.preventDefault(), (0, Cx.K)(xx, "inventory", (0, Vx.e)((0, Gx.f)()))
      })), xx.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const iH = xx => {
        Nx.j.ao("DropItemKeyPressed", xx)
      };
      xx.inputs.down.on("DropItem", (() => {
        iH(xx.kF.Crx().crouch)
      })), xx.inputs.down.on("OpenShop", (Hx => {
        (0, Fx.d)() || "inGame" === dx.b.get("gameState") && (0, Cx.G)(Hx, jx.m.SHOP, !(0, Kx.e)(xx.rY.shopInfo))
      })), xx.inputs.down.on("OpenLobbyLeaderboard", (Hx => {
        (0, Fx.d)() || "inGame" === dx.b.get("gameState") && (0, Cx.M)(Hx, (0, HH.e)(xx.rY), (0, kx.p)())
      })), xx.inputs.down.on("HideUi", (() => {
        Nx.j.ao("showUi", !1)
      })), xx.inputs.up.on("HideUi", (() => {
        Nx.j.ao("showUi", !0)
      }));
      const IH = xx => {
        0 === xx && (xx = 10), Nx.j.ao("setSelectedInventorySlotI", xx - 1), Nx.j.ao("numkeyPressed", xx)
      };
      for (let rx = 1; rx <= 10; rx++) xx.inputs.down.on("HotBarSlot" + rx.toString(), (() => {
        IH(rx)
      }));
      xx.inputs.down.on("OpenTasksAndLeaderboard", (Hx => {
        const Ox = (0, kx.q)();
        Ox ? (0, Cx.N)(Hx, !0, Ox) : (0, Cx.K)(Hx, "retentionFeatures", !(!xx.rY._tasks && !xx.rY._availableLeaderboards))
      })), xx.inputs.down.on("OpenCodeEditor", (Hx => {
        (0, Cx.N)(Hx, (0, Mx.e)((0, bx.c)()), (() => {
          (0, Mx.i)(xx.kF.fW(xx.sL))
        }))
      })), xx.inputs.bind("ToggleFullCoordinateOverlay", "F3"), xx.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Nx.j.ao("toggleFullCoordinateOverlay")
      }));
      const AH = () => {
        (0, Gx.b)().client.cameraController.swapCameraZoom()
      };
      xx.inputs.down.on("SwapCameraZoom", AH), xx.inputs.down.on("OpenInviteLink", (xx => {
        (0, Cx.K)(xx, "inviteLink", fx.featureFlags.canUseInviteLinks)
      })), xx.inputs.bind("Y", "KeyY"), xx.inputs.down.on("Y", (xx => {
        (0, Fx.d)() || Nx.j.ao("YKeyPressed")
      })), xx.inputs.bind("X", "KeyX"), xx.inputs.down.on("X", (xx => {
        (0, Fx.d)() || Nx.j.ao("XKeyPressed")
      })), xx.inputs.down.on("OpenEmoteWheel", (() => {
        Nx.j.ao("requestEmoteWheelHoldOpen")
      })), xx.inputs.up.on("OpenEmoteWheel", (() => {
        Nx.j.ao("requestEmoteWheelHoldRelease")
      })), xx.inputs.down.on("Zoom", (() => {
        "inGame" === dx.b.get("gameState") && (0, Gx.b)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), xx.inputs.up.on("Zoom", (() => {
        (0, Gx.b)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), nH();
      const fH = xx => function() {
        return NH(), xx(...arguments)
      };

      function TH(xx) {
        "inGame" !== dx.b.get("gameState") || (0, Cx.n)() || (Nx.j.ao("ctrlCrouchWithoutFullscreen"), xx.preventDefault())
      }
      XH = {
        primaryFireDown: fH((xx => {
          const Hx = mx.press();
          return mx.owns(Hx) && (Xx = Date.now(), zx(!1, !1), xx && Qx.start()), Hx
        })),
        primaryFireUp: fH((xx => {
          mx.release(xx)
        })),
        altFireDown: fH((() => {
          const xx = ex.press();
          return ex.owns(xx) && lx(), xx
        })),
        altFireUp: fH((xx => {
          ex.release(xx)
        })),
        jumpDown: fH(Ox),
        specialActionDown: fH(Bx),
        specialActionUp: fH(tH),
        reloadGun: fH(DH),
        dropItem: fH(iH),
        swapCameraZoom: fH(AH),
        zoom: fH((xx => {
          (0, Gx.b)().client.cameraController.setZoomKeyHeld("pad", xx)
        })),
        pickBlock: fH(Ex)
      }, xx.inputs.down.on("ctrlCrouch", TH), xx.inputs.up.on("ctrlCrouch", TH), xx.inputs.bind("ctrlCrouch", "ControlLeft");
      const aH = xx => {
        "inGame" === dx.b.get("gameState") && xx.ctrlKey && !(0, Cx.n)() && xx.preventDefault()
      };
      document.addEventListener("keydown", aH), document.addEventListener("keyup", aH), document.addEventListener("keypress", aH), xx.inputs.bind("Alt", "AltLeft", "AltRight"), xx.inputs.down.on("Alt", (xx => {
        xx.preventDefault()
      }));
      const PH = Hx => (0, Zx.l)(xx, Hx),
        zH = Hx => (0, Zx.o)(xx, Hx),
        WH = [0, 0, 0],
        YH = [0, 0, 1];
      xx.on("afterRender", (Hx => {
        xH.m.frame(Hx, xx.camera.heading, xx.camera.pitch, xH.h.drawn), (0, hx.g)(xx.camera.heading), (0, cx.e)(xx.camera.heading), (0, Zx.q)(xx, WH, YH), (0, Gx.b)().client.triggerGameCallback("onAfterRender", Hx, {
          cameraHeading: xx.camera.heading,
          cameraPitch: xx.camera.pitch,
          cameraPosition: WH,
          cameraDirection: YH,
          tanHalfFovX: (0, Zx.e)(xx),
          tanHalfFovY: Math.tan(xx.yo.txx().fov / 2),
          screenBandPct: {
            x: gx.c,
            y: (0, gx.l)()
          },
          projectWorldPosToScreenPos: PH,
          projectWorldPosToViewport: zH
        })
      })), xx.camera.Fq = (0, vx.startLookDebug)("js"), xx.inputs.cL = vx.noteLookDroppedCopy, (0, yx.o)("remesh") && (0, OH.k)(xx), xx.on("beforeInputs", (() => {
        if ((0, ux.b)()) return xx.inputs.B3.dx = 0, void(xx.inputs.B3.dy = 0);
        if (xx.camera.B3.dx += xx.inputs.B3.dx, xx.camera.B3.dy += xx.inputs.B3.dy, 0 !== xx.inputs.B3.dx || 0 !== xx.inputs.B3.dy) {
          xx.kF.getState(xx.sL, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        xx.inputs.B3.dx = 0, xx.inputs.B3.dy = 0
      }));
      let FH = 0;
      const uH = [0, 0, 0],
        dH = [0, 0, 0],
        GH = {
          base: uH,
          max: dH
        },
        bH = xx => {
          const Hx = Ux.i.droppedBlockSize / 2;
          return [0, 1, 2].every((Ox => xx[Ox] >= uH[Ox] - Hx && xx[Ox] <= dH[Ox] + Hx))
        };
      xx.on("xi", (function(Hx) {
        Nx.j.ao("noaTick", Hx);
        const Ox = (0, Gx.b)().client;
        if (Ox.triggerGameCallback("xi", Hx), Ox.isClientGameSessionActive()) try {
          Sx.d.xi(Hx)
        } catch (cx) {
          console.error("Error ticking audio entities", cx)
        }
        if (!xx.kF.qrx(xx.sL).isAlive) return;
        Date.now() - FH > 9e3 && (! function() {
          const xx = (0, Gx.f)();
          "number" === typeof xx.rY.speedMultiplier && "number" === typeof xx.rY.jumpAmount && (0, rx.sendColyMessage)(ox.ii, {
            Gc: (0, Rx.e)(xx.rY.speedMultiplier),
            bc: (0, Rx.d)(xx.rY.jumpAmount),
            Mc: (0, Rx.e)(xx.rY.crouchingSpeed),
            Qc: (0, Rx.e)(xx.rY.walkingSpeed),
            mc: (0, Rx.e)(xx.rY.runningSpeed),
            sc: (0, Rx.d)(xx.jOx),
            nc: xx.kF.Hrx(xx.sL).jumpForce,
            lc: xx.kF.n_(1).width,
            Ec: xx.kF.n_(1).height,
            Rc: xx.kF.Ay(1).Rc
          }, !0)
        }(), FH = Date.now());
        const Kx = xx.kF.Crx();
        if ((Kx.jump || Kx.forward || Kx.backward || Kx.left || Kx.right || Kx.sprint) && Nx.j.ao("usedKeyboard"), xx.kF.Frx(xx.sL) && !0 === xx.rY.canPickUpItems) {
          const Hx = xx.kF.fW(xx.sL),
            Ox = (0, Px.p)(SH),
            Kx = (0, Px.s)(SH);
          uH[0] = Hx[0] - Ox, uH[1] = Hx[1] - .6 * Kx, uH[2] = Hx[2] - Ox, dH[0] = Hx[0] + Ox, dH[1] = Hx[1] + Ux.i.WA + .6 * Kx, dH[2] = Hx[2] + Ox;
          const hx = xx.kF.lSx(GH, xx.kF.names.autoRotate),
            {
              itemDropPrediction: cx
            } = (0, Gx.b)().client,
            Jx = rx.offlineInputReplay.holdsInput();
          if (hx.length > 0)
            for (const Sx of hx) {
              const Hx = xx.kF.getState(Sx, "itemState");
              if (void 0 === Hx || Date.now() - Hx.creationTime < 500) continue;
              let Ox = Sx,
                Kx = null;
              if (Hx.bH) {
                const xx = cx.pickupTarget(Sx, bH, Jx);
                if (null === xx) continue;
                ({
                  lt: Ox,
                  Rt: Kx
                } = xx)
              }
              const hx = xx.kF.getState(Ox, "itemState");
              if (hx.bH && null === Kx) continue;
              let ix = 0,
                Xx = null,
                Ix = !1;
              if (0 === hx.amount) Ix = !0;
              else {
                const {
                  amountPickedUp: Hx
                } = xx.kF.Wrx(xx.sL).pickUpItem({
                  name: hx.name,
                  typeObj: hx.typeObj,
                  amount: hx.amount,
                  attributes: hx.attributes
                });
                if (ix = Hx, 0 === ix) continue;
                Xx = wx.e.pickUp(hx, ix), hx.amount -= ix, hx.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === hx.amount ? Ix = !0 : hx.creationTime = Date.now() + cH
              }
              const jx = (0, Gx.b)().client.inventoryPrediction.record(Xx);
              (0, rx.sendColyMessage)(ox.Oh, {
                lt: null === Kx ? Ox : "",
                et: ix,
                Et: Dx.i,
                jc: jx,
                Rt: Kx
              }, !0), Ix && (Jx && cx.onPickedUpOffline(Ox, jx, Kx), null === Kx && xx.kF.deleteEntity(Ox));
              tx.b.play("pickUp", Ux.i.pickupSoundVol).rate(1 + Math.random() * Ux.i.pickupSoundRateVariation)
            }
        }
        if (!xx.kF.Irx(xx.sL)) return;
        const hx = xx.inputs.B3.crx;
        if (0 !== hx) {
          const Hx = hx > 0 ? 1 : -1;
          xx.inputs.state["mid-fire"] || xx.inputs.state.Alt || !xx.rY.useInventory ? (xx.inputs.state["mid-fire"] && Nx.j.ao("requestEmoteWheelClose"), (0, Gx.b)().client.cameraController.handleScrollZoom(Hx)) : Nx.j.ao("ScrollInventorySlot", Hx)
        }
      })), Ax.b.subscribe("droppedItemScale", (xx => {
        SH = "number" === typeof xx && isFinite(xx) ? xx : JH
      }))
    }

    function nH() {
      const xx = (0, Gx.f)();
      if (xx)
        for (const Hx in ax.v) {
          xx.inputs.unbind(Hx);
          for (const Ox of ax.v[Hx]) xx.inputs.bind(Hx, Ox)
        }
    }
    mH(fH = {}, TH = ["F:m:bd[[g_E,h)3i?gN[Ml94hetiZ2", '%"jwGGww<aWgGM9QeKj=pX?fM"}Q_`yTcN(:b:x>g5i', '(8/h6h.bWc6fM1B[o!%@C+v"Cc[LZ2nQr/$PPdpB_51Q#i{rmN[2', 'X8`g"{EFd5R.+2HeW,8', "s#5FcLiFocxa28$eA~k7n7h?8", '1|Xry")adaOQT8', 'TT0g3OzSC:d2Js5Cml>PQd]@R#C,[L*PUK":XsHSs#Hr.<VO|b?:}', "S~b=#s;>e>5?>dCeG)3wi", ",tNg1.0}jcW=%C}", "O)JEnV4mas~0j<Ezk~<FbVh5QNzy{8", "2:KF.Gv9Sp?f6Z?i3_2[o5uegq~b+L`O^XR|N~%B@.=A%mVb{~w*q", 'sT|Qij<lu0{h7_uYU/PFJs/>w0nw?)iOgs}FBK5ddaVwTA%Y)"8', "65nK39:F,a}/6xG4K81$e`Pei}#]?", "q~^g2AYaes>x$m_ob/0L0X{RtT", '@/{`gK3J95)MK<oi4Xl7*mwwQNo]O<Z44E[y2hm}b:$wj8(BM|Jw>AYB1"&e?', "k/7PZ7o}E#tJ;ItY:Eo20)qeA}&W|LKYHKGhRI>cs*@#mL<", 'S#U:k$`Fc5d]"i5Ae>F[>wQfe"`7?', "`~.|=73}3:}f.8KCK~.rDna*X_,i(2?!!sBFhx7F]G|LUsW,q?", "0tjhiK!mfNW=_QkRJ~_BF~Ri5U`pC11E", '.E"%U{NbX*ZLFLar[t|~H/2Ac>', 'O>+./hiBs<fS[2LP//9%_Yj"d_(JT8>EuOhwBV)R=0(XWx8Z4EX.qJT6', "owl.<JR>yTu.amOaWzI:97Vb|.:aflPBdO2y[", "l/!%YUM@wT92#2", "sPuP@OD", "::dr&]+[8", "9urwNh#[*Gt,_EoefuA[fm@@>,RFRQZrz,IM,JwOXUH", "uKv%KmK?^Gh7&<_QsX:7X{J?U#>LzxP[^XV71jc%M_,i?", '"<"%!$f@$N6L+}XiZg?fzIf?', "YwS.2Lga]<sqY+X,h/HPMlci%", "w<SF^Kq}.T`IPY(A//6f1", "&r3@[+/B7<.2gjnRq?", "Wz`~XoLaqc,ff8", 'Y,u.v"ddhGn_M1Q,!_`g%9UGBad,u1sb):}.ajd?', 'F#4%]A!@Xh}OrKuQf~c:iN"!@TH', '3/d:5hlBW"R8WYOa*2#:bV?bc_*BS+EAYTvM`C7SR}9*9<aO2sN*[dm"Is,L?', '/z~guC)adq%~Nl5[C%CP]9oe_qZ,EMsB::}FGl=98ePL3m"brO}y', "(:Whmj?b?>MbVsWB[:L~:5~!rN0Q~<?A&oX2mKf4b>RX;8", "Y%}y>`ynjehIL)&[d~kPXLBBa>R9,CeO2a2`xu54&,", '%/^gQ:[hr,}yRKPz$#%FdGkS]#"]TsarjlL%Z', "(:$r;K[b4,0+rQ3e$]H[){$SDsTTe6Kae_5Mt58hSpcZc8MoU~m*zl9?W>N", '::}FGOCbB_0yT88iaK$@8Ou"HN.7Ox~O', "y5L|%J%S6_<TwJlC#]k2:hGGKGOq$Z(,M:7EiRt?z0", "K#$rYID", "+#H[6OLS><IZC11TGC8", "4EAyg]BBm_E", "<t$rZ7SRp|5a`M]eut1(DnD", 'p]1BcG$wDsR.nZ@C2w_F.~K"leuMM)?P5)8', "&)OgS=7S&,l]8Q4eg_D|", "5NJE~=iAUGj0L8,RJu~L~oo?7,~PJ2+B&8M%z:z>UGUZ?", 'XR>[LXIR]XDQQYb,K<Z:V70hVeWl[M"[.D', "`~}@odAc2", "8aSP&V$FuhZ8TQoeIXL%", "kwoF?{xF.}c<L_#B~#|QQKJ!!TWh#2", "J~A=rbqeP>/Z=2Qr<St=K`6IXabOwZzP_t$2do]?", '+X$FIY<Ss,&c:M8Bc!4Q"s;R;G%6<+UrVlF@Sx*iCcu]?', 'H"VE~=2G6|lMnm5,uE<.6sxFJ:}fEMdoi[.F3.mV,"i', "V~!|rd#f2", "VTPFXwC}7<>1,1LZL)T.FLC@g_z.pM.bmC$KAIf4$_SqY}~Rf~OQ[", "qKtw&]^47Uri}s%", "*!lr[FHineL2?", '8anKx"nS*y:I8jCZy!m:w"~5)a#aKliz(~^gFx2zzXo', ")Epg;K^@x>47`ZzeK,.7Z$I>`e|~o6D[=D", "6gS@Z]^@b|LMWxLYR%U|zb5}9>BGIbZ[XC<.FU)6Z<%OgQ`r", "9T8LU~)aW:K0b<rB[:~ylO$Fw<VWh2N,b%`LNLednG[7MC*", "vNeL%`W?", 'LU7KUlLG|,ph>N[!X:s.>Jq@.TW=rK#C/OaL6XWbD_~ILQ%Y)"~L+h&S#|eJ?', "x)[yEVrIxsL0lJ5z2E}PnKebje@xS}qORXZL[FTS3cK_P6", "x](Bf`D", 'xr[@b$Yig59W&J![O)1f}JSa"Ty:$Z&Aa|{3M~l%tTmmh1czG#iMtb:a8', "mT?~od8e?_wgc_te85Gg1jw>^#;cHQLZ?:5:$AkGa5x5?", "G,XFdx.?", "65q71FZJs*J_m)Uzk~y[^VRaC}cqNY?CvN1%rYV[p:W5U8_", "3MA.5Sj[7<bJ+AqQW%5MamRS^G>#0<3ibwl@pmS6", "JP{`.91*j>Y", "oXhr(]|4w#?106#a8tEQ+oV,G<T.SM@Zg/~[8.:Rgsx5FjoPuRYPW)&S?aN", "(_k7NL)GJ}6d0<vOJu[P}wlF<_$sU8", "{%1$59+4`:m=c8&!|!K74:l>4G{=8j^!K,*$)~f?", "s/(B5{J!GXz@DKzEb>Cyy7si@", "Io~sk}j1", "f!4f/As6", "s|aegn~+;dMiK", "Myk}TB_/A1BYK", "P&UY8EUUC3di*", "72`Z5BaHl:", '2U"=b@b9xPoSMFo(17Q', "v*w|0(?9L16rMFe2<i*", "H}3eML,GLjYz*7@8=,Q", "o(K>o+enzD6iMF&;s}*", 'O6^c.sXMA&[wz%<cDv(tJ8Ti2_Gr}9H0a}P])k"~G_44z*', "Yv]wWXwi2_xwQX_2EEYBe3G3(b[wMwCjOrremohPD;gPjM", "/EWta=#;G0VE%F1JQaAQ^#,9146##F.jp%]w*~wi2_&,R7", "GG{t3~nid4zENF,leG{t1X@i>WUElFKC@}EeRzMU?|`VV*", "Uj^wd}kU", "q]<;.KkU", "vAS4)#ee", "yQ)Y@<EA", "eE*N", "sWUM@hbf;8<Fh.zh", "0DLNJh2E?Bvy,RY>", "fDb_7>hfSN;:^.?h", "s2K7&39EBJu#y.I?", ";8d7U)Ba=F&&[_f", "<JO)iXL3", ">6]&{xRA", "rB1r$;+@", "k~JT}", ",m)lVd.@", "rB1reN[0", "]#)oZ", "|B8X[6]7[pmoh6@fXEXS", 'hG?{A7;tH71Ii4UC__"n', "+J;#HqEq}vxYd$#307IL", 'qY!P>CX]"n6bwQN`fmwc', "bCJ`EjY6", ":PvcmLTa", "=6}irLG", "sevccLDa", "yuM[u,KL", "vY|e", "vqe<{V{p", "<&8n>C5y"]), mH(aH = function() {
      var xx, Hx, Ox, rx = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      mH(xx = void 0, Hx = []);
      try {
        mH(xx = Object, Hx[dH[23]]("".__proto__.constructor.name))
      } catch (zH) {}
      xx: for (Ox = dH[2]; Ox < rx[dH[12]]; Ox++) try {
        var Kx;
        for (xx = rx[Ox](), Kx = dH[2]; Kx < Hx[dH[12]]; Kx++)
          if (typeof xx[Hx[Kx]] === dH[13]) continue xx;
        return xx
      } catch (zH) {}
      return xx || this
    }() || {}, PH = aH.TextDecoder, zH = aH.Uint8Array, WH = aH.Po, YH = aH.String || String, FH = aH.Array || Array, uH = function(...xx) {
      return mH(xx[dH[12]] = dH[2], xx[-dH[24]] = new FH(dH[67]), xx[dH[25]] = YH[dH[21]] || YH.fromCharCode, xx[-dH[15]] = []),
        function(...Hx) {
          for (mH(Hx[dH[12]] = dH[0], Hx[dH[18]] = dH[14], Hx[dH[17]] = dH[14], Hx[dH[4]] = Hx[dH[2]][dH[12]], xx[-dH[15]][dH[12]] = dH[2]), Hx[dH[16]] = dH[2]; Hx[dH[16]] < Hx[dH[4]];) mH(Hx[dH[17]] = Hx[dH[2]][Hx[dH[16]]++], Hx[dH[17]] <= dH[64] ? Hx[dH[18]] = Hx[dH[17]] : Hx[dH[17]] <= 223 ? Hx[dH[18]] = (Hx[dH[17]] & dH[66]) << dH[20] | Hx[dH[2]][Hx[dH[16]]++] & dH[19] : Hx[dH[17]] <= 239 ? Hx[dH[18]] = (Hx[dH[17]] & dH[40]) << dH[22] | (Hx[dH[2]][Hx[dH[16]]++] & dH[19]) << dH[20] | Hx[dH[2]][Hx[dH[16]]++] & dH[19] : YH[dH[21]] ? Hx[dH[18]] = (Hx[dH[17]] & dH[6]) << dH[68] | (Hx[dH[2]][Hx[dH[16]]++] & dH[19]) << dH[22] | (Hx[dH[2]][Hx[dH[16]]++] & dH[19]) << dH[20] | Hx[dH[2]][Hx[dH[16]]++] & dH[19] : (Hx[dH[18]] = dH[19], Hx[dH[16]] += dH[4]), xx[-dH[15]][dH[23]](xx[-dH[24]][Hx[dH[18]]] || (xx[-dH[24]][Hx[dH[18]]] = xx[dH[25]](Hx[dH[18]]))));
          return xx[-dH[15]].join("")
        }
    }()), GH(79) in QH && function(...xx) {
      function Hx(...xx) {
        for (mH(xx[dH[12]] = dH[0], xx[-dH[34]] = 'K*MQ7{Gu|>1W<Fj60;C:Jldv9}teoO]=cN$2~%X`8R)(".,grwxi4YpDE!?&y_bP3S[^+#zBLVUnZ@5/sTaqIhHkfAm', xx[dH[31]] = "" + (xx[dH[2]] || ""), xx[dH[33]] = xx[dH[31]].length, xx[-dH[38]] = [], xx[dH[37]] = dH[2], xx[dH[20]] = dH[2], xx[dH[36]] = -dH[0]), xx[dH[32]] = dH[2]; xx[dH[32]] < xx[dH[33]]; xx[dH[32]]++)
          if (xx[dH[35]] = xx[-dH[34]].indexOf(xx[dH[31]][xx[dH[32]]]), xx[dH[35]] !== -dH[0])
            if (xx[dH[36]] < dH[2]) xx[dH[36]] = xx[dH[35]];
            else {
              mH(xx[dH[36]] += xx[dH[35]] * dH[26], xx[dH[37]] |= xx[dH[36]] << xx[dH[20]], xx[dH[20]] += (xx[dH[36]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
              do {
                mH(xx[-dH[38]].push(xx[dH[37]] & dH[11]), xx[dH[37]] >>= dH[10], xx[dH[20]] -= dH[10])
              } while (xx[dH[20]] > dH[6]);
              xx[dH[36]] = -dH[0]
            } return xx[dH[36]] > -dH[0] && xx[-dH[38]].push((xx[dH[37]] | xx[dH[36]] << xx[dH[20]]) & dH[11]), bH(xx[-dH[38]])
      }

      function Ox(xx) {
        return typeof fH[xx] === dH[13] ? fH[xx] = Hx(TH[xx]) : fH[xx]
      }
      xx[dH[12]] = dH[2], mH(xx[dH[18]] = Ox(80) + Ox(81) + Ox(82) + Ox(dH[79]), xx[dH[0]] = Ox(84) + Ox(85) + Ox(86) + Ox(87) + "?", xx[-dH[39]] = Ox(dH[28]) + Ox(dH[90]) + Ox(90) + Ox(dH[26]), xx[dH[18]].match(xx[dH[0]] + xx[-dH[39]]))
    }(), mH(AH = (...xx) => {
      function Hx(...xx) {
        return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = function(...xx) {
          for (mH(xx[dH[12]] = dH[0], xx[dH[0]] = ',eUcBMHf5A~3WP<9G?kr6h|O$YX`xtw.4i%yNuz]^/[jIbvm:;{(Z=a)EF&JT+0gD"sS_}#KnV1!L8R*2q7@CQdlo>p', xx[dH[40]] = "" + (xx[dH[2]] || ""), xx[dH[33]] = xx[dH[40]].length, xx[-dH[43]] = [], xx[dH[31]] = dH[2], xx[-dH[25]] = dH[2], xx[dH[6]] = -dH[0]), xx[-dH[41]] = dH[2]; xx[-dH[41]] < xx[dH[33]]; xx[-dH[41]]++)
            if (xx[-dH[42]] = xx[dH[0]].indexOf(xx[dH[40]][xx[-dH[41]]]), xx[-dH[42]] !== -dH[0])
              if (xx[dH[6]] < dH[2]) xx[dH[6]] = xx[-dH[42]];
              else {
                mH(xx[dH[6]] += xx[-dH[42]] * dH[26], xx[dH[31]] |= xx[dH[6]] << xx[-dH[25]], xx[-dH[25]] += (xx[dH[6]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                do {
                  mH(xx[-dH[43]].push(xx[dH[31]] & dH[11]), xx[dH[31]] >>= dH[10], xx[-dH[25]] -= dH[10])
                } while (xx[-dH[25]] > dH[6]);
                xx[dH[6]] = -dH[0]
              } return xx[dH[6]] > -dH[0] && xx[-dH[43]].push((xx[dH[31]] | xx[dH[6]] << xx[-dH[25]]) & dH[11]), bH(xx[-dH[43]])
        }(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
      }
      xx[dH[12]] = dH[0], Hx(92) + "1" in QH && function(...xx) {
        xx[dH[12]] = dH[2];
        const Ox = require("path"),
          {
            version: rx
          } = require("../../package"),
          {
            version: Kx
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: hx
          } = require("@redacted/components/package"),
          {
            sdkVersion: cx
          } = require("@redacted/enterprise-plugin");
        require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Ox.resolve(__dirname, Hx(93) + Hx(94) + "js")
      }(), xx[dH[18]] = dH[2];
      for (const Ox in xx[dH[2]]) xx[dH[18]]++;
      return xx[dH[18]]
    }, NH = () => {
      if (DH++ === dH[31]) {
        if ((0, Tx.k)()) {
          function xx(...xx) {
            for (mH(xx[dH[12]] = dH[0], xx[dH[18]] = '9AMgnXBSPQ=}H5oR@N4J0!l`ce:fdh1|>u%~xGFb7,mELCKz6vYV"aksip;Oy*<?{[Uq2j#&rD$.+W(ZwtT8])3/_I^', xx[dH[17]] = "" + (xx[dH[2]] || ""), xx[-dH[44]] = xx[dH[17]].length, xx[dH[9]] = [], xx[dH[31]] = dH[2], xx[dH[37]] = dH[2], xx[dH[46]] = -dH[0]), xx[dH[10]] = dH[2]; xx[dH[10]] < xx[-dH[44]]; xx[dH[10]]++)
              if (xx[dH[45]] = xx[dH[18]].indexOf(xx[dH[17]][xx[dH[10]]]), xx[dH[45]] !== -dH[0])
                if (xx[dH[46]] < dH[2]) xx[dH[46]] = xx[dH[45]];
                else {
                  mH(xx[dH[46]] += xx[dH[45]] * dH[26], xx[dH[31]] |= xx[dH[46]] << xx[dH[37]], xx[dH[37]] += (xx[dH[46]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                  do {
                    mH(xx[dH[9]].push(xx[dH[31]] & dH[11]), xx[dH[31]] >>= dH[10], xx[dH[37]] -= dH[10])
                  } while (xx[dH[37]] > dH[6]);
                  xx[dH[46]] = -dH[0]
                } return xx[dH[46]] > -dH[0] && xx[dH[9]].push((xx[dH[31]] | xx[dH[46]] << xx[dH[37]]) & dH[11]), bH(xx[dH[9]])
          }

          function Hx(...Hx) {
            return Hx[dH[12]] = dH[0], typeof fH[Hx[dH[2]]] === dH[13] ? fH[Hx[dH[2]]] = xx(TH[Hx[dH[2]]]) : fH[Hx[dH[2]]]
          }

          function Ox(...xx) {
            mH(xx[dH[12]] = dH[2], xx[dH[18]] = function(...xx) {
              function Ox(...xx) {
                return xx[dH[12]] = dH[17], cx(Kx(Jx(xx[dH[2]]), Jx(xx[dH[0]])))
              }

              function rx(xx, Hx, Ox) {
                return function(...xx) {
                  var Hx, Ox, rx, Kx;
                  for (mH(xx[dH[12]] = dH[17], xx[dH[18]] = xx[dH[0]].length, xx[-dH[61]] = Array()), xx[dH[33]] = Array(Math.ceil(xx[dH[2]].length / dH[17])), Hx = dH[2]; Hx < xx[dH[33]].length; Hx++) xx[dH[33]][Hx] = xx[dH[2]].charCodeAt(Hx * dH[17]) << dH[10] | xx[dH[2]].charCodeAt(Hx * dH[17] + dH[0]);
                  for (; xx[dH[33]].length > dH[2];) {
                    for (mH(Kx = Array(), rx = dH[2]), Hx = dH[2]; Hx < xx[dH[33]].length; Hx++) mH(rx = (rx << dH[53]) + xx[dH[33]][Hx], Ox = Math.floor(rx / xx[dH[18]]), rx -= Ox * xx[dH[18]]), (Kx.length > dH[2] || Ox > dH[2]) && (Kx[Kx.length] = Ox);
                    mH(xx[-dH[61]][xx[-dH[61]].length] = rx, xx[dH[33]] = Kx)
                  }
                  for (xx[dH[62]] = "", Hx = xx[-dH[61]].length - dH[0]; Hx >= dH[2]; Hx--) xx[dH[62]] += xx[dH[0]].charAt(xx[-dH[61]][Hx]);
                  for (xx[dH[7]] = Math.ceil(xx[dH[2]].length * dH[10] / (Math.log(xx[dH[0]].length) / Math.log(dH[17]))), Hx = xx[dH[62]].length; Hx < xx[dH[7]]; Hx++) xx[dH[62]] = xx[dH[0]][dH[2]] + xx[dH[62]];
                  return xx[dH[62]]
                }(Kx(Jx(xx), Jx(Hx)), Ox)
              }

              function Kx(...xx) {
                xx[dH[12]] = dH[17], xx[dH[52]] = tx(xx[dH[2]]), xx[dH[52]].length > dH[53] && (xx[dH[52]] = fx(xx[dH[52]], xx[dH[2]].length * dH[10]));
                var Hx = Array(dH[53]),
                  Ox = Array(dH[53]);
                for (xx[dH[1]] = dH[2]; xx[dH[1]] < dH[53]; xx[dH[1]]++) mH(Hx[xx[dH[1]]] = 909522486 ^ xx[dH[52]][xx[dH[1]]], Ox[xx[dH[1]]] = 1549556828 ^ xx[dH[52]][xx[dH[1]]]);
                return xx[dH[54]] = fx(Hx.concat(tx(xx[dH[0]])), dH[56] + xx[dH[0]].length * dH[10]), Sx(fx(Ox.concat(xx[dH[54]]), MH(function(...xx) {
                  return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = function(...xx) {
                    for (mH(xx[dH[12]] = dH[0], xx[dH[0]] = 'Z3ahHldD:M)W/285rJ;Ifmt@N_>yO&P^!e1QRTSUC~?+KBA=]Fwz9$kVpx}0o(X[4#c<g7G"jnE.*L6si|Y,vu%b`q{', xx[dH[1]] = "" + (xx[dH[2]] || ""), xx[dH[33]] = xx[dH[1]].length, xx[-dH[51]] = [], xx[dH[31]] = dH[2], xx[dH[20]] = dH[2], xx[dH[6]] = -dH[0]), xx[dH[3]] = dH[2]; xx[dH[3]] < xx[dH[33]]; xx[dH[3]]++)
                      if (xx[dH[50]] = xx[dH[0]].indexOf(xx[dH[1]][xx[dH[3]]]), xx[dH[50]] !== -dH[0])
                        if (xx[dH[6]] < dH[2]) xx[dH[6]] = xx[dH[50]];
                        else {
                          mH(xx[dH[6]] += xx[dH[50]] * dH[26], xx[dH[31]] |= xx[dH[6]] << xx[dH[20]], xx[dH[20]] += (xx[dH[6]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                          do {
                            mH(xx[-dH[51]].push(xx[dH[31]] & dH[11]), xx[dH[31]] >>= dH[10], xx[dH[20]] -= dH[10])
                          } while (xx[dH[20]] > dH[6]);
                          xx[dH[6]] = -dH[0]
                        } return xx[dH[6]] > -dH[0] && xx[-dH[51]].push((xx[dH[31]] | xx[dH[6]] << xx[dH[20]]) & dH[11]), bH(xx[-dH[51]])
                  }(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
                }(102) + dH[55], dH[56], 256)))
              }

              function hx(...Ox) {
                function Kx(...xx) {
                  return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = function(...xx) {
                    for (mH(xx[dH[12]] = dH[0], xx[dH[18]] = '*@0x4w>y/JE~#<[.I}5O2{nDiZRrLz9],tesdgqX1+6"3;_`m^QTGoPvu?!(h:%KVBfUNb|lH7a&W8A$pFMc)jS=CYk', xx[dH[1]] = "" + (xx[dH[2]] || ""), xx[dH[4]] = xx[dH[1]].length, xx[dH[16]] = [], xx[-dH[58]] = dH[2], xx[dH[20]] = dH[2], xx[dH[6]] = -dH[0]), xx[dH[3]] = dH[2]; xx[dH[3]] < xx[dH[4]]; xx[dH[3]]++)
                      if (xx[dH[57]] = xx[dH[18]].indexOf(xx[dH[1]][xx[dH[3]]]), xx[dH[57]] !== -dH[0])
                        if (xx[dH[6]] < dH[2]) xx[dH[6]] = xx[dH[57]];
                        else {
                          mH(xx[dH[6]] += xx[dH[57]] * dH[26], xx[-dH[58]] |= xx[dH[6]] << xx[dH[20]], xx[dH[20]] += (xx[dH[6]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                          do {
                            mH(xx[dH[16]].push(xx[-dH[58]] & dH[11]), xx[-dH[58]] >>= dH[10], xx[dH[20]] -= dH[10])
                          } while (xx[dH[20]] > dH[6]);
                          xx[dH[6]] = -dH[0]
                        } return xx[dH[6]] > -dH[0] && xx[dH[16]].push((xx[-dH[58]] | xx[dH[6]] << xx[dH[20]]) & dH[11]), bH(xx[dH[16]])
                  }(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
                }
                Ox[dH[12]] = dH[0];
                try {
                  xx[dH[18]]
                } catch (rx) {
                  xx[dH[18]] = dH[2]
                }
                for (mH(Ox[dH[18]] = xx[dH[18]] ? Hx(103) + Kx(dH[5]) + Kx(105) : Kx(106) + Kx(107) + Kx(108), Ox[dH[17]] = "", Ox[dH[33]] = dH[14]), Ox[dH[16]] = dH[2]; Ox[dH[16]] < Ox[dH[2]].length; Ox[dH[16]]++) mH(Ox[dH[33]] = Ox[dH[2]].charCodeAt(Ox[dH[16]]), Ox[dH[17]] += Ox[dH[18]].charAt(Ox[dH[33]] >>> dH[9] & dH[40]) + Ox[dH[18]].charAt(Ox[dH[33]] & dH[40]));
                return Ox[dH[17]]
              }

              function cx(...Ox) {
                function Kx(...xx) {
                  return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = function(...xx) {
                    for (mH(xx[dH[12]] = dH[0], xx[dH[18]] = '"AKWc1/{>nLx]w&_jV*`:BuJr;4$l?Xm0(C<|I}o3t~pdg[EhH@GfD#Psk+,7F!Rv=MyYN)i9.bq628aSQ5OTZU^%ez', xx[dH[17]] = "" + (xx[dH[2]] || ""), xx[dH[4]] = xx[dH[17]].length, xx[dH[16]] = [], xx[dH[31]] = dH[2], xx[dH[37]] = dH[2], xx[dH[57]] = -dH[0]), xx[dH[59]] = dH[2]; xx[dH[59]] < xx[dH[4]]; xx[dH[59]]++)
                      if (xx[-dH[60]] = xx[dH[18]].indexOf(xx[dH[17]][xx[dH[59]]]), xx[-dH[60]] !== -dH[0])
                        if (xx[dH[57]] < dH[2]) xx[dH[57]] = xx[-dH[60]];
                        else {
                          mH(xx[dH[57]] += xx[-dH[60]] * dH[26], xx[dH[31]] |= xx[dH[57]] << xx[dH[37]], xx[dH[37]] += (xx[dH[57]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                          do {
                            mH(xx[dH[16]].push(xx[dH[31]] & dH[11]), xx[dH[31]] >>= dH[10], xx[dH[37]] -= dH[10])
                          } while (xx[dH[37]] > dH[6]);
                          xx[dH[57]] = -dH[0]
                        } return xx[dH[57]] > -dH[0] && xx[dH[16]].push((xx[dH[31]] | xx[dH[57]] << xx[dH[37]]) & dH[11]), bH(xx[dH[16]])
                  }(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
                }
                Ox[dH[12]] = dH[0];
                try {
                  xx[dH[1]]
                } catch (rx) {
                  xx[dH[1]] = ""
                }
                for (mH(Ox[dH[0]] = Hx(109) + Kx(110) + Kx(111) + Kx(dH[62]), Ox[dH[1]] = "", Ox[dH[4]] = Ox[dH[2]].length), Ox[dH[9]] = dH[2]; Ox[dH[9]] < Ox[dH[4]]; Ox[dH[9]] += dH[4])
                  for (Ox[dH[7]] = Ox[dH[2]].charCodeAt(Ox[dH[9]]) << dH[53] | (Ox[dH[9]] + dH[0] < Ox[dH[4]] ? Ox[dH[2]].charCodeAt(Ox[dH[9]] + dH[0]) << dH[10] : dH[2]) | (Ox[dH[9]] + dH[17] < Ox[dH[4]] ? Ox[dH[2]].charCodeAt(Ox[dH[9]] + dH[17]) : dH[2]), Ox[dH[37]] = dH[2]; Ox[dH[37]] < dH[9]; Ox[dH[37]]++) Ox[dH[9]] * dH[10] + Ox[dH[37]] * dH[20] > Ox[dH[2]].length * dH[10] ? Ox[dH[1]] += xx[dH[1]] : Ox[dH[1]] += Ox[dH[0]].charAt(Ox[dH[7]] >>> dH[20] * (dH[4] - Ox[dH[37]]) & dH[19]);
                return Ox[dH[1]]
              }

              function Jx(...xx) {
                var Hx, Ox;
                for (mH(xx[dH[12]] = dH[0], xx[-dH[65]] = "", xx[dH[17]] = -dH[0]); ++xx[dH[17]] < xx[dH[2]].length;) mH(Hx = xx[dH[2]].charCodeAt(xx[dH[17]]), Ox = xx[dH[17]] + dH[0] < xx[dH[2]].length ? xx[dH[2]].charCodeAt(xx[dH[17]] + dH[0]) : dH[2]), 55296 <= Hx && Hx <= 56319 && 56320 <= Ox && Ox <= 57343 && mH(Hx = 65536 + ((Hx & dH[63]) << dH[72]) + (Ox & dH[63]), xx[dH[17]]++), Hx <= dH[64] ? xx[-dH[65]] += String.fromCharCode(Hx) : Hx <= 2047 ? xx[-dH[65]] += String.fromCharCode(192 | Hx >>> dH[20] & dH[66], dH[67] | Hx & dH[19]) : Hx <= dH[76] ? xx[-dH[65]] += String.fromCharCode(dH[49] | Hx >>> dH[22] & dH[40], dH[67] | Hx >>> dH[20] & dH[19], dH[67] | Hx & dH[19]) : Hx <= 2097151 && (xx[-dH[65]] += String.fromCharCode(240 | Hx >>> dH[68] & dH[6], dH[67] | Hx >>> dH[22] & dH[19], dH[67] | Hx >>> dH[20] & dH[19], dH[67] | Hx & dH[19]));
                return xx[-dH[65]]
              }

              function tx(xx) {
                var Hx, Ox = Array(xx.length >> dH[17]);
                for (Hx = dH[2]; Hx < Ox.length; Hx++) Ox[Hx] = dH[2];
                for (Hx = dH[2]; Hx < xx.length * dH[10]; Hx += dH[10]) Ox[Hx >> dH[31]] |= (xx.charCodeAt(Hx / dH[10]) & dH[11]) << dH[71] - Hx % dH[70];
                return Ox
              }

              function Sx(...xx) {
                for (mH(xx[dH[12]] = dH[0], xx[dH[0]] = ""), xx[dH[1]] = dH[2]; xx[dH[1]] < xx[dH[2]].length * dH[70]; xx[dH[1]] += dH[10]) xx[dH[0]] += String.fromCharCode(xx[dH[2]][xx[dH[1]] >> dH[31]] >>> dH[71] - xx[dH[1]] % dH[70] & dH[11]);
                return xx[dH[0]]
              }

              function Dx(...xx) {
                return xx[dH[12]] = dH[17], xx[dH[2]] >>> xx[dH[0]] | xx[dH[2]] << dH[70] - xx[dH[0]]
              }

              function ox(...xx) {
                return xx[dH[12]] = dH[17], xx[dH[2]] >>> xx[dH[0]]
              }

              function ix(...xx) {
                return xx[dH[12]] = dH[4], xx[dH[2]] & xx[dH[0]] ^ ~xx[dH[2]] & xx[dH[17]]
              }

              function Xx(...xx) {
                return xx[dH[12]] = dH[4], xx[dH[2]] & xx[dH[0]] ^ xx[dH[2]] & xx[dH[17]] ^ xx[dH[0]] & xx[dH[17]]
              }

              function Ix(...xx) {
                return xx[dH[12]] = dH[0], Dx(xx[dH[2]], dH[17]) ^ Dx(xx[dH[2]], dH[29]) ^ Dx(xx[dH[2]], 22)
              }

              function jx(...xx) {
                return xx[dH[12]] = dH[0], Dx(xx[dH[2]], dH[20]) ^ Dx(xx[dH[2]], 11) ^ Dx(xx[dH[2]], 25)
              }

              function Nx(...xx) {
                return xx[dH[12]] = dH[0], Dx(xx[dH[2]], dH[6]) ^ Dx(xx[dH[2]], dH[68]) ^ ox(xx[dH[2]], dH[4])
              }

              function Ax(xx) {
                return Dx(xx, dH[78]) ^ Dx(xx, dH[73]) ^ ox(xx, dH[72])
              }

              function fx(...Hx) {
                var Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, fx, ax;
                for (mH(Hx[dH[12]] = dH[17], Hx[dH[75]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), Hx[dH[1]] = new Array(dH[74])), mH(Hx[dH[2]][Hx[dH[0]] >> dH[31]] |= dH[67] << dH[71] - Hx[dH[0]] % dH[70], Hx[dH[2]][(Hx[dH[0]] + dH[74] >> dH[50] << dH[9]) + dH[40]] = Hx[dH[0]]), Dx = dH[2]; Dx < Hx[dH[2]].length; Dx += dH[53]) {
                  for (mH(Ox = Hx[dH[75]][dH[2]], rx = Hx[dH[75]][dH[0]], Kx = Hx[dH[75]][dH[17]], hx = Hx[dH[75]][dH[4]], cx = Hx[dH[75]][dH[9]], Jx = Hx[dH[75]][dH[31]], tx = Hx[dH[75]][dH[20]], Sx = Hx[dH[75]][dH[6]]), ox = dH[2]; ox < dH[74]; ox++) mH(Hx[dH[1]][ox] = ox < dH[53] ? Hx[dH[2]][ox + Dx] : Tx(Tx(Tx(Ax(Hx[dH[1]][ox - dH[17]]), Hx[dH[1]][ox - dH[6]]), Nx(Hx[dH[1]][ox - dH[40]])), Hx[dH[1]][ox - dH[53]]), fx = Tx(Tx(Tx(Tx(Sx, jx(cx)), ix(cx, Jx, tx)), xx[dH[17]][ox]), Hx[dH[1]][ox]), ax = Tx(Ix(Ox), Xx(Ox, rx, Kx)), Sx = tx, tx = Jx, Jx = cx, cx = Tx(hx, fx), hx = Kx, Kx = rx, rx = Ox, Ox = Tx(fx, ax));
                  mH(Hx[dH[75]][dH[2]] = Tx(Ox, Hx[dH[75]][dH[2]]), Hx[dH[75]][dH[0]] = Tx(rx, Hx[dH[75]][dH[0]]), Hx[dH[75]][dH[17]] = Tx(Kx, Hx[dH[75]][dH[17]]), Hx[dH[75]][dH[4]] = Tx(hx, Hx[dH[75]][dH[4]]), Hx[dH[75]][dH[9]] = Tx(cx, Hx[dH[75]][dH[9]]), Hx[dH[75]][dH[31]] = Tx(Jx, Hx[dH[75]][dH[31]]), Hx[dH[75]][dH[20]] = Tx(tx, Hx[dH[75]][dH[20]]), Hx[dH[75]][dH[6]] = Tx(Sx, Hx[dH[75]][dH[6]]))
                }
                return Hx[dH[75]]
              }

              function Tx(xx, Hx) {
                var Ox = (xx & dH[76]) + (Hx & dH[76]);
                return (xx >> dH[53]) + (Hx >> dH[53]) + (Ox >> dH[53]) << dH[53] | Ox & dH[76]
              }
              return mH(xx[dH[12]] = dH[2], xx[dH[18]] = dH[2], xx[dH[1]] = ""), xx[dH[17]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...xx) {
                  return xx[dH[12]] = dH[0], hx(function(...xx) {
                    return xx[dH[12]] = dH[0], Sx(fx(tx(xx[dH[2]]), xx[dH[2]].length * dH[10]))
                  }(Jx(xx[dH[2]])))
                },
                b64: Ox,
                any: rx,
                hex_hmac: function(...xx) {
                  return xx[dH[12]] = dH[17], hx(Kx(Jx(xx[dH[2]]), Jx(xx[dH[0]])))
                },
                b64_hmac: Ox,
                any_hmac: rx
              }
            }(), console.log(xx[dH[18]]))
          }
          Hx(dH[60]) + "0" in QH && Ox(), (0, ix[dH[33]])("4 ")
        }
        DH = dH[2]
      }
    }), jH = function(xx) {
      function Hx(...xx) {
        return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = function(...xx) {
          for (mH(xx[dH[12]] = dH[0], xx[dH[18]] = 'G*aunxyFQYb9!q{PpNstvEM:S|TzDdH;5+]CO2%1"B@o0.4RI>fl(i~jkJU=e)6KWwg8hA,3?V^[#cmXrL$/}`<_7&Z', xx[dH[17]] = "" + (xx[dH[2]] || ""), xx[dH[4]] = xx[dH[17]].length, xx[dH[66]] = [], xx[dH[31]] = dH[2], xx[dH[38]] = dH[2], xx[dH[77]] = -dH[0]), xx[dH[10]] = dH[2]; xx[dH[10]] < xx[dH[4]]; xx[dH[10]]++)
            if (xx[dH[50]] = xx[dH[18]].indexOf(xx[dH[17]][xx[dH[10]]]), xx[dH[50]] !== -dH[0])
              if (xx[dH[77]] < dH[2]) xx[dH[77]] = xx[dH[50]];
              else {
                mH(xx[dH[77]] += xx[dH[50]] * dH[26], xx[dH[31]] |= xx[dH[77]] << xx[dH[38]], xx[dH[38]] += (xx[dH[77]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                do {
                  mH(xx[dH[66]].push(xx[dH[31]] & dH[11]), xx[dH[31]] >>= dH[10], xx[dH[38]] -= dH[10])
                } while (xx[dH[38]] > dH[6]);
                xx[dH[77]] = -dH[0]
              } return xx[dH[77]] > -dH[0] && xx[dH[66]].push((xx[dH[31]] | xx[dH[77]] << xx[dH[38]]) & dH[11]), bH(xx[dH[66]])
        }(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
      }
      if (GH(113) + "8" in QH && function(...xx) {
          mH(xx[dH[12]] = dH[2], xx[-dH[78]] = function(...xx) {
            for (mH(xx[dH[12]] = dH[0], xx[-dH[81]] = dH[2], xx[dH[17]] = {}, xx[dH[4]] = dH[2], xx[dH[79]] = dH[2], xx[dH[31]] = dH[2], xx[-dH[80]] = xx[dH[2]].length), xx[dH[77]] = dH[2]; xx[dH[77]] < xx[-dH[80]]; xx[dH[77]]++) {
              for (mH(xx[dH[17]] = {}, xx[dH[4]] = dH[2], xx[dH[79]] = dH[0]), xx[dH[10]] = xx[dH[77]] + dH[0]; xx[dH[10]] < xx[-dH[80]]; xx[dH[10]]++) xx[dH[2]][xx[dH[77]]].x !== xx[dH[2]][xx[dH[10]]].x || xx[dH[2]][xx[dH[77]]].y !== xx[dH[2]][xx[dH[10]]].y ? (xx[dH[2]][xx[dH[77]]].y === xx[dH[2]][xx[dH[10]]].y ? xx[dH[31]] = Number.MAX_SAFE_INTEGER : xx[dH[31]] = (xx[dH[2]][xx[dH[77]]].x - xx[dH[2]][xx[dH[10]]].x) / (xx[dH[2]][xx[dH[77]]].y - xx[dH[2]][xx[dH[10]]].y), xx[dH[17]][xx[dH[31]]] || (xx[dH[17]][xx[dH[31]]] = dH[2]), mH(xx[dH[17]][xx[dH[31]]]++, xx[dH[4]] = Math.max(xx[dH[4]], xx[dH[17]][xx[dH[31]]]))) : xx[dH[79]]++;
              mH(xx[dH[4]] += xx[dH[79]], xx[-dH[81]] = Math.max(xx[-dH[81]], xx[dH[4]]))
            }
            return xx[-dH[81]]
          }, console.log(xx[-dH[78]]))
        }(), (arguments[Hx(114)] > dH[0] && arguments[dH[0]] !== dH[14] ? arguments[dH[0]] : dH[83]) && (0, Bx[dH[37]])(xx)) return;
      const Ox = window[Hx(115)];
      if (typeof Ox !== Hx(116) + "on" || xx instanceof Ox || (0, px.H)(xx)) {
        function rx(...xx) {
          for (mH(xx[dH[12]] = dH[0], xx[-dH[82]] = 'xlLaGgQseHBjdofYnw"%DRkE134t>I?vVO;#Tp*M}_{~$S):K=2A[JuyFP6h(<m!9/+8^qrU.i5|b`C]z@,X7&ZWN0c', xx[dH[17]] = "" + (xx[dH[2]] || ""), xx[dH[4]] = xx[dH[17]].length, xx[dH[9]] = [], xx[dH[31]] = dH[2], xx[dH[37]] = dH[2], xx[dH[77]] = -dH[0]), xx[dH[10]] = dH[2]; xx[dH[10]] < xx[dH[4]]; xx[dH[10]]++)
            if (xx[dH[32]] = xx[-dH[82]].indexOf(xx[dH[17]][xx[dH[10]]]), xx[dH[32]] !== -dH[0])
              if (xx[dH[77]] < dH[2]) xx[dH[77]] = xx[dH[32]];
              else {
                mH(xx[dH[77]] += xx[dH[32]] * dH[26], xx[dH[31]] |= xx[dH[77]] << xx[dH[37]], xx[dH[37]] += (xx[dH[77]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                do {
                  mH(xx[dH[9]].push(xx[dH[31]] & dH[11]), xx[dH[31]] >>= dH[10], xx[dH[37]] -= dH[10])
                } while (xx[dH[37]] > dH[6]);
                xx[dH[77]] = -dH[0]
              } return xx[dH[77]] > -dH[0] && xx[dH[9]].push((xx[dH[31]] | xx[dH[77]] << xx[dH[37]]) & dH[11]), bH(xx[dH[9]])
        }

        function Kx(...xx) {
          return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = rx(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
        }
        if (xx[Kx(dH[48]) + Kx(118)] === dH[83])(0, ix[dH[33]])("2 " + (0, Xx[dH[7]])(xx));
        else if (AH(xx) < dH[72]) {
          function hx(...xx) {
            for (mH(xx[dH[12]] = dH[0], xx[dH[0]] = 'N@p/Pzy5}gwn2h#I{siaoU,D=RK46*|<^E.uL7tl9!v?M&>JBSj+8~kmcdxfZFXTA1W(3GbqCHr%Q$0)YV]:e`_;["O', xx[dH[17]] = "" + (xx[dH[2]] || ""), xx[dH[84]] = xx[dH[17]].length, xx[-dH[52]] = [], xx[-dH[29]] = dH[2], xx[dH[37]] = dH[2], xx[dH[6]] = -dH[0]), xx[dH[3]] = dH[2]; xx[dH[3]] < xx[dH[84]]; xx[dH[3]]++)
              if (xx[dH[50]] = xx[dH[0]].indexOf(xx[dH[17]][xx[dH[3]]]), xx[dH[50]] !== -dH[0])
                if (xx[dH[6]] < dH[2]) xx[dH[6]] = xx[dH[50]];
                else {
                  mH(xx[dH[6]] += xx[dH[50]] * dH[26], xx[-dH[29]] |= xx[dH[6]] << xx[dH[37]], xx[dH[37]] += (xx[dH[6]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                  do {
                    mH(xx[-dH[52]].push(xx[-dH[29]] & dH[11]), xx[-dH[29]] >>= dH[10], xx[dH[37]] -= dH[10])
                  } while (xx[dH[37]] > dH[6]);
                  xx[dH[6]] = -dH[0]
                } return xx[dH[6]] > -dH[0] && xx[-dH[52]].push((xx[-dH[29]] | xx[dH[6]] << xx[dH[37]]) & dH[11]), bH(xx[-dH[52]])
          }

          function cx(...xx) {
            return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = hx(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
          }

          function Jx(...xx) {
            mH(xx[dH[12]] = dH[2], xx[dH[18]] = function(...Hx) {
              return mH(Hx[dH[12]] = dH[0], Hx[dH[0]] = []), (Hx[dH[2]] === dH[0] || Hx[dH[2]] >= dH[9]) && xx[-dH[85]](Hx[dH[0]], [], Hx[dH[2]], dH[2]), Hx[dH[0]]
            }, xx[-dH[85]] = function(...Hx) {
              for (Hx[dH[12]] = dH[9], Hx[dH[18]] = Hx[dH[4]]; Hx[dH[18]] < Hx[dH[17]]; Hx[dH[18]]++) {
                if (Hx[dH[0]].length !== Hx[dH[18]]) return;
                for (Hx[dH[1]] = dH[2]; Hx[dH[1]] < Hx[dH[17]]; Hx[dH[1]]++) xx[dH[87]](Hx[dH[0]], [Hx[dH[18]], Hx[dH[1]]]) && (mH(Hx[dH[0]].push([Hx[dH[18]], Hx[dH[1]]]), xx[-dH[85]](Hx[dH[2]], Hx[dH[0]], Hx[dH[17]], Hx[dH[18]] + dH[0])), Hx[dH[0]].length === Hx[dH[17]] && Hx[dH[2]].push(xx[-dH[86]](Hx[dH[0]])), Hx[dH[0]].pop())
              }
            }, xx[-dH[86]] = function(...xx) {
              for (mH(xx[dH[12]] = dH[0], xx[dH[18]] = [], xx[dH[1]] = xx[dH[2]].length), xx[dH[4]] = dH[2]; xx[dH[4]] < xx[dH[1]]; xx[dH[4]]++)
                for (xx[dH[18]][xx[dH[4]]] = "", xx[dH[16]] = dH[2]; xx[dH[16]] < xx[dH[1]]; xx[dH[16]]++) xx[dH[18]][xx[dH[4]]] += xx[dH[2]][xx[dH[4]]][dH[0]] === xx[dH[16]] ? "Q" : ".";
              return xx[dH[18]]
            }, xx[dH[87]] = function(...xx) {
              for (mH(xx[dH[12]] = dH[17], xx[dH[18]] = xx[dH[2]].length), xx[dH[4]] = dH[2]; xx[dH[4]] < xx[dH[18]]; xx[dH[4]]++) {
                if (xx[dH[2]][xx[dH[4]]][dH[2]] === xx[dH[0]][dH[2]] || xx[dH[2]][xx[dH[4]]][dH[0]] === xx[dH[0]][dH[0]]) return dH[83];
                if (Math.abs((xx[dH[2]][xx[dH[4]]][dH[2]] - xx[dH[0]][dH[2]]) / (xx[dH[2]][xx[dH[4]]][dH[0]] - xx[dH[0]][dH[0]])) === dH[0]) return dH[83]
              }
              return !0
            }, console.log(xx[dH[18]]))
          }
          cx(119) in QH && Jx(), (0, ix[dH[33]])("3 ")
        } else {
          function tx(...xx) {
            for (mH(xx[dH[12]] = dH[0], xx[dH[0]] = 'qy~8$+`/NZXPSO%RDL;}i|T7Kxw=bUrY>]EIQ1vz"f024)A!&<jF_5,3Bs{Mao#WpJ?hcVGCk*n^gmH.:6[du@tel(9', xx[dH[1]] = "" + (xx[dH[2]] || ""), xx[dH[33]] = xx[dH[1]].length, xx[dH[88]] = [], xx[dH[7]] = dH[2], xx[dH[37]] = dH[2], xx[dH[6]] = -dH[0]), xx[dH[10]] = dH[2]; xx[dH[10]] < xx[dH[33]]; xx[dH[10]]++)
              if (xx[dH[50]] = xx[dH[0]].indexOf(xx[dH[1]][xx[dH[10]]]), xx[dH[50]] !== -dH[0])
                if (xx[dH[6]] < dH[2]) xx[dH[6]] = xx[dH[50]];
                else {
                  mH(xx[dH[6]] += xx[dH[50]] * dH[26], xx[dH[7]] |= xx[dH[6]] << xx[dH[37]], xx[dH[37]] += (xx[dH[6]] & dH[27]) > dH[28] ? dH[29] : dH[30]);
                  do {
                    mH(xx[dH[88]].push(xx[dH[7]] & dH[11]), xx[dH[7]] >>= dH[10], xx[dH[37]] -= dH[10])
                  } while (xx[dH[37]] > dH[6]);
                  xx[dH[6]] = -dH[0]
                } return xx[dH[6]] > -dH[0] && xx[dH[88]].push((xx[dH[7]] | xx[dH[6]] << xx[dH[37]]) & dH[11]), bH(xx[dH[88]])
          }

          function Sx(...xx) {
            return xx[dH[12]] = dH[0], typeof fH[xx[dH[2]]] === dH[13] ? fH[xx[dH[2]]] = tx(TH[xx[dH[2]]]) : fH[xx[dH[2]]]
          }

          function Dx(...xx) {
            xx[dH[12]] = dH[2]
          }
          Sx(120) + "P" in QH && Dx(), NH()
        }
      } else(0, ix[dH[33]])("5 ")
    }, Nx.j.subscribe("customBindingsChanged", (() => {
      nH()
    }));
    let lH = !1,
      eH = !1;
    const pH = () => lH || eH && Qx.d.isInGame(),
      EH = xx => {
        pH() && xx.preventDefault()
      };
    Nx.j.subscribe("displaymodeFullscreenChange", (xx => {
      RH()
    })), Nx.j.subscribe("pointerLockUpdate", (xx => {
      lH = xx, RH(), UH()
    })), Nx.j.subscribe("freeCursorUpdate", (xx => {
      eH = xx, RH(), UH()
    }));
    const RH = () => {
        window.removeEventListener("wheel", EH), mx.isIframed && !(0, Jx.n)() && (lH || eH) && window.addEventListener("wheel", EH, {
          passive: !1
        })
      },
      UH = () => {
        window.removeEventListener("wheel", qH), (lH || eH) && window.addEventListener("wheel", qH, {
          passive: !1
        })
      },
      qH = xx => {
        !0 === xx.ctrlKey && pH() && xx.preventDefault()
      };

    function LH(xx) {
      Nx.j.ao("QTEMouseState", {
        isDown: xx
      })
    }

    function VH(xx) {
      var Hx, Ox, Kx, hx, cx, Jx, tx, Sx;
      const Dx = (0, Gx.f)();
      Dx.WOx = null !== (Hx = function(xx, Hx) {
        var Ox, rx;
        if (!iH) return null;
        const Kx = xx.bloxd;
        tH ??= Kx.getMetaInfo("Board").rootId;
        const hx = null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.zxx) && void 0 !== Ox ? Ox : null;
        if (!hx || Kx.getMetaInfo(hx).rootId !== tH) return null;
        const cx = null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.position) && void 0 !== rx ? rx : null;
        if (Kx.playerCanChangePos(xx.sL, cx[0], cx[1], cx[2])) return null;
        const Jx = (xx, Hx, Ox) => {
          const rx = Kx.blockDataOwner.getBlockData(xx, Hx, Ox),
            hx = null === rx || void 0 === rx ? void 0 : rx.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return sx.singleLineBoardActions.has(hx)
        };
        if (Jx(cx[0], cx[1], cx[2])) return null;
        let tx;
        xx.ROx && (tx = [...xx.ROx], xx.i5(tx, tx));
        const Sx = (tx ? xx.camera.e_ : 0) + Kx.getBlockReach(xx.sL);
        return xx.pickBlock(tx, xx.UOx, Sx, ((Hx, Ox, rx, hx) => 0 !== Hx && ("Board" !== Kx.getMetaInfo(Hx).rootName || Kx.playerCanChangePos(xx.sL, Ox, rx, hx) || Jx(Ox, rx, hx))))
      }(Dx, Dx.WOx)) && void 0 !== Hx ? Hx : Dx.WOx;
      const ix = null !== (Ox = null === (Kx = Dx.WOx) || void 0 === Kx ? void 0 : Kx.position) && void 0 !== Ox ? Ox : null,
        Xx = null !== (hx = Dx.UOx) && void 0 !== hx ? hx : Dx.camera.Z5(),
        jx = Gx.j.localPlayerPickActionHelper.getPickEntityResult(Xx),
        Ax = null !== (cx = Dx.WOx) && void 0 !== cx && cx.zxx ? (0, Ex.f)(Dx.WOx.zxx) : "Air",
        fx = xx === Ix.c.UpFirePrimary || xx === Ix.c.UpFireSecondary,
        Tx = fx ? "onPlayerClickUp" : "onPlayerClick",
        ax = fx ? xx === Ix.c.UpFireSecondary : xx === Ix.c.DownFireSecondary,
        Px = !fx && (0, rx.getWasDoubleClick)();
      Nx.j.ao("mouseState", {
        TJ: xx,
        isDown: !fx
      }), (0, rx.sendColyMessage)(ox.Jh, {
        TJ: xx,
        aJ: Px,
        Cc: ix,
        kc: jx
      }, !0), (0, Gx.b)().client.triggerGameCallback(Tx, Dx.sL, ax, null !== (Jx = null === ix || void 0 === ix ? void 0 : ix[0]) && void 0 !== Jx ? Jx : null, null !== (tx = null === ix || void 0 === ix ? void 0 : ix[1]) && void 0 !== tx ? tx : null, null !== (Sx = null === ix || void 0 === ix ? void 0 : ix[2]) && void 0 !== Sx ? Sx : null, Ax, jx)
    }
    window.addEventListener("keydown", (xx => {
      ["ArrowUp", "ArrowDown"].includes(xx.key) && xx.preventDefault()
    })), document.addEventListener("keydown", (xx => {
      (0, ex.b)(xx, (() => {
        const xx = (0, Gx.f)();
        return (0, lx.O)(xx) || !1 !== xx.rY.canCustomiseChar
      }))
    }))
  },
  41456: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      c: () => cx
    });
    var rx = Ox(40766);
    let Kx = !1;

    function hx() {
      return Kx
    }

    function cx(xx) {
      Kx = xx, xx ? rx.e.setMultiplierType("emoteWheel", 0) : rx.e.removeMultiplier("emoteWheel")
    }
  },
  41469: (xx, Hx, Ox) => {
    function rx(xx) {
      return Boolean(xx.rY.useInventory && xx.rY.useFullInventory && xx.kF.Frx(xx.sL))
    }
    Ox.d(Hx, {
      e: () => rx
    })
  },
  41368: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => hx,
      c: () => Kx
    });
    var rx = Ox(39487);

    function Kx(xx, Hx) {
      return {
        replayedClipName: xx,
        replayedClipAgeSeconds: Hx
      }
    }

    function hx(xx, Hx, Ox, Kx, hx) {
      const cx = function(xx) {
          if ("object" !== typeof xx || null === xx) return null;
          const {
            replayedClipName: Hx,
            replayedClipAgeSeconds: Ox
          } = xx;
          return "string" === typeof Hx && "number" === typeof Ox ? {
            Nh: Hx,
            Ah: Ox
          } : null
        }(Ox),
        Jx = null === cx ? Ox : null,
        {
          Nh: tx = null,
          Ah: Sx = 0
        } = null !== cx && void 0 !== cx ? cx : {};
      xx.animateEntity(Hx, rx.d.Custom, Jx, Kx, hx, tx, Sx)
    }
  },
  41461: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Dx
    });
    var rx = Ox(40715),
      Kx = Ox(409),
      hx = Ox(2650);

    function cx() {
      var xx, Hx, Ox, rx;
      const cx = (0, hx.f)(),
        Jx = null !== (xx = null === (Hx = cx.kF.zrx(cx.sL)) || void 0 === Hx ? void 0 : Hx.selectedItem) && void 0 !== xx ? xx : null,
        tx = Jx ? (0, hx.b)().getItemStat(cx.sL, Jx.name, "attackCooldownMs") : null,
        Sx = (0, Kx.ed)(tx, null === Jx || void 0 === Jx || null === (Ox = Jx.attributes.customAttributes) || void 0 === Ox || null === (rx = Ox.enchantments) || void 0 === rx ? void 0 : rx["Attack Speed"]);
      return Math.max(56, Math.ceil((Sx + 30) / 3))
    }
    class Jx {
      constructor(xx, Hx) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [xx], this.dueMs = xx, this.intervalMs = Hx
      }
      spacedBy(xx, Hx) {
        if (xx === this.intervalMs) return this;
        const Ox = this.tries[this.tries.length - 1],
          rx = new Jx(Ox, xx);
        return rx.dueMs = Math.max(Ox, Hx - xx), rx
      }
      nextDueMs() {
        const xx = this.tries[this.tries.length - 1];
        return Math.max(xx + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(xx, Hx) {
        this.tries.push(xx), this.tries.length > 3 && this.tries.shift(), this.dueMs = Hx
      }
    }
    var tx = Ox(41456),
      Sx = Ox(1499);
    class Dx {
      constructor() {
        this.timer = null, this.tries = new Jx(0, 0), this.check = () => {
          const xx = Date.now(),
            Hx = this.tries.spacedBy(cx(), xx),
            Ox = Hx.nextDueMs();
          if (xx < Ox) this.schedule();
          else {
            if (Hx.noteTry(xx, Ox), this.tries = Hx, (0, Sx.z)() && !(0, tx.b)()) {
              var Kx, Jx;
              (0, rx.h)();
              const xx = (0, hx.f)();
              null === (Kx = xx.kF.Lrx(xx.sL)) || void 0 === Kx || null === (Jx = Kx.jF) || void 0 === Jx || Jx.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var xx;
        null === (xx = Dx.running) || void 0 === xx || xx.stop(), Dx.running = this, this.tries = new Jx(Date.now(), cx()), this.schedule()
      }
      static stopRunning() {
        var xx;
        null === (xx = Dx.running) || void 0 === xx || xx.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, Dx.running === this && (Dx.running = null)
      }
      schedule() {
        const xx = Date.now(),
          Hx = this.tries.spacedBy(cx(), xx).nextDueMs() - xx;
        this.timer = setTimeout(this.check, Math.min(Hx, 100))
      }
    }
    Dx.running = null
  },
  41372: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Ix,
      c: () => Dx,
      e: () => Xx,
      g: () => ix,
      j: () => jx,
      l: () => ox
    });
    var rx = Ox(41377),
      Kx = Ox(39521),
      hx = Ox(2631),
      cx = Ox(2320),
      Jx = Ox(21),
      tx = Ox(2650);
    const Sx = new rx.d;

    function Dx() {
      return Sx
    }

    function ox() {
      Sx.clear()
    }

    function ix() {
      for (const xx of Sx.ids()) {
        const Hx = Sx.getName(xx);
        void 0 !== Hx && cx.d.delete(Hx)
      }
      ox(), Jx.j.ao("playerRosterChanged", Sx.ids())
    }

    function Xx(xx, Hx) {
      var Ox, rx;
      if (Sx.has(xx)) return Sx.getSetting(xx, Hx);
      const Kx = (0, tx.f)();
      return null === (Ox = Kx.OA[Kx.sL]) || void 0 === Ox || null === (rx = Ox[xx]) || void 0 === rx ? void 0 : rx[Hx]
    }

    function Ix(xx) {
      const {
        added: Hx,
        removed: Ox,
        settingChanges: rx
      } = Sx.apply(xx);
      for (const {
          playerId: Kx,
          name: hx
        }
        of Ox) void 0 === hx || Nx(Kx) || cx.d.delete(hx);
      for (const {
          playerId: hx,
          settings: cx
        }
        of rx)
        if (Nx(hx)) jx(hx, cx);
        else
          for (const xx in cx)(0, Kx.m)(hx, xx, cx[xx]);
      (Hx.length > 0 || Ox.length > 0) && Jx.j.ao("playerRosterChanged", Sx.ids())
    }

    function jx(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Sx.getSettings(xx);
      if (Hx) {
        (0, Kx.h)(xx);
        for (const Ox in Hx)(0, Kx.e)(xx, Ox, Hx[Ox])
      }
    }

    function Nx(xx) {
      return xx === (0, tx.f)().dL || (0, tx.b)().client.hasEntity(xx)
    }(0, hx.onGameReset)(ox)
  },
  40442: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ux,
      h: () => zx,
      l: () => Yx,
      o: () => Fx,
      q: () => dx
    });
    var rx = Ox(39424),
      Kx = Ox(40448),
      hx = Ox(422),
      cx = Ox.n(hx),
      Jx = Ox(4943);
    const tx = new rx.hj,
      Sx = new rx.hj,
      Dx = new rx.hj,
      ox = new rx.hj,
      ix = new rx.hj,
      Xx = [0, 0, 0],
      Ix = {
        x: 0,
        y: 0
      },
      jx = new rx.hj(1, 0, 0),
      Nx = new rx.hj(0, 1, 0),
      Ax = rx.Matrix.Identity(),
      fx = new rx.Matrix,
      Tx = new rx.Matrix,
      ax = new rx.hj,
      Px = new Kx.d(0, 0, 0, 0);

    function zx(xx, Hx) {
      var Ox, Kx;
      const hx = Wx(xx, Hx);
      if (hx) {
        const xx = hx.x,
          Hx = hx.y,
          Ox = xx - 50,
          rx = Hx - 50;
        return Math.abs(Ox) <= Jx.c && Math.abs(rx) <= (0, Jx.l)() ? {
          x: xx,
          y: Hx
        } : bx(Ox, rx)
      }
      Dx.BHx(Hx[0], Hx[1], Hx[2]),
        function(xx) {
          const Hx = xx.yo.QKx(),
            Ox = Hx ? rx.Matrix.FromArrayToRef(Hx.worldMatrix, 0, Tx) : xx.yo.qL().activeCamera.getWorldMatrix();
          rx.hj.TransformNormalToRef(jx, Ox, ox), ox.normalize(), rx.hj.TransformNormalToRef(Nx, Ox, ix), ix.normalize()
        }(xx);
      const cx = rx.hj.Dot(Dx, ox);
      let tx = -rx.hj.Dot(Dx, ix);
      Math.abs(cx) < .001 && Math.abs(tx) < .001 && (tx = -1);
      const Sx = null !== (Ox = null === (Kx = xx.yo.QKx()) || void 0 === Kx ? void 0 : Kx.projectionMatrix) && void 0 !== Ox ? Ox : xx.yo.qL().activeCamera.getProjectionMatrix().m;
      return bx(cx * Sx[0], tx * Sx[5])
    }

    function Wx(xx, Hx) {
      const Ox = xx.yo.qL(),
        Kx = Ox.rj(),
        hx = Kx.getRenderWidth(),
        cx = Kx.getRenderHeight();
      Px.width = hx, Px.height = cx;
      const Jx = xx.yo.QKx(),
        Dx = Jx ? ax.BHx(Jx.eye[0], Jx.eye[1], Jx.eye[2]) : xx.yo.camera.globalPosition;
      tx.BHx(Dx.x + 10 * Hx[0], Dx.y + 10 * Hx[1], Dx.z + 10 * Hx[2]);
      const ox = Jx ? rx.Matrix.FromArrayToRef(Jx.viewProjectionMatrix, 0, fx) : Ox.getTransformMatrix();
      return rx.hj.ProjectToRef(tx, Ax, ox, Px, Sx), Sx.z < 0 || Sx.z > 1 ? null : (Ix.x = Sx.x / hx * 100, Ix.y = Sx.y / cx * 100, Ix)
    }

    function Yx(xx, Hx) {
      return zx(xx, Gx(xx, Hx))
    }

    function Fx(xx, Hx) {
      const Ox = Wx(xx, Gx(xx, Hx));
      return Ox && {
        x: Ox.x,
        y: Ox.y
      }
    }

    function ux(xx) {
      var Hx, Ox;
      return 1 / (null !== (Hx = null === (Ox = xx.yo.QKx()) || void 0 === Ox ? void 0 : Ox.projectionMatrix[0]) && void 0 !== Hx ? Hx : xx.yo.qL().activeCamera.getProjectionMatrix().m[0])
    }

    function dx(xx, Hx, Ox) {
      const rx = xx.yo.QKx(),
        Kx = rx ? rx.worldMatrix : xx.yo.qL().activeCamera.getWorldMatrix().m,
        hx = xx.NX;
      for (let cx = 0; cx < 3; cx++) Hx[cx] = Kx[12 + cx] + hx[cx], Ox[cx] = Kx[8 + cx];
      cx().normalize(Ox, Ox)
    }

    function Gx(xx, Hx) {
      const Ox = xx.NX,
        rx = xx.yo.QKx(),
        Kx = rx ? ax.BHx(rx.eye[0], rx.eye[1], rx.eye[2]) : xx.yo.camera.globalPosition;
      return Xx[0] = Hx[0] - Ox[0] - Kx.x, Xx[1] = Hx[1] - Ox[1] - Kx.y, Xx[2] = Hx[2] - Ox[2] - Kx.z, cx().normalize(Xx, Xx), Xx
    }

    function bx(xx, Hx) {
      return (0, Jx.f)(xx, Hx, Jx.c, (0, Jx.l)())
    }
  },
  41355: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix
    });
    var rx = Ox(212),
      Kx = Ox(422),
      hx = Ox.n(Kx),
      cx = Ox(38770),
      Jx = Ox(38772),
      tx = Ox(2650);
    const Sx = rx.i.WA * rx.i.playerEyeToHeightRatio,
      Dx = 250,
      ox = 1.1,
      ix = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(xx, Hx) {
          this.entities.set(xx, Hx)
        }
        update(xx, Hx) {
          const Ox = this.entities.get(xx);
          this.entities.set(xx, Hx);
          const rx = this.playing.get(xx);
          rx && (Ox && Ox.soundName === Hx.soundName ? (rx.sound.setRelativeVolume(Hx.volume), rx.sound.rate(Hx.rate), rx.sound.setPannerAttr({
            refDistance: Hx.refDistance
          })) : this.stopEntity(xx))
        }
        remove(xx) {
          this.stopEntity(xx), this.entities.delete(xx)
        }
        xi(xx) {
          this.msSinceLastScan += xx, this.msSinceLastScan < Dx || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(xx) {
          const Hx = this.playing.get(xx);
          Hx && (Hx.sound.stop(), this.playing.delete(xx))
        }
        startEntity(xx, Hx, Ox) {
          const rx = (0, Jx.f)(Hx.soundName);
          if (!rx) return console.error(`AudioEntityManager: no sound found for "${Hx.soundName}", dropping audio entity ${xx}`), void this.remove(xx);
          const Kx = cx.b.play(rx, Hx.volume, Ox, Hx.maxHearDist, Hx.refDistance, !0);
          Kx.rate(Hx.rate), this.playing.set(xx, {
            sound: Kx,
            lastPos: hx().clone(Ox)
          })
        }
        scan() {
          const xx = (0, tx.f)();
          if (!xx) return;
          const Hx = xx.kF.fW(xx.sL);
          if (Hx)
            for (const [Ox, rx] of this.entities) {
              if (!xx.kF.pOx(Ox, "position")) continue;
              const Kx = xx.kF.fW(Ox),
                cx = hx().sqrDist(Hx, Kx),
                Jx = this.playing.get(Ox);
              if (Jx) {
                const xx = rx.maxHearDist * ox;
                cx > xx * xx ? this.stopEntity(Ox) : hx().equals(Kx, Jx.lastPos) || (Jx.sound.setPosition([Kx[0], Kx[1] + Sx, Kx[2]]), hx().copy(Jx.lastPos, Kx))
              } else cx <= rx.maxHearDist * rx.maxHearDist && this.startEntity(Ox, rx, Kx)
            }
        }
      }
  },
  41404: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Sx,
      h: () => tx
    });
    const rx = "Plugin|RankBenefits|Popup",
      Kx = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders"],
      hx = 32;

    function cx(xx) {
      if ("object" !== typeof xx || null === xx) return null;
      const {
        benefit: Hx,
        titleKey: Ox,
        textKey: rx,
        params: cx,
        lapsed: Jx,
        textKeyNoPurchase: tx,
        details: Sx,
        onlyWhereSold: Dx
      } = xx;
      if (ox = Hx, !Kx.includes(ox) || "string" !== typeof Ox || "string" !== typeof rx || "boolean" !== typeof Jx) return null;
      var ox;
      const ix = {};
      if ("object" === typeof cx && null !== cx)
        for (const [Kx, hx] of Object.entries(cx)) "string" !== typeof hx && "number" !== typeof hx || (ix[Kx] = hx);
      const Xx = Array.isArray(Sx) ? Sx.filter((xx => "string" === typeof xx)).slice(0, hx) : [];
      return {
        benefit: Hx,
        titleKey: Ox,
        textKey: rx,
        params: ix,
        lapsed: Jx,
        ..."string" === typeof tx ? {
          textKeyNoPurchase: tx
        } : {},
        ...Xx.length > 0 ? {
          details: Xx
        } : {},
        ...!0 === Dx ? {
          onlyWhereSold: Dx
        } : {}
      }
    }
    var Jx = Ox(21);

    function tx(xx) {
      return "refetchCode" === xx || "devDownloadJson" === xx || xx.startsWith("Plugin")
    }

    function Sx(xx, Hx) {
      if ("refetchCode" !== xx)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== xx)
          if (xx !== rx) Promise.all([Ox.e(123), Ox.e(124), Ox.e(119), Ox.e(121), Ox.e(256)]).then((() => Ox(55105))).then((Ox => {
            let {
              runClientGameMessage: rx
            } = Ox;
            rx(xx, Hx)
          })).catch((Hx => {
            console.error(`Game message ${xx} failed`, Hx)
          }));
          else {
            const rx = cx(Hx);
            if (null === rx) return;
            Promise.all([Ox.e(228), Ox.e(628)]).then((() => Ox(55100))).then((xx => {
              let {
                openRankBenefitPopup: Hx
              } = xx;
              Hx(rx)
            })).catch((Hx => {
              console.error(`Game message ${xx} failed`, Hx)
            }))
          }
      else Jx.j.ao("showPetUi", Hx);
      else Jx.j.ao("refetchCode")
    }
  },
  38617: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => tx
    });
    var rx = Ox(10444),
      Kx = Ox(38547),
      hx = Ox(38622);
    const cx = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Jx = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function tx(xx, Hx) {
      if (xx instanceof Kx.e) return {
        at: cx[Hx],
        code: 0
      };
      const Ox = (0, rx.i)(xx),
        tx = "number" === typeof Ox ? Ox : 0;
      return null !== (0, hx.e)(tx).name ? {
        at: "refused",
        code: tx
      } : {
        at: Jx[Hx],
        code: tx
      }
    }
  },
  10444: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx,
      j: () => Jx,
      m: () => Sx,
      p: () => tx
    });
    var rx = Ox(212),
      Kx = Ox(5712);

    function hx(xx) {
      return cx(xx) === rx.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function cx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }

    function Jx(xx) {
      var Hx;
      return null !== (Hx = Object.keys(Kx.d).find((Hx => Kx.d[Hx] === xx))) && void 0 !== Hx ? Hx : null
    }

    function tx(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41385: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Dx
    });
    var rx = Ox(1399),
      Kx = Ox(1622),
      hx = Ox(17),
      cx = Ox(1595),
      Jx = Ox(1602),
      tx = Ox(1844),
      Sx = Ox(38919);

    function Dx(xx) {
      let {
        EH: Hx,
        RH: Ox
      } = xx;
      const Dx = null !== Hx && void 0 !== Hx ? Hx : (0, Jx.c)().gameNameWithVariation;
      (0, rx.G)(Dx) && ((0, Sx.l)(), (0, cx.Y)((() => {
        console.log("Received matchmaking order from game server to game", Hx), (0, hx.j)("inGameReplay"), (0, tx.navigatePreserveSearch)((0, Kx.d)(Dx, null !== Ox && void 0 !== Ox ? Ox : void 0))
      }), "video_start"))
    }
  },
  41380: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Dx,
      d: () => tx,
      f: () => Sx,
      i: () => ox
    });
    var rx = Ox(2318),
      Kx = Ox(21),
      hx = Ox(1662),
      cx = Ox(1444);
    const Jx = new Map;

    function tx(xx, Hx) {
      Kx.j.ao("newUiRequest", {
        id: xx,
        clientParameters: Hx
      }, !0)
    }

    function Sx(xx) {
      Kx.j.ao("removeUiRequest", xx, !0);
      const Hx = Jx.get(xx);
      Hx && (Hx.tearDownNotification(), Jx.delete(xx))
    }

    function Dx() {
      Kx.j.ao("clearUiRequests");
      for (const xx of Jx.values()) xx.tearDownNotification();
      Jx.clear()
    }

    function ox(xx, Hx, Ox, Kx) {
      const tx = "string" === typeof Hx ? {
          translationKey: Hx
        } : Hx,
        Sx = hx.NotificationProvider.showPromptPopup({
          title: tx.translationKey,
          textOpts: {
            title: (0, cx.h)(tx.params, rx.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Ox,
          unlockPointerKey: "uiRequestPopup"
        });
      Jx.set(xx, Sx), Sx.getResult().then((Hx => {
        Jx.delete(xx), "notificationTornDown" !== Hx && Kx(Hx)
      }))
    }
  },
  38622: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      e: () => tx,
      i: () => cx,
      l: () => Kx
    });
    var rx = Ox(212);

    function Kx(xx) {
      const Hx = xx.endsWith(rx.n);
      return {
        text: (Hx ? xx.slice(0, -rx.n.length) : xx) || null,
        dropsCache: Hx
      }
    }
    const hx = "Either your internet isn't working or this is a bug.";

    function cx(xx, Hx) {
      const Ox = tx(xx);
      return null !== Ox.name && "" === rx.e[Ox.name].text && null !== Hx ? Hx : Ox.reason
    }
    const Jx = "You were removed from the game.";

    function tx(xx) {
      var Hx;
      let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Kx = null !== (Hx = Object.keys(rx.e).find((Hx => rx.e[Hx].code === xx))) && void 0 !== Hx ? Hx : null;
      if (null === Kx) return {
        code: xx,
        name: Kx,
        reason: null !== Ox && void 0 !== Ox ? Ox : `${hx}\nCode: ${xx}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: cx,
        canReconnect: tx = !1
      } = rx.e[Kx], Sx = xx === rx.e.outdatedVersion.code || xx === rx.e.loadRecaptchaError.code;
      return {
        code: xx,
        name: Kx,
        reason: "" !== cx ? cx : null !== Ox && void 0 !== Ox ? Ox : xx === rx.e.gameOrPluginKick.code ? Jx : `Code: ${xx}`,
        canReconnect: tx,
        automaticallyReconnect: xx === rx.e.customGameUpdated.code || xx === rx.e.duplicateLobbyNameError.code,
        requiresRefresh: Sx
      }
    }
  },
  41377: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor() {
        this.members = new Map
      }
      apply(xx) {
        const Hx = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const rx of xx.Br) {
          let xx = this.members.get(rx.Zr);
          if (xx || (xx = {
              name: null,
              settings: {}
            }, this.members.set(rx.Zr, xx), Hx.added.push(rx.Zr)), null !== rx.gr && (xx.name = rx.gr), null !== rx.Cr || rx.kr.length > 0) {
            const Ox = null === rx.Cr ? {} : JSON.parse(rx.Cr);
            Object.assign(xx.settings, Ox);
            for (const Hx of rx.kr) delete xx.settings[Hx], Ox[Hx] = void 0;
            Hx.settingChanges.push({
              playerId: rx.Zr,
              settings: Ox
            })
          }
        }
        for (const rx of xx.yr) {
          const xx = this.members.get(rx);
          var Ox;
          if (xx) this.members.delete(rx), Hx.removed.push({
            playerId: rx,
            name: null !== (Ox = xx.name) && void 0 !== Ox ? Ox : void 0
          })
        }
        return Hx
      }
      has(xx) {
        return this.members.has(xx)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(xx) {
        var Hx, Ox;
        return null !== (Hx = null === (Ox = this.members.get(xx)) || void 0 === Ox ? void 0 : Ox.name) && void 0 !== Hx ? Hx : void 0
      }
      getSettings(xx) {
        var Hx;
        return null === (Hx = this.members.get(xx)) || void 0 === Hx ? void 0 : Hx.settings
      }
      getSetting(xx, Hx) {
        var Ox;
        return null === (Ox = this.members.get(xx)) || void 0 === Ox ? void 0 : Ox.settings[Hx]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  41406: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => rx,
      e: () => Kx
    });
    const rx = ["description", "label"];

    function Kx(xx) {
      const Hx = xx.type;
      return {
        type: Hx,
        params: xx[Hx]
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);