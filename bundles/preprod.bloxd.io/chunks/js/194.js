export const id = 194;
export const ids = [194];
export const modules = {
  42789: (bb, Lb, Qb) => {
    function Yb(bb) {
      return !(!bb.lobbyLeaderboardInfo && !bb.lobbyManage)
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  42710: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(30),
      Vb = Qb(2454);

    function Hb(bb) {
      let {
        taskId: Lb,
        progress: Qb
      } = bb;
      const Yb = Vb.b.get("_tasks");
      null !== Yb && void 0 !== Yb && Yb[Lb] && Vb.b.apply({
        _tasks: {
          ...Yb,
          [Lb]: {
            ...Yb[Lb],
            progress: Qb
          }
        }
      })
    }
    Yb.i.subscribe("clientTaskProgress", (bb => {
      Hb(bb)
    }))
  },
  42655: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => VQ,
      d: () => QQ,
      h: () => YQ
    });
    var Yb = Qb(2943),
      Vb = Qb(725),
      Hb = Qb(901),
      Sb = Qb(753),
      rb = Qb(40),
      fb = Qb(2962),
      mb = Qb(3067),
      Ab = Qb(3038),
      Fb = Qb(424);
    const wb = new WeakMap;
    class Xb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          DXb: !0
        };
        this.callbacks = Lb, this.options = Qb, this.KSb = void 0, this.sessionId = void 0, this.hK = [], this.UXb = !1, this.lG = !1, this.nXb = void 0, this.zK = 0, this.O4 = 0, this.vXb = (bb, Lb) => {
          if (this.lG) return;
          const Qb = Number(bb);
          this.UXb ? this.RXb(Qb, Lb) : this.hK.push({
            id: Qb,
            payload: Lb
          })
        }, this.dispose = () => {
          this.lG || (this.lG = !0, wb.delete(this), this.hK.length = 0, this.nXb())
        }, this.KSb = bb, this.sessionId = bb.sessionId, wb.set(this, []), this.nXb = this.dXb()
      }
      bGb(bb) {
        this.nXb(), this.KSb = bb, this.sessionId = bb.sessionId, this.zK = 0, this.O4 = 0, this.nXb = this.dXb()
      }
      get lK() {
        return this.O4
      }
      dXb() {
        const bb = this.KSb.ck("*", this.vXb);
        return this.options.DXb && this.KSb.qJ(this.dispose), bb
      }
      RXb(bb, Lb) {
        try {
          (0, mb.Ac)(bb) && (Lb = (0, mb.d)(bb, Ab.VF.from(Lb)));
          const Qb = wb.get(this)[bb];
          if ("function" !== typeof Qb) {
            if (this.callbacks.LGb) return void this.callbacks.LGb(bb, Lb);
            throw new Error(`No onMessage handler registered for message id ${bb}`)
          }
          Qb(Lb)
        } catch (Qb) {
          this.callbacks.QGb(`Error in onMessage ${bb} with payload ${JSON.stringify(Lb)}`, Qb)
        } finally {
          this.zK++
        }
      }
      YGb() {
        for (const {
            id: bb,
            payload: Lb
          }
          of this.hK) {
          if (this.lG) break;
          this.RXb(bb, Lb)
        }
        this.hK.length = 0
      }
      nC() {
        return this.lG
      }
      VGb() {
        if (this.UXb || this.lG) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          ck: (bb, Lb) => {
            if (this.UXb || this.lG) throw new Error("Trying to call onMessage after registration finished");
            this.ck(bb, Lb)
          },
          finishRegistration: () => {
            if (this.lG) throw new Error("Cannot finish message registration after disposal");
            this.UXb = !0, this.YGb()
          }
        }
      }
      ck(bb, Lb) {
        var Qb, Yb;
        null === (Qb = (Yb = this.callbacks).HGb) || void 0 === Qb || Qb.call(Yb);
        const Vb = wb.get(this);
        for (; bb > Vb.length;) Vb[Vb.length] = null;
        Vb[bb] = Lb
      }
      send(bb, Lb) {
        this.SGb(), (0, Fb.w)(Lb) ? this.KSb.YM(bb, Lb) : this.KSb.send(bb, Lb)
      }
      SGb() {
        var bb, Lb;
        (this.O4++, 5 === Gb++) && (!1 !== (null === (bb = (Lb = this.callbacks).HGb) || void 0 === bb ? void 0 : bb.call(Lb)) && (Gb = 0))
      }
      yk() {
        this.dispose(), this.KSb.yk()
      }
      leave() {
        this.dispose(), this.KSb.leave()
      }
    }
    let Gb = 0;
    var Tb = Qb(2965);
    class kb extends Xb {
      constructor(bb) {
        super(bb, {
          HGb: () => ((0, rb.q)(!0) && (0, Yb.bK)(), !rb.o),
          QGb: (bb, Lb) => {
            var Qb;
            null === (Qb = (0, fb.i)()) || void 0 === Qb || Qb.NT(bb, Lb)
          }
        }, {
          DXb: !1
        }), (0, Tb.f)(bb)
      }
      WK(bb, Lb) {
        return !!(0, Tb.j)((0, Tb.b)(), this.KSb, bb, Lb) && (this.SGb(), !0)
      }
      bGb(bb) {
        this.rGb(), super.bGb(bb), (0, Tb.f)(bb)
      }
      yk() {
        super.yk(), this.rGb()
      }
      rGb() {
        this.KSb.vx.wF.oR = void 0
      }
    }
    var ib = Qb(30),
      ab = Qb(2454),
      lb = Qb(2169),
      Nb = Qb(39924),
      sb = Qb(42657),
      xb = Qb(41624),
      zb = Qb(41402),
      Pb = Qb(745),
      gb = Qb(41984);

    function Jb(bb, Lb, Qb) {
      const Yb = function(bb) {
          const Lb = new Int32Array(bb.length * gb.f);
          return bb.forEach(((bb, Qb) => {
            const Yb = Qb * gb.f;
            if (4 === bb.length) {
              const [Qb, Vb, Hb, Sb] = bb;
              Lb.set([Qb, Vb, Hb, Qb, Vb, Hb, Sb], Yb)
            } else {
              const [Qb, Vb, Hb, Sb, rb, fb, mb] = bb;
              Lb.set([Qb, Hb, rb, Vb, Sb, fb, mb], Yb)
            }
          })), Lb
        }(Qb),
        Vb = (Lb, Qb, Yb, Vb) => {
          bb.setBlockNoMulti(Lb, Qb, Yb, Vb, !0)
        };
      bb.client.gameRecorder.isCapturing() ? (0, gb.sb)(Yb, (0, gb.pb)(Yb), Vb) : bb.gw.IF.oq(Yb, {
        Ubb: Vb,
        isHookId: Lb => bb.blockChangeHasHooks(Lb),
        watched: () => function(bb, Lb, Qb) {
          const Yb = [],
            Vb = (bb, Lb, Qb) => {
              Yb.push(bb, Lb, Qb)
            },
            Hb = new Set;
          for (let Sb = 0; Sb < Qb.length; Sb += gb.f)
            for (let Lb = (0, Pb.W)(Qb[Sb]); Lb <= (0, Pb.W)(Qb[Sb + 3]); Lb++)
              for (let Yb = (0, Pb.W)(Qb[Sb + 1]); Yb <= (0, Pb.W)(Qb[Sb + 4]); Yb++)
                for (let rb = (0, Pb.W)(Qb[Sb + 2]); rb <= (0, Pb.W)(Qb[Sb + 5]); rb++) {
                  const Qb = `${Lb}|${Yb}|${rb}`;
                  Hb.has(Qb) || (Hb.add(Qb), bb.blockDataOwner.forEachDataCell(Lb, Yb, rb, Vb))
                }
          return Lb.forEachCell(Vb), Int32Array.from(Yb)
        }(bb, Lb, Yb)
      }), bb.gw.JVb()
    }

    function eb(bb) {
      bb.iSb = new Set, bb.NSb = new Set, bb.aSb = new Set, bb.sSb = new Set, bb.lSb = [], bb.xSb = [], bb.Obb = new Set, bb.tY = [], bb.hbb = []
    }
    class Kb {
      constructor(bb) {
        this.gw = bb
      }
      register(bb) {
        const Lb = this.gw,
          Qb = (0, fb.e)();
        bb.ck(mb.hb, (bb => {
          Lb.IF.iSb.add(bb), Lb.IF.NSb.delete(bb)
        })), bb.ck(mb.qb, (bb => {
          Lb.IF.NSb.add(bb), Lb.IF.iSb.delete(bb)
        })), bb.ck(mb.xe, (bb => {
          Lb.IF.NSb.delete(bb), Lb.IF.iSb.delete(bb)
        })), bb.ck(mb.ob, (bb => {
          Lb.IF.aSb.add(bb), Lb.IF.sSb.delete(bb)
        })), bb.ck(mb.vb, (bb => {
          Lb.IF.sSb.add(bb), Lb.IF.aSb.delete(bb)
        })), bb.ck(mb.Ce, (bb => {
          Lb.IF.sSb.delete(bb), Lb.IF.aSb.delete(bb)
        })), bb.ck(mb.kb, (bb => {
          (0, Fb.cb)(bb, Lb.IF.xSb), (0, Fb.cb)(bb, Lb.IF.lSb), Lb.IF.lSb.push(bb)
        })), bb.ck(mb.rb, (bb => {
          (0, Fb.cb)(bb, Lb.IF.lSb), (0, Fb.cb)(bb, Lb.IF.xSb), Lb.IF.xSb.push(bb)
        })), bb.ck(mb.ze, (bb => {
          (0, Fb.cb)(bb, Lb.IF.lSb), (0, Fb.cb)(bb, Lb.IF.xSb)
        })), bb.ck(mb.Zf, (bb => {
          let {
            Zb: Qb,
            nb: Yb
          } = bb;
          Yb ? Lb.IF.Obb.delete(Qb) : Lb.IF.Obb.add(Qb)
        })), bb.ck(mb.Xf, (bb => {
          let {
            tY: Yb,
            CY: Vb
          } = bb;
          Qb.updateWalkThroughRect(Lb.i_, Yb, Vb)
        })), (0, Yb.onGameResetOnce)((() => {
          eb(Lb.IF)
        })), bb.ck(mb.uc, (bb => {
          xb.c.applyServerUpdate(bb)
        })), bb.ck(mb.Bb, (bb => {
          Qb.applyServerBlocks((() => {
            ! function(bb, Lb) {
              for (const {
                  mL: Qb,
                  AL: Yb
                }
                of Lb) {
                const Lb = zb.e[Yb];
                if (Lb) {
                  const {
                    compX: Yb,
                    compY: Vb,
                    compZ: Hb,
                    mainMultiblock: Sb
                  } = Lb;
                  bb.Dk(Qb[0] - Yb, Qb[1] - Vb, Qb[2] - Hb, Sb)
                }
              }
              for (const {
                  mL: Qb,
                  AL: Yb,
                  FL: Vb
                }
                of Lb) bb.setBlockNoMulti(Qb[0], Qb[1], Qb[2], Yb, !0), bb.blockDataOwner.setBlockData(Qb[0], Qb[1], Qb[2], null === Vb ? void 0 : JSON.parse(Vb)), bb.blockAdded(Qb[0], Qb[1], Qb[2], Yb)
            }(Qb, bb)
          })), ib.i.YF("changeBlockFail", bb), ib.i.YF("blockChangeRefused"), Qb.client.triggerGameCallback("onChangeBlockFail", bb), ib.i.YF("EditBoard", {
            pos: null
          }), ib.i.YF("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const Vb = bb => {
          Qb.applyServerBlocks((() => {
            Jb(Qb, xb.c, bb)
          }))
        };
        bb.ck(mb.bc, Vb), bb.ck(mb.nc, Vb), bb.ck(mb.Rf, (bb => {
          let {
            gV: Lb,
            JV: Yb
          } = bb;
          if (Qb.GLb(Lb[0], Lb[1], Lb[2])) {
            const bb = (0, fb.e)().bJ(Lb[0], Lb[1], Lb[2]);
            (0, fb.e)().updateMailboxContents(Lb[0], Lb[1], Lb[2], bb, Yb)
          }
        })), bb.ck(mb.Ye, (bb => {
          let {
            pos: Lb,
            data: Yb
          } = bb;
          Qb.blockDataOwner.setBlockData(Lb[0], Lb[1], Lb[2], Yb), Qb.blockAdded(Lb[0], Lb[1], Lb[2], Qb.bJ(Lb[0], Lb[1], Lb[2]))
        }))
      }
    }
    var pb = Qb(40683),
      Mb = Qb(39775),
      ob = Qb(10920),
      jb = Qb(41654),
      Ib = Qb(41514),
      Eb = Qb(41669);
    class Ob {
      constructor(bb, Lb) {
        this.gw = bb, this.setUpQueuedEntity = Lb
      }
      register(bb) {
        const Lb = this.gw,
          Qb = (0, fb.e)();
        bb.ck(mb.gb, (bb => {
          let {
            jQ: Lb,
            IQ: Qb
          } = bb;
          this.setUpQueuedEntity(Lb), Lb = (0, Mb.e)(Lb), (0, fb.e)().client.gameRecorder.recordBulletShot(Lb, Qb), ib.i.YF(`bulletShot|${Lb}`, {
            bulletDirections: Qb
          })
        })), bb.ck(mb.xc, (bb => {
          let {
            MQ: Lb,
            oQ: Qb
          } = bb;
          ib.i.YF("damagedByOtherPlayer", {
            MQ: Lb,
            direction: Qb
          }, !0)
        })), bb.ck(mb.Sd, (bb => {
          ib.i.YF("playerKilled", bb, !0), (0, Mb.m)(bb.killerEId) && !(0, Mb.m)(bb.deadEId) && ib.i.YF("sessionReplayPlayerKill", {
            killstreak: bb.killstreak
          }), (0, fb.e)().client.gameRecorder.recordPlayerKilled(bb.deadEId, bb.killerEId, bb.withItem, bb.killstreak)
        })), bb.ck(mb.hc, (bb => {
          ib.i.YF("customKillfeed", bb, !0), (0, fb.e)().client.gameRecorder.recordCustomKillfeed(bb.killer, bb.victim, bb.withItem)
        })), bb.ck(mb.ce, (bb => {
          let {
            NV: Qb,
            sV: Yb
          } = bb;
          this.setUpQueuedEntity(Qb);
          const Vb = Lb.OE.UHb(Qb);
          null !== Vb && void 0 !== Vb && Vb.isGun() && Vb.reload(Date.now(), Yb)
        })), bb.ck(mb.Re, (bb => {
          let {
            wL: Qb,
            jb: Yb
          } = bb;
          const Vb = Yb ? (0, Eb.f)(Lb, Yb) : void 0;
          ib.i.YF("sendHitmarker", {
            wL: Qb,
            screenPos: Vb
          }, !0)
        })), bb.ck(mb.Zc, (bb => {
          let {
            pb: Yb,
            Mb: Vb,
            Ib: Hb,
            Eb: Sb,
            Ob: rb,
            Bb: fb,
            hb: mb
          } = bb;
          this.setUpQueuedEntity(Yb), Yb = (0, Mb.e)(Yb);
          const Ab = Lb.OE.CHb(Yb);
          if (Ab && (Ab.lastHurtTime = performance.now()), (0, jb.playRigHurt)(Lb, Yb, fb), ib.i.YF("lifeformHurt", {
              eId: Yb,
              hb: mb
            }), Vb) {
            const bb = (0, Eb.f)(Lb, Vb.jb);
            ib.i.YF("yourAttackHit", {
              wL: Sb,
              screenPos: bb,
              hitSelf: Yb === Lb.i_
            })
          }
          Yb === Lb.i_ && (Qb.shakePlayerCamera(Yb, rb / 40, 200), ib.i.YF("closeShopOnDamaged", null)), (0, ob.c)(Yb, Mb.m) && ib.i.YF("damagedByOtherPlayer", {
            MQ: null,
            direction: fb,
            Ob: rb
          }, !0);
          const Fb = Lb.OE.KJ(Yb);
          if (Fb && (Hb || Sb)) {
            const bb = [Fb[0], Fb[1] + 1, Fb[2]];
            Hb && (0, Ib.k)(Lb, Ib.A, bb, 15), Sb && (0, Ib.k)(Lb, Ib.o, bb, 10)
          }
        })), bb.ck(mb.Wc, (bb => {
          let {
            ZH: Qb,
            nH: Yb,
            vH: Vb
          } = bb;
          (0, pb.d)(Lb).setHealthFrac((0, Mb.e)(Qb), Vb), ib.i.YF("lifeformHealthChanged", {
            eId: (0, Mb.e)(Qb),
            nH: Yb,
            vH: Vb
          })
        })), bb.ck(mb.bb, (bb => {
          let {
            Nb: Qb,
            sb: Yb
          } = bb;
          (0, fb.e)().playerAttacked(Lb.i_, Qb, Yb)
        })), bb.ck(mb.Fb, (() => {
          const bb = Lb.OE.UHb(Lb.i_);
          null !== bb && void 0 !== bb && bb.isChargeable() && bb.finishCharging(!1, Date.now())
        })), bb.ck(mb.kc, (bb => {
          let {
            OL: Lb,
            BL: Qb,
            hL: Yb,
            WV: Vb,
            DV: Hb,
            ZV: Sb
          } = bb;
          Lb = (0, Mb.e)(Lb), (0, fb.e)().client.updateEffect(Lb, Qb, {
            displayName: Yb,
            icon: Vb,
            duration: Hb,
            level: Sb
          })
        })), bb.ck(mb.ge, (bb => {
          let {
            OL: Lb,
            BL: Qb
          } = bb;
          Lb = (0, Mb.e)(Lb), (0, fb.e)().client.removeEffect(Lb, Qb)
        })), bb.ck(mb.Nf, (bb => {
          ib.i.YF("ttbEffectMultiplier", bb)
        }))
      }
    }
    var Bb = Qb(42680),
      hb = Qb(40680),
      tb = Qb(3509),
      Cb = Qb(41683),
      qb = Qb(39758),
      ub = Qb(39763),
      cb = Qb(40602),
      yb = Qb(40718),
      Wb = Qb(41688),
      Db = Qb(42685);
    class Ub {
      constructor(bb, Lb) {
        this.gw = bb, this.setUpQueuedEntity = Lb
      }
      register(bb) {
        const Lb = this.gw,
          Qb = (0, fb.e)();
        bb.ck(mb.md, (bb => {
          let {
            eId: Qb,
            settings: Yb
          } = bb;
          (0, yb.d)(Qb);
          for (const Lb in Yb)(0, yb.b)(Qb, Lb, Yb[Lb]);
          if ("canSee" in Yb && Lb.OE.CVb(Qb, "hidingMeshManager")) {
            const bb = Lb.OE.getState(Qb, "hidingMeshManager");
            bb.canSee = (0, Wb.c)("canSee", Yb.canSee), bb._forceUpdate = !0
          }
        })), bb.ck(mb.S, (bb => {
          let {
            RY: Qb,
            dY: Yb,
            animationScript: Vb,
            bV: Hb,
            LV: Sb,
            QV: rb,
            YV: mb
          } = bb;
          Qb = (0, Mb.e)(Qb);
          const Ab = null === Vb && null !== rb ? (0, Bb.i)(rb, mb) : Vb;
          (0, fb.e)().client.gameRecorder.recordAnimateEntity(Qb, Yb, Ab, Hb, Sb), (0, pb.d)(Lb).animations.animateEntity(Qb, Yb, Vb, Hb, Sb, rb, mb), null !== Vb || Qb === Lb.i_ && Yb === hb.h.Emote && (0, fb.e)().client.cameraController.endTemporaryThirdPerson()
        })), bb.ck(mb.Pe, (bb => {
          (0, Db.c)(bb)
        })), bb.ck(mb.Od, (bb => {
          for (const Lb of bb)(0, Cb.A)(Lb);
          ib.i.YF("playerCosmeticsUpdated", bb, !0)
        })), bb.ck(mb.Z, (bb => {
          for (const Qb of bb)(0, cb.g)(Lb, Qb)
        })), bb.ck(mb.od, (bb => {
          (0, Ib.m)(Lb, (0, Fb.n)(bb))
        })), bb.ck(mb.sd, (bb => {
          tb.g[bb.RV] ? (0, Ib.m)(Lb, {
            ...tb.g[bb.RV],
            pos1: bb.pos1,
            pos2: bb.pos2
          }) : console.error(`Unknown preset id: ${bb.RV}`)
        })), bb.ck(mb.Kd, (bb => {
          var Lb, Qb;
          let {
            xb: Yb,
            zb: Vb,
            Pb: Hb,
            gb: Sb
          } = bb, {
            eb: rb,
            Kb: mb
          } = null !== Sb && void 0 !== Sb ? Sb : {};
          const {
            Jb: Ab
          } = null !== Sb && void 0 !== Sb ? Sb : {};
          rb = null !== (Lb = rb) && void 0 !== Lb ? Lb : void 0, mb = null !== (Qb = mb) && void 0 !== Qb ? Qb : void 0, "string" === typeof Ab && this.setUpQueuedEntity(Ab), (0, fb.e)().client.gameRecorder.recordPlaySound(Yb, Vb, Hb, Sb), qb.b.play((0, ub.e)(Yb), Vb, Ab, rb, mb).rate(Hb)
        })), bb.ck(mb.Tf, (bb => {
          for (const Lb in bb) {
            const Yb = bb[Lb];
            for (const bb in Yb) Qb.client.meshCreator.handleParticleSystemUpdate(Lb, bb, Yb[bb])
          }
        }))
      }
    }
    var Zb = Qb(41375),
      nb = Qb(41343);
    class vb {
      constructor(bb) {
        this.gw = bb
      }
      register(bb) {
        const Lb = this.gw,
          Qb = (0, fb.e)();

        function Yb() {
          return Lb.OE.gHb(Lb.i_)
        }
        bb.ck(mb.Mc, (bb => {
          let {
            cL: Qb,
            yL: Yb,
            WL: Vb,
            DL: Hb,
            UL: Sb,
            ZL: rb,
            nL: fb,
            vL: mb,
            RL: Ab
          } = bb;
          if (!Lb.OE.CVb(Qb, "itemState")) return void(0, Zb.i)(Lb, Qb, [Sb, rb, fb], Yb, {
            amount: Vb,
            attributes: JSON.parse(Hb),
            vL: mb,
            size: Ab
          });
          const Fb = Lb.OE.getState(Qb, "itemState");
          Fb.amount = Vb, Fb.vL = mb, Fb.creationTime = Date.now(), (0, nb.setServerPosition)(Lb.OE.getState(Qb, "smoothToServerPos"), Sb, rb, fb)
        })), bb.ck(mb.xb, (bb => {
          (0, pb.d)(Lb).setCantPickUp(bb, !0), Lb.OE.CVb(bb, "itemState") && (Lb.OE.getState(bb, "itemState").vL = !0)
        })), bb.ck(mb.we, (bb => {
          (0, pb.d)(Lb).setCantPickUp(bb, !1), Lb.OE.CVb(bb, "itemState") && (Lb.OE.getState(bb, "itemState").vL = !1)
        })), bb.ck(mb.Gd, (bb => {
          let {
            pickUpItems: Lb,
            pickUpAckSeq: Qb
          } = bb;
          for (const {
              name: Vb,
              amount: Hb,
              attributes: Sb
            }
            of Lb) Yb().pickUpItem({
            name: Vb,
            amount: Hb,
            typeObj: Zb.t[Vb],
            attributes: Sb
          });
          (0, fb.e)().client.inventoryPrediction.serverChangeApplied(Qb)
        })), bb.ck(mb.of, (bb => {
          let {
            index: Qb,
            name: Yb,
            amount: Vb,
            attributes: Hb,
            setSlotAckSeq: Sb
          } = bb;
          const rb = Lb.OE.JHb(Lb.i_);
          (Qb < rb.playerInventory.numSlots || rb.Ab || rb.inCreative) && rb.setItemSlot(Qb, Yb, Vb, Hb), (0, fb.e)().client.inventoryPrediction.serverChangeApplied(Sb)
        })), bb.ck(mb.Kc, (bb => {
          (0, fb.e)().client.inventoryPrediction.acknowledge(bb)
        })), bb.ck(mb.O, (bb => {
          let {
            yY: Lb,
            WY: Qb,
            DY: Yb,
            UY: Vb
          } = bb;
          (0, fb.e)().client.itemDropPrediction.onActionItemDrops(Lb, Qb, Yb, Vb)
        })), bb.ck(mb.Zb, (bb => {
          Yb().clearInventory(), (0, fb.e)().client.inventoryPrediction.serverChangeApplied(bb)
        })), bb.ck(mb.pf, (bb => {
          ib.i.YF("setSelectedInventorySlotI", bb, !0)
        })), bb.ck(mb.Pb, (bb => {
          let {
            Rb: Qb,
            bL: Yb,
            LL: Vb,
            QL: Hb,
            YL: Sb,
            VL: rb,
            HL: mb,
            rL: Ab
          } = bb;
          const Fb = Lb.OE.JHb(Lb.i_);
          if (rb) {
            const {
              mb: bb,
              Tb: Lb
            } = Ab;
            return (0, fb.e)().client.inventoryPrediction.nYb(Lb, (() => {
              Fb.chestRefreshed(Yb, Vb, Hb, mb, bb)
            })) && ib.i.YF("chestToggleFromServer", !1, !0), void ib.i.YF("chestRefreshedFromServer")
          }(Qb || Fb.Ab) && (Qb ? (Fb.chestOpened(Yb, Vb, Hb, Sb, mb), null !== Sb && (0, fb.e)().client.ironChestPasskeyCache.onChestOpened(Hb, Sb)) : Fb.chestClosed(), ib.i.YF("chestToggleFromServer", Qb, !0))
        })), bb.ck(mb.ic, (bb => {
          let {
            craftingRecipeItemName: Yb,
            recipesForItem: Vb
          } = bb;
          Yb ? Qb.craftingManager.editRecipesForPlayer(Lb.i_, Yb, Vb) : Qb.craftingManager.resetAllPlayerRecipes(Lb.i_), ib.i.YF("craftingRecipesEdited", {
            itemName: Yb,
            recipesForItem: Vb
          })
        })), bb.ck(mb.me, (bb => {
          let {
            eV: Lb,
            KV: Qb,
            pV: Vb
          } = bb;
          Yb().removeItemName(Lb, Qb), (0, fb.e)().client.inventoryPrediction.serverChangeApplied(Vb)
        })), bb.ck(mb.ie, (bb => {
          let {
            MV: Yb
          } = bb;
          Qb.craftingManager.removeRecipes(Lb.i_, Yb), ib.i.YF("craftingRecipesEdited", {
            itemName: Yb,
            recipesForItem: []
          })
        }))
      }
    }
    var Rb = Qb(8465),
      db = Qb(41194),
      bL = Qb(453),
      LL = Qb.n(bL),
      QL = Qb(6096),
      YL = Qb(41276),
      VL = Qb(41837),
      HL = Qb(41186);
    class SL {
      constructor(bb, Lb) {
        this.gw = bb, this.setUpQueuedEntity = Lb
      }
      register(bb) {
        const Lb = this.gw,
          Qb = (0, fb.e)();
        bb.ck(mb.Gf, (bb => {
          let {
            tL: Qb,
            CL: Vb,
            qL: Hb,
            uL: Sb
          } = bb;
          const rb = [Vb, Hb, Sb];
          Lb.OE.setPosition(Lb.i_, rb), (0, Yb.sendColyMessage)(mb.jh, {
            LF: Qb,
            QF: QL.f
          }), ib.i.YF("localPlayerTeleported", {
            pos: rb,
            isCorrection: !1
          })
        })), bb.ck(mb.yd, (bb => {
          let {
            kV: Lb,
            iV: Qb,
            aV: Yb,
            lV: Vb
          } = bb;
          this.setUpQueuedEntity(Lb);
          const Hb = [Qb, Yb, Vb];
          ib.i.YF(`otherPlayerTeleported|${Lb}`, {
            pos: Hb
          })
        })), bb.ck(mb.Wd, (bb => {
          let {
            PY: Qb,
            gY: Vb,
            JY: Hb,
            eY: Sb,
            KY: rb,
            pY: fb,
            MY: Ab,
            jY: Fb,
            oY: wb,
            OY: Xb
          } = bb;
          const Gb = [Vb, Hb, Sb];
          Lb.OE.setPosition(Lb.i_, Gb);
          const Tb = Lb.OE.YHb(Lb.i_),
            kb = Lb.OE.Cbb(Lb.i_);
          LL().set(kb.ebb, 0, 0, 0), LL().set(kb.Kbb, 0, 0, 0), LL().set(kb.Xk, rb, fb, Ab), kb.pbb(), Tb._flying = null !== Xb, Xb ? (Tb.flyAccel.BY = Xb.BY, Tb.flyAccel.hY = Xb.hY) : Tb.flyAccel.reset(), Fb && Tb.movementType === Rb.l.GLIDING && (Tb.IY = Fb.IY, LL().copy(Tb.EY, Fb.EY)), (0, Yb.sendColyMessage)(mb.jh, {
            LF: Qb,
            QF: QL.f
          }), ib.i.YF("localPlayerTeleported", {
            pos: Gb,
            isCorrection: !0
          })
        })), bb.ck(mb.rf, (bb => {
          let {
            vehicleEId: Lb,
            overrides: Qb
          } = bb;
          (0, fb.e)().applyRiddenVehicleSettingOverrides(Lb, Qb)
        })), bb.ck(mb.Uf, (bb => {
          let {
            jL: Qb,
            IL: Yb,
            EL: Vb
          } = bb;
          const Hb = Lb.OE.YHb(Lb.i_).physicsState.type === Rb.p.SLEEPING && Qb === Rb.p.DEFAULT;
          (0, fb.e)().updatePositionAndPhysics(Lb.i_, {
            type: Qb,
            tier: Yb
          }, !0, Vb), Hb && (0, fb.e)().updateHeldVehicleStatus(void 0, !0)
        })), bb.ck(mb.Eb, (bb => {
          let {
            nV: Qb,
            vV: Yb
          } = bb;
          Lb.OE.zHb(Lb.i_).setPose(Qb, Yb)
        })), bb.ck(mb._e, (bb => {
          const {
            fF: Qb,
            VSb: Yb
          } = (0, db.i)([bb[0], bb[1], bb[2]]);
          HL.c.setLookDirection(Lb, Qb, Yb), (0, YL.v)(Qb, Yb);
          const Vb = Lb.OE.zHb(Lb.i_);
          Vb && (Vb.heading = Qb)
        })), bb.ck(mb.$e, (bb => {
          Qb.client.cameraController.setCameraZoom(bb)
        })), bb.ck(mb.xf, (bb => {
          let {
            cV: Yb,
            yV: Vb
          } = bb;
          Qb.shakePlayerCamera(Lb.i_, Yb, Vb)
        })), bb.ck(mb.Oc, (bb => {
          Lb.OE.zHb(Lb.i_).jumpMultiplier.setMultiplierType("jumpEffectAmount", bb)
        })), (0, Yb.onGameResetOnce)((() => {
          Lb.OE.zHb(Lb.i_).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), bb.ck(mb.V, (bb => {
          Lb.OE.Cbb(Lb.i_).applyImpulse(bb)
        })), bb.ck(mb.uf, (bb => {
          const Qb = Lb.OE.Cbb(Lb.i_);
          LL().set(Qb.ebb, 0, 0, 0), LL().set(Qb.Kbb, 0, 0, 0), LL().copy(Qb.Xk, bb), Qb.pbb()
        })), (0, Yb.onGameResetOnce)((() => {
          (0, VL.setFloatingYValue)(Lb.OE.getState(Lb.i_, "physics"), Lb.OE.pLb(Lb.i_), null)
        })), bb.ck(mb.mc, (bb => {
          let {
            ZY: Qb,
            nY: Yb,
            vY: Vb
          } = bb;
          const Hb = (0, Mb.e)(Qb);
          if (Hb === Lb.i_) {
            const bb = Lb.OE.pLb(Lb.i_).position;
            Vb ??= Math.floor(bb[1]) - 1, (0, VL.setFloatingYValue)(Lb.OE.getState(Lb.i_, "physics"), Lb.OE.pLb(Lb.i_), Yb ? Vb : null)
          }(0, pb.d)(Lb).setFloating(Hb, Yb, Vb);
          const Sb = Lb.OE.getState(Hb, "floating");
          Sb && (Sb.isFloating = Yb, Sb.vY = Yb ? Vb : null)
        }))
      }
    }

    function rL(bb, Lb, Qb, Yb, Vb) {
      let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!bb.OE.PHb(bb.i_)) return console.log("Got resync inven but don't have inven component"), void Lb.acknowledge(Yb);
      Hb && console.error("Had to sync inven"), Lb.nYb(Yb, Vb) && Qb.YF("chestToggleFromServer", !1, !0), Qb.YF("syncedInvenFromServer")
    }
    var fL = Qb(42692),
      mL = Qb(11147),
      AL = Qb(42699),
      FL = Qb(2457);
    var wL = Qb(6072);

    function XL(bb) {
      const Lb = bb.IF;
      let Qb = 0,
        Vb = -1,
        Sb = -1 / 0,
        rb = null,
        fb = !0;
      const Ab = () => {
        if (++Qb % 10 !== 0) return;
        const Ab = (0, Yb.getLastReceivedPacketId)();
        if (Ab <= Vb) return;
        const [Fb, wb, Xb] = bb.OE.KJ(bb.i_), Gb = ! function(bb) {
          var Lb;
          let Qb = null === (Lb = bb.OE.fSb(bb.i_)) || void 0 === Lb ? void 0 : Lb.XG;
          if (void 0 === Qb) return !1;
          const Yb = new Set;
          for (; void 0 !== Qb && !Yb.has(Qb);) {
            var Vb;
            Yb.add(Qb);
            const Lb = bb.OE.getState(Qb, "smoothToServerPos"),
              Hb = Array.isArray(Lb) ? null : null === Lb || void 0 === Lb ? void 0 : Lb.serverPosition;
            if (Hb) {
              const Lb = bb.OE.KJ(Qb);
              if (Math.abs(Lb[0] - Hb[0]) > 10 || Math.abs(Lb[1] - Hb[1]) > 10 || Math.abs(Lb[2] - Hb[2]) > 10) return !0
            }
            Qb = null === (Vb = bb.OE.fSb(Qb)) || void 0 === Vb ? void 0 : Vb.XG
          }
          return !1
        }(bb) && function(bb, Lb, Qb, Yb) {
          const Vb = Hb.f.aF;
          for (let Hb = 0; Hb < bb.length; Hb++) {
            const Sb = bb[Hb];
            if (!(0, wL.h)(Lb, Qb, Yb, Sb[0] * Vb, Sb[1] * Vb, Sb[2] * Vb)) return !1
          }
          return !0
        }(Lb.ZT.mF, Fb, wb, Xb), Tb = null === rb || Math.abs(Fb - rb[0]) > 8 || Math.abs(wb - rb[1]) > 8 || Math.abs(Xb - rb[2]) > 8, kb = !fb || Tb || performance.now() - Sb >= 1e4;
        fb = Gb, Gb && kb && (Vb = Ab, Sb = performance.now(), rb = [Fb, wb, Xb], (0, Yb.sendColyMessage)(mb.Og, {
          AA: Ab
        }))
      };
      return bb.on("pF", Ab), () => {
        bb.off("pF", Ab)
      }
    }
    var GL = Qb(42701),
      TL = Qb(1889),
      kL = Qb(4819),
      iL = Qb(2279),
      aL = Qb(5003),
      lL = Qb(6799);
    class NL {
      constructor(bb, Lb, Qb) {
        this.gw = bb, this.gameNameWithVariation = Lb, this.connectionResume = Qb, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        lL.b.reset(), (0, fL.e)()
      }
      startChunkReports() {
        const bb = function(bb) {
            let Lb = null,
              Qb = -1 / 0,
              Vb = null;
            const Hb = () => {
                Vb = null;
                const Hb = Math.ceil(bb.aU[0]),
                  Sb = Math.ceil(bb.aU[1]);
                Lb && Lb[0] === Hb && Lb[1] === Sb || (Lb = [Hb, Sb], Qb = performance.now(), (0, Yb.sendColyMessage)(mb.Ng, {
                  yA: Hb,
                  WA: Sb
                }))
              },
              Sb = () => {
                null === Vb && (Vb = setTimeout(Hb, Math.max(0, Qb + 250 - performance.now())))
              };
            return Hb(), bb.on("addRemoveDistanceChanged", Sb), () => {
              bb.off("addRemoveDistanceChanged", Sb), null !== Vb && (clearTimeout(Vb), Vb = null)
            }
          }(this.gw.IF),
          Lb = XL(this.gw);
        this.stopChunkReports = () => {
          bb(), Lb()
        }
      }
      restartChunkStreaming() {
        (0, YL.l)(this.gw, (0, fb.e)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - GL.b)), this.startChunkReports()
      }
      register(bb) {
        const Lb = this.gw,
          Qb = (0, fb.e)();
        bb.ck(mb.jd, (bb => {
          ab.b.applyNewClientOptions(bb)
        })), bb.ck(mb.Jd, (bb => {
          kL.b.onReceiveColyseusPing(bb)
        })), bb.ck(mb.df, (bb => {
          let {
            key: Lb,
            value: Qb
          } = bb;
          (0, lb.setCookie)(this.gameNameWithVariation, Lb, Qb)
        })), bb.ck(mb.lf, (bb => {
          ib.i.YF("setDiscordReportKey", bb)
        })), (0, Yb.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), bb.ck(mb.Ec, (Vb => {
          const {
            hH: Hb,
            tH: Sb
          } = Vb;
          if ((0, Yb.setAdjustment)(Sb), this.connectionResume.onInitialInfo(Vb.CH, Vb.qH), Yb.offlineInputReplay.NK(Vb.uH), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Hb);
            try {
              null === Vb.cH && (0, fb.e)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), eb(Lb.IF), ab.b.apply({
                shopInfo: null,
                _shopVersion: FL.b
              });
              const Qb = Lb.OE.JHb(Lb.i_);
              Qb.Ab && (Qb.chestClosed(), ib.i.YF("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), ib.i.YF("initInfoReceived", bb)
            } finally {
              const bb = null === Vb.cH ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = bb, this.connectionResume.onResumeInitialInfo(Vb.cH, (() => {
                bb.endSeq = (0, fb.e)().client.inventoryPrediction.lastActionSeq
              })), null === bb && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Hb), ib.i.YF("sessionReplayJoinTicket", Vb.UH), iL.d.markAdmitted(), (0, YL.n)(Lb), ib.i.YF("loadingScreenState", "loadingPage:loadingWorld"), Lb.T_ = Hb, Lb.OE.CVb(Lb.i_, Lb.OE.names.entityName) && Lb.OE.Y5(Lb.i_, Lb.OE.names.entityName), (0, fb.e)().setEntityName(Lb.T_, (0, fb.e)().getRawEntityName(Lb.i_)), Lb.Wk[Lb.T_] = {}, Lb.OE.R_(Lb.i_, Lb.OE.names.entityName), ib.i.YF("initInfoReceived", bb), this.startChunkReports(), Qb.client.onServerConnectionFinalised()
        })), bb.ck(mb.Le, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const bb = this.replayResume;
            if (this.replayResume = null, !bb) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: Qb
            } = (0, fb.e)().client, {
              sync: Vb
            } = bb, Hb = new Set(Yb.offlineInputReplay.takeDroppedActions());
            if (Vb) {
              var Sb;
              const Yb = null !== (Sb = bb.endSeq) && void 0 !== Sb ? Sb : Qb.lastActionSeq;
              Qb.forget((bb => bb > Vb.Tb && bb <= Yb || Hb.has(bb))), rL(Lb, Qb, ib.i, Vb.Tb, Vb.load)
            } else Qb.dropPending(), Qb.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), bb.ck(mb.Df, (bb => {
          let {
            fb: Qb,
            Gb: Yb,
            Tb: Vb
          } = bb;
          const {
            inventoryPrediction: Hb
          } = (0, fb.e)().client, Sb = () => {
            Lb.OE.JHb(Lb.i_).loadFromString(Qb)
          };
          this.replayResume && (this.replayResume.sync = {
            Tb: Vb,
            load: Sb
          }), rL(Lb, Hb, ib.i, Vb, Sb, Yb)
        })), bb.ck(mb.$d, (bb => {
          let {
            type: Lb,
            location1: Qb,
            location2: Yb,
            location3: Vb,
            score: Hb
          } = bb;
          (0, aL.logProgressionEvent)({
            type: Lb,
            location1: Qb,
            location2: Yb,
            location3: Vb,
            score: Hb
          })
        })), bb.ck(mb.Ke, (bb => {
          let {
            type: Lb,
            resourceType: Qb,
            amount: Yb,
            category: Vb,
            itemName: Hb
          } = bb;
          (0, aL.logResourceEvent)({
            type: Lb,
            resourceType: Qb,
            amount: Yb,
            category: Vb,
            itemName: Hb
          })
        })), bb.ck(mb.Vc, (bb => {
          let {
            leaveEventType: Lb,
            category: Qb,
            subCategory: Yb,
            value: Vb
          } = bb;
          (0, aL.updateLeaveValue)({
            leaveEventType: Lb,
            category: Qb,
            subCategory: Yb,
            value: Vb
          })
        })), bb.ck(mb.fc, (bb => {
          let {
            cat1: Lb,
            cat2: Qb,
            cat3: Yb,
            value: Vb
          } = bb;
          (0, aL.logCustomAnalyticsEvent)({
            cat1: Lb,
            cat2: Qb,
            cat3: Yb,
            value: Vb
          })
        })), bb.ck(mb.Pc, (bb => {
          (0, fb.e)().client.leaveGameUnwanted({
            reason: (0, mL.e)(bb),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, TL.navigatePreserveSearch)("/")
        })), bb.ck(mb.Ve, (bb => {
          ib.i.YF("serverUpdating", Date.now() + bb, !0)
        })), bb.ck(mb.fd, AL.c), bb.ck(mb.$c, (bb => {
          console.error(`[logErrorToConsole]: ${bb}`)
        }))
      }
    }
    var sL = Qb(42710),
      xL = Qb(42714),
      zL = Qb(760),
      PL = Qb(40346),
      gL = Qb(3806),
      JL = Qb(5690);
    class eL {
      constructor(bb, Lb) {
        this.gw = bb, this.clientApi = Lb
      }
      register(bb) {
        const Lb = this.gw,
          Qb = (0, fb.e)();
        bb.ck(mb.Nb, (bb => {
          let {
            chatMsgId: Lb,
            worldCodeLineId: Qb,
            content: Yb,
            chatterEId: Vb,
            chatterObjectsToReplay: Hb
          } = bb;
          ib.i.YF("chat", {
            serverChatMsgId: Lb,
            worldCodeLineId: Qb,
            content: Yb,
            chatterEId: Vb,
            chatterObjectsToReplay: Hb
          }, !0)
        })), bb.ck(mb.Jb, (bb => {
          let {
            chatMsgId: Lb
          } = bb;
          ib.i.YF("chatRemoved", Lb, !0)
        })), bb.ck(mb.Kf, (bb => {
          ib.i.YF("TopRightHelper", bb, !0)
        })), bb.ck(mb.Ef, (bb => {
          (0, sL.d)(bb)
        })), bb.ck(mb.Rc, (bb => {
          let {
            category: Lb,
            timeframe: Qb,
            data: Yb
          } = bb;
          ib.i.YF("leaderboardResponse", {
            category: Lb,
            timeframe: Qb,
            data: Yb
          })
        })), bb.ck(mb.Bf, (() => {
          ib.i.YF("showShopTutorial", null, !0)
        })), bb.ck(mb.Xd, (bb => {
          ib.i.YF("progressBarUpdate", bb, !0)
        })), bb.ck(mb.Hc, (bb => {
          ib.i.YF("middleScreenBarInitiate", {
            duration: bb.xV,
            zV: bb.zV,
            horizBarRemOffset: bb.PV
          }, !0)
        })), bb.ck(mb.oe, (() => {
          ib.i.YF("middleScreenBarRemove", !0)
        })), bb.ck(mb.hf, (bb => {
          let {
            id: Lb,
            position: Qb,
            style: Yb,
            cb: Vb,
            Ub: Hb
          } = bb;
          ib.i.YF("setDirectionArrow", {
            id: Lb,
            position: Qb,
            style: Yb,
            text: (0, mb.A)(Vb),
            Ub: Hb
          }, !0)
        })), bb.ck(mb.Wb, (bb => {
          let {
            id: Lb
          } = bb;
          ib.i.YF("clearDirectionArrow", {
            id: Lb
          }, !0)
        })), bb.ck(mb.dc, (bb => {
          (0, JL.onCosmeticPackGranted)(bb)
        })), bb.ck(mb.td, (bb => {
          let {
            id: Lb,
            dL: Qb
          } = bb;
          const {
            type: Vb,
            params: Hb
          } = (0, xL.d)(Qb), Sb = {
            ...Hb
          };
          for (const Yb of xL.b) Yb in Sb && Sb[Yb] && (Sb[Yb] = (0, mb.A)(Sb[Yb]));
          lL.b.queueQTE(Lb, Vb, Sb).getResult().then((bb => {
            "boolean" === typeof bb && (0, Yb.sendColyMessage)(mb.Ri, {
              qteId: Lb,
              qteResponse: bb
            })
          }))
        })), bb.ck(mb.re, (bb => {
          lL.b.cancelQTE(bb)
        })), (0, Yb.onGameResetOnce)((() => {
          lL.b.reset()
        })), bb.ck(mb.vd, (bb => {
          let {
            id: Lb,
            clientParameters: Qb
          } = bb;
          (0, fL.f)(Lb, Qb)
        })), bb.ck(mb.ve, (bb => {
          (0, fL.h)(bb)
        })), bb.ck(mb.Of, (bb => {
          let {
            text: Lb,
            id: Qb,
            destructive: Vb
          } = bb;
          (0, fL.l)(Qb, Lb, Vb, (bb => {
            (0, Yb.sendColyMessage)(mb.lk, {
              vS: Qb,
              RS: bb,
              dS: 5
            })
          }))
        })), bb.ck(mb.Cd, (bb => {
          let {
            info: Lb
          } = bb;
          ib.i.YF("overShopInfo", Lb, !0)
        })), bb.ck(mb.sc, (bb => {
          let {
            OH: Qb,
            BH: Yb
          } = bb;
          this.clientApi.openShop(Lb.i_, Qb, Yb)
        })), bb.ck(mb.pc, (bb => {
          let {
            qY: Lb,
            uY: Qb,
            cY: Yb
          } = bb;
          ib.i.YF("flyingMiddleMessage", {
            content: (0, mb.A)(Lb),
            uY: Qb,
            cY: Yb
          }, !0)
        })), bb.ck(mb.ag, (bb => {
          const Lb = bb === zL.d ? null : {
            message: `Currently loaded as variation: ${bb}`,
            type: "Warning"
          };
          ib.i.YF("showPermanentBottomMessage", Lb, !0)
        })), bb.ck(mb.tc, (bb => {
          let {
            messageType: Lb,
            data: Yb
          } = bb;
          (0, PL.f)(Lb) ? (0, PL.e)(Lb, Yb) : ("freeCamPerms" === Lb && Qb.client.freeCameraController.setPerms(Yb.key, Yb.value), Qb.client.triggerGameCallback("onReceivedMessageFromServer", Lb, Yb))
        })), bb.ck(mb.ac, gL.j)
      }
    }
    class KL {
      constructor(bb, Lb, Qb, Yb) {
        this.gameNameWithVariation = bb, this.gw = Qb, this.connectionResume = Yb, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new sb.e(Lb, this.gw)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, Yb.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      bGb(bb) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new sb.e(bb, this.gw), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(bb, Lb) {
        const Qb = this.gw,
          Yb = bb => {
            this.stateReplicationHandler.setUpIfQueued(bb)
          };
        new NL(Qb, this.gameNameWithVariation, this.connectionResume).register(bb), new Kb(Qb).register(bb), new vb(Qb).register(bb), new Ob(Qb, Yb).register(bb), new Ub(Qb, Yb).register(bb), new eL(Qb, Lb).register(bb), new SL(Qb, Yb).register(bb)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var pL = Qb(42719),
      ML = Qb(42725),
      oL = Qb(1066),
      jL = Qb(2219);
    class IL {
      constructor(bb, Lb, Qb, Yb) {
        this.msgHandler = Qb, this.listener = Yb, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new pL.b({
          reconnect: bb,
          isLive: () => Yb.isLive(),
          onReconnected: bb => {
            this.resumeOnRoom(bb)
          },
          onGaveUp: (bb, Lb) => {
            Yb.onGaveUp(bb, Lb)
          },
          freeze: Lb,
          releaseSeat: Lb => {
            bb(Lb).then((bb => {
              bb.leave(!0)
            }), (bb => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", bb)
            }))
          }
        })
      }
      onInitialInfo(bb, Lb) {
        this.session.onInitialInfo(bb, Lb)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(bb, Lb) {
        if (this.session.onResuming(), null === bb) {
          try {
            (0, fb.e)().client.itemDropPrediction.reset()
          } catch (Qb) {
            console.error("Error dropping the item drop predictions on resuming", Qb)
          }
          return Yb.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, fb.e)().client.itemDropPrediction.onResumeReplayOffered(), Yb.offlineInputReplay.replayFrom(bb.WH, Lb)
      }
      onResumed(bb) {
        this.setSuspended(!1), (0, Yb.resendBeacons)();
        try {
          bb()
        } catch (Lb) {
          console.error("Error completing the resume", Lb)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(bb) {
        const Lb = (0, oL.onVisitSessionGameServerConnected)((() => bb.connection.isOpen));
        bb.qJ(Lb);
        const Qb = new ML.c((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(bb, "silent"), bb.leave(!1))
        }));
        bb.onStateChange((() => {
          Qb.heard()
        }));
        const Yb = Lb => {
          Lb.persisted || bb.leave(!0)
        };
        window.addEventListener("pagehide", Yb), bb.qJ(((Lb, Qb) => {
          if (bb === this.attachedRoom && this.listener.isLive()) return (0, Hb.g)(Lb) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Lb}, reconnecting`), this.listener.onDropped(Lb, Qb), void this.onConnectionDropped(bb, String(Lb))) : void this.listener.onRoomLeft(Lb, Qb)
        })), this.attachedRoom = bb, this.detachRoomListeners = () => {
          Lb(), Qb.dispose(), window.removeEventListener("pagehide", Yb)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(bb) {
        bb !== this.suspended && (this.suspended = bb, (0, Yb.setConnectionSuspended)(bb), (0, fb.e)().client.itemDropPrediction.setSuspended(bb))
      }
      detachRoom() {
        var bb;
        null === (bb = this.detachRoomListeners) || void 0 === bb || bb.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(bb, Lb) {
        (0, jL.reportClientError)("disconnect", "Left room", Lb), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), Yb.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(bb.reconnectionToken)
      }
      resumeOnRoom(bb) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), bb.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Db.n)(), Yb.offlineInputReplay.onConnectionReplaced(), this.msgHandler.bGb(bb), this.listener.onReconnected(bb), this.attachRoom(bb)
      }
    }
    var EL = Qb(3054),
      OL = Qb(3058),
      BL = Qb(1676),
      hL = Qb(1589),
      tL = Qb(6362),
      CL = Qb(5228),
      qL = Qb(1594),
      uL = Qb(41301),
      cL = Qb(42733),
      yL = Qb(11149),
      WL = Qb(42740),
      DL = Qb(1497),
      UL = Qb(8486),
      ZL = Qb(39502),
      nL = Qb(2159),
      vL = Qb(4826),
      RL = Qb(1682),
      dL = Qb(1868);

    function bQ(bb) {
      var Lb, Qb;
      if ("object" !== typeof bb || null === bb) return {
        errType: typeof bb
      };
      const Yb = bb;
      return {
        errType: null !== (Lb = null === (Qb = bb.constructor) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : "",
        errName: "string" === typeof Yb.name ? Yb.name : "",
        eventType: "string" === typeof Yb.type ? Yb.type : "",
        errStack: "string" === typeof Yb.stack ? Yb.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function LQ(bb) {
      if ("undefined" !== typeof ProgressEvent && bb instanceof ProgressEvent) return !0;
      if (!(bb instanceof Error)) return !1;
      const Lb = bb.code;
      return "ServerError" === bb.name && void 0 === Lb || "AbortError" === bb.name || "seat reservation expired." === bb.message || "early_leave" === bb.message
    }(0, Tb.k)((bb => {
      (0, jL.reportClientError)("wasm_net", bb)
    }));
    let QQ = !0;

    function YQ() {
      QQ = !1
    }
    class VQ {
      constructor(bb) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.gw = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = bb.gameNameWithVariation, this.lobbyName = bb.lobbyName, this.colyClient = bb.colyClient, this.userContext = bb.userContext
      }
      async connectToServer(bb, Lb, Qb) {
        ab.b.reset(), bb.Wk = {
          [bb.i_]: {}
        }, bb.T_ = void 0, (0, Db.n)(), (0, fb.e)().removeAllEntityNames(), (0, fb.e)().setEntityName(bb.i_, this.userContext.getPlayerName()), (0, BL.s)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, nL.g)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Sb = performance.now();
        Qb.aborted || (0, hL.V)("wasm_core_ready", Sb);
        const rb = (0, WL.d)(this.userContext, (() => {
          const {
            roomName: Yb,
            joinOptions: Vb
          } = (0, Nb.c)(this.userContext, this.gameNameWithVariation, this.lobbyName, Lb, (bb => CL.b.isUsingCustomGameTexturePack(bb)));
          return Vb.joinAdHold = this.joinAdHold, Vb.renderBackend = (0, vL.d)(bb.eF), (0, RL.n)((() => (0, vL.d)(bb.eF))), (0, cL.g)((() => this.colyClient.joinOrCreateUntil(Qb, Yb, Vb)), Qb)
        }));
        return ib.i.YF("loadingScreenState", "loadingPage:joiningLobby"), await rb.then((Lb => {
          if (this.joinedAt = performance.now(), (0, hL.V)("wasm_joined", this.joinedAt), this.gw = bb, this.joinAdHold) {
            const bb = (0, nL.s)((() => {
              Lb.send(Vb.f), (0, hL.J)(), iL.d.markJoinAdEnded()
            }));
            Lb.qJ(bb), (0, Yb.onGameResetOnce)(bb)
          }
          const Qb = new kb(Lb);
          this.connectionResume = new IL((bb => this.colyClient.reconnect(bb)), (Lb => {
            bb.rU(Lb)
          }), Qb, {
            isLive: () => (0, fb.e)().client.getMsgHandler() === Qb,
            onDropped: (bb, Lb) => {
              (0, OL.j)(bb) || this.logUnrecognisedConnectionLoss(bb, void 0, {
                site: "drop",
                closeReason: null !== Lb && void 0 !== Lb ? Lb : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (bb, Lb) => {
              this.onRoomLeft(bb, Lb)
            },
            onReconnected: bb => {
              this.incomingMsgInitialisor.bGb(bb), this.checkSendPath = (0, uL.f)(Qb, bb, Tb.l)
            },
            onGaveUp: (bb, Lb) => {
              this.onResumeGaveUp(bb, Lb)
            }
          }), this.connectionResume.attachRoom(Lb), (0, Yb.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Hb = Qb.send,
            Sb = Qb.ck,
            rb = Qb.KSb.send,
            mb = Qb.KSb.ck,
            Ab = Qb.RXb;
          this.checkSendPath = (0, uL.f)(Qb, Lb, Tb.l);
          const Fb = setInterval((() => {
            Hb === Qb.send && Sb === Qb.ck && rb === Qb.KSb.send && mb === Qb.KSb.ck && Ab === Qb.RXb || YQ(), this.checkSendPath()
          }), 1e4);
          return (0, Yb.onGameResetOnce)((() => {
            clearInterval(Fb)
          })), {
            success: !0,
            successDetails: Qb
          }
        })).catch((Lb => {
          if (Qb.aborted && Lb === (0, DL.e)(Qb)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Lb instanceof UL.f) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Lb.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, ZL.d)(Lb, Lb.leg)
            }
          };
          bb.NT(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Lb.code}\n`, Lb);
          const Yb = Lb.code;
          return Yb !== Hb.d.serverUpdating.code || (0, BL.l)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(Yb, Lb.message, {
                site: "join",
                sinceJoinStart: (0, OL.c)(performance.now() - Sb),
                ...bQ(Lb)
              }, LQ(Lb)),
              rematch: (0, cL.e)(Lb),
              gameRefused: (0, yL.e)(Lb),
              joinFailure: (0, ZL.d)(Lb, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Hb.d.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(bb, Lb, Qb) {
        ib.i.YF("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new KL(this.gameNameWithVariation, Lb.KSb, bb, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const Vb = Lb.VGb();
        this.incomingMsgInitialisor.setupOnMessageListeners(Vb, Qb), (0, Yb.onConnectionToServerReady)(Vb, Lb), this.joinAdHold && iL.d.markAdmissionAwaited(), Vb.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(bb, Lb) {
        (0, qL.sT)(new Error("Reconnect failed"), {
          ...(0, EL.t)(Lb),
          game: this.gameNameWithVariation
        }), (0, jL.reportClientError)("disconnect", "Reconnect failed", Lb.reason), (0, fb.e)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !bb,
          canPlayAgain: bb,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, TL.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, OL.c)(performance.now() - this.joinedAt)
      }
      onRoomLeft(bb, Lb) {
        var Qb;
        if (bb === Hb.d.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${bb}`), bb === Hb.d.serverUpdating.code && !(0, BL.l)()) return (0, jL.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, fb.e)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.gw.NT(`Kicked from server with code ${bb}`, new Error);
        const Yb = Object.keys(Hb.d).find((Lb => Hb.d[Lb].code === bb));
        (0, jL.reportClientError)("disconnect", "Left room", null !== Yb && void 0 !== Yb ? Yb : String(bb)), dL.c.leftGame(this.gameNameWithVariation, bb);
        const Vb = this.onConnectionToServerLost(bb, void 0, {
          site: "leave",
          closeReason: null !== Lb && void 0 !== Lb ? Lb : "",
          sinceJoined: this.sinceJoined()
        });
        (0, fb.e)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${Vb.reason}`,
          canReconnect: Vb.canReconnect,
          requiresRefresh: Vb.requiresRefresh,
          automaticallyReconnect: null !== (Qb = Vb.automaticallyReconnect) && void 0 !== Qb && Qb,
          leaveCode: bb
        }), (0, TL.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, tL.v)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, TL.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(bb, Lb, Qb) {
        var Yb;
        let Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (Yb = Lb) && void 0 !== Yb && Yb.endsWith(Hb.h) && (this.userContext.invalidateTrafficCode(), Lb = Lb.replace(Hb.h, "")), bb === Hb.d.outdatedVersion.code) return console.error("Outdated client with version ", Sb.e, ", refreshing page"), (0, lb.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (bb === Hb.d.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, lb.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Sb in Hb.d) {
          const {
            code: Qb,
            text: Yb,
            canReconnect: Vb
          } = Hb.d[Sb];
          if (Qb === bb) {
            console.log("matched known error", bb, "leaving game");
            return {
              reason: "" !== Yb ? Yb : Lb || `Code: ${bb}`,
              requiresRefresh: !1,
              canReconnect: Vb,
              automaticallyReconnect: (0, EL.q)(Qb)
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, OL.g)(bb) || Vb ? console.warn("Connection lost", bb, Lb) : this.logUnrecognisedConnectionLoss(bb, Lb, Qb), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${bb}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: Vb ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(bb, Lb, Qb) {
        (0, qL.sT)(new Error("Unrecognised connection loss"), {
          code: String(bb),
          cause: null !== Lb && void 0 !== Lb ? Lb : "",
          ...Qb,
          game: this.gameNameWithVariation,
          ...(0, OL.m)()
        })
      }
    }
  },
  42657: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => DQ,
      g: () => dQ
    });
    var Yb, Vb, Hb, Sb, rb, fb, mb, Ab, Fb, wb, Xb, Gb, Tb, kb, ib, ab, lb, Nb, sb, xb, zb, Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb, Db, Ub, Zb, nb, vb, Rb, db, bL, LL, QL, YL, VL, HL, SL, rL, fL, mL, AL, FL, wL, XL, GL, TL, kL, iL, aL, lL, NL, sL, xL, zL, PL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, CL, qL, uL, cL, yL, WL, DL, UL, ZL, nL, vL, RL = Qb(30),
      dL = Qb(40683),
      bQ = Qb(42673),
      LQ = Qb(42678),
      QQ = Qb(11399),
      YQ = Qb(740),
      VQ = Qb(734),
      HQ = Qb(39827);
    let SQ = (Yb = (0, QQ.type)("number"), Vb = (0, QQ.type)("number"), Hb = (0, QQ.type)("number"), Sb = (0, QQ.type)("number"), rb = (0, QQ.type)("number"), fb = (0, QQ.type)("number"), mb = (0, QQ.type)("string"), Ab = class extends QQ.Schema {
        constructor() {
          super(...arguments), (0, bQ.d)(this, "id", Fb, this), (0, bQ.d)(this, "amount", wb, this), (0, bQ.d)(this, "x", Xb, this), (0, bQ.d)(this, "y", Gb, this), (0, bQ.d)(this, "z", Tb, this), (0, bQ.d)(this, "size", kb, this), (0, bQ.d)(this, "attributes", ib, this)
        }
      }, Fb = (0, LQ.c)(Ab.prototype, "id", [Yb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), wb = (0, LQ.c)(Ab.prototype, "amount", [Vb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Xb = (0, LQ.c)(Ab.prototype, "x", [Hb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Gb = (0, LQ.c)(Ab.prototype, "y", [Sb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Tb = (0, LQ.c)(Ab.prototype, "z", [rb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), kb = (0, LQ.c)(Ab.prototype, "size", [fb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), ib = (0, LQ.c)(Ab.prototype, "attributes", [mb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), Ab),
      rQ = (ab = (0, QQ.type)("string"), lb = (0, QQ.type)("string"), Nb = class extends QQ.Schema {
        constructor() {
          super(...arguments), (0, bQ.d)(this, "itemName", sb, this), (0, bQ.d)(this, "enchantmentTier", xb, this)
        }
      }, sb = (0, LQ.c)(Nb.prototype, "itemName", [ab], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), xb = (0, LQ.c)(Nb.prototype, "enchantmentTier", [lb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Nb),
      fQ = (zb = (0, QQ.type)("string"), Pb = (0, QQ.type)("string"), gb = (0, QQ.type)("number"), Jb = (0, QQ.type)("number"), eb = (0, QQ.type)("number"), Kb = (0, QQ.type)("float32"), pb = (0, QQ.type)("float32"), Mb = (0, QQ.type)("float32"), ob = (0, QQ.type)("string"), jb = (0, QQ.type)(["number"]), Ib = (0, QQ.type)("boolean"), Eb = class extends QQ.Schema {
        constructor() {
          super(...arguments), (0, bQ.d)(this, "type", Ob, this), (0, bQ.d)(this, "name", Bb, this), (0, bQ.d)(this, "x", hb, this), (0, bQ.d)(this, "y", tb, this), (0, bQ.d)(this, "z", Cb, this), (0, bQ.d)(this, "xRotation", qb, this), (0, bQ.d)(this, "yRotation", ub, this), (0, bQ.d)(this, "zRotation", cb, this), (0, bQ.d)(this, "followingEId", yb, this), (0, bQ.d)(this, "followingOffset", Wb, this), (0, bQ.d)(this, "shouldMatchFollowingEntityRotation", Db, this)
        }
      }, Ob = (0, LQ.c)(Eb.prototype, "type", [zb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Bb = (0, LQ.c)(Eb.prototype, "name", [Pb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), hb = (0, LQ.c)(Eb.prototype, "x", [gb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), tb = (0, LQ.c)(Eb.prototype, "y", [Jb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Cb = (0, LQ.c)(Eb.prototype, "z", [eb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), qb = (0, LQ.c)(Eb.prototype, "xRotation", [Kb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ub = (0, LQ.c)(Eb.prototype, "yRotation", [pb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), cb = (0, LQ.c)(Eb.prototype, "zRotation", [Mb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), yb = (0, LQ.c)(Eb.prototype, "followingEId", [ob], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Wb = (0, LQ.c)(Eb.prototype, "followingOffset", [jb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new QQ.ArraySchema(0, 0, 0)
        }
      }), Db = (0, LQ.c)(Eb.prototype, "shouldMatchFollowingEntityRotation", [Ib], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Eb),
      mQ = (Ub = (0, QQ.type)("float32"), Zb = (0, QQ.type)("float32"), nb = (0, QQ.type)("boolean"), vb = (0, QQ.type)("boolean"), Rb = (0, QQ.type)("float32"), db = (0, QQ.type)("boolean"), bL = (0, QQ.type)("string"), LL = (0, QQ.type)("string"), QL = (0, QQ.type)("string"), YL = (0, QQ.type)("string"), VL = (0, QQ.type)(["number"]), HL = (0, QQ.type)("number"), SL = (0, QQ.type)({
        map: rQ
      }), rL = class extends fQ {
        constructor() {
          super(...arguments), (0, bQ.d)(this, "scale", fL, this), (0, bQ.d)(this, "speed", mL, this), (0, bQ.d)(this, "jumping", AL, this), (0, bQ.d)(this, "crouching", FL, this), (0, bQ.d)(this, "cameraPitch", wL, this), (0, bQ.d)(this, "armSwinging", XL, this), (0, bQ.d)(this, "heldItemName", GL, this), (0, bQ.d)(this, "heldItemEnchantmentTier", TL, this), (0, bQ.d)(this, "pose", kL, this), (0, bQ.d)(this, "ridingVehicleEId", iL, this), (0, bQ.d)(this, "meshOffset", aL, this), (0, bQ.d)(this, "baseRenderHeading", lL, this), (0, bQ.d)(this, "armour", NL, this)
        }
      }, fL = (0, LQ.c)(rL.prototype, "scale", [Ub], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), mL = (0, LQ.c)(rL.prototype, "speed", [Zb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), AL = (0, LQ.c)(rL.prototype, "jumping", [nb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), FL = (0, LQ.c)(rL.prototype, "crouching", [vb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), wL = (0, LQ.c)(rL.prototype, "cameraPitch", [Rb], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), XL = (0, LQ.c)(rL.prototype, "armSwinging", [db], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), GL = (0, LQ.c)(rL.prototype, "heldItemName", [bL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), TL = (0, LQ.c)(rL.prototype, "heldItemEnchantmentTier", [LL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), kL = (0, LQ.c)(rL.prototype, "pose", [QL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), iL = (0, LQ.c)(rL.prototype, "ridingVehicleEId", [YL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), aL = (0, LQ.c)(rL.prototype, "meshOffset", [VL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new QQ.ArraySchema(0, 0, 0)
        }
      }), lL = (0, LQ.c)(rL.prototype, "baseRenderHeading", [HL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), NL = (0, LQ.c)(rL.prototype, "armour", [SL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new QQ.MapSchema
        }
      }), rL),
      AQ = (sL = (0, QQ.type)("string"), xL = (0, QQ.type)("string"), zL = (0, QQ.type)("string"), PL = (0, QQ.type)("uint8"), gL = class extends mQ {
        constructor() {
          super(...arguments), (0, bQ.d)(this, "variation", JL, this), (0, bQ.d)(this, "ownerDbId", eL, this), (0, bQ.d)(this, "metaInfo", KL, this), (0, bQ.d)(this, "aiState", pL, this)
        }
      }, JL = (0, LQ.c)(gL.prototype, "variation", [sL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), eL = (0, LQ.c)(gL.prototype, "ownerDbId", [xL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), KL = (0, LQ.c)(gL.prototype, "metaInfo", [zL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), pL = (0, LQ.c)(gL.prototype, "aiState", [PL], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), gL);
    ML = (0, QQ.type)("string"), oL = (0, QQ.type)("string"), jL = (0, QQ.type)("string"), IL = (0, QQ.type)("string"), EL = class extends fQ {
      constructor() {
        super(...arguments), (0, bQ.d)(this, "meshKind", OL, this), (0, bQ.d)(this, "meshOpts", BL, this), (0, bQ.d)(this, "pose", hL, this), (0, bQ.d)(this, "leaderboardTop", tL, this)
      }
    }, OL = (0, LQ.c)(EL.prototype, "meshKind", [ML], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), BL = (0, LQ.c)(EL.prototype, "meshOpts", [oL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), hL = (0, LQ.c)(EL.prototype, "pose", [jL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), tL = (0, LQ.c)(EL.prototype, "leaderboardTop", [IL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function FQ(bb) {
      return Object.keys(QQ.Metadata.getFields(bb))
    }
    const wQ = FQ(AQ);
    for (const bY of YQ.r)
      if (!wQ.includes(bY)) throw new Error(`Mob Schema is missing a networked property: "${bY}"`);
    const XQ = FQ((CL = (0, QQ.type)("string"), qL = (0, QQ.type)("float32"), uL = (0, QQ.type)("float32"), cL = (0, QQ.type)("float32"), yL = (0, QQ.type)("float32"), WL = class extends fQ {
      constructor() {
        super(...arguments), (0, bQ.d)(this, "soundName", DL, this), (0, bQ.d)(this, "volume", UL, this), (0, bQ.d)(this, "refDistance", ZL, this), (0, bQ.d)(this, "maxHearDist", nL, this), (0, bQ.d)(this, "rate", vL, this)
      }
    }, DL = (0, LQ.c)(WL.prototype, "soundName", [CL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), UL = (0, LQ.c)(WL.prototype, "volume", [qL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), ZL = (0, LQ.c)(WL.prototype, "refDistance", [uL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return HQ.h
      }
    }), nL = (0, LQ.c)(WL.prototype, "maxHearDist", [cL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return HQ.c
      }
    }), vL = (0, LQ.c)(WL.prototype, "rate", [yL], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), WL));
    for (const bY of VQ.h)
      if (!XQ.includes(bY)) throw new Error(`AudioEntity Schema is missing a replicated property: "${bY}"`);
    var GQ = Qb(42017),
      TQ = Qb(773),
      kQ = Qb(745),
      iQ = Qb(41798),
      aQ = Qb(3524),
      lQ = Qb(445),
      NQ = Qb(40741),
      sQ = Qb(41683),
      xQ = Qb(2891),
      zQ = Qb(40718),
      PQ = Qb(42058),
      gQ = Qb(41169),
      JQ = Qb(453),
      eQ = Qb.n(JQ),
      KQ = Qb(41536),
      pQ = Qb(40609),
      MQ = Qb(41656),
      oQ = Qb(41702);
    class jQ {
      constructor(bb, Lb) {
        this.bloxd = bb, this.eId = Lb, this.gw = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.lG = !1, this.gw = bb.gw
      }
      initClient(bb) {
        var Lb, Qb, Yb;
        this.colyseusEntity = bb, this.meshKind = bb.meshKind, this.meshOpts = bb.meshOpts, this.leaderboardTop = bb.leaderboardTop, this.gw.OE.add([bb.x, bb.y, bb.z], 1, 1, null, null, !1, !1, this.eId), this.gw.OE.R_(this.eId, "smoothToServerPos");
        const Vb = "Person" === this.meshKind;
        this.gw.OE.R_(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...Vb ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: Vb ? [{
            nodeName: "HeadMesh",
            softTolerance: PQ.p,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = RL.i.subscribe(`otherEntitySettings|${this.eId}|canSee`, (bb => {
          this.updateHidingMeshMgr()
        }));
        const Hb = () => {
          const bb = this.gw.OE.iHb(this.eId);
          if (!bb) return;
          const Lb = (0, gQ.i)(this.eId);
          if ("number" === typeof bb.p_) {
            var Qb, Yb, Vb, Hb;
            const Sb = null === (Qb = (0, xQ.k)("head", null === (Vb = this.getSpec()) || void 0 === Vb || null === (Hb = Vb.opts.textures) || void 0 === Hb ? void 0 : Hb.head)) || void 0 === Qb || null === (Yb = Qb.personModel) || void 0 === Yb ? void 0 : Yb.fullBody;
            return this.gw.eF.e_.setPickable(bb.p_, Lb && !Sb), void(0, pQ.updatePersonAttachmentPickability)(this.gw, this.eId, Lb)
          }
          const Sb = bb.mesh;
          if (Sb)
            for (const rb of [Sb, ...Sb.getChildMeshes(!1)]) "CT" in rb && !rb.name.startsWith("Cape|") && (rb.CT = Lb)
        };
        this.canAttackSub = RL.i.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Hb), this.interactableSub = RL.i.subscribe(`otherEntitySettings|${this.eId}|interactable`, Hb), this.overlayColourSub = RL.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (bb => {
          this.updateOverlayColour(bb)
        })), this.opacitySub = RL.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (bb => {
          this.updateOpacity(bb)
        })), this.zIndexSub = RL.i.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (bb => {
          this.updateZIndex(bb)
        }));
        const Sb = this.gw.Wk[this.gw.i_][this.eId];
        this.updateOverlayColour(null !== (Lb = null === Sb || void 0 === Sb ? void 0 : Sb.overlayColour) && void 0 !== Lb ? Lb : null), this.updateOpacity(null !== (Qb = null === Sb || void 0 === Sb ? void 0 : Sb.opacity) && void 0 !== Qb ? Qb : 1), this.updateZIndex(null !== (Yb = null === Sb || void 0 === Sb ? void 0 : Sb.zIndex) && void 0 !== Yb ? Yb : 0), this.multilineTextBoxSub = (0, zQ.s)(this.gw, this.eId)
      }
      onChangeClient(bb, Lb) {
        if ("xRotation" === bb || "yRotation" === bb || "zRotation" === bb)(0, zQ.u)(this.gw, this.eId, bb, Lb);
        else if ("pose" === bb) {
          const bb = this.gw.OE.zHb(this.eId);
          bb && (bb.pose = Lb || "standing")
        } else "meshKind" === bb || "meshOpts" === bb ? (this[bb] = Lb, this.queueMeshRebuild()) : "name" === bb && "" !== Lb ? this.updateHidingMeshMgr() : "leaderboardTop" === bb && (this.leaderboardTop = Lb, RL.i.YF(`leaderboardTop|${this.eId}`, Lb))
      }
      disposeClient() {
        this.lG = !0, this.gw.OE.deleteEntity(this.eId), RL.i.unsubscribe(this.canSeeSub), RL.i.unsubscribe(this.canAttackSub), RL.i.unsubscribe(this.interactableSub), RL.i.unsubscribe(this.overlayColourSub), RL.i.unsubscribe(this.opacitySub), RL.i.unsubscribe(this.zIndexSub), RL.i.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var bb, Lb;
        return {
          canSee: null !== (bb = null === (Lb = this.gw.Wk[this.gw.i_][this.eId]) || void 0 === Lb ? void 0 : Lb.canSee) && void 0 !== bb && bb,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var bb, Lb, Qb;
        const {
          gw: Yb
        } = this, {
          OE: Vb
        } = Yb, Hb = this.getCurrentHidingMeshMgrState();
        if ((0, lQ.de)(this.previousHidingMeshManagerState, Hb)) return;
        if (this.previousHidingMeshManagerState = Hb, Vb.Y5(this.eId, "hidingMeshManager"), null === (bb = Yb.Wk[Yb.i_][this.eId]) || void 0 === bb || !bb.canSee) return;
        const Sb = this.getSpec();
        if (!Sb) return;
        const {
          type: rb,
          opts: fb
        } = Sb;
        "Person" === rb && (fb.textures = (0, xQ.w)(fb.textures)), fb.eId = this.eId, Vb.R_(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var bb, Lb, Qb;
            "Leaderboard" === rb && (fb.leaderboardTop = this.leaderboardTop);
            const Hb = this.bloxd.client.meshCreator.getEntityMesh(rb, fb, (bb => {
              var Lb, Qb;
              if ("number" === typeof bb) {
                var Vb, Hb, Sb;
                const Lb = Yb.eF.e_;
                Lb.setEntityId(bb, this.eId);
                const Qb = "Person" === rb && (null === (Vb = (0, xQ.k)("head", null === (Sb = fb.textures) || void 0 === Sb ? void 0 : Sb.head)) || void 0 === Vb || null === (Hb = Vb.personModel) || void 0 === Hb ? void 0 : Hb.fullBody);
                return void Lb.setPickable(bb, (0, gQ.i)(this.eId) && !Qb)
              }
              const mb = bb;
              for (const rb of [mb, ...mb.getChildMeshes(!1)]) void 0 === rb.CT || rb.name.startsWith("Cape|") || (rb.CT = (0, gQ.i)(this.eId), rb.metadata ??= new Yb.eF.qT, rb.metadata.eId = this.eId);
              this.updateOpacity(null !== (Lb = null === (Qb = Yb.Wk[Yb.i_][this.eId]) || void 0 === Qb ? void 0 : Qb.opacity) && void 0 !== Lb ? Lb : 1)
            }));
            if (!Hb) return;
            const {
              p_: Sb,
              mesh: mb,
              meshOffset: Ab,
              nameYOffset: Fb,
              modelLoaded: wb
            } = Hb;
            null === wb || void 0 === wb || wb.then((() => {
              var bb;
              (null === (bb = Vb.iHb(this.eId)) || void 0 === bb ? void 0 : bb.mesh) === mb && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const Xb = null === Sb ? null : Yb.eF.e_.RSb(Sb, 0);
            if (Vb.R_(this.eId, Vb.names.mesh, {
                p_: Sb,
                ESb: Xb,
                mesh: mb,
                eFb: !1,
                KFb: "Leaderboard" !== rb,
                offset: Ab.slice(),
                JFb: "ParticleEmitter" === rb && fb.followTargetMeshOffset ? bb => {
                  var Lb;
                  eQ().copy(bb, Ab);
                  const Qb = null === (Lb = Vb.fSb(this.eId)) || void 0 === Lb ? void 0 : Lb.XG,
                    Yb = void 0 === Qb ? null : Vb.zHb(Qb);
                  if (Yb) {
                    var Hb, Sb;
                    const Lb = this.bloxd.getEntityHeading(null !== (Hb = Yb.ridingVehicleEId) && void 0 !== Hb ? Hb : Qb, !0),
                      Vb = Math.sin(Lb),
                      rb = Math.cos(Lb);
                    bb[0] += Yb.meshOffset[0] * rb + Yb.meshOffset[2] * Vb, bb[1] += Yb.meshOffset[1], bb[2] += Yb.meshOffset[2] * rb - Yb.meshOffset[0] * Vb;
                    const fb = null !== (Sb = Yb.ridingVehicleEId) && void 0 !== Sb ? Sb : null;
                    null !== fb && (0, oQ.d)(this.gw, fb, bb)
                  }
                } : null
              }), "Person" === rb) {
              var Gb, Tb, kb, ib;
              Vb.R_(this.eId, Vb.names.meshAttachments, {
                personFullBody: null !== (Gb = null === (Tb = (0, xQ.k)("head", null === (ib = fb.textures) || void 0 === ib ? void 0 : ib.head)) || void 0 === Tb || null === (kb = Tb.personModel) || void 0 === kb ? void 0 : kb.fullBody) && void 0 !== Gb && Gb
              });
              for (const bb of TQ.x) {
                var ab, lb, Nb;
                const Lb = null === (ab = fb.textures) || void 0 === ab ? void 0 : ab[bb];
                Lb && null !== (lb = (0, xQ.k)(bb, Lb)) && void 0 !== lb && null !== (Nb = lb.attachments) && void 0 !== Nb && Nb.length && sQ.b.Player.meshApi.updatePlayerCosmetic(this.eId, Sb, bb, Lb)
              }
              Vb.R_(this.eId, Vb.names.moveState), Vb.R_(this.eId, "updateWalkingState", {
                p_: Sb,
                ESb: Xb,
                walkingLegSwingDuration: PQ.v
              }), Vb.R_(this.eId, "humanoidMesh", {
                p_: Sb,
                ESb: Xb,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), Vb.R_(this.eId, "animator", {
                p_: Sb,
                ESb: Xb,
                modelLifeformType: "Player"
              }), MQ.h.hasAnimation("Person") && Vb.R_(this.eId, "rigAnimation", {
                target: "Person",
                p_: Sb
              }), Vb.zHb(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === rb && null !== Sb) {
              Vb.R_(this.eId, "animator", {
                p_: Sb,
                ESb: Xb,
                modelLifeformType: null
              });
              const bb = (0, iQ.v)(fb.blockName);
              null !== bb && Vb.R_(this.eId, "rigAnimation", {
                target: bb,
                p_: Sb
              })
            }
            Vb.vFb(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Fb
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === fb.autoRotate && (Vb.Y5(this.eId, "meshRotation"), Vb.R_(this.eId, "autoRotate"));
            const {
              lineToEId: sb
            } = fb;
            (0, kQ.I)(sb) || Vb.R_(this.eId, "lineToEntity", {
              lineToEId: sb
            });
            const xb = Yb.Wk[Yb.i_][this.eId];
            this.updateOverlayColour(null !== (bb = null === xb || void 0 === xb ? void 0 : xb.overlayColour) && void 0 !== bb ? bb : null), this.updateOpacity(null !== (Lb = null === xb || void 0 === xb ? void 0 : xb.opacity) && void 0 !== Lb ? Lb : 1), this.updateZIndex(null !== (Qb = null === xb || void 0 === xb ? void 0 : xb.zIndex) && void 0 !== Qb ? Qb : 0)
          },
          removeMeshComponent: () => {
            "Person" !== rb && "BloxdBlock" !== rb || Vb.Y5(this.eId, "rigAnimation"), Vb.Y5(this.eId, Vb.names.mesh), Vb.CVb(this.eId, Vb.names.meshAttachments) && Vb.Y5(this.eId, Vb.names.meshAttachments), Vb.Y5(this.eId, "entityName"), Vb.Y5(this.eId, "autoRotate"), Vb.Y5(this.eId, "lineToEntity"), "Person" === rb ? (Vb.Y5(this.eId, Vb.names.moveState), Vb.Y5(this.eId, "updateWalkingState"), Vb.Y5(this.eId, "humanoidMesh"), Vb.Y5(this.eId, "animator")) : "BloxdBlock" === rb && Vb.Y5(this.eId, "animator")
          },
          hideDist: null !== (Lb = fb.hideDist) && void 0 !== Lb ? Lb : 80,
          movingHideDist: null !== (Qb = fb.hideDist) && void 0 !== Qb ? Qb : 120,
          displayOutsideLoadedChunk: fb.hideDist > 100,
          immediatelyUpdate: !0,
          TA: "BloxdBlock" === rb ? fb.blockName : rb
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.lG || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, aQ.i)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(bb) {
        var Lb, Qb;
        if ("Person" !== this.meshKind) return;
        let Yb = new NQ.c(0, 0, 0, 0);
        if (null !== bb) {
          const Lb = (0, lQ.U)(bb);
          Yb = new NQ.c(Lb[0] / 255, Lb[1] / 255, Lb[2] / 255, .5)
        }
        const Vb = null !== (Lb = null === (Qb = this.gw.OE.iHb(this.eId)) || void 0 === Qb ? void 0 : Qb.p_) && void 0 !== Lb ? Lb : null;
        null !== Vb && sQ.b.Player.meshApi.updateMeshOverlayColour(Vb, Yb)
      }
      updateZIndex(bb) {
        var Lb;
        if ("Person" !== this.meshKind) return;
        const Qb = null === (Lb = this.gw.OE.iHb(this.eId)) || void 0 === Lb ? void 0 : Lb.p_;
        "number" === typeof Qb && this.gw.eF.e_.setRenderingGroupId(Qb, bb)
      }
      updateOpacity(bb) {
        const Lb = this.gw.OE.iHb(this.eId);
        Lb && ("number" !== typeof Lb.p_ ? Lb.mesh && "ParticleEmitter" !== this.meshKind && (0, KQ.f)(Lb.mesh, bb) : sQ.b.Player.meshApi.updateMeshOpacity(Lb.p_, bb))
      }
    }
    var IQ = Qb(42664);
    class EQ {
      constructor(bb, Lb) {
        this.eId = Lb, this.gw = void 0, this.schema = void 0, this.gw = bb.gw
      }
      initClient(bb) {
        this.schema = bb, this.gw.OE.add([bb.x, bb.y, bb.z], .1, .1, null, null, !1, !1, this.eId), this.gw.OE.R_(this.eId, "smoothToServerPos"), IQ.c.add(this.eId, this.copyOpts())
      }
      onChangeClient(bb) {
        VQ.h.includes(bb) && IQ.c.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        IQ.c.remove(this.eId), this.gw.OE.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: bb,
          volume: Lb,
          refDistance: Qb,
          maxHearDist: Yb,
          rate: Vb
        } = this.schema;
        return {
          soundName: bb,
          volume: Lb,
          refDistance: Qb,
          maxHearDist: Yb,
          rate: Vb
        }
      }
    }
    var OQ = Qb(2943),
      BQ = Qb(39775),
      hQ = Qb(8465),
      tQ = Qb(41375),
      CQ = Qb(2962),
      qQ = Qb(41743),
      uQ = Qb(11358),
      cQ = Qb(42065),
      yQ = Qb(41343),
      WQ = Qb(2219);
    class DQ {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.KSb = bb, this.gw = Lb, this.setupBudgetMs = Qb, this.now = Yb, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.lG = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.PJ = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const bb of this.promotedSetups) {
            this.promotedSetups.delete(bb);
            const Lb = this.queuedSetups.get(bb);
            Lb && (this.queuedSetups.delete(bb), this.timedSetup(Lb, bb))
          }
        }, this.createStateCallbacks = (0, uQ.getStateCallbacks)(bb), this.roomStateCallbacks = this.createStateCallbacks(bb.state), this.roomState = bb.state, this.setupBudgetLeftMs = Qb, this.lastRefillMs = Yb()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.KSb.onStateChange(this.setUpPromoted), this.gw.on("beforeInputs", this.onFrame), this.gw.on("pF", this.PJ)
      }
      setUpQueuedEntities(bb) {
        var Lb;
        if ((null === (Lb = (0, CQ.e)().client.getMsgHandler()) || void 0 === Lb ? void 0 : Lb.KSb) !== this.KSb) return this.gw.off("beforeInputs", this.onFrame), this.gw.off("pF", this.PJ), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (bb && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (eQ().copy(UQ, this.gw.OE.KJ(this.gw.i_)); this.setupBudgetLeftMs > 0;) {
            const bb = this.nearestQueued(UQ);
            if (null === bb) return;
            this.setUpIfQueued(bb), this.setUpPromoted()
          }
      }
      nearestQueued(bb) {
        let Lb = null,
          Qb = 1 / 0;
        return this.queuedSetups.forEach(((Yb, Vb) => {
          const Hb = function(bb, Lb) {
            return (Lb.x - bb[0]) ** 2 + (Lb.y - bb[1]) ** 2 + (Lb.z - bb[2]) ** 2
          }(bb, Yb);
          (null === Lb || Hb < Qb) && (Lb = Vb, Qb = Hb)
        })), Lb
      }
      setUpOrQueue(bb, Lb) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(bb, Lb) ? this.timedSetup(bb, Lb) : this.queuedSetups.set(Lb, bb)
      }
      mustSetUpNow(bb, Lb) {
        const Qb = this.gw.T_;
        if (Lb === Qb) return !0;
        const Yb = this.roomState.entities.get(Qb);
        return !(!Yb || Yb.ridingVehicleEId !== Lb && Yb.followingEId !== Lb) || (ZQ(bb.type) === GQ.b || (0, CQ.e)().getFollowingEntities(Lb).length > 0)
      }
      setUpIfQueued(bb) {
        const Lb = this.queuedSetups.get(bb);
        Lb && (this.queuedSetups.delete(bb), this.timedSetup(Lb, bb))
      }
      promoteIfQueued(bb) {
        null !== bb && this.queuedSetups.has(bb) && this.promotedSetups.add(bb)
      }
      timedSetup(bb, Lb) {
        const Qb = this.now();
        this.setupEntity(bb, Lb), this.setupBudgetLeftMs -= this.now() - Qb
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.pE(((bb, Lb) => {
          this.gw.T_ ? this.setUpOrQueue(bb, Lb) : this.deferEntitySetupUntilInitInfo(bb, Lb)
        })), this.roomStateCallbacks.entities.uZ(((bb, Lb) => {
          const Qb = this.deferredSetups.get(Lb);
          Qb && (RL.i.unsubscribe(Qb), this.deferredSetups.delete(Lb)), this.queuedSetups.delete(Lb), this.detach(Lb), (0, CQ.e)().client.disposeEntity(Lb)
        }))
      }
      deferEntitySetupUntilInitInfo(bb, Lb) {
        const Qb = RL.i.oN("initInfoReceived", (() => {
          this.deferredSetups.delete(Lb), this.setUpOrQueue(bb, Lb)
        }));
        this.deferredSetups.set(Lb, Qb), (0, OQ.onGameResetOnce)((() => {
          this.deferredSetups.get(Lb) === Qb && (RL.i.unsubscribe(Qb), this.deferredSetups.delete(Lb)), (0, CQ.e)().updatePositionAndPhysics(this.gw.i_, {
            type: hQ.p.DEFAULT,
            tier: null
          }, !0), (0, CQ.e)().takeHeldPlayerBodySize(this.gw.i_);
          const bb = this.gw.OE.YHb(this.gw.i_);
          bb && (bb.movementType = hQ.l.NORMAL)
        }))
      }
      setupEntity(bb, Lb) {
        const Qb = Lb === this.gw.T_;
        if (Qb)(0, CQ.e)().client.KLb(this.gw.i_, null, null);
        else {
          const {
            type: Qb
          } = bb, Yb = ZQ(Qb);
          if (void 0 === Yb) return void
          function(bb, Lb) {
            const Qb = String(bb);
            if (nQ.has(Qb)) return;
            nQ.add(Qb);
            const Yb = Qb.length > 80 ? `${Qb.slice(0,80)}...` : Qb,
              Vb = `No client handler for entity type ${JSON.stringify(Yb)}, so entity ${Lb} is not set up`;
            console.warn(Vb), (0, WQ.reportClientError)("uncaught", Vb, "unknown_entity_type")
          }(Qb, Lb);
          (0, CQ.e)().client.KLb(Lb, bb, new Yb((0, CQ.e)(), Lb, Qb))
        }
        const Yb = this.createStateCallbacks(bb);
        if (Qb) return this.setupMapSchemaCallbacks(Lb, bb, Yb, "armour"), this.setupScalarField(Lb, bb, Yb, "scale"), this.setupScalarField(Lb, bb, Yb, "ridingVehicleEId"), this.setupScalarField(Lb, bb, Yb, "followingEId"), this.setupScalarField(Lb, bb, Yb, "followingOffset"), void this.setupScalarField(Lb, bb, Yb, "shouldMatchFollowingEntityRotation");
        for (const Vb of FQ(bb.constructor)) bb[Vb] instanceof QQ.MapSchema ? this.setupMapSchemaCallbacks(Lb, bb, Yb, Vb) : this.setupScalarField(Lb, bb, Yb, Vb)
      }
      setupMapSchemaCallbacks(bb, Lb, Qb, Yb) {
        const Vb = Qb[Yb],
          Hb = new Map;
        Vb.pE(((Qb, Vb) => {
          if (this.onEntityFieldChange(bb, Lb, Yb, {
              key: Vb,
              value: Qb
            }), !(Qb instanceof QQ.Schema)) return;
          const Sb = this.createStateCallbacks(Qb),
            rb = [];
          for (const Hb of FQ(Qb.constructor)) rb.push(this.listenForFutureChanges(Sb, Hb, (() => {
            this.onEntityFieldChange(bb, Lb, Yb, {
              key: Vb,
              value: Qb
            })
          })));
          Hb.set(Vb, (() => {
            for (const bb of rb) bb()
          }))
        })), Vb.uZ(((Qb, Vb) => {
          var Sb;
          null === (Sb = Hb.get(Vb)) || void 0 === Sb || Sb(), Hb.delete(Vb), this.onEntityFieldChange(bb, Lb, Yb, {
            key: Vb,
            value: null
          })
        })), this.addDetacher(bb, (() => {
          for (const bb of Hb.values()) bb();
          Hb.clear()
        }))
      }
      setupScalarField(bb, Lb, Qb, Yb) {
        this.onEntityFieldChange(bb, Lb, Yb, Lb[Yb]);
        const Vb = this.listenForFutureChanges(Qb, Yb, (Qb => {
          this.onEntityFieldChange(bb, Lb, Yb, Qb)
        }));
        this.addDetacher(bb, Vb)
      }
      addDetacher(bb, Lb) {
        let Qb = this.detachers.get(bb);
        Qb || (Qb = [], this.detachers.set(bb, Qb)), Qb.push(Lb)
      }
      detach(bb) {
        for (const Qb of null !== (Lb = this.detachers.get(bb)) && void 0 !== Lb ? Lb : []) {
          var Lb;
          Qb()
        }
        this.detachers.delete(bb)
      }
      listenForFutureChanges(bb, Lb, Qb) {
        return bb.listen(Lb, Qb, !1)
      }
      onEntityFieldChange(bb, Lb, Qb, Yb) {
        switch (Qb) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(Yb);
            const Lb = this.gw.OE.zHb((0, BQ.e)(bb));
            Lb && (Lb.ridingVehicleEId = Yb);
            break
          }
          case "armour":
            this.handleArmourChange(bb, Yb);
            break;
          case "followingEId":
            this.promoteIfQueued(Yb), this.handleFollowingEIdChange(bb, Lb, Yb);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(bb, Qb, Yb);
            break;
          case "scale":
            this.handleScaleChange(bb, Yb);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(bb, Yb);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(bb, Yb);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(bb, Yb);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(bb, Qb, Yb)
        }(0, CQ.e)().client.updateEntityField(bb, Qb, Yb)
      }
      handleArmourChange(bb, Lb) {
        var Qb, Yb;
        const {
          key: Vb,
          value: Hb
        } = Lb;
        (0, sQ.y)(bb, Vb, null !== (Qb = null === Hb || void 0 === Hb ? void 0 : Hb.itemName) && void 0 !== Qb ? Qb : null, null !== (Yb = null === Hb || void 0 === Hb ? void 0 : Hb.enchantmentTier) && void 0 !== Yb ? Yb : null)
      }
      handleFollowingEIdChange(bb, Lb, Qb) {
        const Yb = (0, BQ.e)(bb),
          Vb = Yb === this.gw.i_;
        if (this.gw.OE.Y5(Yb, this.gw.OE.names.lE), Qb) this.gw.OE.Y5(Yb, "smoothToServerPos"), this.gw.OE.R_(Yb, this.gw.OE.names.lE, {
          XG: (0, BQ.e)(Qb),
          offset: Array.from(Lb.followingOffset),
          mSb: Lb.shouldMatchFollowingEntityRotation,
          GSb: !0,
          TSb: (bb, Yb) => {
            if (eQ().copy(bb, Lb.followingOffset), Lb.ridingVehicleEId === Qb) {
              const Lb = (0, BQ.e)(Qb),
                Vb = (0, CQ.e)().getEntityHeading(Lb, Yb);
              eQ().Lk(bb, bb, eQ().ZERO, Vb)
            }
          }
        });
        else if (!Vb) {
          this.gw.OE.CVb(Yb, "smoothToServerPos") || this.gw.OE.R_(Yb, "smoothToServerPos");
          const bb = this.gw.OE.getState(Yb, "smoothToServerPos"),
            Lb = this.gw.OE.pLb(Yb).position;
          (0, yQ.setServerPosition)(bb, Lb[0], Lb[1], Lb[2])
        }
      }
      handleRotationChange(bb, Lb, Qb) {
        const Yb = "xRotation" === Lb ? 0 : "yRotation" === Lb ? 1 : 2;
        for (const Vb of (0, CQ.e)().getFollowingEntities(bb)) {
          const bb = this.gw.OE.getState(Vb, "meshRotation"),
            Lb = this.gw.OE.fSb(Vb);
          bb && Lb.mSb && (bb.serverSetRotation[Yb] = Qb)
        }
      }
      handleScaleChange(bb, Lb) {
        const Qb = (0, BQ.e)(bb);
        if (RL.i.YF(`entityScale|${Qb}`, Lb), Qb === this.gw.i_) {
          var Yb;
          (0, CQ.e)().removeFromEyeHeightCache(Qb);
          const bb = this.gw.OE.YHb(this.gw.i_),
            Lb = null !== (Yb = null === bb || void 0 === bb ? void 0 : bb.physicsState) && void 0 !== Yb ? Yb : {
              type: hQ.p.DEFAULT,
              tier: null
            };
          return void(0, CQ.e)().updatePositionAndPhysics(this.gw.i_, Lb, !1)
        }
        const Vb = (0, CQ.e)().getLifeformType(Qb);
        if (null === Vb) return;
        const {
          physicsBodyWidth: Hb,
          physicsBodyHeight: Sb
        } = (0, cQ.f)(Lb, Vb);
        this.gw.OE.SSb(Qb, Hb, Sb, Hb)
      }
      handleBaseRenderHeadingChange(bb, Lb) {
        const Qb = this.gw.OE.getState(bb, "meshRotation");
        Qb && (Qb.baseRenderRotation[1] = Lb);
        for (const Yb of (0, CQ.e)().getFollowingEntities(bb)) {
          const bb = this.gw.OE.getState(Yb, "meshRotation"),
            Qb = this.gw.OE.fSb(Yb);
          bb && Qb.mSb && (bb.baseRenderRotation[1] = Lb)
        }
      }
      handleFollowingOffsetChange(bb, Lb) {
        const Qb = this.gw.OE.fSb((0, BQ.e)(bb));
        if (Qb && Qb.offset) {
          const bb = Lb ? Array.from(Lb) : eQ().ZERO;
          Qb.offset[0] = bb[0], Qb.offset[1] = bb[1], Qb.offset[2] = bb[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(bb, Lb) {
        const Qb = this.gw.OE.fSb((0, BQ.e)(bb));
        Qb && (Qb.mSb = null === Lb || void 0 === Lb || Lb)
      }
      handlePositionChange(bb, Lb, Qb) {
        if (this.gw.OE.CVb(bb, "smoothToServerPos")) {
          const Yb = this.gw.OE.getState(bb, "smoothToServerPos");
          (0, yQ.setServerPositionAxis)(Yb, vQ[Lb], Qb)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.pE(((bb, Lb) => {
          this.allItems[Lb] = bb, (0, tQ.i)(this.gw, Lb, [bb.x, bb.y, bb.z], bb.id, {
            amount: bb.amount,
            attributes: JSON.parse(bb.attributes),
            vL: (0, dL.d)(this.gw).cantPickUpItem(Lb),
            size: bb.size,
            predictedAt: (0, CQ.e)().client.itemDropPrediction.onServerItemAdded(Lb)
          });
          const Qb = this.createStateCallbacks(bb);
          for (const Yb of FQ(SQ)) this.onItemFieldChange(Lb, Yb, bb[Yb]), this.addDetacher(Lb, this.listenForFutureChanges(Qb, Yb, (bb => {
            this.onItemFieldChange(Lb, Yb, bb)
          })))
        })), this.roomStateCallbacks.items.uZ(((bb, Lb) => {
          delete this.allItems[Lb], this.detach(Lb), (0, CQ.e)().client.itemDropPrediction.onServerItemRemoved(Lb), this.gw.OE.CVb(Lb, this.gw.OE.names.itemState) && this.gw.OE.deleteEntity(Lb), (0, dL.d)(this.gw).disposeEntity(Lb)
        }))
      }
      onItemFieldChange(bb, Lb, Qb) {
        if (Lb in vQ) {
          if (this.gw.OE.CVb(bb, "itemState")) {
            const Yb = this.gw.OE.getState(bb, "smoothToServerPos");
            (0, yQ.setServerPositionAxis)(Yb, vQ[Lb], Qb), (0, CQ.e)().client.itemDropPrediction.onServerItemMoved(bb)
          }
          return
        }
        if (!this.gw.OE.CVb(bb, "itemState")) return;
        const Yb = this.gw.OE.getState(bb, "itemState");
        "amount" === Lb && Qb !== Yb.amount && (Yb.creationTime = Date.now()), Yb[Lb] = "attributes" === Lb ? JSON.parse(Qb) : Qb
      }
      dispose() {
        if (!this.lG) {
          this.lG = !0, this.gw.off("beforeInputs", this.onFrame), this.gw.off("pF", this.PJ), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const bb of this.deferredSetups.values()) RL.i.unsubscribe(bb);
          this.deferredSetups.clear(), this.gw.OE.Y5(this.gw.i_, this.gw.OE.names.lE);
          for (const bb in this.allItems) this.gw.OE.deleteEntity(bb), delete this.allItems[bb];
          for (const bb of [...this.detachers.keys()]) this.detach(bb);
          (0, dL.d)(this.gw).clear();
          for (const bb of (0, CQ.e)().client.iterateEntityIds())(0, CQ.e)().client.disposeEntity(bb)
        }
      }
    }
    const UQ = [0, 0, 0];

    function ZQ(bb) {
      if ("string" !== typeof bb) return;
      const Lb = bb.indexOf("|"),
        Qb = -1 === Lb ? bb : bb.slice(0, Lb),
        Yb = dQ();
      return Object.hasOwn(Yb, Qb) ? Yb[Qb] : void 0
    }
    const nQ = new Set;
    const vQ = {
      x: 0,
      y: 1,
      z: 2
    };
    let RQ = null;

    function dQ() {
      return null !== RQ || (RQ = {
        ...Object.fromEntries(VQ.l.map((bb => {
          const {
            TA: Lb
          } = (0, qQ.c)(bb);
          return [bb, Lb]
        }))),
        Pebble: GQ.b,
        Snowball: GQ.b,
        "Snowball Launcher": GQ.b,
        "Reinforced Pebble": GQ.b,
        Bullet: GQ.b,
        "Reinforced Ball": GQ.b,
        Ball: GQ.b,
        Mango: GQ.b,
        "Moonstone Orb": GQ.b,
        ...Object.fromEntries(YQ.v.map((bb => [(0, lQ.jc)(bb), GQ.b]))),
        Arrow: GQ.b,
        "Arrow of Speed": GQ.b,
        "Arrow of Poison": GQ.b,
        "Arrow of Slowness": GQ.b,
        "Arrow of Weakness": GQ.b,
        "Arrow of Knockback": GQ.b,
        "Arrow of Strength": GQ.b,
        "Arrow of Invisibility": GQ.b,
        "Arrow of Jumping": GQ.b,
        "Arrow of Defense": GQ.b,
        "Arrow of Instant Healing": GQ.b,
        "Arrow of Instant Damage": GQ.b,
        "Arrow of Regeneration": GQ.b,
        "Arrow of Haste": GQ.b,
        "Arrow of Shield": GQ.b,
        "Arrow of Double Jump": GQ.b,
        "Arrow of Heat Resistance": GQ.b,
        "Arrow of X-Ray Vision": GQ.b,
        "Arrow of Mining Yield": GQ.b,
        "Arrow of Brain Rot": GQ.b,
        "Arrow of Milk": GQ.b,
        Fireball: GQ.b,
        "Bouncy Bomb": GQ.b,
        RPG: GQ.b,
        "Obby RPG": GQ.b,
        "Super RPG": GQ.b,
        "Grenade Launcher": GQ.b,
        Iceball: GQ.b,
        Coconut: GQ.b,
        "Splash Speed Potion": GQ.b,
        "Splash Defense Potion": GQ.b,
        "Splash Strength Potion": GQ.b,
        "Splash Invisibility Potion": GQ.b,
        "Splash Jump Potion": GQ.b,
        "Splash Knockback Potion": GQ.b,
        "Splash Poison Potion": GQ.b,
        "Splash Speed Potion II": GQ.b,
        "Splash Defense Potion II": GQ.b,
        "Splash Strength Potion II": GQ.b,
        "Splash Jump Potion II": GQ.b,
        "Splash Knockback Potion II": GQ.b,
        "Splash Poison Potion II": GQ.b,
        "Splash Slowness Potion": GQ.b,
        "Splash Slowness Potion II": GQ.b,
        "Splash Weakness Potion": GQ.b,
        "Splash Weakness Potion II": GQ.b,
        "Splash Milk Potion": GQ.b,
        "Splash Instant Damage Potion": GQ.b,
        "Splash Instant Damage Potion II": GQ.b,
        "Splash Instant Healing Potion": GQ.b,
        "Splash Instant Healing Potion II": GQ.b,
        "Splash Regeneration Potion": GQ.b,
        "Splash Regeneration Potion II": GQ.b,
        "Splash Haste Potion": GQ.b,
        "Splash Haste Potion II": GQ.b,
        "Splash Shield Potion": GQ.b,
        "Splash Shield Potion II": GQ.b,
        "Splash Double Jump Potion": GQ.b,
        "Splash Heat Resistance Potion": GQ.b,
        "Splash X-Ray Vision Potion": GQ.b,
        "Splash Mining Yield Potion": GQ.b,
        "Splash Mining Yield Potion II": GQ.b,
        "Splash Brain Rot Potion": GQ.b,
        "Yellow Paintball Gun": GQ.b,
        "White Paintball Gun": GQ.b,
        "Red Paintball Gun": GQ.b,
        "Purple Paintball Gun": GQ.b,
        "Pink Paintball Gun": GQ.b,
        "Orange Paintball Gun": GQ.b,
        "Magenta Paintball Gun": GQ.b,
        "Lime Paintball Gun": GQ.b,
        "Light Gray Paintball Gun": GQ.b,
        "Light Blue Paintball Gun": GQ.b,
        "Green Paintball Gun": GQ.b,
        "Gray Paintball Gun": GQ.b,
        "Cyan Paintball Gun": GQ.b,
        "Brown Paintball Gun": GQ.b,
        "Blue Paintball Gun": GQ.b,
        "Black Paintball Gun": GQ.b,
        "Yellow Heavy Paintball Gun": GQ.b,
        "White Heavy Paintball Gun": GQ.b,
        "Red Heavy Paintball Gun": GQ.b,
        "Purple Heavy Paintball Gun": GQ.b,
        "Pink Heavy Paintball Gun": GQ.b,
        "Orange Heavy Paintball Gun": GQ.b,
        "Magenta Heavy Paintball Gun": GQ.b,
        "Lime Heavy Paintball Gun": GQ.b,
        "Light Gray Heavy Paintball Gun": GQ.b,
        "Light Blue Heavy Paintball Gun": GQ.b,
        "Green Heavy Paintball Gun": GQ.b,
        "Gray Heavy Paintball Gun": GQ.b,
        "Cyan Heavy Paintball Gun": GQ.b,
        "Brown Heavy Paintball Gun": GQ.b,
        "Blue Heavy Paintball Gun": GQ.b,
        "Black Heavy Paintball Gun": GQ.b,
        "Toxin Ball": GQ.b,
        "Splash Aura XP Potion": GQ.b,
        "Splash Aura XP Potion II": GQ.b,
        "Arrow of Aura XP": GQ.b,
        Firecracker: GQ.b,
        "Rainbow Firecracker": GQ.b,
        "White Firecracker": GQ.b,
        "Orange Firecracker": GQ.b,
        "Magenta Firecracker": GQ.b,
        "Light Blue Firecracker": GQ.b,
        "Yellow Firecracker": GQ.b,
        "Lime Firecracker": GQ.b,
        "Pink Firecracker": GQ.b,
        "Gray Firecracker": GQ.b,
        "Light Gray Firecracker": GQ.b,
        "Cyan Firecracker": GQ.b,
        "Purple Firecracker": GQ.b,
        "Blue Firecracker": GQ.b,
        "Brown Firecracker": GQ.b,
        "Green Firecracker": GQ.b,
        "Red Firecracker": GQ.b,
        "Black Firecracker": GQ.b,
        "Firecracker Pebble": GQ.b,
        "Rainbow Firecracker Pebble": GQ.b,
        "White Firecracker Pebble": GQ.b,
        "Orange Firecracker Pebble": GQ.b,
        "Magenta Firecracker Pebble": GQ.b,
        "Light Blue Firecracker Pebble": GQ.b,
        "Yellow Firecracker Pebble": GQ.b,
        "Lime Firecracker Pebble": GQ.b,
        "Pink Firecracker Pebble": GQ.b,
        "Gray Firecracker Pebble": GQ.b,
        "Light Gray Firecracker Pebble": GQ.b,
        "Cyan Firecracker Pebble": GQ.b,
        "Purple Firecracker Pebble": GQ.b,
        "Blue Firecracker Pebble": GQ.b,
        "Brown Firecracker Pebble": GQ.b,
        "Green Firecracker Pebble": GQ.b,
        "Red Firecracker Pebble": GQ.b,
        "Black Firecracker Pebble": GQ.b,
        "Blinding Pebble": GQ.b,
        Poop: GQ.b,
        "Wood Boomerang": GQ.b,
        "Stone Boomerang": GQ.b,
        "Iron Boomerang": GQ.b,
        "Gold Boomerang": GQ.b,
        "Diamond Boomerang": GQ.b,
        "Amethite Boomerang": GQ.b,
        "Magmasteel Boomerang": GQ.b,
        "Rubellite Boomerang": GQ.b,
        "Serpentite Boomerang": GQ.b,
        "Moonstone Boomerang": GQ.b,
        "67 Base Projectile": GQ.b,
        "67 Boosted Projectile": GQ.b,
        "Capitano Grenade": GQ.b,
        "Scatter Pellet": GQ.b,
        "Lucky Bomb": GQ.b,
        "Unlucky Bomb": GQ.b,
        "Swap Orb": GQ.b,
        Mesh: jQ,
        AudioEntity: EQ
      }), RQ
    }
  },
  42701: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      c: () => Sb
    });
    var Yb = Qb(745),
      Vb = Qb(41319);
    const Hb = 4e4;
    class Sb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = bb, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(bb, Lb, Qb) {
        const Hb = (0, Yb.W)(bb),
          Sb = (0, Yb.W)(Lb),
          rb = (0, Yb.W)(Qb),
          fb = this.now();
        if (Hb !== this.lastChunkX || Sb !== this.lastChunkY || rb !== this.lastChunkZ) {
          this.lastChunkX = Hb, this.lastChunkY = Sb, this.lastChunkZ = rb, this.lastChunkId = (0, Vb.e)(Hb, Sb, rb), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, fb);
          for (const [bb, Lb] of this.editedAt) {
            if (Lb >= fb - 3e5) break;
            this.editedAt.delete(bb)
          }
        } else this.editedAt.set(this.lastChunkId, fb)
      }
      chunksEditedSince(bb) {
        const Lb = [];
        for (const [Qb, Yb] of this.editedAt) Yb >= bb && Lb.push(Qb);
        return Lb
      }
    }
  },
  42749: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => TL,
      i: () => uL,
      k: () => jL,
      l: () => cL
    });
    var Yb = Qb(2943),
      Vb = Qb(10951),
      Hb = Qb(40224),
      Sb = Qb(40230),
      rb = Qb(1790),
      fb = Qb(39758),
      mb = Qb(42664),
      Ab = Qb(42655),
      Fb = Qb(3067),
      wb = Qb(41465),
      Xb = Qb(42756),
      Gb = Qb(773),
      Tb = Qb(430),
      kb = Qb(30),
      ib = Qb(2454),
      ab = Qb(3863),
      lb = Qb(40),
      Nb = Qb(2383),
      sb = Qb(2364),
      xb = Qb(5113);
    class zb {
      constructor(bb) {
        this.storeForMs = bb, this.clicks = new xb.c
      }
      click() {
        this.clicks.enqueue(Date.now());
        const bb = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < bb;) this.clicks.dequeue()
      }
      getNumClicksInMs(bb) {
        let Lb = 0;
        return this.clicks.forEach((Qb => {
          Qb > Date.now() - bb && Lb++
        })), Lb
      }
      getMaxClickSeparationInMs(bb) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Lb = 0,
          Qb = Date.now() - bb;
        this.clicks.forEach((Yb => {
          Yb < Date.now() - bb || (Lb = Math.max(Lb, Math.abs(Yb - Qb)), Qb = Yb)
        }));
        const Yb = Math.abs(Date.now() - Qb);
        return Math.max(Lb, Yb)
      }
    }
    class Pb {
      constructor(bb) {
        this.storeForMs = bb, this.clickDownDurations = new xb.c
      }
      registerClickDownDuration(bb) {
        this.clickDownDurations.enqueue({
          dur: bb,
          atTime: Date.now()
        });
        const Lb = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Lb;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(bb) {
        if (bb > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Lb = 0,
          Qb = 0;
        return this.clickDownDurations.forEach((Yb => {
          Yb.atTime > Date.now() - bb && (Lb++, Qb = Math.max(Qb, Yb.dur))
        })), `${Lb}:${Qb}`
      }
    }
    var gb = Qb(39945),
      Jb = Qb(42765),
      eb = Qb(23),
      Kb = Qb(2962),
      pb = Qb(41796),
      Mb = Qb(1676),
      ob = Qb(3806),
      jb = Qb(5995),
      Ib = Qb(810),
      Eb = Qb(41751),
      Ob = Qb(41951),
      Bb = Qb(745),
      hb = Qb(39942),
      tb = Qb(7),
      Cb = Qb(11506),
      qb = Qb(424),
      ub = Qb(901),
      cb = Qb(42771),
      yb = Qb(42777),
      Wb = Qb(42784),
      Db = Qb(41776),
      Ub = Qb(42797),
      Zb = Qb(41669),
      nb = Qb(5470),
      vb = Qb(2025),
      Rb = Qb(3852),
      db = Qb(4419),
      bL = Qb(39721),
      LL = Qb(39730),
      QL = Qb(42789),
      YL = Qb(41538);
    const VL = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function HL() {
      var bb, Lb;
      return !(null === (bb = (0, Kb.e)().client) || void 0 === bb || null === (Lb = bb.freeCameraController) || void 0 === Lb || !Lb.movesFly())
    }

    function SL(bb) {
      const Lb = bb.on.bind(bb);
      bb.on = (bb, Qb) => {
        Nb.y.has(bb) ? Lb(bb, Qb) : Lb(bb, (Lb => {
          var Yb;
          return null !== (Yb = (0, Kb.e)().client) && void 0 !== Yb && Yb.isReplayMode() ? function(bb) {
            return bb in VL
          }(bb) && HL() ? Qb(Lb) : void 0 : Qb(Lb)
        }))
      }
    }
    const rL = 5e3,
      fL = 1;
    let mL, AL = fL,
      FL = 0;
    const wL = !0;
    let XL = wL;
    ib.b.subscribe("_ignoreBasicBoards", (bb => {
      XL = bb
    })), (0, Yb.onGameReset)((() => {
      XL = wL
    }));
    let GL = null;
    const TL = () => GL;
    let kL, iL, aL;
    var lL, NL, sL, xL, zL, PL, gL, JL, eL;
    const KL = [117, 0, 1, 8, "c", 215, "i", 7, 5, "f", "d", 255, "length", "undefined", void 0, 4, 28, "a", 63, 6, "fromCodePoint", 12, "push", 53, 138, "b", 135, "g", 91, 225, 8191, 88, 13, 14, 3, 2, 128, 238, !1, 210, 165, 133, "h", "e", 202, 158, 54, 99, 22, 203, 172, 46, 75, 185, 9, 70, 153, 1023, 129, 65536, 10, 55296, 56320, 96, 184, 196, 31, 15, 18, 146, 195, 205, 192, 224, 208, 35, 170, 58, 141, 240, 51, 56, 223, 198, 242, 21, 98, 179, 229, 32, 41, 89, 62, 48, "j"];

    function pL(...bb) {
      return bb[KL[12]] = KL[2], typeof xL !== KL[13] && xL ? (new xL).decode(new zL(bb[KL[1]])) : typeof PL !== KL[13] && PL ? PL.from(bb[KL[1]]).toString("utf-8") : eL(bb[KL[1]])
    }

    function ML() {}

    function oL() {
      oL = function() {}
    }

    function jL(bb) {
      function Lb() {
        return bb.OE.UHb(bb.i_)
      }
      SL(bb.inputs.down), SL(bb.inputs.up);
      for (const Yb of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Lb = (Lb, Qb) => {
          var Vb, Hb;
          if (HL()) {
            var Sb;
            const Vb = VL[Yb];
            var rb, fb;
            if (Vb) null === (rb = (0, Kb.e)().client) || void 0 === rb || null === (fb = rb.freeCameraController) || void 0 === fb || fb.handlefreeCamKeyPress(Vb, Lb, Qb);
            return void(Qb || null !== (Sb = (0, Kb.e)().client) && void 0 !== Sb && Sb.isReplayMode() || (bb.OE.dHb()[Yb] = !1))
          }
          if (null !== (Vb = (0, Kb.e)().client) && void 0 !== Vb && null !== (Hb = Vb.freeCameraController) && void 0 !== Hb && Hb.isKeyPressOverriden(Lb)) return;
          bb.OE.dHb()[Yb] = Qb
        };
        bb.inputs.down.on(Yb, (bb => Lb(bb, !0))), bb.inputs.up.on(Yb, (bb => Lb(bb, !1)))
      }
      bb.inputs.down.on("crouch", (() => {
        if (HL()) return;
        if (!bb.dJ.canCrouch) return;
        const Lb = bb.OE.dHb();
        eb.c.get("clientEscMenuOptions").crouchIsToggle && (Lb.crouchToggled = !Lb.crouchToggled && !Lb.padSneakToggled), Lb.padSneakToggled = !1
      }));
      const Qb = () => {
        const bb = Lb();
        bb.isGun() && bb.inaccuracyCalculator.jump()
      };
      bb.inputs.down.on("jump", (bb => {
        HL() || (Qb(), kL(bb))
      }));
      for (const Yb of Nb.i) bb.inputs.down.on(Yb, (bb => {
        var Lb, Qb;
        null !== (Lb = (0, Kb.e)().client) && void 0 !== Lb && null !== (Qb = Lb.freeCameraController) && void 0 !== Qb && Qb.handlefreeCamKeyPress(Yb, bb, !0) && (bb.preventDefault(), bb.stopPropagation())
      })), bb.inputs.up.on(Yb, (bb => {
        var Lb, Qb;
        null !== (Lb = (0, Kb.e)().client) && void 0 !== Lb && null !== (Qb = Lb.freeCameraController) && void 0 !== Qb && Qb.handlefreeCamKeyPress(Yb, bb, !1) && (bb.preventDefault(), bb.stopPropagation())
      }));
      bb.inputs.down.on("recordGame", (() => {
        var bb, Lb;
        null === (bb = (0, Kb.e)().client) || void 0 === bb || null === (Lb = bb.gameRecorder) || void 0 === Lb || Lb.toggleRecording()
      })), bb.inputs.down.on("recordClip", (() => {
        var bb, Lb;
        (0, gb.e)() || null === (bb = (0, Kb.e)().client) || void 0 === bb || null === (Lb = bb.gameRecorder) || void 0 === Lb || Lb.saveClip()
      }));
      for (const Yb of Nb.y) bb.inputs.down.on(Yb, (() => {
        var bb;
        if ((0, Jb.e)()) return;
        if ("replayViewerOpen" === Yb) return void kb.i.YF("replayViewer|requested", "toggle");
        const Lb = null === (bb = (0, Kb.e)().client) || void 0 === bb ? void 0 : bb.gameReplayer;
        ((0, gb.e)() || null !== Lb && void 0 !== Lb && Lb.isReplayMode()) && (null === Lb || void 0 === Lb || Lb.handleAction(Yb))
      }));
      const rb = new zb(3e4),
        wb = new Pb(4e4);
      let Xb = 0;
      const lb = bb => {
          let Lb = 0,
            Qb = null;
          const Yb = Lb => null !== Lb && Lb === Qb && (Qb = null, bb(), !0);
          return {
            press: () => (Lb++, (0, cb.d)() || (Yb(Qb), Qb = Lb), Lb),
            owns: bb => bb === Qb,
            release: Yb
          }
        },
        xb = (bb, Qb) => {
          Qb && cL(Gb.d.TouchDownFirePrimary), bb ? tb() : ((0, Ob.d)(), Lb().ZSb()), Qb || cL(Gb.d.DownFirePrimary), uL(!0), rb.click();
          const Vb = rb.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Hb = rb.getMaxClickSeparationInMs(1e4) < 20,
            Sb = rb.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (Vb || Hb || Sb) {
            let bb;
            if (Vb) bb = 30;
            else if (Hb) bb = 50;
            else {
              if (!Sb) throw new Error("???");
              bb = 70
            }(0, Yb.sendColyMessage)(Fb.Ek, bb)
          }
        },
        pb = new yb.c,
        jb = lb((() => {
          yb.c.stopRunning();
          const bb = Date.now() - Xb;
          wb.registerClickDownDuration(bb), Lb().ySb(), cL(Gb.d.UpFirePrimary), uL(!1);
          const Qb = wb.clickDownDurationsCheck(4e4);
          (0, Yb.sendColyMessage)(Fb.Sg, Qb)
        }));
      let Ib = 0;
      bb.inputs.down.on("primary-fire", (function(bb) {
        Ib = jb.press(), jb.owns(Ib) && (Xb = Date.now(), Math.abs(performance.now() - bb.timeStamp) > 5e3 || (xb(bb.altKey, "changedTouches" in bb), kL(bb)))
      })), bb.inputs.up.on("primary-fire", (function(bb) {
        jb.release(Ib) && kL(bb, !0)
      }));
      const Eb = () => {
          Lb().uXb(), cL(Gb.d.DownFireSecondary), uL(!0), bb.PVb && !bb.PVb.position && (0, Ab.h)()
        },
        Bb = lb((() => {
          Lb().uSb(), cL(Gb.d.UpFireSecondary), uL(!1)
        }));
      let hb = 0;
      bb.inputs.down.on("alt-fire", (function(bb) {
        hb = Bb.press(), Bb.owns(hb) && (Eb(), kL(bb))
      })), bb.inputs.up.on("alt-fire", (function(bb) {
        Bb.release(hb) && kL(bb, !0)
      }));
      const tb = () => Lb().WXb();
      bb.inputs.down.on("mid-fire", (() => {
        (0, cb.d)() || tb()
      }));
      const Cb = bb => {
          (0, Yb.sendColyMessage)(Fb.Yh, bb, !0)
        },
        Ub = bb => {
          (0, Yb.sendColyMessage)(Fb.$h, {
            xA: bb,
            zA: FL()
          }, !0)
        };
      for (const Yb of ["SpecialAction1", "SpecialAction2"]) bb.inputs.down.on(Yb, (() => {
        Cb(Yb)
      })), bb.inputs.up.on(Yb, (() => {
        Ub(Yb)
      }));
      const mL = () => {
        const bb = Lb();
        bb.isGun() && bb.reload(Date.now())
      };
      bb.inputs.down.on("ReloadGun", mL);
      const FL = () => {
        let Lb = "a";
        return bb.physics.testSolid.toString().includes("Ww") || (Lb = "b"), Lb
      };
      bb.inputs.down.on("OpenInventory", (bb => {
        (0, vb.w)() || bb.preventDefault(), (0, vb.F)(bb, "inventory", (0, Wb.d)((0, Kb.i)()))
      })), bb.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const wL = bb => {
        kb.i.YF("DropItemKeyPressed", bb)
      };
      bb.inputs.down.on("DropItem", (() => {
        wL(bb.OE.dHb().crouch)
      })), bb.inputs.down.on("OpenShop", (Lb => {
        (0, gb.e)() || "inGame" === eb.c.get("gameState") && (0, vb.D)(Lb, Tb.p.SHOP, !(0, Vb.c)(bb.dJ.shopInfo))
      })), bb.inputs.down.on("OpenLobbyLeaderboard", (Lb => {
        (0, gb.e)() || "inGame" === eb.c.get("gameState") && (0, vb.J)(Lb, (0, QL.d)(bb.dJ), (0, Rb.s)())
      })), bb.inputs.down.on("HideUi", (() => {
        kb.i.YF("showUi", !1)
      })), bb.inputs.up.on("HideUi", (() => {
        kb.i.YF("showUi", !0)
      }));
      const XL = bb => {
        0 === bb && (bb = 10), kb.i.YF("setSelectedInventorySlotI", bb - 1), kb.i.YF("numkeyPressed", bb)
      };
      for (let Yb = 1; Yb <= 10; Yb++) bb.inputs.down.on("HotBarSlot" + Yb.toString(), (() => {
        XL(Yb)
      }));
      bb.inputs.down.on("OpenTasksAndLeaderboard", (Lb => {
        const Qb = (0, Rb.t)();
        Qb ? (0, vb.L)(Lb, !0, Qb) : (0, vb.F)(Lb, "retentionFeatures", !(!bb.dJ._tasks && !bb.dJ._availableLeaderboards))
      })), bb.inputs.down.on("OpenCodeEditor", (Lb => {
        (0, vb.L)(Lb, (0, ob.c)((0, Mb.e)()), (() => {
          (0, ob.g)(bb.OE.KJ(bb.i_), "key")
        }))
      })), bb.inputs.bind("ToggleFullCoordinateOverlay", "F3"), bb.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        kb.i.YF("toggleFullCoordinateOverlay")
      }));
      const TL = () => {
        (0, Kb.e)().client.cameraController.swapCameraZoom()
      };
      bb.inputs.down.on("SwapCameraZoom", TL), bb.inputs.down.on("OpenInviteLink", ab.e), bb.inputs.bind("Y", "KeyY"), bb.inputs.down.on("Y", (bb => {
        (0, gb.e)() || kb.i.YF("YKeyPressed")
      })), bb.inputs.bind("X", "KeyX"), bb.inputs.down.on("X", (bb => {
        (0, gb.e)() || kb.i.YF("XKeyPressed")
      })), bb.inputs.down.on("OpenEmoteWheel", (() => {
        kb.i.YF("requestEmoteWheelHoldOpen")
      })), bb.inputs.up.on("OpenEmoteWheel", (() => {
        kb.i.YF("requestEmoteWheelHoldRelease")
      })), bb.inputs.down.on("Zoom", (() => {
        "inGame" === eb.c.get("gameState") && (0, Kb.e)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), bb.inputs.up.on("Zoom", (() => {
        (0, Kb.e)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), IL();
      const aL = bb => function() {
        return iL(), bb(...arguments)
      };

      function lL(bb) {
        "inGame" !== eb.c.get("gameState") || (0, vb.p)() || (kb.i.YF("ctrlCrouchWithoutFullscreen"), bb.preventDefault())
      }
      GL = {
        primaryFireDown: aL((bb => {
          const Lb = jb.press();
          return jb.owns(Lb) && (Xb = Date.now(), xb(!1, !1), bb && pb.start()), Lb
        })),
        primaryFireUp: aL((bb => {
          jb.release(bb)
        })),
        altFireDown: aL((() => {
          const bb = Bb.press();
          return Bb.owns(bb) && Eb(), bb
        })),
        altFireUp: aL((bb => {
          Bb.release(bb)
        })),
        jumpDown: aL(Qb),
        specialActionDown: aL(Cb),
        specialActionUp: aL(Ub),
        reloadGun: aL(mL),
        dropItem: aL(wL),
        swapCameraZoom: aL(TL),
        zoom: aL((bb => {
          (0, Kb.e)().client.cameraController.setZoomKeyHeld("pad", bb)
        })),
        pickBlock: aL(tb)
      }, bb.inputs.down.on("ctrlCrouch", lL), bb.inputs.up.on("ctrlCrouch", lL), bb.inputs.bind("ctrlCrouch", "ControlLeft");
      const NL = bb => {
        "inGame" === eb.c.get("gameState") && bb.ctrlKey && !(0, vb.p)() && bb.preventDefault()
      };
      document.addEventListener("keydown", NL), document.addEventListener("keyup", NL), document.addEventListener("keypress", NL), bb.inputs.bind("Alt", "AltLeft", "AltRight"), bb.inputs.down.on("Alt", (bb => {
        bb.preventDefault()
      }));
      const sL = Lb => (0, Zb.j)(bb, Lb),
        xL = Lb => (0, Zb.l)(bb, Lb),
        zL = [0, 0, 0],
        PL = [0, 0, 1];
      bb.on("afterRender", (Lb => {
        LL.k.frame(Lb, bb.camera.heading, bb.camera.pitch, LL.i.drawn), (0, Hb.h)(bb.camera.heading), (0, Sb.f)(bb.camera.heading), (0, Zb.n)(bb, zL, PL), (0, Kb.e)().client.triggerGameCallback("onAfterRender", Lb, {
          cameraHeading: bb.camera.heading,
          cameraPitch: bb.camera.pitch,
          cameraPosition: zL,
          cameraDirection: PL,
          tanHalfFovX: (0, Zb.d)(bb),
          tanHalfFovY: Math.tan(bb.eF.XQb().fov / 2),
          screenBandPct: {
            x: nb.d,
            y: (0, nb.j)()
          },
          projectWorldPosToScreenPos: sL,
          projectWorldPosToViewport: xL
        })
      })), bb.camera.yR = (0, bL.startLookDebug)("js"), bb.inputs.F_ = bL.noteLookDroppedCopy, (0, db.p)("remesh") && (0, YL.j)(bb), bb.on("beforeInputs", (() => {
        if ((0, Jb.e)()) return bb.inputs.mLb.dx = 0, void(bb.inputs.mLb.dy = 0);
        if (bb.camera.mLb.dx += bb.inputs.mLb.dx, bb.camera.mLb.dy += bb.inputs.mLb.dy, 0 !== bb.inputs.mLb.dx || 0 !== bb.inputs.mLb.dy) {
          bb.OE.getState(bb.i_, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        bb.inputs.mLb.dx = 0, bb.inputs.mLb.dy = 0
      }));
      let gL = 0;
      const JL = [0, 0, 0],
        eL = [0, 0, 0],
        KL = {
          base: JL,
          max: eL
        },
        pL = bb => {
          const Lb = ub.f.droppedBlockSize / 2;
          return [0, 1, 2].every((Qb => bb[Qb] >= JL[Qb] - Lb && bb[Qb] <= eL[Qb] + Lb))
        };
      bb.on("pF", (function(Lb) {
        kb.i.YF("noaTick", Lb);
        const Qb = (0, Kb.e)().client;
        if (Qb.triggerGameCallback("pF", Lb), Qb.isClientGameSessionActive()) try {
          mb.c.pF(Lb)
        } catch (Sb) {
          console.error("Error ticking audio entities", Sb)
        }
        if (!bb.OE.WHb(bb.i_).isAlive) return;
        Date.now() - gL > 9e3 && (! function() {
          const bb = (0, Kb.i)();
          "number" === typeof bb.dJ.speedMultiplier && "number" === typeof bb.dJ.jumpAmount && (0, Yb.sendColyMessage)(Fb.Ci, {
            lS: (0, qb.c)(bb.dJ.speedMultiplier),
            NS: (0, qb.b)(bb.dJ.jumpAmount),
            sS: (0, qb.c)(bb.dJ.crouchingSpeed),
            xS: (0, qb.c)(bb.dJ.walkingSpeed),
            zS: (0, qb.c)(bb.dJ.runningSpeed),
            gS: (0, qb.b)(bb.iVb),
            eS: bb.OE.YHb(bb.i_).jumpForce,
            KS: bb.OE.pLb(1).width,
            pS: bb.OE.pLb(1).height,
            MS: bb.OE.Cbb(1).MS
          }, !0)
        }(), gL = Date.now());
        const Vb = bb.OE.dHb();
        if ((Vb.jump || Vb.forward || Vb.backward || Vb.left || Vb.right || Vb.sprint) && kb.i.YF("usedKeyboard"), bb.OE.eHb(bb.i_) && !0 === bb.dJ.canPickUpItems) {
          const Lb = bb.OE.KJ(bb.i_),
            Qb = (0, sb.n)(AL),
            Vb = (0, sb.q)(AL);
          JL[0] = Lb[0] - Qb, JL[1] = Lb[1] - .6 * Vb, JL[2] = Lb[2] - Qb, eL[0] = Lb[0] + Qb, eL[1] = Lb[1] + ub.f.Xi + .6 * Vb, eL[2] = Lb[2] + Qb;
          const Hb = bb.OE.dFb(KL, bb.OE.names.autoRotate),
            {
              itemDropPrediction: Sb
            } = (0, Kb.e)().client,
            rb = Yb.offlineInputReplay.holdsInput();
          if (Hb.length > 0)
            for (const mb of Hb) {
              const Lb = bb.OE.getState(mb, "itemState");
              if (void 0 === Lb || Date.now() - Lb.creationTime < 500) continue;
              let Qb = mb,
                Vb = null;
              if (Lb.vL) {
                const bb = Sb.pickupTarget(mb, pL, rb);
                if (null === bb) continue;
                ({
                  RH: Qb,
                  QS: Vb
                } = bb)
              }
              const Hb = bb.OE.getState(Qb, "itemState");
              if (Hb.vL && null === Vb) continue;
              let wb = 0,
                Xb = null,
                Gb = !1;
              if (0 === Hb.amount) Gb = !0;
              else {
                const {
                  amountPickedUp: Lb
                } = bb.OE.gHb(bb.i_).pickUpItem({
                  name: Hb.name,
                  typeObj: Hb.typeObj,
                  amount: Hb.amount,
                  attributes: Hb.attributes
                });
                if (wb = Lb, 0 === wb) continue;
                Xb = Db.e.pickUp(Hb, wb), Hb.amount -= wb, Hb.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Hb.amount ? Gb = !0 : Hb.creationTime = Date.now() + rL
              }
              const Tb = (0, Kb.e)().client.inventoryPrediction.record(Xb);
              (0, Yb.sendColyMessage)(Fb.Vh, {
                RH: null === Vb ? Qb : "",
                dH: wb,
                bS: Ab.d,
                LS: Tb,
                QS: Vb
              }, !0), Gb && (rb && Sb.onPickedUpOffline(Qb, Tb, Vb), null === Vb && bb.OE.deleteEntity(Qb));
              fb.b.play("pickUp", ub.f.pickupSoundVol).rate(1 + Math.random() * ub.f.pickupSoundRateVariation)
            }
        }
        if (!bb.OE.iHb(bb.i_)) return;
        const Hb = bb.inputs.mLb.fHb;
        if (0 !== Hb) {
          const Lb = Hb > 0 ? 1 : -1;
          bb.inputs.state["mid-fire"] || bb.inputs.state.Alt || !bb.dJ.useInventory ? (bb.inputs.state["mid-fire"] && kb.i.YF("requestEmoteWheelClose"), (0, Kb.e)().client.cameraController.handleScrollZoom(Lb)) : kb.i.YF("ScrollInventorySlot", Lb)
        }
      })), ib.b.subscribe("droppedItemScale", (bb => {
        AL = "number" === typeof bb && isFinite(bb) ? bb : fL
      }))
    }

    function IL() {
      const bb = (0, Kb.i)();
      if (bb)
        for (const Lb in Nb.p) {
          bb.inputs.unbind(Lb);
          for (const Qb of Nb.p[Lb]) bb.inputs.bind(Lb, Qb)
        }
    }
    oL(lL = {}, NL = ["yYE.3@RI`~", 'kUFHj|5]=ekZS&$."o?5vZGFKM<d`;lj^>ZRR/]xGR', 'f`J2#K@x*qZDMAs"Ok_BzcvMD8>d{alH7)>HcKf"+omWSa(^Xj<', "y_jWi}^bnPB(E0D%P`ZTQ|y5E}O12fP^F^}T9=tTRsc1yE%[rco*OUT6", '9]{>g5;I@:VcQ%*F}e72#cu"Wk]L?Qx2Xj3HGah#hk9ssI2Y', "rf&L]KYD,:,1.Q_2QeS5qV51L&ea:PA9^6", 'J`2w~|l28}6"@akjQs)$:/TYxe"H>)_br]P=Bb#I3!|GMlSI%8tN', "<YFH8#)6e!~N?^3y+0I7x7CI0PnT*&re_#Btf/9ANM+S{{+exeo7)Wb9;!#", '*k3"4LtTZuv}}n6Im?NB4=[(9ty1J()[TvSjP=PFR&lWwzUY3WuN', 'EsEL0K5xos<#&b~HYs[d0Uh_h4Hk=P!"k9Bt', "V}5T~|/W6U0aep*Hrc<>xSZ2IsIIu}%[V$[Z2", "rWgtzSr", "4P[H9bSWNxBse;P?COAdho?(e*v4;}zj4UZ2r]jb8ReaQ4S%@vKW%(BBp", "K*5WI}YB,RzDOH!bt)F735:M!P}", "4NJd?c=`heaGzx`", 'h0Dw4{z"8eB&iI<.S%q$Td1I8sJ_c;;#yo[*,nwRvT~LqP%9`%ZGB{v6', ">85.Mor", "ys%LPzh`{9@{0PbQzsi*5xge]R^Is0uy2KE=bE1#H};0pbL#TtA", '$s?c`lHTdk"aPPb93`n>)Tf9M`!9K<', ";>Z>jDUDe*}9][d[JY(cE71]Ws,!{0R", "PojwrV7DBx~=V<+IgNP5Y@z1N", "!$1c)8yO0oWGk)oYh?vBCoB{v~|W_[tQM^fpQc~aukCk:n%.N6", "X#9>z7WWFs>=`l=^5N*B;o7M&9]!VA{^u}CB>(LU:e", "C]i*07s6_P7aU}oYGv7GFup&n8Q0a8lFde@j&a22>P", '^>J>DZh5moHwobA"q0I7U#r', 'xei73)5O2!ipfl!9wKYNf#q"UP', "1}&B${`A", "!.*f0n?BV9", '30#>;_d"RLi2@{|O1.?cl}@9te0auHLF[^TLoT`Iwk', "j^N=t0BM=RA@9Ac^V:AZ1=J(A8DH(Sg#qt~LTU72[4E1NE)Q5s&=r?vBf", 'i_K2t{#`dx;Kkl0?4NS)U]|a;8fN]c"I|j<', ")sfpR=ZZ>!j", '[2?f=aq"E4:srP7H~U_t_8yO%&IH^p', "{.9ZA#*5He2_6dS[6*<p", "4Og=h3{&Z_dj.^jyL0!pV_^5f", 'PtW7#}`bZRfYz&s"4%|W[Qn]Cqq}Bz0#W_$75U8AZk5', 'z`9ZJ7&[0`!9^%oj1$i7+LD&(~R&#[=[iR"B~)xxf', 'Zur7wa6&^4^_Bz,Qav?c&W[2>9@W][%"T#Xc@W<[XeUSr', "Cs@tsL@9!PhRLn+9?7<", ".obBNdvaN", 'HK.$_GOb&~c4:A,^@%=^t8A93tgG0df.n#WRxdxI"PJ_pd[DTtVtklIA', "e)afg3kI7`c$_a8YljW7h}R]S&KRyc.Y!0_=9QSN]U5", 'z0|Bkl^"Bq5aRm{O', "f)|z%O,A", "]K>Nd#<a#8I&Gd4^t%i*q0G6", "nvU$7u:[GRQw7xxFqOeNKdKN84F5/c.%7kb2lvkb=uwsA%2bpUB3OcoFst:Kr", "u_dN0x&FU8u", "aypBg@|YzUL[{1f.!<<", "9PVtkaSKcoO5d}pJN^[NV{V|Xk4Kr", "h<_jBV<gf", '3od$N#T6=e4Zu<G?yoqNp#j"4~h+gAwMpPVj^', "!t/)(ZhK98g8}Q_e/4vB07.Mo_X`l46%!0(5ZasDsU^", '5s"t[)S9(ucD&8eO38Ljh=b"gkP#R<ijd_Vf_G}&;PoG1ft.', 'o4A7to[Th:wN_aq"<8hT2$T2;o[sDAHeq%G^t=Ga(Ur%.n@OlN@Bl_R"M`*~6', "T#)cgoR/MoHwfPq9,oM>.(TYO&eZu8hCmr", "@v|z=bm#}en8JATDJ7<pzm+o!tO4^{S[K#z7bO{Fp", 'HOO"J1G2,emz&8`QetRN%KOqn8Rd7<!.ctz>/v=#(ut7}Sk#tOM>|vr', 'i0vwNdYT"U]ac[VHmj_.VQSNs9S~f)hCR>["8GU&BL"xMA?[!j+R4Wi6', "pJaWsdTBSqu=Np", 'HJ/fg(V&c9eKBl;^f26"]u`S/qj=a8Uy;UDGu7r', "E*0N9QAI}sedr", "Lk3HA]r", '{S6*MQj5M8"V8H_D@74.g@KxBLWf`?mOF0CBKLsF#PJL6', "xkXtH@X51ToSP<:", '8)wHOKux0ToG74[DJ2pLpVrxr~Ik$8"yYsB*;L@]YkPZNn$?pDdNk', 'P`]=j1)2=uTfTd_"Ke(5~)o2$4LDe8g2Fs9Hb*i2b&Q#8<0HWYvB', "~KNL`/b9,equG8:[z`MG&", 'K#O$5u~BKM^dof_I?t)$5GS9AUF}"%%M8<TLQ*7Y(!4VEanjvY0N;=qKf', "X?;@u8J(3U|o.Qn#/<>$>59AGu~0uHhD5sk.S#]A6`PYb<", "U$/.)ar", 'l0+>5?F|wkF4b}#9YK"c`br', 'SY+RX3xIIsC=mIh;M>~W*SK]P9!Tx&#"Do6N', '4]D2cu7F^_"d@a3I<8(c~', "$<H>hokRP9[esd,Mz.i7nv.2E:5", 'y`fG0?@]zMou$8HDf`NBj@WNV`^LDzY#*4t"GaM6]PoGXf', "u*b.|l>b8TgCGf", "OK:wyc4x`e[k$0b.]_G^AdNxf", "&9F7;b;IP9BN[;De:Y6HY@IA$kP_tdsYgr", 'BfcHY@5"4~%Bpb}YQY:G&{KI/&;k=PN', '1s."TGB[zo164E]Ok7V5e5mOv}@]:zF?#%72Y5u1Okw720sII6', "(`M2{LP6wsTauPS[%0pzg3O`dx:ZlS)9e){R", 'PUo>L?fIe*z108^bYKi>wz_"08+$=ff"cs"=j1#9v_w&zcq"wJ&Bo7B6', 'zO~BSdRxBx(LR<o#V7bBh*h]q8RdX}SQ{vR"]EyA>UVTMQ6.2J&B:W6&:eNVr', ")0_jPLOb[eq}fPWMv%_B", "NYc*rdSIP~3a#%ek;t?5==#`m&", "{vJdCaO9y4z", "tK+Rw=|e5*:YtbW[e6", 'X4fW]n&Mlo3H#%V?F%r"VLOO#8w*XlMHcN?jNz1`9oaGJnzOZ_6', 'lsrNlo#`"9', "U4d*QcEY24VbgQDeRUA", "3#*BGbN5sPA&l^&?Y6", ")</=U8BTZsM7c;P", "O8($,zpI", "B6J/gN>t", "|ghx]j.r", "7^3/UHZr", "D[xNgo,", '6N(w"/yr', "Nd#JiO:r", "I)39Fj*r", "I)IxN", "iGJR=<.j)/Tl:sz10GxqsCH", "+P2XV?zl}1gvdDUM8)s<|z;mO=^*$LQ", "%c`Ru$MJTj1W;PKoNc]:PE*", 'FJ1cay+G,v`@=^H0B*nNf+j"#q8.Z<O', ".M4ql}{uv|`$,zK*O6)Rp{=(ND8;Pxm", "%c`Ru$MJ.Y/>R?LHBo`)ReUJ$%Y", "*`l{42B", "TaHjD,oM", "Re|K", "K}jYC2DX", "P7{^%fHB", "ISkJ.fN", "Cl{^^f!B", ";sjKD._y", "xcE,c{CQ", "*ajD"]), oL(sL = function() {
      var bb, Lb, Qb, Yb = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      oL(bb = void 0, Lb = []);
      try {
        oL(bb = Object, Lb[KL[22]]("".__proto__.constructor.name))
      } catch (zL) {}
      bb: for (Qb = KL[1]; Qb < Yb[KL[12]]; Qb++) try {
        var Vb;
        for (bb = Yb[Qb](), Vb = KL[1]; Vb < Lb[KL[12]]; Vb++)
          if (typeof bb[Lb[Vb]] === KL[13]) continue bb;
        return bb
      } catch (zL) {}
      return bb || this
    }() || {}, xL = sL.TextDecoder, zL = sL.Uint8Array, PL = sL.VF, gL = sL.String || String, JL = sL.Array || Array, eL = function(...bb) {
      return oL(bb[KL[12]] = KL[1], bb[KL[23]] = new JL(KL[36]), bb[-KL[24]] = gL[KL[20]] || gL.fromCharCode, bb[KL[4]] = []),
        function(...Lb) {
          for (oL(Lb[KL[12]] = KL[2], Lb[KL[17]] = KL[14], Lb[KL[16]] = KL[14], Lb[KL[4]] = Lb[KL[1]][KL[12]], bb[KL[4]][KL[12]] = KL[1]), Lb[KL[15]] = KL[1]; Lb[KL[15]] < Lb[KL[4]];) oL(Lb[KL[16]] = Lb[KL[1]][Lb[KL[15]]++], Lb[KL[16]] <= 127 ? Lb[KL[17]] = Lb[KL[16]] : Lb[KL[16]] <= KL[82] ? Lb[KL[17]] = (Lb[KL[16]] & KL[66]) << KL[19] | Lb[KL[1]][Lb[KL[15]]++] & KL[18] : Lb[KL[16]] <= 239 ? Lb[KL[17]] = (Lb[KL[16]] & KL[67]) << KL[21] | (Lb[KL[1]][Lb[KL[15]]++] & KL[18]) << KL[19] | Lb[KL[1]][Lb[KL[15]]++] & KL[18] : gL[KL[20]] ? Lb[KL[17]] = (Lb[KL[16]] & KL[7]) << KL[68] | (Lb[KL[1]][Lb[KL[15]]++] & KL[18]) << KL[21] | (Lb[KL[1]][Lb[KL[15]]++] & KL[18]) << KL[19] | Lb[KL[1]][Lb[KL[15]]++] & KL[18] : (Lb[KL[17]] = KL[18], Lb[KL[15]] += KL[34]), bb[KL[4]][KL[22]](bb[KL[23]][Lb[KL[17]]] || (bb[KL[23]][Lb[KL[17]]] = bb[-KL[24]](Lb[KL[17]]))));
          return bb[KL[4]].join("")
        }
    }()), oL(aL = (...bb) => {
      bb[KL[12]] = KL[2],
        function(...bb) {
          return bb[KL[12]] = KL[2], typeof lL[bb[KL[1]]] === KL[13] ? lL[bb[KL[1]]] = function(...bb) {
            for (oL(bb[KL[12]] = KL[2], bb[KL[2]] = 'EI4D[x$kH7SYZ.t#|RlCf*KcMyW6V;L+wB}oj0Ni%Gh?sQ@38Azb{2]/nvea_q!T:(`~O"mr,PUJ)p&X>u<9g^d1F=5', bb[KL[25]] = "" + (bb[KL[1]] || ""), bb[KL[26]] = bb[KL[25]].length, bb[KL[10]] = [], bb[KL[29]] = KL[1], bb[KL[9]] = KL[1], bb[KL[27]] = -KL[2]), bb[KL[3]] = KL[1]; bb[KL[3]] < bb[KL[26]]; bb[KL[3]]++)
              if (bb[KL[6]] = bb[KL[2]].indexOf(bb[KL[25]][bb[KL[3]]]), bb[KL[6]] !== -KL[2])
                if (bb[KL[27]] < KL[1]) bb[KL[27]] = bb[KL[6]];
                else {
                  oL(bb[KL[27]] += bb[KL[6]] * KL[28], bb[KL[29]] |= bb[KL[27]] << bb[KL[9]], bb[KL[9]] += (bb[KL[27]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                  do {
                    oL(bb[KL[10]].push(bb[KL[29]] & KL[11]), bb[KL[29]] >>= KL[3], bb[KL[9]] -= KL[3])
                  } while (bb[KL[9]] > KL[7]);
                  bb[KL[27]] = -KL[2]
                } return bb[KL[27]] > -KL[2] && bb[KL[10]].push((bb[KL[29]] | bb[KL[27]] << bb[KL[9]]) & KL[11]), pL(bb[KL[10]])
          }(NL[bb[KL[1]]]) : lL[bb[KL[1]]]
        }(92) in ML && function(...bb) {
          oL(bb[KL[12]] = KL[1], bb[KL[39]] = function(Lb) {
            var Qb = [];
            return (Lb === KL[2] || Lb >= KL[15]) && bb[KL[25]](Qb, [], Lb, KL[1]), Qb
          }, bb[KL[25]] = function(...Lb) {
            for (Lb[KL[12]] = KL[15], Lb[KL[17]] = Lb[KL[34]]; Lb[KL[17]] < Lb[KL[35]]; Lb[KL[17]]++) {
              if (Lb[KL[2]].length !== Lb[KL[17]]) return;
              for (Lb[KL[23]] = KL[1]; Lb[KL[23]] < Lb[KL[35]]; Lb[KL[23]]++) bb[KL[35]](Lb[KL[2]], [Lb[KL[17]], Lb[KL[23]]]) && (oL(Lb[KL[2]].push([Lb[KL[17]], Lb[KL[23]]]), bb[KL[25]](Lb[KL[1]], Lb[KL[2]], Lb[KL[35]], Lb[KL[17]] + KL[2])), Lb[KL[2]].length === Lb[KL[35]] && Lb[KL[1]].push(bb[KL[34]](Lb[KL[2]])), Lb[KL[2]].pop())
            }
          }, bb[KL[34]] = function(...bb) {
            for (oL(bb[KL[12]] = KL[2], bb[KL[17]] = [], bb[KL[35]] = bb[KL[1]].length), bb[KL[34]] = KL[1]; bb[KL[34]] < bb[KL[35]]; bb[KL[34]]++)
              for (bb[KL[17]][bb[KL[34]]] = "", bb[KL[10]] = KL[1]; bb[KL[10]] < bb[KL[35]]; bb[KL[10]]++) bb[KL[17]][bb[KL[34]]] += bb[KL[1]][bb[KL[34]]][KL[2]] === bb[KL[10]] ? "Q" : ".";
            return bb[KL[17]]
          }, bb[KL[35]] = function(...bb) {
            for (oL(bb[KL[12]] = KL[35], bb[-KL[37]] = bb[KL[1]].length), bb[-KL[36]] = KL[1]; bb[-KL[36]] < bb[-KL[37]]; bb[-KL[36]]++) {
              if (bb[KL[1]][bb[-KL[36]]][KL[1]] === bb[KL[2]][KL[1]] || bb[KL[1]][bb[-KL[36]]][KL[2]] === bb[KL[2]][KL[2]]) return KL[38];
              if (Math.abs((bb[KL[1]][bb[-KL[36]]][KL[1]] - bb[KL[2]][KL[1]]) / (bb[KL[1]][bb[-KL[36]]][KL[2]] - bb[KL[2]][KL[2]])) === KL[2]) return KL[38]
            }
            return !0
          }, console.log(bb[KL[39]]))
        }(), bb[KL[2]] = KL[1];
      for (const Lb in bb[KL[1]]) bb[KL[2]]++;
      return bb[KL[2]]
    }, iL = () => {
      function bb(bb) {
        return typeof lL[bb] === KL[13] ? lL[bb] = function(...bb) {
          for (oL(bb[KL[12]] = KL[2], bb[KL[17]] = '*Xt95jpD)yio}{!@O%3Hul,0J+qG>C]:Rx;KI<[gc^(s_F|=fNY6&4/BaAb?"PUT.1QdLmre#SMV$knhW~Z`E2vz8w7', bb[-KL[40]] = "" + (bb[KL[1]] || ""), bb[KL[4]] = bb[-KL[40]].length, bb[-KL[44]] = [], bb[KL[43]] = KL[1], bb[KL[9]] = KL[1], bb[KL[42]] = -KL[2]), bb[KL[41]] = KL[1]; bb[KL[41]] < bb[KL[4]]; bb[KL[41]]++)
            if (bb[KL[32]] = bb[KL[17]].indexOf(bb[-KL[40]][bb[KL[41]]]), bb[KL[32]] !== -KL[2])
              if (bb[KL[42]] < KL[1]) bb[KL[42]] = bb[KL[32]];
              else {
                oL(bb[KL[42]] += bb[KL[32]] * KL[28], bb[KL[43]] |= bb[KL[42]] << bb[KL[9]], bb[KL[9]] += (bb[KL[42]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                do {
                  oL(bb[-KL[44]].push(bb[KL[43]] & KL[11]), bb[KL[43]] >>= KL[3], bb[KL[9]] -= KL[3])
                } while (bb[KL[9]] > KL[7]);
                bb[KL[42]] = -KL[2]
              } return bb[KL[42]] > -KL[2] && bb[-KL[44]].push((bb[KL[43]] | bb[KL[42]] << bb[KL[9]]) & KL[11]), pL(bb[-KL[44]])
        }(NL[bb]) : lL[bb]
      }
      if (bb(93) + "F" in ML && function(...Lb) {
          function Qb(...bb) {
            for (oL(bb[KL[12]] = KL[2], bb[KL[2]] = '(DMQOAWcK%19nqlekz*I#$usvR_Po4HjxVw7"L^ra3?m&f5UiY/;yN2g0:6+tTJZ!F=~8X<B,b)|}dE`{]C>h@S[Gp.', bb[KL[35]] = "" + (bb[KL[1]] || ""), bb[KL[34]] = bb[KL[35]].length, bb[KL[15]] = [], bb[KL[8]] = KL[1], bb[KL[19]] = KL[1], bb[KL[27]] = -KL[2]), bb[KL[45]] = KL[1]; bb[KL[45]] < bb[KL[34]]; bb[KL[45]]++)
              if (bb[-KL[46]] = bb[KL[2]].indexOf(bb[KL[35]][bb[KL[45]]]), bb[-KL[46]] !== -KL[2])
                if (bb[KL[27]] < KL[1]) bb[KL[27]] = bb[-KL[46]];
                else {
                  oL(bb[KL[27]] += bb[-KL[46]] * KL[28], bb[KL[8]] |= bb[KL[27]] << bb[KL[19]], bb[KL[19]] += (bb[KL[27]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                  do {
                    oL(bb[KL[15]].push(bb[KL[8]] & KL[11]), bb[KL[8]] >>= KL[3], bb[KL[19]] -= KL[3])
                  } while (bb[KL[19]] > KL[7]);
                  bb[KL[27]] = -KL[2]
                } return bb[KL[27]] > -KL[2] && bb[KL[15]].push((bb[KL[8]] | bb[KL[27]] << bb[KL[19]]) & KL[11]), pL(bb[KL[15]])
          }

          function Yb(...bb) {
            return bb[KL[12]] = KL[2], typeof lL[bb[KL[1]]] === KL[13] ? lL[bb[KL[1]]] = Qb(NL[bb[KL[1]]]) : lL[bb[KL[1]]]
          }
          Lb[KL[12]] = KL[1],
            function(...Lb) {
              function Qb(...bb) {
                for (oL(bb[KL[12]] = KL[2], bb[KL[17]] = 'B"d0pubh%X^LGerH!5&n3sl;#)Zg<?a(/2|oiv1`k8.jIV=[D{U6mtcY@7TNM9_RfOFC:zWEqK>wJ,~x4QySA+*$}]P', bb[KL[25]] = "" + (bb[KL[1]] || ""), bb[KL[48]] = bb[KL[25]].length, bb[KL[52]] = [], bb[KL[8]] = KL[1], bb[-KL[51]] = KL[1], bb[KL[50]] = -KL[2]), bb[KL[47]] = KL[1]; bb[KL[47]] < bb[KL[48]]; bb[KL[47]]++)
                  if (bb[-KL[49]] = bb[KL[17]].indexOf(bb[KL[25]][bb[KL[47]]]), bb[-KL[49]] !== -KL[2])
                    if (bb[KL[50]] < KL[1]) bb[KL[50]] = bb[-KL[49]];
                    else {
                      oL(bb[KL[50]] += bb[-KL[49]] * KL[28], bb[KL[8]] |= bb[KL[50]] << bb[-KL[51]], bb[-KL[51]] += (bb[KL[50]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                      do {
                        oL(bb[KL[52]].push(bb[KL[8]] & KL[11]), bb[KL[8]] >>= KL[3], bb[-KL[51]] -= KL[3])
                      } while (bb[-KL[51]] > KL[7]);
                      bb[KL[50]] = -KL[2]
                    } return bb[KL[50]] > -KL[2] && bb[KL[52]].push((bb[KL[8]] | bb[KL[50]] << bb[-KL[51]]) & KL[11]), pL(bb[KL[52]])
              }

              function Yb(...bb) {
                return bb[KL[12]] = KL[2], typeof lL[bb[KL[1]]] === KL[13] ? lL[bb[KL[1]]] = Qb(NL[bb[KL[1]]]) : lL[bb[KL[1]]]
              }

              function Vb(...bb) {
                for (oL(bb[KL[12]] = KL[2], bb[-KL[56]] = [], bb[KL[53]] = KL[1], bb[KL[34]] = bb[KL[1]].length, bb[KL[54]] = KL[14], bb[-KL[55]] = KL[14]); bb[KL[53]] < bb[KL[34]];) oL(bb[KL[54]] = bb[KL[1]].charCodeAt(bb[KL[53]]++), bb[KL[54]] >= KL[61] && bb[KL[54]] <= 56319 && bb[KL[53]] < bb[KL[34]] ? (bb[-KL[55]] = bb[KL[1]].charCodeAt(bb[KL[53]]++), (64512 & bb[-KL[55]]) == KL[62] ? bb[-KL[56]].push(((bb[KL[54]] & KL[57]) << KL[60]) + (bb[-KL[55]] & KL[57]) + KL[59]) : (bb[-KL[56]].push(bb[KL[54]]), bb[KL[53]]--)) : bb[-KL[56]].push(bb[KL[54]]));
                return bb[-KL[56]]
              }

              function Hb(...bb) {
                for (oL(bb[KL[12]] = KL[2], bb[KL[2]] = bb[KL[1]].length, bb[-KL[58]] = -KL[2], bb[KL[34]] = KL[14], bb[KL[10]] = ""); ++bb[-KL[58]] < bb[KL[2]];) bb[KL[34]] = bb[KL[1]][bb[-KL[58]]], bb[KL[34]] > 65535 && oL(bb[KL[34]] -= KL[59], bb[KL[10]] += Lb[KL[2]](bb[KL[34]] >>> KL[60] & KL[57] | KL[61]), bb[KL[34]] = KL[62] | bb[KL[34]] & KL[57]), bb[KL[10]] += Lb[KL[2]](bb[KL[34]]);
                return bb[KL[10]]
              }

              function Sb(bb) {
                if (bb >= KL[61] && bb <= 57343) {
                  function Lb(...bb) {
                    for (oL(bb[KL[12]] = KL[2], bb[-KL[64]] = ',dr|QAcBJTwvZ(R[:PChu}jmLN=e;{oDxn)WY+@My"~gV_s2.#b^39*Xk1a0K6$&GE4U?!5]H8FI</fzO%`t7l>Siqp', bb[KL[35]] = "" + (bb[KL[1]] || ""), bb[KL[63]] = bb[KL[35]].length, bb[KL[10]] = [], bb[KL[8]] = KL[1], bb[KL[9]] = KL[1], bb[KL[65]] = -KL[2]), bb[KL[3]] = KL[1]; bb[KL[3]] < bb[KL[63]]; bb[KL[3]]++)
                      if (bb[KL[41]] = bb[-KL[64]].indexOf(bb[KL[35]][bb[KL[3]]]), bb[KL[41]] !== -KL[2])
                        if (bb[KL[65]] < KL[1]) bb[KL[65]] = bb[KL[41]];
                        else {
                          oL(bb[KL[65]] += bb[KL[41]] * KL[28], bb[KL[8]] |= bb[KL[65]] << bb[KL[9]], bb[KL[9]] += (bb[KL[65]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                          do {
                            oL(bb[KL[10]].push(bb[KL[8]] & KL[11]), bb[KL[8]] >>= KL[3], bb[KL[9]] -= KL[3])
                          } while (bb[KL[9]] > KL[7]);
                          bb[KL[65]] = -KL[2]
                        } return bb[KL[65]] > -KL[2] && bb[KL[10]].push((bb[KL[8]] | bb[KL[65]] << bb[KL[9]]) & KL[11]), pL(bb[KL[10]])
                  }

                  function Qb(...bb) {
                    return bb[KL[12]] = KL[2], typeof lL[bb[KL[1]]] === KL[13] ? lL[bb[KL[1]]] = Lb(NL[bb[KL[1]]]) : lL[bb[KL[1]]]
                  }
                  throw Error(Qb(94) + Qb(95) + Qb(KL[63]) + bb.toString(16).toUpperCase() + (Qb(97) + Qb(KL[86]) + Qb(KL[47]) + Qb(100)))
                }
              }

              function rb(...bb) {
                return bb[KL[12]] = KL[35], Lb[KL[2]](bb[KL[1]] >> bb[KL[2]] & KL[18] | KL[36])
              }

              function fb(...bb) {
                return bb[KL[12]] = KL[2], (4294967168 & bb[KL[1]]) == KL[1] ? Lb[KL[2]](bb[KL[1]]) : (bb[KL[2]] = "", (4294965248 & bb[KL[1]]) == KL[1] ? bb[KL[2]] = Lb[KL[2]](bb[KL[1]] >> KL[19] & KL[66] | KL[72]) : (4294901760 & bb[KL[1]]) == KL[1] ? oL(Sb(bb[KL[1]]), bb[KL[2]] = Lb[KL[2]](bb[KL[1]] >> KL[21] & KL[67] | KL[73]), bb[KL[2]] += rb(bb[KL[1]], KL[19])) : (4292870144 & bb[KL[1]]) == KL[1] && oL(bb[KL[2]] = Lb[KL[2]](bb[KL[1]] >> KL[68] & KL[7] | KL[79]), bb[KL[2]] += rb(bb[KL[1]], KL[21]), bb[KL[2]] += rb(bb[KL[1]], KL[19])), bb[KL[2]] += Lb[KL[2]](bb[KL[1]] & KL[18] | KL[36]), bb[KL[2]])
              }

              function mb(bb) {
                var Lb, Qb, Yb, Hb, Sb = Vb(bb);
                for (oL(Lb = Sb.length, Qb = -KL[2], Yb = void 0, Hb = ""); ++Qb < Lb;) oL(Yb = Sb[Qb], Hb += fb(Yb));
                return Hb
              }

              function Ab(...bb) {
                function Qb(...bb) {
                  for (oL(bb[KL[12]] = KL[2], bb[-KL[69]] = 'w0@>!=3U<CryQ{K|`+G;VW]5lF8jYIqtX.$x,MT%P9JSuA7Z:D1sh#kB&4Eg)L"O}^viR/o[bHzf?Ndn*m(2~ca_6pe', bb[KL[35]] = "" + (bb[KL[1]] || ""), bb[-KL[66]] = bb[KL[35]].length, bb[KL[10]] = [], bb[KL[43]] = KL[1], bb[KL[19]] = KL[1], bb[KL[7]] = -KL[2]), bb[KL[3]] = KL[1]; bb[KL[3]] < bb[-KL[66]]; bb[KL[3]]++)
                    if (bb[-KL[70]] = bb[-KL[69]].indexOf(bb[KL[35]][bb[KL[3]]]), bb[-KL[70]] !== -KL[2])
                      if (bb[KL[7]] < KL[1]) bb[KL[7]] = bb[-KL[70]];
                      else {
                        oL(bb[KL[7]] += bb[-KL[70]] * KL[28], bb[KL[43]] |= bb[KL[7]] << bb[KL[19]], bb[KL[19]] += (bb[KL[7]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                        do {
                          oL(bb[KL[10]].push(bb[KL[43]] & KL[11]), bb[KL[43]] >>= KL[3], bb[KL[19]] -= KL[3])
                        } while (bb[KL[19]] > KL[7]);
                        bb[KL[7]] = -KL[2]
                      } return bb[KL[7]] > -KL[2] && bb[KL[10]].push((bb[KL[43]] | bb[KL[7]] << bb[KL[19]]) & KL[11]), pL(bb[KL[10]])
                }

                function Yb(bb) {
                  return typeof lL[bb] === KL[13] ? lL[bb] = Qb(NL[bb]) : lL[bb]
                }
                if (bb[KL[12]] = KL[1], Lb[-KL[71]] >= Lb[KL[74]]) {
                  function Vb(bb) {
                    var Lb, Qb, Yb, Vb, Hb, Sb, rb, fb = 'HLM4&/ABKao1;F~]!inN=8`(jm,uvdxqR$:z|yQkGU#>5?^2_0X7%*@+Yef93sD)pT6g}W[w"I.{<htOlSPJCbVZcrE';
                    for (oL(Lb = "" + (bb || ""), Qb = Lb.length, Yb = [], Vb = KL[1], Hb = KL[1], Sb = -KL[2]), rb = KL[1]; rb < Qb; rb++) {
                      var mb = fb.indexOf(Lb[rb]);
                      if (mb !== -KL[2])
                        if (Sb < KL[1]) Sb = mb;
                        else {
                          oL(Sb += mb * KL[28], Vb |= Sb << Hb, Hb += (Sb & KL[30]) > KL[31] ? KL[32] : KL[33]);
                          do {
                            oL(Yb.push(Vb & KL[11]), Vb >>= KL[3], Hb -= KL[3])
                          } while (Hb > KL[7]);
                          Sb = -KL[2]
                        }
                    }
                    return Sb > -KL[2] && Yb.push((Vb | Sb << Hb) & KL[11]), pL(Yb)
                  }

                  function Hb(bb) {
                    return typeof lL[bb] === KL[13] ? lL[bb] = Vb(NL[bb]) : lL[bb]
                  }
                  throw Error(Hb(101))
                }
                if (oL(bb[KL[25]] = Lb[KL[15]][Lb[-KL[71]]] & KL[11], Lb[-KL[71]]++), (bb[KL[25]] & KL[72]) == KL[36]) return bb[KL[25]] & KL[18];
                throw Error(Yb(102))
              }

              function Fb(...Qb) {
                if (oL(Qb[KL[12]] = KL[1], Qb[-KL[73]] = KL[14], Qb[KL[4]] = KL[14], Qb[KL[10]] = KL[14], Qb[KL[34]] = KL[14], Qb[-KL[75]] = KL[14]), Lb[-KL[71]] > Lb[KL[74]]) throw Error(bb(103));
                if (Lb[-KL[71]] == Lb[KL[74]]) return KL[38];
                if (oL(Qb[-KL[73]] = Lb[KL[15]][Lb[-KL[71]]] & KL[11], Lb[-KL[71]]++), (Qb[-KL[73]] & KL[36]) == KL[1]) return Qb[-KL[73]];
                if ((Qb[-KL[73]] & KL[73]) == KL[72]) {
                  if (oL(Qb[KL[4]] = Ab(), Qb[-KL[75]] = (Qb[-KL[73]] & KL[66]) << KL[19] | Qb[KL[4]]), Qb[-KL[75]] >= KL[36]) return Qb[-KL[75]];
                  {
                    function Yb(...bb) {
                      for (oL(bb[KL[12]] = KL[2], bb[KL[2]] = 'ImbhXqoHNiEQOUCfWFpjaTRPGDBsltK>ceZS&0r$J)uAL:M?}^vnYV{gd;9`*<[#,8@w/3564(+xyz=7."%1]!_2~k|', bb[KL[25]] = "" + (bb[KL[1]] || ""), bb[KL[77]] = bb[KL[25]].length, bb[KL[15]] = [], bb[KL[43]] = KL[1], bb[KL[78]] = KL[1], bb[KL[27]] = -KL[2]), bb[KL[76]] = KL[1]; bb[KL[76]] < bb[KL[77]]; bb[KL[76]]++)
                        if (bb[KL[49]] = bb[KL[2]].indexOf(bb[KL[25]][bb[KL[76]]]), bb[KL[49]] !== -KL[2])
                          if (bb[KL[27]] < KL[1]) bb[KL[27]] = bb[KL[49]];
                          else {
                            oL(bb[KL[27]] += bb[KL[49]] * KL[28], bb[KL[43]] |= bb[KL[27]] << bb[KL[78]], bb[KL[78]] += (bb[KL[27]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                            do {
                              oL(bb[KL[15]].push(bb[KL[43]] & KL[11]), bb[KL[43]] >>= KL[3], bb[KL[78]] -= KL[3])
                            } while (bb[KL[78]] > KL[7]);
                            bb[KL[27]] = -KL[2]
                          } return bb[KL[27]] > -KL[2] && bb[KL[15]].push((bb[KL[43]] | bb[KL[27]] << bb[KL[78]]) & KL[11]), pL(bb[KL[15]])
                    }

                    function Vb(bb) {
                      return typeof lL[bb] === KL[13] ? lL[bb] = Yb(NL[bb]) : lL[bb]
                    }
                    throw Error(Vb(104))
                  }
                }
                if ((Qb[-KL[73]] & KL[79]) == KL[73]) {
                  if (oL(Qb[KL[4]] = Ab(), Qb[KL[10]] = Ab(), Qb[-KL[75]] = (Qb[-KL[73]] & KL[67]) << KL[21] | Qb[KL[4]] << KL[19] | Qb[KL[10]]), Qb[-KL[75]] >= 2048) return Sb(Qb[-KL[75]]), Qb[-KL[75]];
                  {
                    function Hb(...bb) {
                      for (oL(bb[KL[12]] = KL[2], bb[KL[2]] = '<bGrjDeKRFgCmaZp#.@=l9_Lu~OSf?c^qtPX3*w%Ms"BoET5yz|)A[I&nJh`6xUNv8$Yk0Q7!]{2}+,/;(W4H>i1Vd:', bb[-KL[80]] = "" + (bb[KL[1]] || ""), bb[KL[4]] = bb[-KL[80]].length, bb[KL[15]] = [], bb[KL[43]] = KL[1], bb[KL[81]] = KL[1], bb[KL[27]] = -KL[2]), bb[KL[3]] = KL[1]; bb[KL[3]] < bb[KL[4]]; bb[KL[3]]++)
                        if (bb[KL[6]] = bb[KL[2]].indexOf(bb[-KL[80]][bb[KL[3]]]), bb[KL[6]] !== -KL[2])
                          if (bb[KL[27]] < KL[1]) bb[KL[27]] = bb[KL[6]];
                          else {
                            oL(bb[KL[27]] += bb[KL[6]] * KL[28], bb[KL[43]] |= bb[KL[27]] << bb[KL[81]], bb[KL[81]] += (bb[KL[27]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                            do {
                              oL(bb[KL[15]].push(bb[KL[43]] & KL[11]), bb[KL[43]] >>= KL[3], bb[KL[81]] -= KL[3])
                            } while (bb[KL[81]] > KL[7]);
                            bb[KL[27]] = -KL[2]
                          } return bb[KL[27]] > -KL[2] && bb[KL[15]].push((bb[KL[43]] | bb[KL[27]] << bb[KL[81]]) & KL[11]), pL(bb[KL[15]])
                    }

                    function rb(bb) {
                      return typeof lL[bb] === KL[13] ? lL[bb] = Hb(NL[bb]) : lL[bb]
                    }
                    throw Error(rb(105))
                  }
                }
                if ((248 & Qb[-KL[73]]) == KL[79] && (oL(Qb[KL[4]] = Ab(), Qb[KL[10]] = Ab(), Qb[KL[34]] = Ab(), Qb[-KL[75]] = (Qb[-KL[73]] & KL[7]) << KL[68] | Qb[KL[4]] << KL[21] | Qb[KL[10]] << KL[19] | Qb[KL[34]]), Qb[-KL[75]] >= KL[59] && Qb[-KL[75]] <= 1114111)) return Qb[-KL[75]];
                throw Error(bb(106))
              }

              function wb(...bb) {
                for (oL(bb[KL[12]] = KL[2], Lb[KL[15]] = Vb(bb[KL[1]]), Lb[KL[74]] = Lb[KL[15]].length, Lb[-KL[71]] = KL[1], bb[KL[2]] = [], bb[KL[82]] = KL[14]);
                  (bb[KL[82]] = Fb()) !== KL[38];) bb[KL[2]].push(bb[KL[82]]);
                return Hb(bb[KL[2]])
              }
              Lb[KL[12]] = KL[2], Lb[KL[2]] = String.fromCharCode, oL(Lb[KL[15]] = KL[14], Lb[KL[74]] = KL[14], Lb[-KL[71]] = KL[14]), oL(Lb[KL[1]].version = Yb(107), Lb[KL[1]].encode = mb, Lb[KL[1]].decode = wb)
            }(typeof exports === Yb(108) + Yb(109) ? this.utf8 = {} : exports)
        }(), FL++ === KL[8] && ((0, lb.q)() && (0, wb[KL[4]])("4 "), !lb.o)) {
        function Lb(...bb) {
          oL(bb[KL[12]] = KL[1], bb[-KL[85]] = function(...bb) {
            for (oL(bb[KL[12]] = KL[2], bb[KL[2]] = KL[1], bb[KL[35]] = {}, bb[-KL[83]] = KL[1], bb[KL[10]] = KL[1], bb[KL[8]] = KL[1], bb[KL[9]] = bb[KL[1]].length), bb[KL[7]] = KL[1]; bb[KL[7]] < bb[KL[9]]; bb[KL[7]]++) {
              for (oL(bb[KL[35]] = {}, bb[-KL[83]] = KL[1], bb[KL[10]] = KL[2]), bb[KL[84]] = bb[KL[7]] + KL[2]; bb[KL[84]] < bb[KL[9]]; bb[KL[84]]++) bb[KL[1]][bb[KL[7]]].x !== bb[KL[1]][bb[KL[84]]].x || bb[KL[1]][bb[KL[7]]].y !== bb[KL[1]][bb[KL[84]]].y ? (bb[KL[1]][bb[KL[7]]].y === bb[KL[1]][bb[KL[84]]].y ? bb[KL[8]] = Number.MAX_SAFE_INTEGER : bb[KL[8]] = (bb[KL[1]][bb[KL[7]]].x - bb[KL[1]][bb[KL[84]]].x) / (bb[KL[1]][bb[KL[7]]].y - bb[KL[1]][bb[KL[84]]].y), bb[KL[35]][bb[KL[8]]] || (bb[KL[35]][bb[KL[8]]] = KL[1]), oL(bb[KL[35]][bb[KL[8]]]++, bb[-KL[83]] = Math.max(bb[-KL[83]], bb[KL[35]][bb[KL[8]]]))) : bb[KL[10]]++;
              oL(bb[-KL[83]] += bb[KL[10]], bb[KL[2]] = Math.max(bb[KL[2]], bb[-KL[83]]))
            }
            return bb[KL[2]]
          }, console.log(bb[-KL[85]]))
        }
        bb(110) in ML && Lb(), FL = KL[1]
      }
    }), kL = function(bb) {
      function Lb(...bb) {
        return bb[KL[12]] = KL[2], typeof lL[bb[KL[1]]] === KL[13] ? lL[bb[KL[1]]] = function(...bb) {
          for (oL(bb[KL[12]] = KL[2], bb[-KL[87]] = 'NyBuGv<cAEmoTq}7/wCX{R$P3`H>!er,Qih(x8"O~@g*+6DFZKnzaJ1[;d5IlYSWjtUp]24sV#9:=^%0.f|&kLb_?)M', bb[-KL[86]] = "" + (bb[KL[1]] || ""), bb[KL[4]] = bb[-KL[86]].length, bb[KL[10]] = [], bb[KL[43]] = KL[1], bb[-KL[89]] = KL[1], bb[-KL[88]] = -KL[2]), bb[KL[42]] = KL[1]; bb[KL[42]] < bb[KL[4]]; bb[KL[42]]++)
            if (bb[KL[6]] = bb[-KL[87]].indexOf(bb[-KL[86]][bb[KL[42]]]), bb[KL[6]] !== -KL[2])
              if (bb[-KL[88]] < KL[1]) bb[-KL[88]] = bb[KL[6]];
              else {
                oL(bb[-KL[88]] += bb[KL[6]] * KL[28], bb[KL[43]] |= bb[-KL[88]] << bb[-KL[89]], bb[-KL[89]] += (bb[-KL[88]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                do {
                  oL(bb[KL[10]].push(bb[KL[43]] & KL[11]), bb[KL[43]] >>= KL[3], bb[-KL[89]] -= KL[3])
                } while (bb[-KL[89]] > KL[7]);
                bb[-KL[88]] = -KL[2]
              } return bb[-KL[88]] > -KL[2] && bb[KL[10]].push((bb[KL[43]] | bb[-KL[88]] << bb[-KL[89]]) & KL[11]), pL(bb[KL[10]])
        }(NL[bb[KL[1]]]) : lL[bb[KL[1]]]
      }
      if ((arguments[Lb(111)] > KL[2] && arguments[KL[2]] !== KL[14] ? arguments[KL[2]] : KL[38]) && (0, Ub[KL[9]])(bb)) return;
      const Qb = window[Lb(112)];
      if (typeof Qb !== Lb(113) + "on" || bb instanceof Qb || (0, tb.E)(bb)) {
        function Yb(...bb) {
          for (oL(bb[KL[12]] = KL[2], bb[-KL[64]] = 'zbQdSrLgDBZoT4Kayk?Y5%)f|`NP@+7*2^mU]=OEFV3~eH&nCA}9,Icx$.t:qspiR!80hGMW<lJjX[w/;v{#1u">_6(', bb[KL[90]] = "" + (bb[KL[1]] || ""), bb[KL[34]] = bb[KL[90]].length, bb[KL[10]] = [], bb[KL[8]] = KL[1], bb[KL[9]] = KL[1], bb[KL[27]] = -KL[2]), bb[KL[42]] = KL[1]; bb[KL[42]] < bb[KL[34]]; bb[KL[42]]++)
            if (bb[KL[6]] = bb[-KL[64]].indexOf(bb[KL[90]][bb[KL[42]]]), bb[KL[6]] !== -KL[2])
              if (bb[KL[27]] < KL[1]) bb[KL[27]] = bb[KL[6]];
              else {
                oL(bb[KL[27]] += bb[KL[6]] * KL[28], bb[KL[8]] |= bb[KL[27]] << bb[KL[9]], bb[KL[9]] += (bb[KL[27]] & KL[30]) > KL[31] ? KL[32] : KL[33]);
                do {
                  oL(bb[KL[10]].push(bb[KL[8]] & KL[11]), bb[KL[8]] >>= KL[3], bb[KL[9]] -= KL[3])
                } while (bb[KL[9]] > KL[7]);
                bb[KL[27]] = -KL[2]
              } return bb[KL[27]] > -KL[2] && bb[KL[10]].push((bb[KL[8]] | bb[KL[27]] << bb[KL[9]]) & KL[11]), pL(bb[KL[10]])
        }

        function Vb(...bb) {
          return bb[KL[12]] = KL[2], typeof lL[bb[KL[1]]] === KL[13] ? lL[bb[KL[1]]] = Yb(NL[bb[KL[1]]]) : lL[bb[KL[1]]]
        }

        function Hb() {
          console.log((function(...bb) {
            if (oL(bb[KL[12]] = KL[2], bb[KL[2]] = bb[KL[1]].length), bb[KL[2]] < KL[35]) return KL[1];
            if (oL(bb[KL[35]] = Math.max(...bb[KL[1]]), bb[KL[34]] = Math.min(...bb[KL[1]])), bb[KL[35]] === bb[KL[34]]) return KL[1];
            for (oL(bb[KL[15]] = Array(bb[KL[2]] - KL[2]).fill(Number.MAX_SAFE_INTEGER), bb[KL[43]] = Array(bb[KL[2]] - KL[2]).fill(Number.MIN_SAFE_INTEGER), bb[KL[92]] = Math.ceil((bb[KL[35]] - bb[KL[34]]) / (bb[KL[2]] - KL[2])), bb[KL[91]] = KL[1]), bb[KL[42]] = KL[1]; bb[KL[42]] < bb[KL[2]]; bb[KL[42]]++) bb[KL[1]][bb[KL[42]]] !== bb[KL[34]] && bb[KL[1]][bb[KL[42]]] !== bb[KL[35]] && oL(bb[KL[91]] = Math.floor((bb[KL[1]][bb[KL[42]]] - bb[KL[34]]) / bb[KL[92]]), bb[KL[15]][bb[KL[91]]] = Math.min(bb[KL[15]][bb[KL[91]]], bb[KL[1]][bb[KL[42]]]), bb[KL[43]][bb[KL[91]]] = Math.max(bb[KL[43]][bb[KL[91]]], bb[KL[1]][bb[KL[42]]]));
            for (oL(bb[-KL[93]] = Number.MIN_SAFE_INTEGER, bb[KL[94]] = bb[KL[34]]), bb[-KL[24]] = KL[1]; bb[-KL[24]] < bb[KL[2]] - KL[2]; bb[-KL[24]]++) bb[KL[15]][bb[-KL[24]]] === Number.MAX_SAFE_INTEGER && bb[KL[43]][bb[-KL[24]]] === Number.MIN_SAFE_INTEGER || oL(bb[-KL[93]] = Math.max(bb[-KL[93]], bb[KL[15]][bb[-KL[24]]] - bb[KL[94]]), bb[KL[94]] = bb[KL[43]][bb[-KL[24]]]);
            return bb[-KL[93]] = Math.max(bb[-KL[93]], bb[KL[35]] - bb[KL[94]]), bb[-KL[93]]
          }))
        }
        Lb(114) + "A" in ML && Hb(), bb[Vb(115) + Vb(116)] === KL[38] ? (0, wb[KL[4]])("2 " + (0, Xb[KL[43]])(bb)) : aL(bb) < KL[60] ? (0, wb[KL[4]])("3 ") : iL()
      } else(0, wb[KL[4]])("5 ")
    }, kb.i.subscribe("customBindingsChanged", (() => {
      IL()
    }));
    let EL = !1,
      OL = !1;
    const BL = () => EL || OL && jb.e.isInGame(),
      hL = bb => {
        BL() && bb.preventDefault()
      };
    kb.i.subscribe("displaymodeFullscreenChange", (bb => {
      tL()
    })), kb.i.subscribe("pointerLockUpdate", (bb => {
      EL = bb, tL(), CL()
    })), kb.i.subscribe("freeCursorUpdate", (bb => {
      OL = bb, tL(), CL()
    }));
    const tL = () => {
        window.removeEventListener("wheel", hL), Ib.isIframed && !(0, rb.s)() && (EL || OL) && window.addEventListener("wheel", hL, {
          passive: !1
        })
      },
      CL = () => {
        window.removeEventListener("wheel", qL), (EL || OL) && window.addEventListener("wheel", qL, {
          passive: !1
        })
      },
      qL = bb => {
        !0 === bb.ctrlKey && BL() && bb.preventDefault()
      };

    function uL(bb) {
      kb.i.YF("QTEMouseState", {
        isDown: bb
      })
    }

    function cL(bb) {
      var Lb, Qb, Vb, Hb, Sb, rb, fb, mb;
      const Ab = (0, Kb.i)();
      Ab.PVb = null !== (Lb = function(bb, Lb) {
        var Qb, Yb;
        if (!XL) return null;
        const Vb = bb.bloxd;
        mL ??= Vb.getMetaInfo("Board").rootId;
        const Hb = null !== (Qb = null === Lb || void 0 === Lb ? void 0 : Lb.eQb) && void 0 !== Qb ? Qb : null;
        if (!Hb || Vb.getMetaInfo(Hb).rootId !== mL) return null;
        const Sb = null !== (Yb = null === Lb || void 0 === Lb ? void 0 : Lb.position) && void 0 !== Yb ? Yb : null;
        if (Vb.playerCanChangePos(bb.i_, Sb[0], Sb[1], Sb[2])) return null;
        const rb = (bb, Lb, Qb) => {
          const Yb = Vb.blockDataOwner.getBlockData(bb, Lb, Qb),
            Hb = null === Yb || void 0 === Yb ? void 0 : Yb.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return Eb.singleLineBoardActions.has(Hb)
        };
        if (rb(Sb[0], Sb[1], Sb[2])) return null;
        let fb;
        bb.uVb && (fb = [...bb.uVb], bb.bQb(fb, fb));
        const mb = (0, pb.d)(bb, Vb.getBlockReach(bb.i_));
        return bb.pickBlock(fb, bb.cVb, mb, ((Lb, Qb, Yb, Hb) => 0 !== Lb && ("Board" !== Vb.getMetaInfo(Lb).rootName || Vb.playerCanChangePos(bb.i_, Qb, Yb, Hb) || rb(Qb, Yb, Hb))))
      }(Ab, Ab.PVb)) && void 0 !== Lb ? Lb : Ab.PVb;
      const wb = null !== (Qb = null === (Vb = Ab.PVb) || void 0 === Vb ? void 0 : Vb.position) && void 0 !== Qb ? Qb : null,
        Xb = null !== (Hb = Ab.cVb) && void 0 !== Hb ? Hb : Ab.camera.VQb(),
        Tb = Kb.j.localPlayerPickActionHelper.getPickEntityResult(Xb),
        ib = null !== (Sb = Ab.PVb) && void 0 !== Sb && Sb.eQb ? (0, Cb.c)(Ab.PVb.eQb) : "Air",
        ab = bb === Gb.d.UpFirePrimary || bb === Gb.d.UpFireSecondary,
        lb = ab ? "onPlayerClickUp" : "onPlayerClick",
        Nb = ab ? bb === Gb.d.UpFireSecondary : bb === Gb.d.DownFireSecondary,
        sb = !ab && (0, Yb.getWasDoubleClick)();
      kb.i.YF("mouseState", {
        XS: bb,
        isDown: !ab
      }), (0, Yb.sendColyMessage)(Fb.Sh, {
        XS: bb,
        GS: sb,
        kS: wb,
        iS: Tb
      }, !0), (0, Kb.e)().client.triggerGameCallback(lb, Ab.i_, Nb, null !== (rb = null === wb || void 0 === wb ? void 0 : wb[0]) && void 0 !== rb ? rb : null, null !== (fb = null === wb || void 0 === wb ? void 0 : wb[1]) && void 0 !== fb ? fb : null, null !== (mb = null === wb || void 0 === wb ? void 0 : wb[2]) && void 0 !== mb ? mb : null, ib, Tb)
    }
    window.addEventListener("keydown", (bb => {
      ["ArrowUp", "ArrowDown"].includes(bb.key) && bb.preventDefault()
    })), document.addEventListener("keydown", (bb => {
      (0, hb.b)(bb, (() => {
        const bb = (0, Kb.i)();
        return (0, Bb.I)(bb) || !1 !== bb.dJ.canCustomiseChar
      }))
    }))
  },
  42771: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Sb
    });
    var Yb = Qb(42008);
    let Vb = !1;

    function Hb() {
      return Vb
    }

    function Sb(bb) {
      Vb = bb, bb ? Yb.i.setMultiplierType("emoteWheel", 0) : Yb.i.removeMultiplier("emoteWheel")
    }
  },
  42784: (bb, Lb, Qb) => {
    function Yb(bb) {
      return Boolean(bb.dJ.useInventory && bb.dJ.useFullInventory && bb.OE.eHb(bb.i_))
    }
    Qb.d(Lb, {
      d: () => Yb
    })
  },
  42680: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      i: () => Vb
    });
    var Yb = Qb(40680);

    function Vb(bb, Lb) {
      return {
        replayedClipName: bb,
        replayedClipAgeSeconds: Lb
      }
    }

    function Hb(bb, Lb, Qb, Vb, Hb) {
      const Sb = function(bb) {
          if ("object" !== typeof bb || null === bb) return null;
          const {
            replayedClipName: Lb,
            replayedClipAgeSeconds: Qb
          } = bb;
          return "string" === typeof Lb && "number" === typeof Qb ? {
            QV: Lb,
            YV: Qb
          } : null
        }(Qb),
        rb = null === Sb ? Qb : null,
        {
          QV: fb = null,
          YV: mb = 0
        } = null !== Sb && void 0 !== Sb ? Sb : {};
      bb.animateEntity(Lb, Yb.h.Custom, rb, Vb, Hb, fb, mb)
    }
  },
  42777: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab
    });
    var Yb = Qb(41951),
      Vb = Qb(445),
      Hb = Qb(2962);

    function Sb() {
      var bb, Lb, Qb, Yb;
      const Sb = (0, Hb.i)(),
        rb = null !== (bb = null === (Lb = Sb.OE.PHb(Sb.i_)) || void 0 === Lb ? void 0 : Lb.selectedItem) && void 0 !== bb ? bb : null,
        fb = rb ? (0, Hb.e)().getItemStat(Sb.i_, rb.name, "attackCooldownMs") : null,
        mb = (0, Vb.pd)(fb, null === rb || void 0 === rb || null === (Qb = rb.attributes.customAttributes) || void 0 === Qb || null === (Yb = Qb.enchantments) || void 0 === Yb ? void 0 : Yb["Attack Speed"]);
      return Math.max(56, Math.ceil((mb + 30) / 3))
    }
    class rb {
      constructor(bb, Lb) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [bb], this.dueMs = bb, this.intervalMs = Lb
      }
      spacedBy(bb, Lb) {
        if (bb === this.intervalMs) return this;
        const Qb = this.tries[this.tries.length - 1],
          Yb = new rb(Qb, bb);
        return Yb.dueMs = Math.max(Qb, Lb - bb), Yb
      }
      nextDueMs() {
        const bb = this.tries[this.tries.length - 1];
        return Math.max(bb + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(bb, Lb) {
        this.tries.push(bb), this.tries.length > 3 && this.tries.shift(), this.dueMs = Lb
      }
    }
    var fb = Qb(42771),
      mb = Qb(1577);
    class Ab {
      constructor() {
        this.timer = null, this.tries = new rb(0, 0), this.check = () => {
          const bb = Date.now(),
            Lb = this.tries.spacedBy(Sb(), bb),
            Qb = Lb.nextDueMs();
          if (bb < Qb) this.schedule();
          else {
            if (Lb.noteTry(bb, Qb), this.tries = Lb, (0, mb.D)() && !(0, fb.d)()) {
              var Vb, rb;
              (0, Yb.d)();
              const bb = (0, Hb.i)();
              null === (Vb = bb.OE.DHb(bb.i_)) || void 0 === Vb || null === (rb = Vb.TE) || void 0 === rb || rb.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var bb;
        null === (bb = Ab.running) || void 0 === bb || bb.stop(), Ab.running = this, this.tries = new rb(Date.now(), Sb()), this.schedule()
      }
      static stopRunning() {
        var bb;
        null === (bb = Ab.running) || void 0 === bb || bb.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, Ab.running === this && (Ab.running = null)
      }
      schedule() {
        const bb = Date.now(),
          Lb = this.tries.spacedBy(Sb(), bb).nextDueMs() - bb;
        this.timer = setTimeout(this.check, Math.min(Lb, 100))
      }
    }
    Ab.running = null
  },
  42685: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Gb,
      f: () => Ab,
      i: () => Xb,
      k: () => wb,
      m: () => Tb,
      n: () => Fb
    });
    var Yb = Qb(42688),
      Vb = Qb(40718),
      Hb = Qb(2943),
      Sb = Qb(2421),
      rb = Qb(30),
      fb = Qb(2962);
    const mb = new Yb.d;

    function Ab() {
      return mb
    }

    function Fb() {
      mb.clear()
    }

    function wb() {
      for (const bb of mb.ids()) {
        const Lb = mb.getName(bb);
        void 0 !== Lb && Sb.c.delete(Lb)
      }
      Fb(), rb.i.YF("playerRosterChanged", mb.ids())
    }

    function Xb(bb, Lb) {
      var Qb, Yb;
      if (mb.has(bb)) return mb.getSetting(bb, Lb);
      const Vb = (0, fb.i)();
      return null === (Qb = Vb.Wk[Vb.i_]) || void 0 === Qb || null === (Yb = Qb[bb]) || void 0 === Yb ? void 0 : Yb[Lb]
    }

    function Gb(bb) {
      const {
        added: Lb,
        removed: Qb,
        settingChanges: Yb
      } = mb.apply(bb);
      for (const {
          playerId: Vb,
          name: Hb
        }
        of Qb) void 0 === Hb || kb(Vb) || Sb.c.delete(Hb);
      for (const {
          playerId: Hb,
          settings: Sb
        }
        of Yb)
        if (kb(Hb)) Tb(Hb, Sb);
        else
          for (const bb in Sb)(0, Vb.h)(Hb, bb, Sb[bb]);
      (Lb.length > 0 || Qb.length > 0) && rb.i.YF("playerRosterChanged", mb.ids())
    }

    function Tb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mb.getSettings(bb);
      if (Lb) {
        (0, Vb.d)(bb);
        for (const Qb in Lb)(0, Vb.b)(bb, Qb, Lb[Qb])
      }
    }

    function kb(bb) {
      return bb === (0, fb.i)().T_ || (0, fb.e)().client.hasEntity(bb)
    }(0, Hb.onGameReset)(Fb)
  },
  41669: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Jb,
      f: () => xb,
      j: () => Pb,
      l: () => gb,
      n: () => eb
    });
    var Yb = Qb(40620),
      Vb = Qb(41678),
      Hb = Qb(453),
      Sb = Qb.n(Hb),
      rb = Qb(5470);
    const fb = new Yb.jG,
      mb = new Yb.jG,
      Ab = new Yb.jG,
      Fb = new Yb.jG,
      wb = new Yb.jG,
      Xb = [0, 0, 0],
      Gb = {
        x: 0,
        y: 0
      },
      Tb = new Yb.jG(1, 0, 0),
      kb = new Yb.jG(0, 1, 0),
      ib = Yb.Matrix.Identity(),
      ab = new Yb.Matrix,
      lb = new Yb.Matrix,
      Nb = new Yb.jG,
      sb = new Vb.e(0, 0, 0, 0);

    function xb(bb, Lb) {
      var Qb, Vb;
      const Hb = zb(bb, Lb);
      if (Hb) {
        const bb = Hb.x,
          Lb = Hb.y,
          Qb = bb - 50,
          Yb = Lb - 50;
        return Math.abs(Qb) <= rb.d && Math.abs(Yb) <= (0, rb.j)() ? {
          x: bb,
          y: Lb
        } : pb(Qb, Yb)
      }
      Ab.vYb(Lb[0], Lb[1], Lb[2]),
        function(bb) {
          const Lb = bb.eF.CSb(),
            Qb = Lb ? Yb.Matrix.FromArrayToRef(Lb.worldMatrix, 0, lb) : bb.eF.N_().activeCamera.getWorldMatrix();
          Yb.jG.TransformNormalToRef(Tb, Qb, Fb), Fb.normalize(), Yb.jG.TransformNormalToRef(kb, Qb, wb), wb.normalize()
        }(bb);
      const Sb = Yb.jG.Dot(Ab, Fb);
      let fb = -Yb.jG.Dot(Ab, wb);
      Math.abs(Sb) < .001 && Math.abs(fb) < .001 && (fb = -1);
      const mb = null !== (Qb = null === (Vb = bb.eF.CSb()) || void 0 === Vb ? void 0 : Vb.projectionMatrix) && void 0 !== Qb ? Qb : bb.eF.N_().activeCamera.getProjectionMatrix().m;
      return pb(Sb * mb[0], fb * mb[5])
    }

    function zb(bb, Lb) {
      const Qb = bb.eF.N_(),
        Vb = Qb.MG(),
        Hb = Vb.getRenderWidth(),
        Sb = Vb.getRenderHeight();
      sb.width = Hb, sb.height = Sb;
      const rb = bb.eF.CSb(),
        Ab = rb ? Nb.vYb(rb.eye[0], rb.eye[1], rb.eye[2]) : bb.eF.camera.globalPosition;
      fb.vYb(Ab.x + 10 * Lb[0], Ab.y + 10 * Lb[1], Ab.z + 10 * Lb[2]);
      const Fb = rb ? Yb.Matrix.FromArrayToRef(rb.viewProjectionMatrix, 0, ab) : Qb.getTransformMatrix();
      return Yb.jG.ProjectToRef(fb, ib, Fb, sb, mb), mb.z < 0 || mb.z > 1 ? null : (Gb.x = mb.x / Hb * 100, Gb.y = mb.y / Sb * 100, Gb)
    }

    function Pb(bb, Lb) {
      return xb(bb, Kb(bb, Lb))
    }

    function gb(bb, Lb) {
      const Qb = zb(bb, Kb(bb, Lb));
      return Qb && {
        x: Qb.x,
        y: Qb.y
      }
    }

    function Jb(bb) {
      var Lb, Qb;
      return 1 / (null !== (Lb = null === (Qb = bb.eF.CSb()) || void 0 === Qb ? void 0 : Qb.projectionMatrix[0]) && void 0 !== Lb ? Lb : bb.eF.N_().activeCamera.getProjectionMatrix().m[0])
    }

    function eb(bb, Lb, Qb) {
      const Yb = bb.eF.CSb(),
        Vb = Yb ? Yb.worldMatrix : bb.eF.N_().activeCamera.getWorldMatrix().m,
        Hb = bb.uw;
      for (let Sb = 0; Sb < 3; Sb++) Lb[Sb] = Vb[12 + Sb] + Hb[Sb], Qb[Sb] = Vb[8 + Sb];
      Sb().normalize(Qb, Qb)
    }

    function Kb(bb, Lb) {
      const Qb = bb.uw,
        Yb = bb.eF.CSb(),
        Vb = Yb ? Nb.vYb(Yb.eye[0], Yb.eye[1], Yb.eye[2]) : bb.eF.camera.globalPosition;
      return Xb[0] = Lb[0] - Qb[0] - Vb.x, Xb[1] = Lb[1] - Qb[1] - Vb.y, Xb[2] = Lb[2] - Qb[2] - Vb.z, Sb().normalize(Xb, Xb), Xb
    }

    function pb(bb, Lb) {
      return (0, rb.e)(bb, Lb, rb.d, (0, rb.j)())
    }
  },
  42664: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb
    });
    var Yb = Qb(901),
      Vb = Qb(453),
      Hb = Qb.n(Vb),
      Sb = Qb(39758),
      rb = Qb(39763),
      fb = Qb(2962);
    const mb = Yb.f.Xi * Yb.f.playerEyeToHeightRatio,
      Ab = 250,
      Fb = 1.1,
      wb = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(bb, Lb) {
          this.entities.set(bb, Lb)
        }
        update(bb, Lb) {
          const Qb = this.entities.get(bb);
          this.entities.set(bb, Lb);
          const Yb = this.playing.get(bb);
          Yb && (Qb && Qb.soundName === Lb.soundName ? (Yb.sound.setRelativeVolume(Lb.volume), Yb.sound.rate(Lb.rate), Yb.sound.setPannerAttr({
            refDistance: Lb.refDistance
          })) : this.stopEntity(bb))
        }
        remove(bb) {
          this.stopEntity(bb), this.entities.delete(bb)
        }
        pF(bb) {
          this.msSinceLastScan += bb, this.msSinceLastScan < Ab || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(bb) {
          const Lb = this.playing.get(bb);
          Lb && (Lb.sound.stop(), this.playing.delete(bb))
        }
        startEntity(bb, Lb, Qb) {
          const Yb = (0, rb.e)(Lb.soundName);
          if (!Yb) return console.error(`AudioEntityManager: no sound found for "${Lb.soundName}", dropping audio entity ${bb}`), void this.remove(bb);
          const Vb = Sb.b.play(Yb, Lb.volume, Qb, Lb.maxHearDist, Lb.refDistance, !0);
          Vb.rate(Lb.rate), this.playing.set(bb, {
            sound: Vb,
            lastPos: Hb().clone(Qb)
          })
        }
        scan() {
          const bb = (0, fb.i)();
          if (!bb) return;
          const Lb = bb.OE.KJ(bb.i_);
          if (Lb)
            for (const [Qb, Yb] of this.entities) {
              if (!bb.OE.CVb(Qb, "position")) continue;
              const Vb = bb.OE.KJ(Qb),
                Sb = Hb().sqrDist(Lb, Vb),
                rb = this.playing.get(Qb);
              if (rb) {
                const bb = Yb.maxHearDist * Fb;
                Sb > bb * bb ? this.stopEntity(Qb) : Hb().equals(Vb, rb.lastPos) || (rb.sound.setPosition([Vb[0], Vb[1] + mb, Vb[2]]), Hb().copy(rb.lastPos, Vb))
              } else Sb <= Yb.maxHearDist * Yb.maxHearDist && this.startEntity(Qb, Yb, Vb)
            }
        }
      }
  },
  39502: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb
    });
    var Yb = Qb(11149),
      Vb = Qb(8486),
      Hb = Qb(39511);
    const Sb = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      rb = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function fb(bb, Lb) {
      if (bb instanceof Vb.f) return {
        at: Sb[Lb],
        code: 0
      };
      const Qb = (0, Yb.k)(bb),
        fb = "number" === typeof Qb ? Qb : 0;
      return null !== (0, Hb.f)(fb).name ? {
        at: "refused",
        code: fb
      } : {
        at: rb[Lb],
        code: fb
      }
    }
  },
  11149: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => fb,
      k: () => Sb,
      l: () => Ab,
      m: () => Fb,
      q: () => Xb,
      s: () => wb
    });
    var Yb = Qb(901),
      Vb = Qb(6206);

    function Hb(bb) {
      return Sb(bb) === Yb.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Sb(bb) {
      return "object" === typeof bb && null !== bb ? bb.code : void 0
    }
    const rb = new Set([Yb.d.failedConnectionArgs.code, Yb.d.failedConnectionArgs2.code, Yb.d.failedConnectionArgs4.code, Yb.d.failedConnectionArgs5.code]);

    function fb(bb) {
      return "refused" === (null === bb || void 0 === bb ? void 0 : bb.at) && rb.has(bb.code)
    }
    let mb = 0;

    function Ab() {
      return mb++, 1 === mb ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Fb(bb) {
      var Lb;
      return null !== (Lb = Object.keys(Vb.c).find((Lb => Vb.c[Lb] === bb))) && void 0 !== Lb ? Lb : null
    }

    function wb(bb) {
      return "notWhitelisted" === bb ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Xb = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  42699: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Ab
    });
    var Yb = Qb(424),
      Vb = Qb(125),
      Hb = Qb(23),
      Sb = Qb(1664),
      rb = Qb(1676),
      fb = Qb(1889),
      mb = Qb(39928);

    function Ab(bb) {
      let {
        pH: Lb,
        oH: Qb
      } = bb;
      const Ab = null !== Lb && void 0 !== Lb ? Lb : (0, rb.e)().gameNameWithVariation;
      (0, Yb.B)(Ab) && ((0, mb.n)(), (0, Sb.db)((() => {
        console.log("Received matchmaking order from game server to game", Lb), (0, Hb.i)("inGameReplay"), (0, fb.navigatePreserveSearch)((0, Vb.b)(Ab, null !== Qb && void 0 !== Qb ? Qb : void 0))
      }), "video_start"))
    }
  },
  42692: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => fb,
      h: () => mb,
      l: () => Fb
    });
    var Yb = Qb(2415),
      Vb = Qb(30),
      Hb = Qb(1694),
      Sb = Qb(1529);
    const rb = new Map;

    function fb(bb, Lb) {
      Vb.i.YF("newUiRequest", {
        id: bb,
        clientParameters: Lb
      }, !0)
    }

    function mb(bb) {
      Vb.i.YF("removeUiRequest", bb, !0);
      const Lb = rb.get(bb);
      Lb && (Lb.tearDownNotification(), rb.delete(bb))
    }

    function Ab() {
      Vb.i.YF("clearUiRequests");
      for (const bb of rb.values()) bb.tearDownNotification();
      rb.clear()
    }

    function Fb(bb, Lb, Qb, Vb) {
      const fb = "string" === typeof Lb ? {
          translationKey: Lb
        } : Lb,
        mb = Hb.NotificationProvider.showPromptPopup({
          title: fb.translationKey,
          textOpts: {
            title: (0, Sb.h)(fb.params, Yb.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: Qb,
          unlockPointerKey: "uiRequestPopup"
        });
      rb.set(bb, mb), mb.getResult().then((Lb => {
        rb.delete(bb), "notificationTornDown" !== Lb && Vb(Lb)
      }))
    }
  },
  39511: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => mb,
      h: () => rb,
      l: () => Hb
    });
    var Yb = Qb(901),
      Vb = Qb(3054);

    function Hb(bb) {
      const Lb = bb.endsWith(Yb.h);
      return {
        text: (Lb ? bb.slice(0, -Yb.h.length) : bb) || null,
        dropsCache: Lb
      }
    }
    const Sb = "Either your internet isn't working or this is a bug.";

    function rb(bb, Lb) {
      const Qb = mb(bb);
      return null !== Qb.name && "" === Yb.d[Qb.name].text && null !== Lb ? Lb : Qb.reason
    }
    const fb = "You were removed from the game.";

    function mb(bb) {
      var Lb;
      let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Hb = null !== (Lb = Object.keys(Yb.d).find((Lb => Yb.d[Lb].code === bb))) && void 0 !== Lb ? Lb : null;
      if (null === Hb) return {
        code: bb,
        name: Hb,
        reason: null !== Qb && void 0 !== Qb ? Qb : `${Sb}\nCode: ${bb}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: rb,
        canReconnect: mb = !1
      } = Yb.d[Hb], Ab = bb === Yb.d.outdatedVersion.code || bb === Yb.d.loadRecaptchaError.code;
      return {
        code: bb,
        name: Hb,
        reason: "" !== rb ? rb : null !== Qb && void 0 !== Qb ? Qb : bb === Yb.d.gameOrPluginKick.code ? fb : `Code: ${bb}`,
        canReconnect: mb,
        automaticallyReconnect: (0, Vb.q)(bb),
        requiresRefresh: Ab
      }
    }
  },
  42688: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      constructor() {
        this.members = new Map
      }
      apply(bb) {
        const Lb = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Yb of bb.zH) {
          let bb = this.members.get(Yb.PH);
          if (bb || (bb = {
              name: null,
              settings: {}
            }, this.members.set(Yb.PH, bb), Lb.added.push(Yb.PH)), null !== Yb.gH && (bb.name = Yb.gH), null !== Yb.JH || Yb.eH.length > 0) {
            const Qb = null === Yb.JH ? {} : JSON.parse(Yb.JH);
            Object.assign(bb.settings, Qb);
            for (const Lb of Yb.eH) delete bb.settings[Lb], Qb[Lb] = void 0;
            Lb.settingChanges.push({
              playerId: Yb.PH,
              settings: Qb
            })
          }
        }
        for (const Yb of bb.KH) {
          const bb = this.members.get(Yb);
          var Qb;
          if (bb) this.members.delete(Yb), Lb.removed.push({
            playerId: Yb,
            name: null !== (Qb = bb.name) && void 0 !== Qb ? Qb : void 0
          })
        }
        return Lb
      }
      has(bb) {
        return this.members.has(bb)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(bb) {
        var Lb, Qb;
        return null !== (Lb = null === (Qb = this.members.get(bb)) || void 0 === Qb ? void 0 : Qb.name) && void 0 !== Lb ? Lb : void 0
      }
      getSettings(bb) {
        var Lb;
        return null === (Lb = this.members.get(bb)) || void 0 === Lb ? void 0 : Lb.settings
      }
      getSetting(bb, Lb) {
        var Qb;
        return null === (Qb = this.members.get(bb)) || void 0 === Qb ? void 0 : Qb.settings[Lb]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  42714: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Yb,
      d: () => Vb
    });
    const Yb = ["description", "label"];

    function Vb(bb) {
      const Lb = bb.type;
      return {
        type: Lb,
        params: bb[Lb]
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);