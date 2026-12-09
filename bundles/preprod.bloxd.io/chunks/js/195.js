export const id = 195;
export const ids = [195];
export const modules = {
  43441: (tt, pt, ht) => {
    function Lt(tt) {
      return !(!tt.lobbyLeaderboardInfo && !tt.lobbyManage)
    }
    ht.d(pt, {
      c: () => Lt
    })
  },
  43366: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(26),
      Rt = ht(2419);

    function At(tt) {
      let {
        taskId: pt,
        progress: ht
      } = tt;
      const Lt = Rt.d.get("_tasks");
      null !== Lt && void 0 !== Lt && Lt[pt] && Rt.d.apply({
        _tasks: {
          ...Lt,
          [pt]: {
            ...Lt[pt],
            progress: ht
          }
        }
      })
    }
    Lt.m.subscribe("clientTaskProgress", (tt => {
      At(tt)
    }))
  },
  43307: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bh,
      e: () => Rh,
      i: () => Ah
    });
    var Lt = ht(3006),
      Rt = ht(707),
      At = ht(864),
      bt = ht(732),
      Ut = ht(39),
      Gt = ht(3028),
      et = ht(3132),
      kt = ht(3103),
      mt = ht(417);
    const Tt = new WeakMap;
    class Ot {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          ZOt: !0
        };
        this.callbacks = pt, this.options = ht, this.hbt = void 0, this.sessionId = void 0, this.mD = [], this.yOt = !1, this.Wr = !1, this.NOt = void 0, this.bD = 0, this.OE = 0, this.wOt = (tt, pt) => {
          if (this.Wr) return;
          const ht = Number(tt);
          this.yOt ? this.xOt(ht, pt) : this.mD.push({
            id: ht,
            payload: pt
          })
        }, this.dispose = () => {
          this.Wr || (this.Wr = !0, Tt.delete(this), this.mD.length = 0, this.NOt())
        }, this.hbt = tt, this.sessionId = tt.sessionId, Tt.set(this, []), this.NOt = this.HOt()
      }
      VOt(tt) {
        this.NOt(), this.hbt = tt, this.sessionId = tt.sessionId, this.bD = 0, this.OE = 0, this.NOt = this.HOt()
      }
      get pD() {
        return this.OE
      }
      HOt() {
        const tt = this.hbt.SK("*", this.wOt);
        return this.options.ZOt && this.hbt.pB(this.dispose), tt
      }
      xOt(tt, pt) {
        try {
          (0, et.cc)(tt) && (pt = (0, et.d)(tt, kt.Um.from(pt)));
          const ht = Tt.get(this)[tt];
          if ("function" !== typeof ht) {
            if (this.callbacks.cOt) return void this.callbacks.cOt(tt, pt);
            throw new Error(`No onMessage handler registered for message id ${tt}`)
          }
          ht(pt)
        } catch (ht) {
          this.callbacks.zOt(`Error in onMessage ${tt} with payload ${JSON.stringify(pt)}`, ht)
        } finally {
          this.bD++
        }
      }
      aOt() {
        for (const {
            id: tt,
            payload: pt
          }
          of this.mD) {
          if (this.Wr) break;
          this.xOt(tt, pt)
        }
        this.mD.length = 0
      }
      mF() {
        return this.Wr
      }
      EOt() {
        if (this.yOt || this.Wr) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          SK: (tt, pt) => {
            if (this.yOt || this.Wr) throw new Error("Trying to call onMessage after registration finished");
            this.SK(tt, pt)
          },
          finishRegistration: () => {
            if (this.Wr) throw new Error("Cannot finish message registration after disposal");
            this.yOt = !0, this.aOt()
          }
        }
      }
      SK(tt, pt) {
        var ht, Lt;
        null === (ht = (Lt = this.callbacks).SOt) || void 0 === ht || ht.call(Lt);
        const Rt = Tt.get(this);
        for (; tt > Rt.length;) Rt[Rt.length] = null;
        Rt[tt] = pt
      }
      send(tt, pt) {
        this.JOt(), (0, mt.B)(pt) ? this.hbt.zD(tt, pt) : this.hbt.send(tt, pt)
      }
      JOt() {
        var tt, pt;
        (this.OE++, 5 === rt++) && (!1 !== (null === (tt = (pt = this.callbacks).SOt) || void 0 === tt ? void 0 : tt.call(pt)) && (rt = 0))
      }
      JK() {
        this.dispose(), this.hbt.JK()
      }
      leave() {
        this.dispose(), this.hbt.leave()
      }
    }
    let rt = 0;
    var ft = ht(3036);
    class Kt extends Ot {
      constructor(tt) {
        super(tt, {
          SOt: () => ((0, Ut.k)(!0) && (0, Lt.PB)(), !Ut.j),
          zOt: (tt, pt) => {
            var ht;
            null === (ht = (0, Gt.d)()) || void 0 === ht || ht.yf(tt, pt)
          }
        }, {
          ZOt: !1
        }), (0, ft.g)(tt)
      }
      rD(tt, pt) {
        return !!(0, ft.l)((0, ft.d)(), this.hbt, tt, pt) && (this.JOt(), !0)
      }
      VOt(tt) {
        this.trt(), super.VOt(tt), (0, ft.g)(tt)
      }
      JK() {
        super.JK(), this.trt()
      }
      trt() {
        this.hbt.xI.im.lV = void 0
      }
    }
    var it = ht(26),
      qt = ht(2419),
      ot = ht(2169),
      It = ht(40506),
      Qt = ht(43312),
      Yt = ht(42247),
      Bt = ht(42006),
      Dt = ht(723),
      Mt = ht(42614);

    function Ct(tt, pt, ht) {
      const Lt = function(tt) {
          const pt = new Int32Array(tt.length * Mt.e);
          return tt.forEach(((tt, ht) => {
            const Lt = ht * Mt.e;
            if (4 === tt.length) {
              const [ht, Rt, At, bt] = tt;
              pt.set([ht, Rt, At, ht, Rt, At, bt], Lt)
            } else {
              const [ht, Rt, At, bt, Ut, Gt, et] = tt;
              pt.set([ht, At, Ut, Rt, bt, Gt, et], Lt)
            }
          })), pt
        }(ht),
        Rt = (pt, ht, Lt, Rt) => {
          tt.setBlockNoMulti(pt, ht, Lt, Rt, !0)
        };
      tt.client.gameRecorder.isCapturing() ? (0, Mt.Fb)(Lt, (0, Mt.Bb)(Lt), Rt) : tt.FT.Zm.HZ(Lt, {
        Ttt: Rt,
        isHookId: pt => tt.blockChangeHasHooks(pt),
        watched: () => function(tt, pt, ht) {
          const Lt = [],
            Rt = (tt, pt, ht) => {
              Lt.push(tt, pt, ht)
            },
            At = new Set;
          for (let bt = 0; bt < ht.length; bt += Mt.e)
            for (let pt = (0, Dt.U)(ht[bt]); pt <= (0, Dt.U)(ht[bt + 3]); pt++)
              for (let Lt = (0, Dt.U)(ht[bt + 1]); Lt <= (0, Dt.U)(ht[bt + 4]); Lt++)
                for (let Ut = (0, Dt.U)(ht[bt + 2]); Ut <= (0, Dt.U)(ht[bt + 5]); Ut++) {
                  const ht = `${pt}|${Lt}|${Ut}`;
                  At.has(ht) || (At.add(ht), tt.blockDataOwner.forEachDataCell(pt, Lt, Ut, Rt))
                }
          return pt.forEachCell(Rt), Int32Array.from(Lt)
        }(tt, pt, Lt)
      }), tt.FT.pRt()
    }

    function jt(tt) {
      tt.wAt = new Set, tt.cAt = new Set, tt.HAt = new Set, tt.zAt = new Set, tt.VAt = [], tt.EAt = [], tt.htt = new Set, tt.Lh = [], tt.Rtt = []
    }
    class lt {
      constructor(tt) {
        this.FT = tt
      }
      register(tt) {
        const pt = this.FT,
          ht = (0, Gt.b)();
        tt.SK(et.T, (tt => {
          pt.Zm.wAt.add(tt), pt.Zm.cAt.delete(tt)
        })), tt.SK(et.W, (tt => {
          pt.Zm.cAt.add(tt), pt.Zm.wAt.delete(tt)
        })), tt.SK(et.Od, (tt => {
          pt.Zm.cAt.delete(tt), pt.Zm.wAt.delete(tt)
        })), tt.SK(et.V, (tt => {
          pt.Zm.HAt.add(tt), pt.Zm.zAt.delete(tt)
        })), tt.SK(et.ab, (tt => {
          pt.Zm.zAt.add(tt), pt.Zm.HAt.delete(tt)
        })), tt.SK(et.Ud, (tt => {
          pt.Zm.zAt.delete(tt), pt.Zm.HAt.delete(tt)
        })), tt.SK(et.U, (tt => {
          (0, mt.Z)(tt, pt.Zm.EAt), (0, mt.Z)(tt, pt.Zm.VAt), pt.Zm.VAt.push(tt)
        })), tt.SK(et.Y, (tt => {
          (0, mt.Z)(tt, pt.Zm.VAt), (0, mt.Z)(tt, pt.Zm.EAt), pt.Zm.EAt.push(tt)
        })), tt.SK(et.Sd, (tt => {
          (0, mt.Z)(tt, pt.Zm.VAt), (0, mt.Z)(tt, pt.Zm.EAt)
        })), tt.SK(et.of, (tt => {
          let {
            Fh: ht,
            nh: Lt
          } = tt;
          Lt ? pt.Zm.htt.delete(ht) : pt.Zm.htt.add(ht)
        })), tt.SK(et.nf, (tt => {
          let {
            Lh: Lt,
            Rh: Rt
          } = tt;
          ht.updateWalkThroughRect(pt.LJ, Lt, Rt)
        })), (0, Lt.onGameResetOnce)((() => {
          jt(pt.Zm)
        })), tt.SK(et.Zb, (tt => {
          Yt.c.applyServerUpdate(tt)
        })), tt.SK(et.cb, (tt => {
          ht.applyServerBlocks((() => {
            ! function(tt, pt) {
              for (const {
                  AA: ht,
                  bA: Lt
                }
                of pt) {
                const pt = Bt.d[Lt];
                if (pt) {
                  const {
                    compX: Lt,
                    compY: Rt,
                    compZ: At,
                    mainMultiblock: bt
                  } = pt;
                  tt.Li(ht[0] - Lt, ht[1] - Rt, ht[2] - At, bt)
                }
              }
              for (const {
                  AA: ht,
                  bA: Lt,
                  UA: Rt
                }
                of pt) tt.setBlockNoMulti(ht[0], ht[1], ht[2], Lt, !0), tt.blockDataOwner.setBlockData(ht[0], ht[1], ht[2], null === Rt ? void 0 : JSON.parse(Rt)), tt.blockAdded(ht[0], ht[1], ht[2], Lt)
            }(ht, tt)
          })), it.m.bm("changeBlockFail", tt), it.m.bm("blockChangeRefused"), ht.client.triggerGameCallback("onChangeBlockFail", tt), it.m.bm("EditBoard", {
            pos: null
          }), it.m.bm("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const Rt = tt => {
          ht.applyServerBlocks((() => {
            Ct(ht, Yt.c, tt)
          }))
        };
        tt.SK(et.wb, Rt), tt.SK(et.Sb, Rt), tt.SK(et.if, (tt => {
          let {
            vA: pt,
            ZA: Lt
          } = tt;
          if (ht.utt(pt[0], pt[1], pt[2])) {
            const tt = (0, Gt.b)().FQ(pt[0], pt[1], pt[2]);
            (0, Gt.b)().updateMailboxContents(pt[0], pt[1], pt[2], tt, Lt)
          }
        })), tt.SK(et.re, (tt => {
          let {
            pos: pt,
            data: Lt
          } = tt;
          ht.blockDataOwner.setBlockData(pt[0], pt[1], pt[2], Lt), ht.blockAdded(pt[0], pt[1], pt[2], ht.FQ(pt[0], pt[1], pt[2]))
        }))
      }
    }
    var Xt = ht(41290),
      st = ht(40324),
      dt = ht(11334),
      Wt = ht(42279),
      ut = ht(42126),
      Pt = ht(42294);
    class gt {
      constructor(tt, pt) {
        this.FT = tt, this.setUpQueuedEntity = pt
      }
      register(tt) {
        const pt = this.FT,
          ht = (0, Gt.b)();
        tt.SK(et.Q, (tt => {
          let {
            Qh: pt,
            Yh: ht
          } = tt;
          this.setUpQueuedEntity(pt), pt = (0, st.b)(pt), (0, Gt.b)().client.gameRecorder.recordBulletShot(pt, ht), it.m.bm(`bulletShot|${pt}`, {
            bulletDirections: ht
          })
        })), tt.SK(et.bc, (tt => {
          let {
            TA: pt,
            OA: ht
          } = tt;
          it.m.bm("damagedByOtherPlayer", {
            TA: pt,
            direction: ht
          }, !0)
        })), tt.SK(et.ld, (tt => {
          it.m.bm("playerKilled", tt, !0), (0, st.i)(tt.killerEId) && !(0, st.i)(tt.deadEId) && it.m.bm("sessionReplayPlayerKill", {
            killstreak: tt.killstreak
          }), (0, Gt.b)().client.gameRecorder.recordPlayerKilled(tt.deadEId, tt.killerEId, tt.withItem, tt.killstreak)
        })), tt.SK(et.Fb, (tt => {
          it.m.bm("customKillfeed", tt, !0), (0, Gt.b)().client.gameRecorder.recordCustomKillfeed(tt.killer, tt.victim, tt.withItem)
        })), tt.SK(et.vd, (tt => {
          let {
            cL: ht,
            zL: Lt
          } = tt;
          this.setUpQueuedEntity(ht);
          const Rt = pt.fC.oAt(ht);
          null !== Rt && void 0 !== Rt && Rt.isGun() && Rt.reload(Date.now(), Lt)
        })), tt.SK(et.le, (tt => {
          let {
            Bt: ht,
            Dt: Lt
          } = tt;
          const Rt = Lt ? (0, Pt.d)(pt, Lt) : void 0;
          it.m.bm("sendHitmarker", {
            Bt: ht,
            screenPos: Rt
          }, !0)
        })), tt.SK(et.yc, (tt => {
          let {
            Th: Lt,
            Oh: Rt,
            fh: At,
            Kh: bt,
            ih: Ut,
            qh: Gt,
            Ih: et
          } = tt;
          this.setUpQueuedEntity(Lt), Lt = (0, st.b)(Lt);
          const kt = pt.fC.mAt(Lt);
          if (kt && (kt.lastHurtTime = performance.now()), (0, Wt.playRigHurt)(pt, Lt, Gt), it.m.bm("lifeformHurt", {
              eId: Lt,
              Ih: et
            }), Rt) {
            const tt = (0, Pt.d)(pt, Rt.Dt);
            it.m.bm("yourAttackHit", {
              Bt: bt,
              screenPos: tt,
              hitSelf: Lt === pt.LJ
            })
          }
          Lt === pt.LJ && (ht.shakePlayerCamera(Lt, Ut / 40, 200), it.m.bm("closeShopOnDamaged", null)), (0, dt.e)(Lt, st.i) && it.m.bm("damagedByOtherPlayer", {
            TA: null,
            direction: Gt,
            ih: Ut
          }, !0);
          const mt = pt.fC.EY(Lt);
          if (mt && (At || bt)) {
            const tt = [mt[0], mt[1] + 1, mt[2]];
            At && (0, ut.l)(pt, ut.A, tt, 15), bt && (0, ut.l)(pt, ut.o, tt, 10)
          }
        })), tt.SK(et.xc, (tt => {
          let {
            xt: ht,
            Ht: Lt,
            Vt: Rt
          } = tt;
          (0, Xt.d)(pt).setHealthFrac((0, st.b)(ht), Rt), it.m.bm("lifeformHealthChanged", {
            eId: (0, st.b)(ht),
            Ht: Lt,
            Vt: Rt
          })
        })), tt.SK(et.J, (tt => {
          let {
            tt: ht,
            ht: Lt
          } = tt;
          (0, Gt.b)().playerAttacked(pt.LJ, ht, Lt)
        })), tt.SK(et.gb, (() => {
          const tt = pt.fC.oAt(pt.LJ);
          null !== tt && void 0 !== tt && tt.isChargeable() && tt.finishCharging(!1, Date.now())
        })), tt.SK(et.Kb, (tt => {
          let {
            Ch: pt,
            jh: ht,
            Xh: Lt,
            sh: Rt,
            dh: At,
            Wh: bt
          } = tt;
          pt = (0, st.b)(pt), (0, Gt.b)().client.updateEffect(pt, ht, {
            displayName: Lt,
            icon: Rt,
            duration: At,
            level: bt
          })
        })), tt.SK(et.zd, (tt => {
          let {
            Ch: pt,
            jh: ht
          } = tt;
          pt = (0, st.b)(pt), (0, Gt.b)().client.removeEffect(pt, ht)
        })), tt.SK(et.cf, (tt => {
          it.m.bm("ttbEffectMultiplier", tt)
        }))
      }
    }
    var Ft = ht(43330),
      nt = ht(40455),
      vt = ht(3639),
      Zt = ht(42302),
      yt = ht(40304),
      Nt = ht(40308),
      wt = ht(41202),
      xt = ht(41307),
      Ht = ht(42307),
      Vt = ht(43336);
    class ct {
      constructor(tt, pt) {
        this.FT = tt, this.setUpQueuedEntity = pt
      }
      register(tt) {
        const pt = this.FT,
          ht = (0, Gt.b)();
        tt.SK(et.Mc, (tt => {
          let {
            eId: ht,
            settings: Lt
          } = tt;
          (0, xt.f)(ht);
          for (const pt in Lt)(0, xt.b)(ht, pt, Lt[pt]);
          if ("canSee" in Lt && pt.fC.TRt(ht, "hidingMeshManager")) {
            const tt = pt.fC.getState(ht, "hidingMeshManager");
            tt.canSee = (0, Ht.e)("canSee", Lt.canSee), tt._forceUpdate = !0
          }
        })), tt.SK(et.D, (tt => {
          let {
            wh: ht,
            xh: Lt,
            animationScript: Rt,
            Hh: At,
            Vh: bt,
            zh: Ut,
            ah: et
          } = tt;
          ht = (0, st.b)(ht);
          const kt = null === Rt && null !== Ut ? (0, Ft.h)(Ut, et) : Rt;
          (0, Gt.b)().client.gameRecorder.recordAnimateEntity(ht, Lt, kt, At, bt), (0, Xt.d)(pt).animations.animateEntity(ht, Lt, Rt, At, bt, Ut, et), null !== Rt || ht === pt.LJ && Lt === nt.c.Emote && (0, Gt.b)().client.cameraController.endTemporaryThirdPerson()
        })), tt.SK(et.ie, (tt => {
          (0, Vt.b)(tt)
        })), tt.SK(et.id, (tt => {
          for (const pt of tt)(0, Zt.B)(pt);
          it.m.bm("playerCosmeticsUpdated", tt, !0)
        })), tt.SK(et.F, (tt => {
          for (const ht of tt)(0, wt.g)(pt, ht)
        })), tt.SK(et.Oc, (tt => {
          (0, ut.n)(pt, (0, mt.u)(tt))
        })), tt.SK(et.Rc, (tt => {
          vt.h[tt.Nh] ? (0, ut.n)(pt, {
            ...vt.h[tt.Nh],
            pos1: tt.pos1,
            pos2: tt.pos2
          }) : console.error(`Unknown preset id: ${tt.Nh}`)
        })), tt.SK(et.hd, (tt => {
          var pt, ht;
          let {
            dA: Lt,
            WA: Rt,
            uA: At,
            PA: bt
          } = tt, {
            FA: Ut,
            nA: et
          } = null !== bt && void 0 !== bt ? bt : {};
          const {
            gA: kt
          } = null !== bt && void 0 !== bt ? bt : {};
          Ut = null !== (pt = Ut) && void 0 !== pt ? pt : void 0, et = null !== (ht = et) && void 0 !== ht ? ht : void 0, "string" === typeof kt && this.setUpQueuedEntity(kt), (0, Gt.b)().client.gameRecorder.recordPlaySound(Lt, Rt, At, bt), yt.c.play((0, Nt.e)(Lt), Rt, kt, Ut, et).rate(At)
        })), tt.SK(et.kf, (tt => {
          for (const pt in tt) {
            const Lt = tt[pt];
            for (const tt in Lt) ht.client.meshCreator.handleParticleSystemUpdate(pt, tt, Lt[tt])
          }
        }))
      }
    }
    var zt = ht(41988),
      Et = ht(41948);
    class St {
      constructor(tt) {
        this.FT = tt
      }
      register(tt) {
        const pt = this.FT,
          ht = (0, Gt.b)();

        function Lt() {
          return pt.fC.ERt(pt.LJ)
        }
        tt.SK(et.mc, (tt => {
          let {
            Lt: ht,
            Rt: Lt,
            bt: Rt,
            Ut: At,
            Gt: bt,
            et: Ut,
            kt: Gt,
            Tt: et,
            Ot: kt
          } = tt;
          if (!pt.fC.TRt(ht, "itemState")) return void(0, zt.h)(pt, ht, [bt, Ut, Gt], Lt, {
            amount: Rt,
            attributes: JSON.parse(At),
            Tt: et,
            size: kt
          });
          const mt = pt.fC.getState(ht, "itemState");
          mt.amount = Rt, mt.Tt = et, mt.creationTime = Date.now(), (0, Et.setServerPosition)(pt.fC.getState(ht, "smoothToServerPos"), bt, Ut, Gt)
        })), tt.SK(et.bb, (tt => {
          (0, Xt.d)(pt).setCantPickUp(tt, !0), pt.fC.TRt(tt, "itemState") && (pt.fC.getState(tt, "itemState").Tt = !0)
        })), tt.SK(et.Md, (tt => {
          (0, Xt.d)(pt).setCantPickUp(tt, !1), pt.fC.TRt(tt, "itemState") && (pt.fC.getState(tt, "itemState").Tt = !1)
        })), tt.SK(et.bd, (tt => {
          let {
            pickUpItems: pt,
            pickUpAckSeq: ht
          } = tt;
          for (const {
              name: Rt,
              amount: At,
              attributes: bt
            }
            of pt) Lt().pickUpItem({
            name: Rt,
            amount: At,
            typeObj: zt.q[Rt],
            attributes: bt
          });
          (0, Gt.b)().client.inventoryPrediction.serverChangeApplied(ht)
        })), tt.SK(et.Ke, (tt => {
          let {
            index: ht,
            name: Lt,
            amount: Rt,
            attributes: At,
            setSlotAckSeq: bt
          } = tt;
          const Ut = pt.fC.SRt(pt.LJ);
          (ht < Ut.playerInventory.numSlots || Ut.nt || Ut.inCreative) && Ut.setItemSlot(ht, Lt, Rt, At), (0, Gt.b)().client.inventoryPrediction.serverChangeApplied(bt)
        })), tt.SK(et.jc, (tt => {
          (0, Gt.b)().client.inventoryPrediction.acknowledge(tt)
        })), tt.SK(et.B, (tt => {
          let {
            hp: pt,
            Lp: ht,
            Rp: Lt,
            Ap: Rt
          } = tt;
          (0, Gt.b)().client.itemDropPrediction.onActionItemDrops(pt, ht, Lt, Rt)
        })), tt.SK(et.pb, (tt => {
          Lt().clearInventory(), (0, Gt.b)().client.inventoryPrediction.serverChangeApplied(tt)
        })), tt.SK(et.Le, (tt => {
          it.m.bm("setSelectedInventorySlotI", tt, !0)
        })), tt.SK(et.kb, (tt => {
          let {
            JL: ht,
            tR: Lt,
            pR: Rt,
            hR: At,
            LR: bt,
            RR: Ut,
            AR: et,
            bR: kt
          } = tt;
          const mt = pt.fC.SRt(pt.LJ);
          if (Ut) {
            const {
              Ft: tt,
              wt: pt
            } = kt;
            return (0, Gt.b)().client.inventoryPrediction.DLt(pt, (() => {
              mt.chestRefreshed(Lt, Rt, At, et, tt)
            })) && it.m.bm("chestToggleFromServer", !1, !0), void it.m.bm("chestRefreshedFromServer")
          }(ht || mt.nt) && (ht ? (mt.chestOpened(Lt, Rt, At, bt, et), null !== bt && (0, Gt.b)().client.ironChestPasskeyCache.onChestOpened(At, bt)) : mt.chestClosed(), it.m.bm("chestToggleFromServer", ht, !0))
        })), tt.SK(et.Gb, (tt => {
          let {
            craftingRecipeItemName: Lt,
            recipesForItem: Rt
          } = tt;
          Lt ? ht.craftingManager.editRecipesForPlayer(pt.LJ, Lt, Rt) : ht.craftingManager.resetAllPlayerRecipes(pt.LJ), it.m.bm("craftingRecipesEdited", {
            itemName: Lt,
            recipesForItem: Rt
          })
        })), tt.SK(et.Cd, (tt => {
          let {
            GA: pt,
            eA: ht,
            kA: Rt
          } = tt;
          Lt().removeItemName(pt, ht), (0, Gt.b)().client.inventoryPrediction.serverChangeApplied(Rt)
        })), tt.SK(et.Ad, (tt => {
          let {
            yA: Lt
          } = tt;
          ht.craftingManager.removeRecipes(pt.LJ, Lt), it.m.bm("craftingRecipesEdited", {
            itemName: Lt,
            recipesForItem: []
          })
        }))
      }
    }
    var Jt = ht(8831),
      tp = ht(41800),
      pp = ht(441),
      hp = ht.n(pp),
      Lp = ht(6429),
      Rp = ht(41883),
      Ap = ht(42458),
      bp = ht(41792);
    class Up {
      constructor(tt, pt) {
        this.FT = tt, this.setUpQueuedEntity = pt
      }
      register(tt) {
        const pt = this.FT,
          ht = (0, Gt.b)();
        tt.SK(et.Xe, (tt => {
          let {
            Kt: ht,
            ot: Rt,
            Qt: At,
            Yt: bt
          } = tt;
          const Ut = [Rt, At, bt];
          pt.fC.setPosition(pt.LJ, Ut), (0, Lt.sendColyMessage)(et.Eg, {
            hk: ht,
            Lk: Lp.i
          }), it.m.bm("localPlayerTeleported", {
            pos: Ut,
            isCorrection: !1
          })
        })), tt.SK(et._c, (tt => {
          let {
            TL: pt,
            OL: ht,
            rL: Lt,
            fL: Rt
          } = tt;
          this.setUpQueuedEntity(pt);
          const At = [ht, Lt, Rt];
          it.m.bm(`otherPlayerTeleported|${pt}`, {
            pos: At
          })
        })), tt.SK(et.pd, (tt => {
          let {
            zA: ht,
            aA: Rt,
            EA: At,
            SA: bt,
            JA: Ut,
            tb: Gt,
            pb: kt,
            Lb: mt,
            hb: Tt,
            bb: Ot
          } = tt;
          const rt = [Rt, At, bt];
          pt.fC.setPosition(pt.LJ, rt);
          const ft = pt.fC.lRt(pt.LJ),
            Kt = pt.fC.btt(pt.LJ);
          hp().set(Kt.N_, 0, 0, 0), hp().set(Kt.x_, 0, 0, 0), hp().set(Kt.sK, Ut, Gt, kt), Kt.E_(), ft._flying = null !== Ot, Ot ? (ft.flyAccel.Ub = Ot.Ub, ft.flyAccel.Gb = Ot.Gb) : ft.flyAccel.reset(), mt && ft.movementType === Jt.l.GLIDING && (ft.Rb = mt.Rb, hp().copy(ft.Ab, mt.Ab)), (0, Lt.sendColyMessage)(et.Eg, {
            hk: ht,
            Lk: Lp.i
          }), it.m.bm("localPlayerTeleported", {
            pos: rt,
            isCorrection: !0
          })
        })), tt.SK(et.Oe, (tt => {
          let {
            vehicleEId: pt,
            overrides: ht
          } = tt;
          (0, Gt.b)().applyRiddenVehicleSettingOverrides(pt, ht)
        })), tt.SK(et.lf, (tt => {
          let {
            Bh: ht,
            Dh: Lt,
            Mh: Rt
          } = tt;
          const At = pt.fC.lRt(pt.LJ).physicsState.type === Jt.o.SLEEPING && ht === Jt.o.DEFAULT;
          (0, Gt.b)().updatePositionAndPhysics(pt.LJ, {
            type: ht,
            tier: Lt
          }, !0, Rt), At && (0, Gt.b)().updateHeldVehicleStatus(void 0, !0)
        })), tt.SK(et.eb, (tt => {
          let {
            rt: ht,
            ft: Lt
          } = tt;
          pt.fC.zRt(pt.LJ).setPose(ht, Lt)
        })), tt.SK(et.ue, (tt => {
          const {
            Om: ht,
            lAt: Lt
          } = (0, tp.g)([tt[0], tt[1], tt[2]]);
          bp.e.setLookDirection(pt, ht, Lt), (0, Rp.v)(ht, Lt);
          const Rt = pt.fC.zRt(pt.LJ);
          Rt && (Rt.heading = ht)
        })), tt.SK(et.we, (tt => {
          ht.client.cameraController.setCameraZoom(tt)
        })), tt.SK(et.Qe, (tt => {
          let {
            aL: Lt,
            EL: Rt
          } = tt;
          ht.shakePlayerCamera(pt.LJ, Lt, Rt)
        })), tt.SK(et.pc, (tt => {
          pt.fC.zRt(pt.LJ).jumpMultiplier.setMultiplierType("jumpEffectAmount", tt)
        })), (0, Lt.onGameResetOnce)((() => {
          pt.fC.zRt(pt.LJ).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), tt.SK(et.E, (tt => {
          pt.fC.btt(pt.LJ).applyImpulse(tt)
        })), tt.SK(et.Pe, (tt => {
          const ht = pt.fC.btt(pt.LJ);
          hp().set(ht.N_, 0, 0, 0), hp().set(ht.x_, 0, 0, 0), hp().copy(ht.sK, tt), ht.E_()
        })), (0, Lt.onGameResetOnce)((() => {
          (0, Ap.setFloatingYValue)(pt.fC.getState(pt.LJ, "physics"), pt.fC.Ett(pt.LJ), null)
        })), tt.SK(et.Ob, (tt => {
          let {
            bp: ht,
            Up: Lt,
            Gp: Rt
          } = tt;
          const At = (0, st.b)(ht);
          if (At === pt.LJ) {
            const tt = pt.fC.Ett(pt.LJ).position;
            Rt ??= Math.floor(tt[1]) - 1, (0, Ap.setFloatingYValue)(pt.fC.getState(pt.LJ, "physics"), pt.fC.Ett(pt.LJ), Lt ? Rt : null)
          }(0, Xt.d)(pt).setFloating(At, Lt, Rt);
          const bt = pt.fC.getState(At, "floating");
          bt && (bt.isFloating = Lt, bt.Gp = Lt ? Rt : null)
        }))
      }
    }

    function Gp(tt, pt, ht, Lt, Rt) {
      let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!tt.fC.aRt(tt.LJ)) return console.log("Got resync inven but don't have inven component"), void pt.acknowledge(Lt);
      At && console.error("Had to sync inven"), pt.DLt(Lt, Rt) && ht.bm("chestToggleFromServer", !1, !0), ht.bm("syncedInvenFromServer")
    }
    var ep = ht(43353),
      kp = ht(11607),
      mp = ht(43356),
      Tp = ht(2422);
    var Op = ht(6410);

    function rp(tt) {
      const pt = tt.Zm;
      let ht = 0,
        Rt = -1,
        bt = -1 / 0,
        Ut = null,
        Gt = !0;
      const kt = () => {
        if (++ht % 10 !== 0) return;
        const kt = (0, Lt.getLastReceivedPacketId)();
        if (kt <= Rt) return;
        const [mt, Tt, Ot] = tt.fC.EY(tt.LJ), rt = ! function(tt) {
          var pt;
          let ht = null === (pt = tt.fC.WAt(tt.LJ)) || void 0 === pt ? void 0 : pt.Cr;
          if (void 0 === ht) return !1;
          const Lt = new Set;
          for (; void 0 !== ht && !Lt.has(ht);) {
            var Rt;
            Lt.add(ht);
            const pt = tt.fC.getState(ht, "smoothToServerPos"),
              At = Array.isArray(pt) ? null : null === pt || void 0 === pt ? void 0 : pt.serverPosition;
            if (At) {
              const pt = tt.fC.EY(ht);
              if (Math.abs(pt[0] - At[0]) > 10 || Math.abs(pt[1] - At[1]) > 10 || Math.abs(pt[2] - At[2]) > 10) return !0
            }
            ht = null === (Rt = tt.fC.WAt(ht)) || void 0 === Rt ? void 0 : Rt.Cr
          }
          return !1
        }(tt) && function(tt, pt, ht, Lt) {
          const Rt = At.e.Bm;
          for (let At = 0; At < tt.length; At++) {
            const bt = tt[At];
            if (!(0, Op.i)(pt, ht, Lt, bt[0] * Rt, bt[1] * Rt, bt[2] * Rt)) return !1
          }
          return !0
        }(pt.iK.rm, mt, Tt, Ot), ft = null === Ut || Math.abs(mt - Ut[0]) > 8 || Math.abs(Tt - Ut[1]) > 8 || Math.abs(Ot - Ut[2]) > 8, Kt = !Gt || ft || performance.now() - bt >= 1e4;
        Gt = rt, rt && Kt && (Rt = kt, bt = performance.now(), Ut = [mt, Tt, Ot], (0, Lt.sendColyMessage)(et.gg, {
          tk: kt
        }))
      };
      return tt.on("Pm", kt), () => {
        tt.off("Pm", kt)
      }
    }
    var fp = ht(43359),
      Kp = ht(1847),
      ip = ht(5164),
      qp = ht(2263),
      op = ht(5349),
      Ip = ht(7129);
    class Qp {
      constructor(tt, pt, ht) {
        this.FT = tt, this.gameNameWithVariation = pt, this.connectionResume = ht, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        Ip.d.reset(), (0, ep.b)()
      }
      startChunkReports() {
        const tt = function(tt) {
            let pt = null,
              ht = -1 / 0,
              Rt = null;
            const At = () => {
                Rt = null;
                const At = Math.ceil(tt.IH[0]),
                  bt = Math.ceil(tt.IH[1]);
                pt && pt[0] === At && pt[1] === bt || (pt = [At, bt], ht = performance.now(), (0, Lt.sendColyMessage)(et.dg, {
                  Rm: At,
                  Am: bt
                }))
              },
              bt = () => {
                null === Rt && (Rt = setTimeout(At, Math.max(0, ht + 250 - performance.now())))
              };
            return At(), tt.on("addRemoveDistanceChanged", bt), () => {
              tt.off("addRemoveDistanceChanged", bt), null !== Rt && (clearTimeout(Rt), Rt = null)
            }
          }(this.FT.Zm),
          pt = rp(this.FT);
        this.stopChunkReports = () => {
          tt(), pt()
        }
      }
      restartChunkStreaming() {
        (0, Rp.l)(this.FT, (0, Gt.b)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - fp.c)), this.startChunkReports()
      }
      register(tt) {
        const pt = this.FT,
          ht = (0, Gt.b)();
        tt.SK(et.Kc, (tt => {
          qt.d.applyNewClientOptions(tt)
        })), tt.SK(et.dd, (tt => {
          ip.e.onReceiveColyseusPing(tt)
        })), tt.SK(et.ze, (tt => {
          let {
            key: pt,
            value: ht
          } = tt;
          (0, ot.setCookie)(this.gameNameWithVariation, pt, ht)
        })), tt.SK(et.Ge, (tt => {
          it.m.bm("setDiscordReportKey", tt)
        })), (0, Lt.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), tt.SK(et.fc, (Rt => {
          const {
            Mt: At,
            Ct: bt
          } = Rt;
          if ((0, Lt.setAdjustment)(bt), this.connectionResume.onInitialInfo(Rt.jt, Rt.lt), Lt.offlineInputReplay.RD(Rt.Xt), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", At);
            try {
              null === Rt.st && (0, Gt.b)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), jt(pt.Zm), qt.d.apply({
                shopInfo: null,
                _shopVersion: Tp.b
              });
              const ht = pt.fC.SRt(pt.LJ);
              ht.nt && (ht.chestClosed(), it.m.bm("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), it.m.bm("initInfoReceived", tt)
            } finally {
              const tt = null === Rt.st ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = tt, this.connectionResume.onResumeInitialInfo(Rt.st, (() => {
                tt.endSeq = (0, Gt.b)().client.inventoryPrediction.lastActionSeq
              })), null === tt && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", At), it.m.bm("sessionReplayJoinTicket", Rt.Pt), qp.b.markAdmitted(), (0, Rp.m)(pt), it.m.bm("loadingScreenState", "loadingPage:loadingWorld"), pt.fS = At, pt.fC.TRt(pt.LJ, pt.fC.names.entityName) && pt.fC.B5(pt.LJ, pt.fC.names.entityName), (0, Gt.b)().setEntityName(pt.fS, (0, Gt.b)().getRawEntityName(pt.LJ)), pt.ti[pt.fS] = {}, pt.fC.Y5(pt.LJ, pt.fC.names.entityName), it.m.bm("initInfoReceived", tt), this.startChunkReports(), ht.client.onServerConnectionFinalised()
        })), tt.SK(et.fe, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const tt = this.replayResume;
            if (this.replayResume = null, !tt) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: ht
            } = (0, Gt.b)().client, {
              sync: Rt
            } = tt, At = new Set(Lt.offlineInputReplay.takeDroppedActions());
            if (Rt) {
              var bt;
              const Lt = null !== (bt = tt.endSeq) && void 0 !== bt ? bt : ht.lastActionSeq;
              ht.forget((tt => tt > Rt.wt && tt <= Lt || At.has(tt))), Gp(pt, ht, it.m, Rt.wt, Rt.load)
            } else ht.dropPending(), ht.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), tt.SK(et.Se, (tt => {
          let {
            gt: ht,
            Nt: Lt,
            wt: Rt
          } = tt;
          const {
            inventoryPrediction: At
          } = (0, Gt.b)().client, bt = () => {
            pt.fC.SRt(pt.LJ).loadFromString(ht)
          };
          this.replayResume && (this.replayResume.sync = {
            wt: Rt,
            load: bt
          }), Gp(pt, At, it.m, Rt, bt, Lt)
        })), tt.SK(et.td, (tt => {
          let {
            type: pt,
            location1: ht,
            location2: Lt,
            location3: Rt,
            score: At
          } = tt;
          (0, op.logProgressionEvent)({
            type: pt,
            location1: ht,
            location2: Lt,
            location3: Rt,
            score: At
          })
        })), tt.SK(et.de, (tt => {
          let {
            type: pt,
            resourceType: ht,
            amount: Lt,
            category: Rt,
            itemName: At
          } = tt;
          (0, op.logResourceEvent)({
            type: pt,
            resourceType: ht,
            amount: Lt,
            category: Rt,
            itemName: At
          })
        })), tt.SK(et.uc, (tt => {
          let {
            leaveEventType: pt,
            category: ht,
            subCategory: Lt,
            value: Rt
          } = tt;
          (0, op.updateLeaveValue)({
            leaveEventType: pt,
            category: ht,
            subCategory: Lt,
            value: Rt
          })
        })), tt.SK(et.Db, (tt => {
          let {
            cat1: pt,
            cat2: ht,
            cat3: Lt,
            value: Rt
          } = tt;
          (0, op.logCustomAnalyticsEvent)({
            cat1: pt,
            cat2: ht,
            cat3: Lt,
            value: Rt
          })
        })), tt.SK(et.sc, (tt => {
          (0, Gt.b)().client.leaveGameUnwanted({
            reason: (0, kp.c)(tt),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, Kp.navigatePreserveSearch)("/")
        })), tt.SK(et.oe, (tt => {
          it.m.bm("serverUpdating", Date.now() + tt, !0)
        })), tt.SK(et.Ic, mp.b), tt.SK(et.Cc, (tt => {
          console.error(`[logErrorToConsole]: ${tt}`)
        }))
      }
    }
    var Yp = ht(43366),
      Bp = ht(43370),
      Dp = ht(741),
      Mp = ht(40953),
      Cp = ht(3933),
      jp = ht(4813);
    class lp {
      constructor(tt, pt) {
        this.FT = tt, this.clientApi = pt
      }
      register(tt) {
        const pt = this.FT,
          ht = (0, Gt.b)();
        tt.SK(et.ib, (tt => {
          let {
            chatMsgId: pt,
            worldCodeLineId: ht,
            content: Lt,
            chatterEId: Rt,
            chatterObjectsToReplay: At
          } = tt;
          it.m.bm("chat", {
            serverChatMsgId: pt,
            worldCodeLineId: ht,
            content: Lt,
            chatterEId: Rt,
            chatterObjectsToReplay: At
          }, !0)
        })), tt.SK(et.hb, (tt => {
          let {
            chatMsgId: pt
          } = tt;
          it.m.bm("chatRemoved", pt, !0)
        })), tt.SK(et.$e, (tt => {
          it.m.bm("TopRightHelper", tt, !0)
        })), tt.SK(et.Ve, (tt => {
          (0, Yp.c)(tt)
        })), tt.SK(et.tc, (tt => {
          let {
            category: pt,
            timeframe: ht,
            seeTop: Lt,
            data: Rt
          } = tt;
          it.m.bm("leaderboardResponse", {
            category: pt,
            timeframe: ht,
            seeTop: Lt,
            data: Rt
          })
        })), tt.SK(et.Re, (() => {
          it.m.bm("showShopTutorial", null, !0)
        })), tt.SK(et.sd, (tt => {
          it.m.bm("progressBarUpdate", tt, !0)
        })), tt.SK(et.hc, (tt => {
          it.m.bm("middleScreenBarInitiate", {
            duration: tt.eL,
            kL: tt.kL,
            horizBarRemOffset: tt.mL
          }, !0)
        })), tt.SK(et.Fd, (() => {
          it.m.bm("middleScreenBarRemove", !0)
        })), tt.SK(et.Ce, (tt => {
          let {
            id: pt,
            position: ht,
            style: Lt,
            Et: Rt,
            pp: At
          } = tt;
          it.m.bm("setDirectionArrow", {
            id: pt,
            position: ht,
            style: Lt,
            text: (0, et.u)(Rt),
            pp: At
          }, !0)
        })), tt.SK(et.nb, (tt => {
          let {
            id: pt
          } = tt;
          it.m.bm("clearDirectionArrow", {
            id: pt
          }, !0)
        })), tt.SK(et.Ab, (tt => {
          (0, jp.onCosmeticPackGranted)(tt)
        })), tt.SK(et.Sc, (tt => {
          let {
            id: pt,
            DR: ht
          } = tt;
          const {
            type: Rt,
            params: At
          } = (0, Bp.e)(ht), bt = {
            ...At
          };
          for (const Lt of Bp.c) Lt in bt && bt[Lt] && (bt[Lt] = (0, et.u)(bt[Lt]));
          Ip.d.queueQTE(pt, Rt, bt).getResult().then((tt => {
            "boolean" === typeof tt && (0, Lt.sendColyMessage)(et.hi, {
              qteId: pt,
              qteResponse: tt
            })
          }))
        })), tt.SK(et.Gd, (tt => {
          Ip.d.cancelQTE(tt)
        })), (0, Lt.onGameResetOnce)((() => {
          Ip.d.reset()
        })), tt.SK(et.Wc, (tt => {
          let {
            id: pt,
            clientParameters: ht
          } = tt;
          (0, ep.d)(pt, ht)
        })), tt.SK(et.Id, (tt => {
          (0, ep.e)(tt)
        })), tt.SK(et.gf, (tt => {
          let {
            text: pt,
            id: ht,
            destructive: Rt
          } = tt;
          (0, ep.f)(ht, pt, Rt, (tt => {
            (0, Lt.sendColyMessage)(et.Cj, {
              Ck: ht,
              jk: tt,
              lk: 5
            })
          }))
        })), tt.SK(et.ad, (tt => {
          let {
            info: pt
          } = tt;
          it.m.bm("overShopInfo", pt, !0)
        })), tt.SK(et.Vb, (tt => {
          let {
            Zh: ht,
            yh: Lt
          } = tt;
          this.clientApi.openShop(pt.LJ, ht, Lt)
        })), tt.SK(et.Tb, (tt => {
          let {
            lA: pt,
            XA: ht,
            sA: Lt
          } = tt;
          it.m.bm("flyingMiddleMessage", {
            content: (0, et.u)(pt),
            XA: ht,
            sA: Lt
          }, !0)
        })), tt.SK(et.qf, (tt => {
          const pt = tt === Dp.d ? null : {
            message: `Currently loaded as variation: ${tt}`,
            type: "Warning"
          };
          it.m.bm("showPermanentBottomMessage", pt, !0)
        })), tt.SK(et.Xb, (tt => {
          let {
            messageType: pt,
            data: Lt
          } = tt;
          (0, Mp.h)(pt) ? (0, Mp.e)(pt, Lt) : ("freeCamPerms" === pt && ht.client.freeCameraController.setPerms(Lt.key, Lt.value), ht.client.triggerGameCallback("onReceivedMessageFromServer", pt, Lt))
        })), tt.SK(et.sb, Cp.l)
      }
    }
    class Xp {
      constructor(tt, pt, ht, Lt) {
        this.gameNameWithVariation = tt, this.FT = ht, this.connectionResume = Lt, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new Qt.e(pt, this.FT)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, Lt.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      VOt(tt) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new Qt.e(tt, this.FT), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(tt, pt) {
        const ht = this.FT,
          Lt = tt => {
            this.stateReplicationHandler.setUpIfQueued(tt)
          };
        new Qp(ht, this.gameNameWithVariation, this.connectionResume).register(tt), new lt(ht).register(tt), new St(ht).register(tt), new gt(ht, Lt).register(tt), new ct(ht, Lt).register(tt), new lp(ht, pt).register(tt), new Up(ht, Lt).register(tt)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var sp = ht(43373),
      dp = ht(43376),
      Wp = ht(1036),
      Pp = ht(2215);
    class gp {
      constructor(tt, pt, ht, Lt) {
        this.msgHandler = ht, this.listener = Lt, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new sp.e({
          reconnect: tt,
          isLive: () => Lt.isLive(),
          onReconnected: tt => {
            this.resumeOnRoom(tt)
          },
          onGaveUp: (tt, pt) => {
            Lt.onGaveUp(tt, pt)
          },
          freeze: pt,
          releaseSeat: pt => {
            tt(pt).then((tt => {
              tt.leave(!0)
            }), (tt => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", tt)
            }))
          }
        })
      }
      onInitialInfo(tt, pt) {
        this.session.onInitialInfo(tt, pt)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(tt, pt) {
        if (this.session.onResuming(), null === tt) {
          try {
            (0, Gt.b)().client.itemDropPrediction.reset()
          } catch (ht) {
            console.error("Error dropping the item drop predictions on resuming", ht)
          }
          return Lt.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, Gt.b)().client.itemDropPrediction.onResumeReplayOffered(), Lt.offlineInputReplay.replayFrom(tt.Wt, pt)
      }
      onResumed(tt) {
        this.setSuspended(!1), (0, Lt.resendBeacons)();
        try {
          tt()
        } catch (pt) {
          console.error("Error completing the resume", pt)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(tt) {
        const pt = (0, Wp.onVisitSessionGameServerConnected)((() => tt.connection.isOpen));
        tt.pB(pt);
        const ht = new dp.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(tt, "silent"), tt.leave(!1))
        }));
        tt.onStateChange((() => {
          ht.heard()
        }));
        const Lt = pt => {
          pt.persisted || tt.leave(!0)
        };
        window.addEventListener("pagehide", Lt), tt.pB(((pt, ht) => {
          if (tt === this.attachedRoom && this.listener.isLive()) return (0, At.h)(pt) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${pt}, reconnecting`), this.listener.onDropped(pt, ht), void this.onConnectionDropped(tt, String(pt))) : void this.listener.onRoomLeft(pt, ht)
        })), this.attachedRoom = tt, this.detachRoomListeners = () => {
          pt(), ht.dispose(), window.removeEventListener("pagehide", Lt)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(tt) {
        tt !== this.suspended && (this.suspended = tt, (0, Lt.setConnectionSuspended)(tt), (0, Gt.b)().client.itemDropPrediction.setSuspended(tt))
      }
      detachRoom() {
        var tt;
        null === (tt = this.detachRoomListeners) || void 0 === tt || tt.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(tt, pt) {
        (0, Pp.reportClientError)("disconnect", "Left room", pt), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), Lt.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(tt.reconnectionToken)
      }
      resumeOnRoom(tt) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), tt.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Vt.n)(), Lt.offlineInputReplay.onConnectionReplaced(), this.msgHandler.VOt(tt), this.listener.onReconnected(tt), this.attachRoom(tt)
      }
    }
    var Fp = ht(3120),
      np = ht(3122),
      vp = ht(1613),
      Zp = ht(1526),
      yp = ht(6712),
      Np = ht(5543),
      wp = ht(1532),
      xp = ht(41903),
      Hp = ht(43379),
      Vp = ht(11613),
      cp = ht(43385),
      zp = ht(1434),
      ap = ht(8860),
      Ep = ht(40116),
      Sp = ht(2141),
      Jp = ht(5167),
      th = ht(1621),
      ph = ht(1823);

    function hh(tt) {
      var pt, ht;
      if ("object" !== typeof tt || null === tt) return {
        errType: typeof tt
      };
      const Lt = tt;
      return {
        errType: null !== (pt = null === (ht = tt.constructor) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : "",
        errName: "string" === typeof Lt.name ? Lt.name : "",
        eventType: "string" === typeof Lt.type ? Lt.type : "",
        errStack: "string" === typeof Lt.stack ? Lt.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function Lh(tt) {
      if ("undefined" !== typeof ProgressEvent && tt instanceof ProgressEvent) return !0;
      if (!(tt instanceof Error)) return !1;
      const pt = tt.code;
      return "ServerError" === tt.name && void 0 === pt || "AbortError" === tt.name || "seat reservation expired." === tt.message || "early_leave" === tt.message
    }(0, ft.p)((tt => {
      (0, Pp.reportClientError)("wasm_net", tt)
    }));
    let Rh = !0;

    function Ah() {
      Rh = !1
    }
    class bh {
      constructor(tt) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.FT = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = tt.gameNameWithVariation, this.lobbyName = tt.lobbyName, this.colyClient = tt.colyClient, this.userContext = tt.userContext
      }
      async connectToServer(tt, pt, ht) {
        qt.d.reset(), tt.ti = {
          [tt.LJ]: {}
        }, tt.fS = void 0, (0, Vt.n)(), (0, Gt.b)().removeAllEntityNames(), (0, Gt.b)().setEntityName(tt.LJ, this.userContext.getPlayerName()), (0, vp.n)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, Sp.g)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const bt = performance.now();
        ht.aborted || (0, Zp.B)("wasm_core_ready", bt);
        const Ut = (0, cp.e)(this.userContext, (() => {
          const {
            roomName: Lt,
            joinOptions: Rt
          } = (0, It.e)(this.userContext, this.gameNameWithVariation, this.lobbyName, pt, (tt => Np.b.isUsingCustomGameTexturePack(tt)));
          return Rt.joinAdHold = this.joinAdHold, Rt.renderBackend = (0, Jp.e)(tt.Wm), (0, th.k)((() => (0, Jp.e)(tt.Wm))), (0, Hp.f)((() => this.colyClient.joinOrCreateUntil(ht, Lt, Rt)), ht)
        }));
        return it.m.bm("loadingScreenState", "loadingPage:joiningLobby"), await Ut.then((pt => {
          if (this.joinedAt = performance.now(), (0, Zp.B)("wasm_joined", this.joinedAt), this.FT = tt, this.joinAdHold) {
            const tt = (0, Sp.q)((() => {
              pt.send(Rt.c), (0, Zp.w)(), qp.b.markJoinAdEnded()
            }));
            pt.pB(tt), (0, Lt.onGameResetOnce)(tt)
          }
          const ht = new Kt(pt);
          this.connectionResume = new gp((tt => this.colyClient.reconnect(tt)), (pt => {
            tt.iH(pt)
          }), ht, {
            isLive: () => (0, Gt.b)().client.getMsgHandler() === ht,
            onDropped: (tt, pt) => {
              (0, np.l)(tt) || this.logUnrecognisedConnectionLoss(tt, void 0, {
                site: "drop",
                closeReason: null !== pt && void 0 !== pt ? pt : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (tt, pt) => {
              this.onRoomLeft(tt, pt)
            },
            onReconnected: tt => {
              this.incomingMsgInitialisor.VOt(tt), this.checkSendPath = (0, xp.f)(ht, tt, ft.s)
            },
            onGaveUp: (tt, pt) => {
              this.onResumeGaveUp(tt, pt)
            }
          }), this.connectionResume.attachRoom(pt), (0, Lt.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const At = ht.send,
            bt = ht.SK,
            Ut = ht.hbt.send,
            et = ht.hbt.SK,
            kt = ht.xOt;
          this.checkSendPath = (0, xp.f)(ht, pt, ft.s);
          const mt = setInterval((() => {
            At === ht.send && bt === ht.SK && Ut === ht.hbt.send && et === ht.hbt.SK && kt === ht.xOt || Ah(), this.checkSendPath()
          }), 1e4);
          return (0, Lt.onGameResetOnce)((() => {
            clearInterval(mt)
          })), {
            success: !0,
            successDetails: ht
          }
        })).catch((pt => {
          if (ht.aborted && pt === (0, zp.e)(ht)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (pt instanceof ap.i) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: pt.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, Ep.c)(pt, pt.leg)
            }
          };
          tt.yf(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${pt.code}\n`, pt);
          const Lt = pt.code;
          return Lt !== At.c.serverUpdating.code || (0, vp.i)() ? {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(Lt, pt.message, {
                site: "join",
                sinceJoinStart: (0, np.e)(performance.now() - bt),
                ...hh(pt)
              }, Lh(pt)),
              rematch: (0, Hp.c)(pt),
              gameRefused: (0, Vp.d)(pt),
              joinFailure: (0, Ep.c)(pt, this.colyClient.legReached())
            }
          } : (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: At.c.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          })
        }))
      }
      setupServerListeners(tt, pt, ht) {
        it.m.bm("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new Xp(this.gameNameWithVariation, pt.hbt, tt, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const Rt = pt.EOt();
        this.incomingMsgInitialisor.setupOnMessageListeners(Rt, ht), (0, Lt.onConnectionToServerReady)(Rt, pt), this.joinAdHold && qp.b.markAdmissionAwaited(), Rt.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(tt, pt) {
        (0, wp.Nf)(new Error("Reconnect failed"), {
          ...(0, Fp.s)(pt),
          game: this.gameNameWithVariation
        }), (0, Pp.reportClientError)("disconnect", "Reconnect failed", pt.reason), (0, Gt.b)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !tt,
          canPlayAgain: tt,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, Kp.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, np.e)(performance.now() - this.joinedAt)
      }
      onRoomLeft(tt, pt) {
        var ht;
        if (tt === At.c.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${tt}`), tt === At.c.serverUpdating.code && !(0, vp.i)()) return (0, Pp.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, Gt.b)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.FT.yf(`Kicked from server with code ${tt}`, new Error);
        const Lt = Object.keys(At.c).find((pt => At.c[pt].code === tt));
        (0, Pp.reportClientError)("disconnect", "Left room", null !== Lt && void 0 !== Lt ? Lt : String(tt)), ph.d.leftGame(this.gameNameWithVariation, tt);
        const Rt = this.onConnectionToServerLost(tt, void 0, {
          site: "leave",
          closeReason: null !== pt && void 0 !== pt ? pt : "",
          sinceJoined: this.sinceJoined()
        });
        (0, Gt.b)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${Rt.reason}`,
          canReconnect: Rt.canReconnect,
          requiresRefresh: Rt.requiresRefresh,
          automaticallyReconnect: null !== (ht = Rt.automaticallyReconnect) && void 0 !== ht && ht,
          leaveCode: tt
        }), (0, Kp.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, yp.x)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, Kp.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(tt, pt, ht) {
        var Lt;
        let Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (Lt = pt) && void 0 !== Lt && Lt.endsWith(At.j) && (this.userContext.invalidateTrafficCode(), pt = pt.replace(At.j, "")), tt === At.c.outdatedVersion.code) return console.error("Outdated client with version ", bt.b, ", refreshing page"), (0, ot.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (tt === At.c.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, ot.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const bt in At.c) {
          const {
            code: ht,
            text: Lt,
            canReconnect: Rt
          } = At.c[bt];
          if (ht === tt) {
            console.log("matched known error", tt, "leaving game");
            return {
              reason: "" !== Lt ? Lt : pt || `Code: ${tt}`,
              requiresRefresh: !1,
              canReconnect: Rt,
              automaticallyReconnect: (0, Fp.q)(ht)
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, np.h)(tt) || Rt ? console.warn("Connection lost", tt, pt) : this.logUnrecognisedConnectionLoss(tt, pt, ht), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${tt}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: Rt ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(tt, pt, ht) {
        (0, wp.Nf)(new Error("Unrecognised connection loss"), {
          code: String(tt),
          cause: null !== pt && void 0 !== pt ? pt : "",
          ...ht,
          game: this.gameNameWithVariation,
          ...(0, np.m)()
        })
      }
    }
  },
  43312: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => zh,
      h: () => pL
    });
    var Lt, Rt, At, bt, Ut, Gt, et, kt, mt, Tt, Ot, rt, ft, Kt, it, qt, ot, It, Qt, Yt, Bt, Dt, Mt, Ct, jt, lt, Xt, st, dt, Wt, ut, Pt, gt, Ft, nt, vt, Zt, yt, Nt, wt, xt, Ht, Vt, ct, zt, Et, St, Jt, tp, pp, hp, Lp, Rp, Ap, bp, Up, Gp, ep, kp, mp, Tp, Op, rp, fp, Kp, ip, qp, op, Ip, Qp, Yp, Bp, Dp, Mp, Cp, jp, lp, Xp, sp, dp, Wp, Pp, gp, Fp, np, vp, Zp, yp, Np, wp, xp, Hp, Vp, cp, zp, ap, Ep, Sp, Jp, th = ht(26),
      ph = ht(41290),
      hh = ht(43320),
      Lh = ht(43322),
      Rh = ht(11833),
      Ah = ht(716),
      bh = ht(709),
      Uh = ht(40363);
    let Gh = (Lt = (0, Rh.type)("number"), Rt = (0, Rh.type)("number"), At = (0, Rh.type)("number"), bt = (0, Rh.type)("number"), Ut = (0, Rh.type)("number"), Gt = (0, Rh.type)("number"), et = (0, Rh.type)("string"), kt = class extends Rh.Schema {
        constructor() {
          super(...arguments), (0, hh.c)(this, "id", mt, this), (0, hh.c)(this, "amount", Tt, this), (0, hh.c)(this, "x", Ot, this), (0, hh.c)(this, "y", rt, this), (0, hh.c)(this, "z", ft, this), (0, hh.c)(this, "size", Kt, this), (0, hh.c)(this, "attributes", it, this)
        }
      }, mt = (0, Lh.b)(kt.prototype, "id", [Lt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Tt = (0, Lh.b)(kt.prototype, "amount", [Rt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ot = (0, Lh.b)(kt.prototype, "x", [At], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), rt = (0, Lh.b)(kt.prototype, "y", [bt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ft = (0, Lh.b)(kt.prototype, "z", [Ut], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Kt = (0, Lh.b)(kt.prototype, "size", [Gt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), it = (0, Lh.b)(kt.prototype, "attributes", [et], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), kt),
      eh = (qt = (0, Rh.type)("string"), ot = (0, Rh.type)("string"), It = class extends Rh.Schema {
        constructor() {
          super(...arguments), (0, hh.c)(this, "itemName", Qt, this), (0, hh.c)(this, "enchantmentTier", Yt, this)
        }
      }, Qt = (0, Lh.b)(It.prototype, "itemName", [qt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Yt = (0, Lh.b)(It.prototype, "enchantmentTier", [ot], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), It),
      kh = (Bt = (0, Rh.type)("string"), Dt = (0, Rh.type)("string"), Mt = (0, Rh.type)("number"), Ct = (0, Rh.type)("number"), jt = (0, Rh.type)("number"), lt = (0, Rh.type)("float32"), Xt = (0, Rh.type)("float32"), st = (0, Rh.type)("float32"), dt = (0, Rh.type)("string"), Wt = (0, Rh.type)(["number"]), ut = (0, Rh.type)("boolean"), Pt = class extends Rh.Schema {
        constructor() {
          super(...arguments), (0, hh.c)(this, "type", gt, this), (0, hh.c)(this, "name", Ft, this), (0, hh.c)(this, "x", nt, this), (0, hh.c)(this, "y", vt, this), (0, hh.c)(this, "z", Zt, this), (0, hh.c)(this, "xRotation", yt, this), (0, hh.c)(this, "yRotation", Nt, this), (0, hh.c)(this, "zRotation", wt, this), (0, hh.c)(this, "followingEId", xt, this), (0, hh.c)(this, "followingOffset", Ht, this), (0, hh.c)(this, "shouldMatchFollowingEntityRotation", Vt, this)
        }
      }, gt = (0, Lh.b)(Pt.prototype, "type", [Bt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ft = (0, Lh.b)(Pt.prototype, "name", [Dt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), nt = (0, Lh.b)(Pt.prototype, "x", [Mt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), vt = (0, Lh.b)(Pt.prototype, "y", [Ct], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Zt = (0, Lh.b)(Pt.prototype, "z", [jt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), yt = (0, Lh.b)(Pt.prototype, "xRotation", [lt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Nt = (0, Lh.b)(Pt.prototype, "yRotation", [Xt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), wt = (0, Lh.b)(Pt.prototype, "zRotation", [st], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), xt = (0, Lh.b)(Pt.prototype, "followingEId", [dt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ht = (0, Lh.b)(Pt.prototype, "followingOffset", [Wt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Rh.ArraySchema(0, 0, 0)
        }
      }), Vt = (0, Lh.b)(Pt.prototype, "shouldMatchFollowingEntityRotation", [ut], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), Pt),
      mh = (ct = (0, Rh.type)("float32"), zt = (0, Rh.type)("float32"), Et = (0, Rh.type)("boolean"), St = (0, Rh.type)("boolean"), Jt = (0, Rh.type)("float32"), tp = (0, Rh.type)("boolean"), pp = (0, Rh.type)("string"), hp = (0, Rh.type)("string"), Lp = (0, Rh.type)("string"), Rp = (0, Rh.type)("string"), Ap = (0, Rh.type)(["number"]), bp = (0, Rh.type)("number"), Up = (0, Rh.type)({
        map: eh
      }), Gp = class extends kh {
        constructor() {
          super(...arguments), (0, hh.c)(this, "scale", ep, this), (0, hh.c)(this, "speed", kp, this), (0, hh.c)(this, "jumping", mp, this), (0, hh.c)(this, "crouching", Tp, this), (0, hh.c)(this, "cameraPitch", Op, this), (0, hh.c)(this, "armSwinging", rp, this), (0, hh.c)(this, "heldItemName", fp, this), (0, hh.c)(this, "heldItemEnchantmentTier", Kp, this), (0, hh.c)(this, "pose", ip, this), (0, hh.c)(this, "ridingVehicleEId", qp, this), (0, hh.c)(this, "meshOffset", op, this), (0, hh.c)(this, "baseRenderHeading", Ip, this), (0, hh.c)(this, "armour", Qp, this)
        }
      }, ep = (0, Lh.b)(Gp.prototype, "scale", [ct], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), kp = (0, Lh.b)(Gp.prototype, "speed", [zt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), mp = (0, Lh.b)(Gp.prototype, "jumping", [Et], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Tp = (0, Lh.b)(Gp.prototype, "crouching", [St], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), Op = (0, Lh.b)(Gp.prototype, "cameraPitch", [Jt], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), rp = (0, Lh.b)(Gp.prototype, "armSwinging", [tp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), fp = (0, Lh.b)(Gp.prototype, "heldItemName", [pp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Kp = (0, Lh.b)(Gp.prototype, "heldItemEnchantmentTier", [hp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ip = (0, Lh.b)(Gp.prototype, "pose", [Lp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), qp = (0, Lh.b)(Gp.prototype, "ridingVehicleEId", [Rp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), op = (0, Lh.b)(Gp.prototype, "meshOffset", [Ap], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Rh.ArraySchema(0, 0, 0)
        }
      }), Ip = (0, Lh.b)(Gp.prototype, "baseRenderHeading", [bp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Qp = (0, Lh.b)(Gp.prototype, "armour", [Up], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new Rh.MapSchema
        }
      }), Gp),
      Th = (Yp = (0, Rh.type)("string"), Bp = (0, Rh.type)("string"), Dp = (0, Rh.type)("string"), Mp = (0, Rh.type)("uint8"), Cp = class extends mh {
        constructor() {
          super(...arguments), (0, hh.c)(this, "variation", jp, this), (0, hh.c)(this, "ownerDbId", lp, this), (0, hh.c)(this, "metaInfo", Xp, this), (0, hh.c)(this, "aiState", sp, this)
        }
      }, jp = (0, Lh.b)(Cp.prototype, "variation", [Yp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), lp = (0, Lh.b)(Cp.prototype, "ownerDbId", [Bp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), Xp = (0, Lh.b)(Cp.prototype, "metaInfo", [Dp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), sp = (0, Lh.b)(Cp.prototype, "aiState", [Mp], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Cp);
    dp = (0, Rh.type)("string"), Wp = (0, Rh.type)("string"), Pp = (0, Rh.type)("string"), gp = (0, Rh.type)("string"), Fp = class extends kh {
      constructor() {
        super(...arguments), (0, hh.c)(this, "meshKind", np, this), (0, hh.c)(this, "meshOpts", vp, this), (0, hh.c)(this, "pose", Zp, this), (0, hh.c)(this, "leaderboardTop", yp, this)
      }
    }, np = (0, Lh.b)(Fp.prototype, "meshKind", [dp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), vp = (0, Lh.b)(Fp.prototype, "meshOpts", [Wp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), Zp = (0, Lh.b)(Fp.prototype, "pose", [Pp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), yp = (0, Lh.b)(Fp.prototype, "leaderboardTop", [gp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function Oh(tt) {
      return Object.keys(Rh.Metadata.getFields(tt))
    }
    const rh = Oh(Th);
    for (const hL of Ah.s)
      if (!rh.includes(hL)) throw new Error(`Mob Schema is missing a networked property: "${hL}"`);
    const fh = Oh((Np = (0, Rh.type)("string"), wp = (0, Rh.type)("float32"), xp = (0, Rh.type)("float32"), Hp = (0, Rh.type)("float32"), Vp = (0, Rh.type)("float32"), cp = class extends kh {
      constructor() {
        super(...arguments), (0, hh.c)(this, "soundName", zp, this), (0, hh.c)(this, "volume", ap, this), (0, hh.c)(this, "refDistance", Ep, this), (0, hh.c)(this, "maxHearDist", Sp, this), (0, hh.c)(this, "rate", Jp, this)
      }
    }, zp = (0, Lh.b)(cp.prototype, "soundName", [Np], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), ap = (0, Lh.b)(cp.prototype, "volume", [wp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), Ep = (0, Lh.b)(cp.prototype, "refDistance", [xp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Uh.k
      }
    }), Sp = (0, Lh.b)(cp.prototype, "maxHearDist", [Hp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return Uh.e
      }
    }), Jp = (0, Lh.b)(cp.prototype, "rate", [Vp], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), cp));
    for (const hL of bh.g)
      if (!fh.includes(hL)) throw new Error(`AudioEntity Schema is missing a replicated property: "${hL}"`);
    var Kh = ht(42643),
      ih = ht(752),
      qh = ht(723),
      oh = ht(42415),
      Ih = ht(3658),
      Qh = ht(432),
      Yh = ht(41327),
      Bh = ht(42302),
      Dh = ht(2945),
      Mh = ht(41307),
      Ch = ht(42672),
      jh = ht(41781),
      lh = ht(441),
      Xh = ht.n(lh),
      sh = ht(42145),
      dh = ht(41208),
      Wh = ht(42283),
      uh = ht(42320);
    class Ph {
      constructor(tt, pt) {
        this.bloxd = tt, this.eId = pt, this.FT = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.Wr = !1, this.FT = tt.FT
      }
      initClient(tt) {
        var pt, ht, Lt;
        this.colyseusEntity = tt, this.meshKind = tt.meshKind, this.meshOpts = tt.meshOpts, this.leaderboardTop = tt.leaderboardTop, this.FT.fC.add([tt.x, tt.y, tt.z], 1, 1, null, null, !1, !1, this.eId), this.FT.fC.Y5(this.eId, "smoothToServerPos");
        const Rt = "Person" === this.meshKind;
        this.FT.fC.Y5(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...Rt ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: Rt ? [{
            nodeName: "HeadMesh",
            softTolerance: Ch.l,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = th.m.subscribe(`otherEntitySettings|${this.eId}|canSee`, (tt => {
          this.updateHidingMeshMgr()
        }));
        const At = () => {
          const tt = this.FT.fC.NRt(this.eId);
          if (!tt) return;
          const pt = (0, jh.g)(this.eId);
          if ("number" === typeof tt.dJ) {
            var ht, Lt, Rt, At;
            const bt = null === (ht = (0, Dh.j)("head", null === (Rt = this.getSpec()) || void 0 === Rt || null === (At = Rt.opts.textures) || void 0 === At ? void 0 : At.head)) || void 0 === ht || null === (Lt = ht.personModel) || void 0 === Lt ? void 0 : Lt.fullBody;
            return this.FT.Wm.QJ.setPickable(tt.dJ, pt && !bt), void(0, dh.updatePersonAttachmentPickability)(this.FT, this.eId, pt)
          }
          const bt = tt.mesh;
          if (bt)
            for (const Ut of [bt, ...bt.getChildMeshes(!1)]) "GK" in Ut && !Ut.name.startsWith("Cape|") && (Ut.GK = pt)
        };
        this.canAttackSub = th.m.subscribe(`otherEntitySettings|${this.eId}|canAttack`, At), this.interactableSub = th.m.subscribe(`otherEntitySettings|${this.eId}|interactable`, At), this.overlayColourSub = th.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (tt => {
          this.updateOverlayColour(tt)
        })), this.opacitySub = th.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (tt => {
          this.updateOpacity(tt)
        })), this.zIndexSub = th.m.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (tt => {
          this.updateZIndex(tt)
        }));
        const bt = this.FT.ti[this.FT.LJ][this.eId];
        this.updateOverlayColour(null !== (pt = null === bt || void 0 === bt ? void 0 : bt.overlayColour) && void 0 !== pt ? pt : null), this.updateOpacity(null !== (ht = null === bt || void 0 === bt ? void 0 : bt.opacity) && void 0 !== ht ? ht : 1), this.updateZIndex(null !== (Lt = null === bt || void 0 === bt ? void 0 : bt.zIndex) && void 0 !== Lt ? Lt : 0), this.multilineTextBoxSub = (0, Mh.v)(this.FT, this.eId)
      }
      onChangeClient(tt, pt) {
        if ("xRotation" === tt || "yRotation" === tt || "zRotation" === tt)(0, Mh.w)(this.FT, this.eId, tt, pt);
        else if ("pose" === tt) {
          const tt = this.FT.fC.zRt(this.eId);
          tt && (tt.pose = pt || "standing")
        } else "meshKind" === tt || "meshOpts" === tt ? (this[tt] = pt, this.queueMeshRebuild()) : "name" === tt && "" !== pt ? this.updateHidingMeshMgr() : "leaderboardTop" === tt && (this.leaderboardTop = pt, th.m.bm(`leaderboardTop|${this.eId}`, pt))
      }
      disposeClient() {
        this.Wr = !0, this.FT.fC.deleteEntity(this.eId), th.m.unsubscribe(this.canSeeSub), th.m.unsubscribe(this.canAttackSub), th.m.unsubscribe(this.interactableSub), th.m.unsubscribe(this.overlayColourSub), th.m.unsubscribe(this.opacitySub), th.m.unsubscribe(this.zIndexSub), th.m.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var tt, pt;
        return {
          canSee: null !== (tt = null === (pt = this.FT.ti[this.FT.LJ][this.eId]) || void 0 === pt ? void 0 : pt.canSee) && void 0 !== tt && tt,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var tt, pt, ht;
        const {
          FT: Lt
        } = this, {
          fC: Rt
        } = Lt, At = this.getCurrentHidingMeshMgrState();
        if ((0, Qh.Ce)(this.previousHidingMeshManagerState, At)) return;
        if (this.previousHidingMeshManagerState = At, Rt.B5(this.eId, "hidingMeshManager"), null === (tt = Lt.ti[Lt.LJ][this.eId]) || void 0 === tt || !tt.canSee) return;
        const bt = this.getSpec();
        if (!bt) return;
        const {
          type: Ut,
          opts: Gt
        } = bt;
        "Person" === Ut && (Gt.textures = (0, Dh.t)(Gt.textures)), Gt.eId = this.eId, Rt.Y5(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var tt, pt, ht;
            "Leaderboard" === Ut && (Gt.leaderboardTop = this.leaderboardTop);
            const At = this.bloxd.client.meshCreator.getEntityMesh(Ut, Gt, (tt => {
              var pt, ht;
              if ("number" === typeof tt) {
                var Rt, At, bt;
                const pt = Lt.Wm.QJ;
                pt.setEntityId(tt, this.eId);
                const ht = "Person" === Ut && (null === (Rt = (0, Dh.j)("head", null === (bt = Gt.textures) || void 0 === bt ? void 0 : bt.head)) || void 0 === Rt || null === (At = Rt.personModel) || void 0 === At ? void 0 : At.fullBody);
                return void pt.setPickable(tt, (0, jh.g)(this.eId) && !ht)
              }
              const et = tt;
              for (const Ut of [et, ...et.getChildMeshes(!1)]) void 0 === Ut.GK || Ut.name.startsWith("Cape|") || (Ut.GK = (0, jh.g)(this.eId), Ut.metadata ??= new Lt.Wm.eK, Ut.metadata.eId = this.eId);
              this.updateOpacity(null !== (pt = null === (ht = Lt.ti[Lt.LJ][this.eId]) || void 0 === ht ? void 0 : ht.opacity) && void 0 !== pt ? pt : 1)
            }));
            if (!At) return;
            const {
              dJ: bt,
              mesh: et,
              meshOffset: kt,
              nameYOffset: mt,
              modelLoaded: Tt
            } = At;
            null === Tt || void 0 === Tt || Tt.then((() => {
              var tt;
              (null === (tt = Rt.NRt(this.eId)) || void 0 === tt ? void 0 : tt.mesh) === et && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const Ot = null === bt ? null : Lt.Wm.QJ.Bbt(bt, 0);
            if (Rt.Y5(this.eId, Rt.names.mesh, {
                dJ: bt,
                Ubt: Ot,
                mesh: et,
                imt: !1,
                qmt: "Leaderboard" !== Ut,
                offset: kt.slice(),
                Kmt: "ParticleEmitter" === Ut && Gt.followTargetMeshOffset ? tt => {
                  var pt;
                  Xh().copy(tt, kt);
                  const ht = null === (pt = Rt.WAt(this.eId)) || void 0 === pt ? void 0 : pt.Cr,
                    Lt = void 0 === ht ? null : Rt.zRt(ht);
                  if (Lt) {
                    var At, bt;
                    const pt = this.bloxd.getEntityHeading(null !== (At = Lt.ridingVehicleEId) && void 0 !== At ? At : ht, !0),
                      Rt = Math.sin(pt),
                      Ut = Math.cos(pt);
                    tt[0] += Lt.meshOffset[0] * Ut + Lt.meshOffset[2] * Rt, tt[1] += Lt.meshOffset[1], tt[2] += Lt.meshOffset[2] * Ut - Lt.meshOffset[0] * Rt;
                    const Gt = null !== (bt = Lt.ridingVehicleEId) && void 0 !== bt ? bt : null;
                    null !== Gt && (0, uh.b)(this.FT, Gt, tt)
                  }
                } : null
              }), "Person" === Ut) {
              var rt, ft, Kt, it;
              Rt.Y5(this.eId, Rt.names.meshAttachments, {
                personFullBody: null !== (rt = null === (ft = (0, Dh.j)("head", null === (it = Gt.textures) || void 0 === it ? void 0 : it.head)) || void 0 === ft || null === (Kt = ft.personModel) || void 0 === Kt ? void 0 : Kt.fullBody) && void 0 !== rt && rt
              });
              for (const tt of ih.y) {
                var qt, ot, It;
                const pt = null === (qt = Gt.textures) || void 0 === qt ? void 0 : qt[tt];
                pt && null !== (ot = (0, Dh.j)(tt, pt)) && void 0 !== ot && null !== (It = ot.attachments) && void 0 !== It && It.length && Bh.e.Player.meshApi.updatePlayerCosmetic(this.eId, bt, tt, pt)
              }
              Rt.Y5(this.eId, Rt.names.moveState), Rt.Y5(this.eId, "updateWalkingState", {
                dJ: bt,
                Ubt: Ot,
                walkingLegSwingDuration: Ch.w
              }), Rt.Y5(this.eId, "humanoidMesh", {
                dJ: bt,
                Ubt: Ot,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), Rt.Y5(this.eId, "animator", {
                dJ: bt,
                Ubt: Ot,
                modelLifeformType: "Player"
              }), Wh.g.hasAnimation("Person") && Rt.Y5(this.eId, "rigAnimation", {
                target: "Person",
                dJ: bt
              }), Rt.zRt(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === Ut && null !== bt) {
              Rt.Y5(this.eId, "animator", {
                dJ: bt,
                Ubt: Ot,
                modelLifeformType: null
              });
              const tt = (0, oh.s)(Gt.blockName);
              null !== tt && Rt.Y5(this.eId, "rigAnimation", {
                target: tt,
                dJ: bt
              })
            }
            Rt.wmt(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: mt
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === Gt.autoRotate && (Rt.B5(this.eId, "meshRotation"), Rt.Y5(this.eId, "autoRotate"));
            const {
              lineToEId: Qt
            } = Gt;
            (0, qh.I)(Qt) || Rt.Y5(this.eId, "lineToEntity", {
              lineToEId: Qt
            });
            const Yt = Lt.ti[Lt.LJ][this.eId];
            this.updateOverlayColour(null !== (tt = null === Yt || void 0 === Yt ? void 0 : Yt.overlayColour) && void 0 !== tt ? tt : null), this.updateOpacity(null !== (pt = null === Yt || void 0 === Yt ? void 0 : Yt.opacity) && void 0 !== pt ? pt : 1), this.updateZIndex(null !== (ht = null === Yt || void 0 === Yt ? void 0 : Yt.zIndex) && void 0 !== ht ? ht : 0)
          },
          removeMeshComponent: () => {
            "Person" !== Ut && "BloxdBlock" !== Ut || Rt.B5(this.eId, "rigAnimation"), Rt.B5(this.eId, Rt.names.mesh), Rt.TRt(this.eId, Rt.names.meshAttachments) && Rt.B5(this.eId, Rt.names.meshAttachments), Rt.B5(this.eId, "entityName"), Rt.B5(this.eId, "autoRotate"), Rt.B5(this.eId, "lineToEntity"), "Person" === Ut ? (Rt.B5(this.eId, Rt.names.moveState), Rt.B5(this.eId, "updateWalkingState"), Rt.B5(this.eId, "humanoidMesh"), Rt.B5(this.eId, "animator")) : "BloxdBlock" === Ut && Rt.B5(this.eId, "animator")
          },
          hideDist: null !== (pt = Gt.hideDist) && void 0 !== pt ? pt : 80,
          movingHideDist: null !== (ht = Gt.hideDist) && void 0 !== ht ? ht : 120,
          displayOutsideLoadedChunk: Gt.hideDist > 100,
          immediatelyUpdate: !0,
          wk: "BloxdBlock" === Ut ? Gt.blockName : Ut
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.Wr || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, Ih.l)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(tt) {
        var pt, ht;
        if ("Person" !== this.meshKind) return;
        let Lt = new Yh.d(0, 0, 0, 0);
        if (null !== tt) {
          const pt = (0, Qh.V)(tt);
          Lt = new Yh.d(pt[0] / 255, pt[1] / 255, pt[2] / 255, .5)
        }
        const Rt = null !== (pt = null === (ht = this.FT.fC.NRt(this.eId)) || void 0 === ht ? void 0 : ht.dJ) && void 0 !== pt ? pt : null;
        null !== Rt && Bh.e.Player.meshApi.updateMeshOverlayColour(Rt, Lt)
      }
      updateZIndex(tt) {
        var pt;
        if ("Person" !== this.meshKind) return;
        const ht = null === (pt = this.FT.fC.NRt(this.eId)) || void 0 === pt ? void 0 : pt.dJ;
        "number" === typeof ht && this.FT.Wm.QJ.setRenderingGroupId(ht, tt)
      }
      updateOpacity(tt) {
        const pt = this.FT.fC.NRt(this.eId);
        pt && ("number" !== typeof pt.dJ ? pt.mesh && "ParticleEmitter" !== this.meshKind && (0, sh.f)(pt.mesh, tt) : Bh.e.Player.meshApi.updateMeshOpacity(pt.dJ, tt))
      }
    }
    var gh = ht(43314);
    class Fh {
      constructor(tt, pt) {
        this.eId = pt, this.FT = void 0, this.schema = void 0, this.FT = tt.FT
      }
      initClient(tt) {
        this.schema = tt, this.FT.fC.add([tt.x, tt.y, tt.z], .1, .1, null, null, !1, !1, this.eId), this.FT.fC.Y5(this.eId, "smoothToServerPos"), gh.e.add(this.eId, this.copyOpts())
      }
      onChangeClient(tt) {
        bh.g.includes(tt) && gh.e.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        gh.e.remove(this.eId), this.FT.fC.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: tt,
          volume: pt,
          refDistance: ht,
          maxHearDist: Lt,
          rate: Rt
        } = this.schema;
        return {
          soundName: tt,
          volume: pt,
          refDistance: ht,
          maxHearDist: Lt,
          rate: Rt
        }
      }
    }
    var nh = ht(3006),
      vh = ht(40324),
      Zh = ht(8831),
      yh = ht(41988),
      Nh = ht(3028),
      wh = ht(42355),
      xh = ht(11800),
      Hh = ht(42680),
      Vh = ht(41948),
      ch = ht(2215);
    class zh {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.hbt = tt, this.FT = pt, this.setupBudgetMs = ht, this.now = Lt, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.Wr = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.ZY = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const tt of this.promotedSetups) {
            this.promotedSetups.delete(tt);
            const pt = this.queuedSetups.get(tt);
            pt && (this.queuedSetups.delete(tt), this.timedSetup(pt, tt))
          }
        }, this.createStateCallbacks = (0, xh.getStateCallbacks)(tt), this.roomStateCallbacks = this.createStateCallbacks(tt.state), this.roomState = tt.state, this.setupBudgetLeftMs = ht, this.lastRefillMs = Lt()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.hbt.onStateChange(this.setUpPromoted), this.FT.on("beforeInputs", this.onFrame), this.FT.on("Pm", this.ZY)
      }
      setUpQueuedEntities(tt) {
        var pt;
        if ((null === (pt = (0, Nh.b)().client.getMsgHandler()) || void 0 === pt ? void 0 : pt.hbt) !== this.hbt) return this.FT.off("beforeInputs", this.onFrame), this.FT.off("Pm", this.ZY), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (tt && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (Xh().copy(ah, this.FT.fC.EY(this.FT.LJ)); this.setupBudgetLeftMs > 0;) {
            const tt = this.nearestQueued(ah);
            if (null === tt) return;
            this.setUpIfQueued(tt), this.setUpPromoted()
          }
      }
      nearestQueued(tt) {
        let pt = null,
          ht = 1 / 0;
        return this.queuedSetups.forEach(((Lt, Rt) => {
          const At = function(tt, pt) {
            return (pt.x - tt[0]) ** 2 + (pt.y - tt[1]) ** 2 + (pt.z - tt[2]) ** 2
          }(tt, Lt);
          (null === pt || At < ht) && (pt = Rt, ht = At)
        })), pt
      }
      setUpOrQueue(tt, pt) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(tt, pt) ? this.timedSetup(tt, pt) : this.queuedSetups.set(pt, tt)
      }
      mustSetUpNow(tt, pt) {
        const ht = this.FT.fS;
        if (pt === ht) return !0;
        const Lt = this.roomState.entities.get(ht);
        return !(!Lt || Lt.ridingVehicleEId !== pt && Lt.followingEId !== pt) || (Eh(tt.type) === Kh.e || (0, Nh.b)().getFollowingEntities(pt).length > 0)
      }
      setUpIfQueued(tt) {
        const pt = this.queuedSetups.get(tt);
        pt && (this.queuedSetups.delete(tt), this.timedSetup(pt, tt))
      }
      promoteIfQueued(tt) {
        null !== tt && this.queuedSetups.has(tt) && this.promotedSetups.add(tt)
      }
      timedSetup(tt, pt) {
        const ht = this.now();
        this.setupEntity(tt, pt), this.setupBudgetLeftMs -= this.now() - ht
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.rC(((tt, pt) => {
          this.FT.fS ? this.setUpOrQueue(tt, pt) : this.deferEntitySetupUntilInitInfo(tt, pt)
        })), this.roomStateCallbacks.entities.tV(((tt, pt) => {
          const ht = this.deferredSetups.get(pt);
          ht && (th.m.unsubscribe(ht), this.deferredSetups.delete(pt)), this.queuedSetups.delete(pt), this.detach(pt), (0, Nh.b)().client.disposeEntity(pt)
        }))
      }
      deferEntitySetupUntilInitInfo(tt, pt) {
        const ht = th.m.Fq("initInfoReceived", (() => {
          this.deferredSetups.delete(pt), this.setUpOrQueue(tt, pt)
        }));
        this.deferredSetups.set(pt, ht), (0, nh.onGameResetOnce)((() => {
          this.deferredSetups.get(pt) === ht && (th.m.unsubscribe(ht), this.deferredSetups.delete(pt)), (0, Nh.b)().updatePositionAndPhysics(this.FT.LJ, {
            type: Zh.o.DEFAULT,
            tier: null
          }, !0), (0, Nh.b)().takeHeldPlayerBodySize(this.FT.LJ);
          const tt = this.FT.fC.lRt(this.FT.LJ);
          tt && (tt.movementType = Zh.l.NORMAL)
        }))
      }
      setupEntity(tt, pt) {
        const ht = pt === this.FT.fS;
        if (ht)(0, Nh.b)().client.ztt(this.FT.LJ, null, null);
        else {
          const {
            type: ht
          } = tt, Lt = Eh(ht);
          if (void 0 === Lt) return void
          function(tt, pt) {
            const ht = String(tt);
            if (Sh.has(ht)) return;
            Sh.add(ht);
            const Lt = ht.length > 80 ? `${ht.slice(0,80)}...` : ht,
              Rt = `No client handler for entity type ${JSON.stringify(Lt)}, so entity ${pt} is not set up`;
            console.warn(Rt), (0, ch.reportClientError)("uncaught", Rt, "unknown_entity_type")
          }(ht, pt);
          (0, Nh.b)().client.ztt(pt, tt, new Lt((0, Nh.b)(), pt, ht))
        }
        const Lt = this.createStateCallbacks(tt);
        if (ht) return this.setupMapSchemaCallbacks(pt, tt, Lt, "armour"), this.setupScalarField(pt, tt, Lt, "scale"), this.setupScalarField(pt, tt, Lt, "ridingVehicleEId"), this.setupScalarField(pt, tt, Lt, "followingEId"), this.setupScalarField(pt, tt, Lt, "followingOffset"), void this.setupScalarField(pt, tt, Lt, "shouldMatchFollowingEntityRotation");
        for (const Rt of Oh(tt.constructor)) tt[Rt] instanceof Rh.MapSchema ? this.setupMapSchemaCallbacks(pt, tt, Lt, Rt) : this.setupScalarField(pt, tt, Lt, Rt)
      }
      setupMapSchemaCallbacks(tt, pt, ht, Lt) {
        const Rt = ht[Lt],
          At = new Map;
        Rt.rC(((ht, Rt) => {
          if (this.onEntityFieldChange(tt, pt, Lt, {
              key: Rt,
              value: ht
            }), !(ht instanceof Rh.Schema)) return;
          const bt = this.createStateCallbacks(ht),
            Ut = [];
          for (const At of Oh(ht.constructor)) Ut.push(this.listenForFutureChanges(bt, At, (() => {
            this.onEntityFieldChange(tt, pt, Lt, {
              key: Rt,
              value: ht
            })
          })));
          At.set(Rt, (() => {
            for (const tt of Ut) tt()
          }))
        })), Rt.tV(((ht, Rt) => {
          var bt;
          null === (bt = At.get(Rt)) || void 0 === bt || bt(), At.delete(Rt), this.onEntityFieldChange(tt, pt, Lt, {
            key: Rt,
            value: null
          })
        })), this.addDetacher(tt, (() => {
          for (const tt of At.values()) tt();
          At.clear()
        }))
      }
      setupScalarField(tt, pt, ht, Lt) {
        this.onEntityFieldChange(tt, pt, Lt, pt[Lt]);
        const Rt = this.listenForFutureChanges(ht, Lt, (ht => {
          this.onEntityFieldChange(tt, pt, Lt, ht)
        }));
        this.addDetacher(tt, Rt)
      }
      addDetacher(tt, pt) {
        let ht = this.detachers.get(tt);
        ht || (ht = [], this.detachers.set(tt, ht)), ht.push(pt)
      }
      detach(tt) {
        for (const ht of null !== (pt = this.detachers.get(tt)) && void 0 !== pt ? pt : []) {
          var pt;
          ht()
        }
        this.detachers.delete(tt)
      }
      listenForFutureChanges(tt, pt, ht) {
        return tt.listen(pt, ht, !1)
      }
      onEntityFieldChange(tt, pt, ht, Lt) {
        switch (ht) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(Lt);
            const pt = this.FT.fC.zRt((0, vh.b)(tt));
            pt && (pt.ridingVehicleEId = Lt);
            break
          }
          case "armour":
            this.handleArmourChange(tt, Lt);
            break;
          case "followingEId":
            this.promoteIfQueued(Lt), this.handleFollowingEIdChange(tt, pt, Lt);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(tt, ht, Lt);
            break;
          case "scale":
            this.handleScaleChange(tt, Lt);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(tt, Lt);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(tt, Lt);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(tt, Lt);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(tt, ht, Lt)
        }(0, Nh.b)().client.updateEntityField(tt, ht, Lt)
      }
      handleArmourChange(tt, pt) {
        var ht, Lt;
        const {
          key: Rt,
          value: At
        } = pt;
        (0, Bh.A)(tt, Rt, null !== (ht = null === At || void 0 === At ? void 0 : At.itemName) && void 0 !== ht ? ht : null, null !== (Lt = null === At || void 0 === At ? void 0 : At.enchantmentTier) && void 0 !== Lt ? Lt : null)
      }
      handleFollowingEIdChange(tt, pt, ht) {
        const Lt = (0, vh.b)(tt),
          Rt = Lt === this.FT.LJ;
        if (this.FT.fC.B5(Lt, this.FT.fC.names.eC), ht) this.FT.fC.B5(Lt, "smoothToServerPos"), this.FT.fC.Y5(Lt, this.FT.fC.names.eC, {
          Cr: (0, vh.b)(ht),
          offset: Array.from(pt.followingOffset),
          uAt: pt.shouldMatchFollowingEntityRotation,
          nAt: !0,
          vAt: (tt, Lt) => {
            if (Xh().copy(tt, pt.followingOffset), pt.ridingVehicleEId === ht) {
              const pt = (0, vh.b)(ht),
                Rt = (0, Nh.b)().getEntityHeading(pt, Lt);
              Xh().qK(tt, tt, Xh().ZERO, Rt)
            }
          }
        });
        else if (!Rt) {
          this.FT.fC.TRt(Lt, "smoothToServerPos") || this.FT.fC.Y5(Lt, "smoothToServerPos");
          const tt = this.FT.fC.getState(Lt, "smoothToServerPos"),
            pt = this.FT.fC.Ett(Lt).position;
          (0, Vh.setServerPosition)(tt, pt[0], pt[1], pt[2])
        }
      }
      handleRotationChange(tt, pt, ht) {
        const Lt = "xRotation" === pt ? 0 : "yRotation" === pt ? 1 : 2;
        for (const Rt of (0, Nh.b)().getFollowingEntities(tt)) {
          const tt = this.FT.fC.getState(Rt, "meshRotation"),
            pt = this.FT.fC.WAt(Rt);
          tt && pt.uAt && (tt.serverSetRotation[Lt] = ht)
        }
      }
      handleScaleChange(tt, pt) {
        const ht = (0, vh.b)(tt);
        if (th.m.bm(`entityScale|${ht}`, pt), ht === this.FT.LJ) {
          var Lt;
          (0, Nh.b)().removeFromEyeHeightCache(ht);
          const tt = this.FT.fC.lRt(this.FT.LJ),
            pt = null !== (Lt = null === tt || void 0 === tt ? void 0 : tt.physicsState) && void 0 !== Lt ? Lt : {
              type: Zh.o.DEFAULT,
              tier: null
            };
          return void(0, Nh.b)().updatePositionAndPhysics(this.FT.LJ, pt, !1)
        }
        const Rt = (0, Nh.b)().getLifeformType(ht);
        if (null === Rt) return;
        const {
          physicsBodyWidth: At,
          physicsBodyHeight: bt
        } = (0, Hh.f)(pt, Rt);
        this.FT.fC.sAt(ht, At, bt, At)
      }
      handleBaseRenderHeadingChange(tt, pt) {
        const ht = this.FT.fC.getState(tt, "meshRotation");
        ht && (ht.baseRenderRotation[1] = pt);
        for (const Lt of (0, Nh.b)().getFollowingEntities(tt)) {
          const tt = this.FT.fC.getState(Lt, "meshRotation"),
            ht = this.FT.fC.WAt(Lt);
          tt && ht.uAt && (tt.baseRenderRotation[1] = pt)
        }
      }
      handleFollowingOffsetChange(tt, pt) {
        const ht = this.FT.fC.WAt((0, vh.b)(tt));
        if (ht && ht.offset) {
          const tt = pt ? Array.from(pt) : Xh().ZERO;
          ht.offset[0] = tt[0], ht.offset[1] = tt[1], ht.offset[2] = tt[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(tt, pt) {
        const ht = this.FT.fC.WAt((0, vh.b)(tt));
        ht && (ht.uAt = null === pt || void 0 === pt || pt)
      }
      handlePositionChange(tt, pt, ht) {
        if (this.FT.fC.TRt(tt, "smoothToServerPos")) {
          const Lt = this.FT.fC.getState(tt, "smoothToServerPos");
          (0, Vh.setServerPositionAxis)(Lt, Jh[pt], ht)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.rC(((tt, pt) => {
          this.allItems[pt] = tt, (0, yh.h)(this.FT, pt, [tt.x, tt.y, tt.z], tt.id, {
            amount: tt.amount,
            attributes: JSON.parse(tt.attributes),
            Tt: (0, ph.d)(this.FT).cantPickUpItem(pt),
            size: tt.size,
            predictedAt: (0, Nh.b)().client.itemDropPrediction.onServerItemAdded(pt)
          });
          const ht = this.createStateCallbacks(tt);
          for (const Lt of Oh(Gh)) this.onItemFieldChange(pt, Lt, tt[Lt]), this.addDetacher(pt, this.listenForFutureChanges(ht, Lt, (tt => {
            this.onItemFieldChange(pt, Lt, tt)
          })))
        })), this.roomStateCallbacks.items.tV(((tt, pt) => {
          delete this.allItems[pt], this.detach(pt), (0, Nh.b)().client.itemDropPrediction.onServerItemRemoved(pt), this.FT.fC.TRt(pt, this.FT.fC.names.itemState) && this.FT.fC.deleteEntity(pt), (0, ph.d)(this.FT).disposeEntity(pt)
        }))
      }
      onItemFieldChange(tt, pt, ht) {
        if (pt in Jh) {
          if (this.FT.fC.TRt(tt, "itemState")) {
            const Lt = this.FT.fC.getState(tt, "smoothToServerPos");
            (0, Vh.setServerPositionAxis)(Lt, Jh[pt], ht), (0, Nh.b)().client.itemDropPrediction.onServerItemMoved(tt)
          }
          return
        }
        if (!this.FT.fC.TRt(tt, "itemState")) return;
        const Lt = this.FT.fC.getState(tt, "itemState");
        "amount" === pt && ht !== Lt.amount && (Lt.creationTime = Date.now()), Lt[pt] = "attributes" === pt ? JSON.parse(ht) : ht
      }
      dispose() {
        if (!this.Wr) {
          this.Wr = !0, this.FT.off("beforeInputs", this.onFrame), this.FT.off("Pm", this.ZY), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const tt of this.deferredSetups.values()) th.m.unsubscribe(tt);
          this.deferredSetups.clear(), this.FT.fC.B5(this.FT.LJ, this.FT.fC.names.eC);
          for (const tt in this.allItems) this.FT.fC.deleteEntity(tt), delete this.allItems[tt];
          for (const tt of [...this.detachers.keys()]) this.detach(tt);
          (0, ph.d)(this.FT).clear();
          for (const tt of (0, Nh.b)().client.iterateEntityIds())(0, Nh.b)().client.disposeEntity(tt)
        }
      }
    }
    const ah = [0, 0, 0];

    function Eh(tt) {
      if ("string" !== typeof tt) return;
      const pt = tt.indexOf("|"),
        ht = -1 === pt ? tt : tt.slice(0, pt),
        Lt = pL();
      return Object.hasOwn(Lt, ht) ? Lt[ht] : void 0
    }
    const Sh = new Set;
    const Jh = {
      x: 0,
      y: 1,
      z: 2
    };
    let tL = null;

    function pL() {
      return null !== tL || (tL = {
        ...Object.fromEntries(bh.h.map((tt => {
          const {
            wk: pt
          } = (0, wh.b)(tt);
          return [tt, pt]
        }))),
        Pebble: Kh.e,
        Snowball: Kh.e,
        "Snowball Launcher": Kh.e,
        "Reinforced Pebble": Kh.e,
        Bullet: Kh.e,
        "Reinforced Ball": Kh.e,
        Ball: Kh.e,
        Mango: Kh.e,
        "Moonstone Orb": Kh.e,
        ...Object.fromEntries(Ah.t.map((tt => [(0, Qh.mc)(tt), Kh.e]))),
        Arrow: Kh.e,
        "Arrow of Speed": Kh.e,
        "Arrow of Poison": Kh.e,
        "Arrow of Slowness": Kh.e,
        "Arrow of Weakness": Kh.e,
        "Arrow of Knockback": Kh.e,
        "Arrow of Strength": Kh.e,
        "Arrow of Invisibility": Kh.e,
        "Arrow of Jumping": Kh.e,
        "Arrow of Defense": Kh.e,
        "Arrow of Instant Healing": Kh.e,
        "Arrow of Instant Damage": Kh.e,
        "Arrow of Regeneration": Kh.e,
        "Arrow of Haste": Kh.e,
        "Arrow of Shield": Kh.e,
        "Arrow of Double Jump": Kh.e,
        "Arrow of Heat Resistance": Kh.e,
        "Arrow of X-Ray Vision": Kh.e,
        "Arrow of Mining Yield": Kh.e,
        "Arrow of Brain Rot": Kh.e,
        "Arrow of Milk": Kh.e,
        Fireball: Kh.e,
        "Bouncy Bomb": Kh.e,
        RPG: Kh.e,
        "Obby RPG": Kh.e,
        "Super RPG": Kh.e,
        "Grenade Launcher": Kh.e,
        Iceball: Kh.e,
        Coconut: Kh.e,
        "Splash Speed Potion": Kh.e,
        "Splash Defense Potion": Kh.e,
        "Splash Strength Potion": Kh.e,
        "Splash Invisibility Potion": Kh.e,
        "Splash Jump Potion": Kh.e,
        "Splash Knockback Potion": Kh.e,
        "Splash Poison Potion": Kh.e,
        "Splash Speed Potion II": Kh.e,
        "Splash Defense Potion II": Kh.e,
        "Splash Strength Potion II": Kh.e,
        "Splash Jump Potion II": Kh.e,
        "Splash Knockback Potion II": Kh.e,
        "Splash Poison Potion II": Kh.e,
        "Splash Slowness Potion": Kh.e,
        "Splash Slowness Potion II": Kh.e,
        "Splash Weakness Potion": Kh.e,
        "Splash Weakness Potion II": Kh.e,
        "Splash Milk Potion": Kh.e,
        "Splash Instant Damage Potion": Kh.e,
        "Splash Instant Damage Potion II": Kh.e,
        "Splash Instant Healing Potion": Kh.e,
        "Splash Instant Healing Potion II": Kh.e,
        "Splash Regeneration Potion": Kh.e,
        "Splash Regeneration Potion II": Kh.e,
        "Splash Haste Potion": Kh.e,
        "Splash Haste Potion II": Kh.e,
        "Splash Shield Potion": Kh.e,
        "Splash Shield Potion II": Kh.e,
        "Splash Double Jump Potion": Kh.e,
        "Splash Heat Resistance Potion": Kh.e,
        "Splash X-Ray Vision Potion": Kh.e,
        "Splash Mining Yield Potion": Kh.e,
        "Splash Mining Yield Potion II": Kh.e,
        "Splash Brain Rot Potion": Kh.e,
        "Yellow Paintball Gun": Kh.e,
        "White Paintball Gun": Kh.e,
        "Red Paintball Gun": Kh.e,
        "Purple Paintball Gun": Kh.e,
        "Pink Paintball Gun": Kh.e,
        "Orange Paintball Gun": Kh.e,
        "Magenta Paintball Gun": Kh.e,
        "Lime Paintball Gun": Kh.e,
        "Light Gray Paintball Gun": Kh.e,
        "Light Blue Paintball Gun": Kh.e,
        "Green Paintball Gun": Kh.e,
        "Gray Paintball Gun": Kh.e,
        "Cyan Paintball Gun": Kh.e,
        "Brown Paintball Gun": Kh.e,
        "Blue Paintball Gun": Kh.e,
        "Black Paintball Gun": Kh.e,
        "Yellow Heavy Paintball Gun": Kh.e,
        "White Heavy Paintball Gun": Kh.e,
        "Red Heavy Paintball Gun": Kh.e,
        "Purple Heavy Paintball Gun": Kh.e,
        "Pink Heavy Paintball Gun": Kh.e,
        "Orange Heavy Paintball Gun": Kh.e,
        "Magenta Heavy Paintball Gun": Kh.e,
        "Lime Heavy Paintball Gun": Kh.e,
        "Light Gray Heavy Paintball Gun": Kh.e,
        "Light Blue Heavy Paintball Gun": Kh.e,
        "Green Heavy Paintball Gun": Kh.e,
        "Gray Heavy Paintball Gun": Kh.e,
        "Cyan Heavy Paintball Gun": Kh.e,
        "Brown Heavy Paintball Gun": Kh.e,
        "Blue Heavy Paintball Gun": Kh.e,
        "Black Heavy Paintball Gun": Kh.e,
        "Toxin Ball": Kh.e,
        "Splash Aura XP Potion": Kh.e,
        "Splash Aura XP Potion II": Kh.e,
        "Arrow of Aura XP": Kh.e,
        Firecracker: Kh.e,
        "Rainbow Firecracker": Kh.e,
        "White Firecracker": Kh.e,
        "Orange Firecracker": Kh.e,
        "Magenta Firecracker": Kh.e,
        "Light Blue Firecracker": Kh.e,
        "Yellow Firecracker": Kh.e,
        "Lime Firecracker": Kh.e,
        "Pink Firecracker": Kh.e,
        "Gray Firecracker": Kh.e,
        "Light Gray Firecracker": Kh.e,
        "Cyan Firecracker": Kh.e,
        "Purple Firecracker": Kh.e,
        "Blue Firecracker": Kh.e,
        "Brown Firecracker": Kh.e,
        "Green Firecracker": Kh.e,
        "Red Firecracker": Kh.e,
        "Black Firecracker": Kh.e,
        "Firecracker Pebble": Kh.e,
        "Rainbow Firecracker Pebble": Kh.e,
        "White Firecracker Pebble": Kh.e,
        "Orange Firecracker Pebble": Kh.e,
        "Magenta Firecracker Pebble": Kh.e,
        "Light Blue Firecracker Pebble": Kh.e,
        "Yellow Firecracker Pebble": Kh.e,
        "Lime Firecracker Pebble": Kh.e,
        "Pink Firecracker Pebble": Kh.e,
        "Gray Firecracker Pebble": Kh.e,
        "Light Gray Firecracker Pebble": Kh.e,
        "Cyan Firecracker Pebble": Kh.e,
        "Purple Firecracker Pebble": Kh.e,
        "Blue Firecracker Pebble": Kh.e,
        "Brown Firecracker Pebble": Kh.e,
        "Green Firecracker Pebble": Kh.e,
        "Red Firecracker Pebble": Kh.e,
        "Black Firecracker Pebble": Kh.e,
        "Blinding Pebble": Kh.e,
        Poop: Kh.e,
        "Wood Boomerang": Kh.e,
        "Stone Boomerang": Kh.e,
        "Iron Boomerang": Kh.e,
        "Gold Boomerang": Kh.e,
        "Diamond Boomerang": Kh.e,
        "Amethite Boomerang": Kh.e,
        "Magmasteel Boomerang": Kh.e,
        "Rubellite Boomerang": Kh.e,
        "Serpentite Boomerang": Kh.e,
        "Moonstone Boomerang": Kh.e,
        "67 Base Projectile": Kh.e,
        "67 Boosted Projectile": Kh.e,
        "Capitano Grenade": Kh.e,
        "Scatter Pellet": Kh.e,
        "Lucky Bomb": Kh.e,
        "Unlucky Bomb": Kh.e,
        "Swap Orb": Kh.e,
        Mesh: Ph,
        AudioEntity: Fh
      }), tL
    }
  },
  43359: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      e: () => bt
    });
    var Lt = ht(723),
      Rt = ht(41918);
    const At = 4e4;
    class bt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = tt, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(tt, pt, ht) {
        const At = (0, Lt.U)(tt),
          bt = (0, Lt.U)(pt),
          Ut = (0, Lt.U)(ht),
          Gt = this.now();
        if (At !== this.lastChunkX || bt !== this.lastChunkY || Ut !== this.lastChunkZ) {
          this.lastChunkX = At, this.lastChunkY = bt, this.lastChunkZ = Ut, this.lastChunkId = (0, Rt.c)(At, bt, Ut), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, Gt);
          for (const [tt, pt] of this.editedAt) {
            if (pt >= Gt - 3e5) break;
            this.editedAt.delete(tt)
          }
        } else this.editedAt.set(this.lastChunkId, Gt)
      }
      chunksEditedSince(tt) {
        const pt = [];
        for (const [ht, Lt] of this.editedAt) Lt >= tt && pt.push(ht);
        return pt
      }
    }
  },
  43394: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => fp,
      c: () => xp,
      e: () => Pp,
      g: () => Hp
    });
    var Lt = ht(3006),
      Rt = ht(11387),
      At = ht(40826),
      bt = ht(40831),
      Ut = ht(1750),
      Gt = ht(40304),
      et = ht(43314),
      kt = ht(43307),
      mt = ht(3132),
      Tt = ht(42077),
      Ot = ht(43400),
      rt = ht(752),
      ft = ht(424),
      Kt = ht(26),
      it = ht(2419),
      qt = ht(3990),
      ot = ht(39),
      It = ht(2363),
      Qt = ht(2345),
      Yt = ht(5448);
    class Bt {
      constructor(tt) {
        this.storeForMs = tt, this.clicks = new Yt.d
      }
      click() {
        this.clicks.enqueue(Date.now());
        const tt = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < tt;) this.clicks.dequeue()
      }
      getNumClicksInMs(tt) {
        let pt = 0;
        return this.clicks.forEach((ht => {
          ht > Date.now() - tt && pt++
        })), pt
      }
      getMaxClickSeparationInMs(tt) {
        if (0 === this.clicks.size) return this.storeForMs;
        let pt = 0,
          ht = Date.now() - tt;
        this.clicks.forEach((Lt => {
          Lt < Date.now() - tt || (pt = Math.max(pt, Math.abs(Lt - ht)), ht = Lt)
        }));
        const Lt = Math.abs(Date.now() - ht);
        return Math.max(pt, Lt)
      }
    }
    class Dt {
      constructor(tt) {
        this.storeForMs = tt, this.clickDownDurations = new Yt.d
      }
      registerClickDownDuration(tt) {
        this.clickDownDurations.enqueue({
          dur: tt,
          atTime: Date.now()
        });
        const pt = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < pt;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(tt) {
        if (tt > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let pt = 0,
          ht = 0;
        return this.clickDownDurations.forEach((Lt => {
          Lt.atTime > Date.now() - tt && (pt++, ht = Math.max(ht, Lt.dur))
        })), `${pt}:${ht}`
      }
    }
    var Mt = ht(40530),
      Ct = ht(43409),
      jt = ht(22),
      lt = ht(3028),
      Xt = ht(1613),
      st = ht(3933),
      dt = ht(6327),
      Wt = ht(781),
      ut = ht(42363),
      Pt = ht(42597),
      gt = ht(723),
      Ft = ht(40526),
      nt = ht(9),
      vt = ht(11932),
      Zt = ht(417),
      yt = ht(864),
      Nt = ht(43417),
      wt = ht(43424),
      xt = ht(43433),
      Ht = ht(42398),
      Vt = ht(43448),
      ct = ht(42294),
      zt = ht(5787),
      Et = ht(1982),
      St = ht(3981),
      Jt = ht(2792),
      tp = ht(40273),
      pp = ht(40282),
      hp = ht(43441),
      Lp = ht(42152);
    const Rp = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function Ap() {
      var tt, pt;
      return !(null === (tt = (0, lt.b)().client) || void 0 === tt || null === (pt = tt.freeCameraController) || void 0 === pt || !pt.movesFly())
    }

    function bp(tt) {
      const pt = tt.on.bind(tt);
      tt.on = (tt, ht) => {
        It.B.has(tt) ? pt(tt, ht) : pt(tt, (pt => {
          var Lt;
          return null !== (Lt = (0, lt.b)().client) && void 0 !== Lt && Lt.isReplayMode() ? function(tt) {
            return tt in Rp
          }(tt) && Ap() ? ht(pt) : void 0 : ht(pt)
        }))
      }
    }
    const Up = 5e3,
      Gp = 1;
    let ep, kp = Gp,
      mp = 0;
    const Tp = !0;
    let Op = Tp;
    it.d.subscribe("_ignoreBasicBoards", (tt => {
      Op = tt
    })), (0, Lt.onGameReset)((() => {
      Op = Tp
    }));
    let rp = null;
    const fp = () => rp;
    let Kp, ip, qp;
    var op, Ip, Qp, Yp, Bp, Dp, Mp, Cp, jp;
    const lp = [109, 0, 1, 8, "c", 48, 9, 211, "e", 6, 4, 255, "length", 247, "d", "a", 116, "undefined", void 0, 2, 63, "fromCodePoint", 7, 12, "push", "b", "h", 84, "i", 91, 59, 8191, 88, 13, 14, 3, 74, "g", 70, !1, 204, 233, 189, "_", 110, 181, 43, 138, "f", 230, 16, 1023, 65536, 122, 10, 55296, 56320, 127, 28, 203, 128, 248, 31, 15, 18, 5, 51, 133, 67, 57, 192, 95, 249, 224, 177, 175, 245, 54, 77, 156, 240, 76, 149, 78, 17, 168, 155, null, 171, 130, 212, 214, 134, 96, 191, !0, 244, 139, 241, 58, 238, 246, 100, 222, 66];

    function Xp(...tt) {
      return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
        for (Wp(tt[lp[12]] = lp[2], tt[lp[5]] = 'E1hHXpUGPblQD&*eJ:4kBfWZv+Vwu.2^L"FcY[$r`);|TC~R>(Kno7}_<gIi{60A@a]9MjqzNs3!md/O?,t%S=#5yx8', tt[lp[0]] = "" + (tt[lp[1]] || ""), tt[lp[4]] = tt[lp[0]].length, tt[lp[10]] = [], tt[lp[8]] = lp[1], tt[lp[9]] = lp[1], tt[lp[7]] = -lp[2]), tt[lp[3]] = lp[1]; tt[lp[3]] < tt[lp[4]]; tt[lp[3]]++)
          if (tt[lp[6]] = tt[lp[5]].indexOf(tt[lp[0]][tt[lp[3]]]), tt[lp[6]] !== -lp[2])
            if (tt[lp[7]] < lp[1]) tt[lp[7]] = tt[lp[6]];
            else {
              Wp(tt[lp[7]] += tt[lp[6]] * lp[29], tt[lp[8]] |= tt[lp[7]] << tt[lp[9]], tt[lp[9]] += (tt[lp[7]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
              do {
                Wp(tt[lp[10]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[9]] -= lp[3])
              } while (tt[lp[9]] > lp[22]);
              tt[lp[7]] = -lp[2]
            } return tt[lp[7]] > -lp[2] && tt[lp[10]].push((tt[lp[8]] | tt[lp[7]] << tt[lp[9]]) & lp[11]), sp(tt[lp[10]])
      }(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
    }

    function sp(...tt) {
      return tt[lp[12]] = lp[2], typeof Yp !== lp[17] && Yp ? (new Yp).decode(new Bp(tt[lp[1]])) : typeof Dp !== lp[17] && Dp ? Dp.from(tt[lp[1]]).toString("utf-8") : jp(tt[lp[1]])
    }

    function dp() {}

    function Wp() {
      Wp = function() {}
    }

    function Pp(tt) {
      function pt() {
        return tt.fC.oAt(tt.LJ)
      }
      bp(tt.inputs.down), bp(tt.inputs.up);
      for (const Lt of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const pt = (pt, ht) => {
          var Rt, At;
          if (Ap()) {
            var bt;
            const Rt = Rp[Lt];
            var Ut, Gt;
            if (Rt) null === (Ut = (0, lt.b)().client) || void 0 === Ut || null === (Gt = Ut.freeCameraController) || void 0 === Gt || Gt.handlefreeCamKeyPress(Rt, pt, ht);
            return void(ht || null !== (bt = (0, lt.b)().client) && void 0 !== bt && bt.isReplayMode() || (tt.fC.DAt()[Lt] = !1))
          }
          if (null !== (Rt = (0, lt.b)().client) && void 0 !== Rt && null !== (At = Rt.freeCameraController) && void 0 !== At && At.isKeyPressOverriden(pt)) return;
          tt.fC.DAt()[Lt] = ht
        };
        tt.inputs.down.on(Lt, (tt => pt(tt, !0))), tt.inputs.up.on(Lt, (tt => pt(tt, !1)))
      }
      tt.inputs.down.on("crouch", (() => {
        if (Ap()) return;
        if (!tt.uB.canCrouch) return;
        const pt = tt.fC.DAt();
        jt.b.get("clientEscMenuOptions").crouchIsToggle && (pt.crouchToggled = !pt.crouchToggled && !pt.padSneakToggled), pt.padSneakToggled = !1
      }));
      const ht = () => {
        const tt = pt();
        tt.isGun() && tt.inaccuracyCalculator.jump()
      };
      tt.inputs.down.on("jump", (tt => {
        Ap() || (ht(), Kp(tt))
      }));
      for (const Lt of It.k) tt.inputs.down.on(Lt, (tt => {
        var pt, ht;
        null !== (pt = (0, lt.b)().client) && void 0 !== pt && null !== (ht = pt.freeCameraController) && void 0 !== ht && ht.handlefreeCamKeyPress(Lt, tt, !0) && (tt.preventDefault(), tt.stopPropagation())
      })), tt.inputs.up.on(Lt, (tt => {
        var pt, ht;
        null !== (pt = (0, lt.b)().client) && void 0 !== pt && null !== (ht = pt.freeCameraController) && void 0 !== ht && ht.handlefreeCamKeyPress(Lt, tt, !1) && (tt.preventDefault(), tt.stopPropagation())
      }));
      tt.inputs.down.on("recordGame", (() => {
        var tt, pt;
        null === (tt = (0, lt.b)().client) || void 0 === tt || null === (pt = tt.gameRecorder) || void 0 === pt || pt.toggleRecording()
      })), tt.inputs.down.on("recordClip", (() => {
        var tt, pt;
        (0, Mt.b)() || null === (tt = (0, lt.b)().client) || void 0 === tt || null === (pt = tt.gameRecorder) || void 0 === pt || pt.saveClip()
      }));
      for (const Lt of It.B) tt.inputs.down.on(Lt, (() => {
        var tt;
        if ((0, Ct.b)()) return;
        if ("replayViewerOpen" === Lt) return void Kt.m.bm("replayViewer|requested", "toggle");
        const pt = null === (tt = (0, lt.b)().client) || void 0 === tt ? void 0 : tt.gameReplayer;
        ((0, Mt.b)() || null !== pt && void 0 !== pt && pt.isReplayMode()) && (null === pt || void 0 === pt || pt.handleAction(Lt))
      }));
      const Ut = new Bt(3e4),
        Tt = new Dt(4e4);
      let Ot = 0;
      const ot = tt => {
          let pt = 0,
            ht = null;
          const Lt = pt => null !== pt && pt === ht && (ht = null, tt(), !0);
          return {
            press: () => (pt++, (0, Nt.e)() || (Lt(ht), ht = pt), pt),
            owns: tt => tt === ht,
            release: Lt
          }
        },
        Yt = (tt, ht) => {
          ht && Hp(rt.b.TouchDownFirePrimary), tt ? vt() : ((0, Pt.h)(), pt().Ibt()), ht || Hp(rt.b.DownFirePrimary), xp(!0), Ut.click();
          const Rt = Ut.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            At = Ut.getMaxClickSeparationInMs(1e4) < 20,
            bt = Ut.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (Rt || At || bt) {
            let tt;
            if (Rt) tt = 30;
            else if (At) tt = 50;
            else {
              if (!bt) throw new Error("???");
              tt = 70
            }(0, Lt.sendColyMessage)(mt.Wj, tt)
          }
        },
        dt = new wt.d,
        Wt = ot((() => {
          wt.d.stopRunning();
          const tt = Date.now() - Ot;
          Tt.registerClickDownDuration(tt), pt().Kbt(), Hp(rt.b.UpFirePrimary), xp(!1);
          const ht = Tt.clickDownDurationsCheck(4e4);
          (0, Lt.sendColyMessage)(mt.jg, ht)
        }));
      let ut = 0;
      tt.inputs.down.on("primary-fire", (function(tt) {
        ut = Wt.press(), Wt.owns(ut) && (Ot = Date.now(), Math.abs(performance.now() - tt.timeStamp) > 5e3 || (Yt(tt.altKey, "changedTouches" in tt), Kp(tt)))
      })), tt.inputs.up.on("primary-fire", (function(tt) {
        Wt.release(ut) && Kp(tt, !0)
      }));
      const gt = () => {
          pt().gOt(), Hp(rt.b.DownFireSecondary), xp(!0), tt.JLt && !tt.JLt.position && (0, kt.i)()
        },
        Ft = ot((() => {
          pt().fbt(), Hp(rt.b.UpFireSecondary), xp(!1)
        }));
      let nt = 0;
      tt.inputs.down.on("alt-fire", (function(tt) {
        nt = Ft.press(), Ft.owns(nt) && (gt(), Kp(tt))
      })), tt.inputs.up.on("alt-fire", (function(tt) {
        Ft.release(nt) && Kp(tt, !0)
      }));
      const vt = () => pt().vOt();
      tt.inputs.down.on("mid-fire", (() => {
        (0, Nt.e)() || vt()
      }));
      const Vt = tt => {
          (0, Lt.sendColyMessage)(mt.sh, tt, !0)
        },
        ep = tt => {
          (0, Lt.sendColyMessage)(mt.vh, {
            Mb: tt,
            held: Tp()
          }, !0)
        };
      for (const Lt of ["SpecialAction1", "SpecialAction2"]) tt.inputs.down.on(Lt, (() => {
        Vt(Lt)
      })), tt.inputs.up.on(Lt, (() => {
        ep(Lt)
      }));
      const mp = () => {
        const tt = pt();
        tt.isGun() && tt.reload(Date.now())
      };
      tt.inputs.down.on("ReloadGun", mp);
      const Tp = () => {
        let pt = "a";
        return tt.physics.testSolid.toString().includes("hO") || (pt = "b"), pt
      };
      tt.inputs.down.on("OpenInventory", (tt => {
        (0, Et.A)() || tt.preventDefault(), (0, Et.K)(tt, "inventory", (0, xt.d)((0, lt.d)()))
      })), tt.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const Op = tt => {
        Kt.m.bm("DropItemKeyPressed", tt)
      };
      tt.inputs.down.on("DropItem", (() => {
        Op(tt.fC.DAt().crouch)
      })), tt.inputs.down.on("OpenShop", (pt => {
        (0, Mt.b)() || "inGame" === jt.b.get("gameState") && (0, Et.I)(pt, ft.q.SHOP, !(0, Rt.e)(tt.uB.shopInfo))
      })), tt.inputs.down.on("OpenLobbyLeaderboard", (pt => {
        (0, Mt.b)() || "inGame" === jt.b.get("gameState") && (0, Et.O)(pt, (0, hp.c)(tt.uB), (0, St.l)())
      })), tt.inputs.down.on("HideUi", (() => {
        Kt.m.bm("showUi", !1)
      })), tt.inputs.up.on("HideUi", (() => {
        Kt.m.bm("showUi", !0)
      }));
      const fp = tt => {
        0 === tt && (tt = 10), Kt.m.bm("setSelectedInventorySlotI", tt - 1), Kt.m.bm("numkeyPressed", tt)
      };
      for (let Lt = 1; Lt <= 10; Lt++) tt.inputs.down.on("HotBarSlot" + Lt.toString(), (() => {
        fp(Lt)
      }));
      tt.inputs.down.on("OpenTasksAndLeaderboard", (pt => {
        const ht = (0, St.p)();
        ht ? (0, Et.Q)(pt, !0, ht) : (0, Et.K)(pt, "retentionFeatures", !(!tt.uB._tasks && !tt.uB._availableLeaderboards))
      })), tt.inputs.down.on("OpenCodeEditor", (pt => {
        (0, Et.Q)(pt, (0, st.e)((0, Xt.d)()), (() => {
          (0, st.i)(tt.fC.EY(tt.LJ), "key")
        }))
      })), tt.inputs.bind("ToggleFullCoordinateOverlay", "F3"), tt.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Kt.m.bm("toggleFullCoordinateOverlay")
      }));
      const qp = () => {
        (0, lt.b)().client.cameraController.swapCameraZoom()
      };
      tt.inputs.down.on("SwapCameraZoom", qp), tt.inputs.down.on("OpenInviteLink", qt.g), tt.inputs.bind("Y", "KeyY"), tt.inputs.down.on("Y", (tt => {
        (0, Mt.b)() || Kt.m.bm("YKeyPressed")
      })), tt.inputs.bind("X", "KeyX"), tt.inputs.down.on("X", (tt => {
        (0, Mt.b)() || Kt.m.bm("XKeyPressed")
      })), tt.inputs.down.on("OpenEmoteWheel", (() => {
        Kt.m.bm("requestEmoteWheelHoldOpen")
      })), tt.inputs.up.on("OpenEmoteWheel", (() => {
        Kt.m.bm("requestEmoteWheelHoldRelease")
      })), tt.inputs.down.on("Zoom", (() => {
        "inGame" === jt.b.get("gameState") && (0, lt.b)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), tt.inputs.up.on("Zoom", (() => {
        (0, lt.b)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), gp();
      const op = tt => function() {
        return ip(), tt(...arguments)
      };

      function Ip(tt) {
        "inGame" !== jt.b.get("gameState") || (0, Et.s)() || (Kt.m.bm("ctrlCrouchWithoutFullscreen"), tt.preventDefault())
      }
      rp = {
        primaryFireDown: op((tt => {
          const pt = Wt.press();
          return Wt.owns(pt) && (Ot = Date.now(), Yt(!1, !1), tt && dt.start()), pt
        })),
        primaryFireUp: op((tt => {
          Wt.release(tt)
        })),
        altFireDown: op((() => {
          const tt = Ft.press();
          return Ft.owns(tt) && gt(), tt
        })),
        altFireUp: op((tt => {
          Ft.release(tt)
        })),
        jumpDown: op(ht),
        specialActionDown: op(Vt),
        specialActionUp: op(ep),
        reloadGun: op(mp),
        dropItem: op(Op),
        swapCameraZoom: op(qp),
        zoom: op((tt => {
          (0, lt.b)().client.cameraController.setZoomKeyHeld("pad", tt)
        })),
        pickBlock: op(vt)
      }, tt.inputs.down.on("ctrlCrouch", Ip), tt.inputs.up.on("ctrlCrouch", Ip), tt.inputs.bind("ctrlCrouch", "ControlLeft");
      const Qp = tt => {
        "inGame" === jt.b.get("gameState") && tt.ctrlKey && !(0, Et.s)() && tt.preventDefault()
      };
      document.addEventListener("keydown", Qp), document.addEventListener("keyup", Qp), document.addEventListener("keypress", Qp), tt.inputs.bind("Alt", "AltLeft", "AltRight"), tt.inputs.down.on("Alt", (tt => {
        tt.preventDefault()
      }));
      const Yp = pt => (0, ct.e)(tt, pt),
        Bp = pt => (0, ct.h)(tt, pt),
        Dp = [0, 0, 0],
        Mp = [0, 0, 1];
      tt.on("afterRender", (pt => {
        pp.n.frame(pt, tt.camera.heading, tt.camera.pitch, pp.k.drawn), (0, At.f)(tt.camera.heading), (0, bt.d)(tt.camera.heading), (0, ct.i)(tt, Dp, Mp), (0, lt.b)().client.triggerGameCallback("onAfterRender", pt, {
          cameraHeading: tt.camera.heading,
          cameraPitch: tt.camera.pitch,
          cameraPosition: Dp,
          cameraDirection: Mp,
          tanHalfFovX: (0, ct.b)(tt),
          tanHalfFovY: Math.tan(tt.Wm.vpt().fov / 2),
          screenBandPct: {
            x: zt.b,
            y: (0, zt.h)()
          },
          projectWorldPosToScreenPos: Yp,
          projectWorldPosToViewport: Bp
        })
      })), tt.camera.VV = (0, tp.startLookDebug)("js"), tt.inputs.kS = tp.noteLookDroppedCopy, (0, Jt.m)("remesh") && (0, Lp.h)(tt), tt.on("beforeInputs", (() => {
        if ((0, Ct.b)()) return tt.inputs.Xtt.dx = 0, void(tt.inputs.Xtt.dy = 0);
        if (tt.camera.Xtt.dx += tt.inputs.Xtt.dx, tt.camera.Xtt.dy += tt.inputs.Xtt.dy, 0 !== tt.inputs.Xtt.dx || 0 !== tt.inputs.Xtt.dy) {
          tt.fC.getState(tt.LJ, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        tt.inputs.Xtt.dx = 0, tt.inputs.Xtt.dy = 0
      }));
      let Cp = 0;
      const jp = [0, 0, 0],
        lp = [0, 0, 0],
        Xp = {
          base: jp,
          max: lp
        },
        sp = tt => {
          const pt = yt.e.droppedBlockSize / 2;
          return [0, 1, 2].every((ht => tt[ht] >= jp[ht] - pt && tt[ht] <= lp[ht] + pt))
        };
      tt.on("Pm", (function(pt) {
        Kt.m.bm("noaTick", pt);
        const ht = (0, lt.b)().client;
        if (ht.triggerGameCallback("Pm", pt), ht.isClientGameSessionActive()) try {
          et.e.Pm(pt)
        } catch (bt) {
          console.error("Error ticking audio entities", bt)
        }
        if (!tt.fC.KAt(tt.LJ).isAlive) return;
        Date.now() - Cp > 9e3 && (! function() {
          const tt = (0, lt.d)();
          "number" === typeof tt.uB.speedMultiplier && "number" === typeof tt.uB.jumpAmount && (0, Lt.sendColyMessage)(mt.Vh, {
            ue: (0, Zt.e)(tt.uB.speedMultiplier),
            Pe: (0, Zt.b)(tt.uB.jumpAmount),
            ge: (0, Zt.e)(tt.uB.crouchingSpeed),
            Fe: (0, Zt.e)(tt.uB.walkingSpeed),
            ne: (0, Zt.e)(tt.uB.runningSpeed),
            Ze: (0, Zt.b)(tt.HLt),
            ye: tt.fC.lRt(tt.LJ).jumpForce,
            Ne: tt.fC.Ett(1).width,
            xe: tt.fC.Ett(1).height,
            He: tt.fC.btt(1).He
          }, !0)
        }(), Cp = Date.now());
        const Rt = tt.fC.DAt();
        if ((Rt.jump || Rt.forward || Rt.backward || Rt.left || Rt.right || Rt.sprint) && Kt.m.bm("usedKeyboard"), tt.fC.JRt(tt.LJ) && !0 === tt.uB.canPickUpItems) {
          const pt = tt.fC.EY(tt.LJ),
            ht = (0, Qt.k)(kp),
            Rt = (0, Qt.l)(kp);
          jp[0] = pt[0] - ht, jp[1] = pt[1] - .6 * Rt, jp[2] = pt[2] - ht, lp[0] = pt[0] + ht, lp[1] = pt[1] + yt.e.Di + .6 * Rt, lp[2] = pt[2] + ht;
          const At = tt.fC.Hmt(Xp, tt.fC.names.autoRotate),
            {
              itemDropPrediction: bt
            } = (0, lt.b)().client,
            Ut = Lt.offlineInputReplay.holdsInput();
          if (At.length > 0)
            for (const et of At) {
              const pt = tt.fC.getState(et, "itemState");
              if (void 0 === pt || Date.now() - pt.creationTime < 500) continue;
              let ht = et,
                Rt = null;
              if (pt.Tt) {
                const tt = bt.pickupTarget(et, sp, Ut);
                if (null === tt) continue;
                ({
                  Ye: ht,
                  Me: Rt
                } = tt)
              }
              const At = tt.fC.getState(ht, "itemState");
              if (At.Tt && null === Rt) continue;
              let Tt = 0,
                Ot = null,
                rt = !1;
              if (0 === At.amount) rt = !0;
              else {
                const {
                  amountPickedUp: pt
                } = tt.fC.ERt(tt.LJ).pickUpItem({
                  name: At.name,
                  typeObj: At.typeObj,
                  amount: At.amount,
                  attributes: At.attributes
                });
                if (Tt = pt, 0 === Tt) continue;
                Ot = Ht.c.pickUp(At, Tt), At.amount -= Tt, At.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === At.amount ? rt = !0 : At.creationTime = Date.now() + Up
              }
              const ft = (0, lt.b)().client.inventoryPrediction.record(Ot);
              (0, Lt.sendColyMessage)(mt.nh, {
                Ye: null === Rt ? ht : "",
                Be: Tt,
                De: kt.e,
                rb: ft,
                Me: Rt
              }, !0), rt && (Ut && bt.onPickedUpOffline(ht, ft, Rt), null === Rt && tt.fC.deleteEntity(ht));
              Gt.c.play("pickUp", yt.e.pickupSoundVol).rate(1 + Math.random() * yt.e.pickupSoundRateVariation)
            }
        }
        if (!tt.fC.NRt(tt.LJ)) return;
        const At = tt.inputs.Xtt.uRt;
        if (0 !== At) {
          const pt = At > 0 ? 1 : -1;
          tt.inputs.state["mid-fire"] || tt.inputs.state.Alt || !tt.uB.useInventory ? (tt.inputs.state["mid-fire"] && Kt.m.bm("requestEmoteWheelClose"), (0, lt.b)().client.cameraController.handleScrollZoom(pt)) : Kt.m.bm("ScrollInventorySlot", pt)
        }
      })), it.d.subscribe("droppedItemScale", (tt => {
        kp = "number" === typeof tt && isFinite(tt) ? tt : Gp
      }))
    }

    function gp() {
      const tt = (0, lt.d)();
      if (tt)
        for (const pt in It.v) {
          tt.inputs.unbind(pt);
          for (const ht of It.v[pt]) tt.inputs.bind(pt, ht)
        }
    }
    Wp(op = {}, Ip = ["2atndmdGzIxqTiN4[3^oQKZkm7i?fY&", "on].R[@3wilH|V*V.bo72RZ)vB$oMw92!^H", 'Z31UAFX2B&#dDzq4,n+LG,!G4g|j+>02"n5b7!eGGl"NEH', "mQS.F6ZkZI4w.>JV;ab!foqMq@Gw:Y5c", "a}mpH0p7KAZBK&q[lVj_5i5:F{Sq{YNV3amK`RB@m*FaJe{..D=VwiQkHb7", '1Ay(Bo?~8ameNi1|FMB_F(32V:7Xa>"Y*U|N~I22Ia}qVKavtE', "4~=oz{q4d<7", "cF|L$R$o[I$luw_`PcH", "nn)2)AT~Qilak*U$#i;d_S{4sIe!E", 'r|Pb:m3~"D6XV60vMsfG7!?I]A)?2t^.u.h', "$>+nZi5Z#&", '?Uru/mlYEf=d[(h24{7l"z1cp', "On37#C3`9{gsQR#)5rjK7nE", "yn.Gg{I2g*UO@>%wueY.BKKh", "&zm7Vi^!(ALO]q0Y9Zc.f=+)%DaccII)^MHl/g4ox:$", "YMbnH>+Rmi$:k$>`r}6_/3p1s*y{8+N$knCoc6`I@AY]~&B`}z{3H~Wh", "BnlNN,)gi0W_JeQkz[H", ";g!V7nH&_&vO{N4Be(QNXYYY_@}*=Xi.tE", 'knLwRd7A~4}ALR"vGVrXyiBPAez49tiZ/^"n"c_REA|^?cu;', "a>#(kKSI<I(]Erl", "l(wN#j4@7&ju#,v;nDu.d>P~Z@md*hb4qn4wT<E", "`}7Xq7gcrB`O)&S`:}iL#$E", 'z:T.J3U@8Bau}[7`?^i7D0p+"4?,mwOw/CAuOz!=[ksu46s+!MH', "&X=G4YkGQiO{Xr2;8:^X", '6BKP&KjG}@@*`H@4}MS.?%dGZ&wUoe5Jxs"nl{JqJ{[:b{ic5u0ot$E', "h()wAOfR~i+&1", "l4)wz0j&cb%L;(,w0^tLP0g)t}(", "G30ovz5Z]D", "?Hu.X0o4=&0ouH~r3Z8nb#@DQ:", '[zAugN+)uf*NY%&kE.`2%jgczIeBrtCk%s$ojO"jOA}4n$^.[ZSKXN~?+:', "Osp3B%`2|*b&Rq{;CFroVi?oia?48j<c1ec.lmtFSgz+Fp`[[n=mH_Bo1eEzE", 'Z3jGfmL@LD5eQ*p|$>zb!,`v<a"HK[av7VbU', "@s0m#K_=B};ijvz^nVkd6{|jVBeI1JRw9[hnNm<3j&RGz$Jr|DD.W", "}FJ}#K`~T7=.LiU[.BKPE3}~R4YH?eA2", "[M2X+sE", "}`S7e0F4Gl*!%zN4B4j^PKyF%{7]LHz[9M}mK<3oMg$oJ%c2Ln8p", "I}y(;?5jt{m<8,[^vb%.v$zg>{D!u%b", "uMfGqOg12f#A}&2vY>Zu:Y<Mxa%Lw$c2sC:!(dCGH", "qsD.{rP4~PIqYz.Z@0vb;!o2@eNL`H", "/+=GJ0Hk]A]PvHk`^{7lws2hjIidY>JrEb(w~MlvX", "V}x}HF6ZI0xdy{BwG1", "ga7l1~:,67VNEH", "b`Td&3?UF{MeF6;$]M:N@~n.Q0kNkeJV=iu36dw.nk6?uX", "+VAX@{:RckGOe$b^F>H", '=*{dNY~DMgb[JRk)GV"w"sZ,M}1UU6x)5Hzuw$GGW&51A$!ru}L(p>5)p', "s^vbwsj)^Aq]wV!rUZol~dlY!aIq*V#uIzS3!0a!WIN9Mijk4[OXTq>h", "_zU__A@UF}/Y9qFYc{HKA_g!kkVjE", "ii&oFoagz&3XDwjk#aWuK!^G6PX}dXxFIbLb]0s),}i", "![@bo<tv8:5dbp?VsHLb+", "IVP/OmH&Kg33yH+c1}7l", "Oujlm$an[}O{oivF6sQNr}4vqk", "$[>}{F9cnkHU~&/V,s=Vv", "_CgL5/E2LbGM/+_F9bv2VmSFB}{?mN0.Bzpm{>Jv?{IiSH", "/<Pn{dcg|*5Lj>p^U}ZUU_aZb0E2}+)rCBL2B/f7:D2&$+X$1e5X$ME", "(>+230hP+B59E", "3*MV/,EYFAHOS{br.Z|Ld>+G{iwvZt)rezCXor8~u:&!=j*`E`Ydc/PY%kT", "[|ILz3acaedPzIo`f~Xp", "Hg5mC[E", "#>MVgnj)[}*[^VUvi[$u_Ic!~4K<zVE4NaZ2.", "~:2GM3)kfIy@6X@[zU{.M7~2CQo4^hy;l(b}r!g1", 'yC"nGK:,2]d7Di@4/a63h7T2;*6iSHX^8iV.V}&k):4aGVwcoH*G3{CjE{ER1', '4z/u,";IgI1te$hY"D?(H7jg#@fF}+U', "C^Wogr{~k@rO1", "(D[^KnPY.fqf1", "2`+!u=3D2f~skV*k{a8nU>GGGB@ske(`DABGpNL4*4mPNeV)pgwN,%?DYk|", '"Dk.&Yk7i:C^$&,`]UdKf=0vd7`i(X2vA>zU:guYkkqdHz8J!MH', "|Dtn|6e&C0A4jY[kYVMl>r!GT7/(GKF[YU<sa~51<:@qs{&", '3ZN}RAWo%DhRRq{c".#z>Ae1@bKv9qjkNZz(0~5ZG', "sQzb1#$hw*as_qLY", 'yC~sXNB#b_"^`wKu=qwl[`EP7@>v1Skw0Zh', "e4&3;[:j+:Iq;V<F]U730OY4%bWtW6U$b`@UTAM3*]:UaNG^+{(N*K&RvBqe1", "sCfG=mn)u:Aihp", "Dgod`AXI~i)vs>P", "?0NnU#i&$kCmrRA:enJw3K$2p}3L#j1^UZiL+g!1", "vM(n?K;4t{iGz*f`9E", "uz2s|A(G?{m{1", "oZ|dHOT`)Bk>yHCVgz1", "5rZ(dY34=}dXQVOrhLb!+=iRB@@+QKx.5Cid[6o2kDXh.Xc2kemp", ";:[_PY8`}k|c0(|kjC,P", "/i=zT<MDdP$FDe|$(H%pVi7)/i?Puwmr9Hk.H#J~?gj7Z*3V", ";UKL7t=.ob^jSH{ZoH;na7bG{<c", '|0Z"0O*hX&z~q&)41Di.Fs?DKD#9UVlko^8P?YcR]}d4uzy;w~A}X>E', "~Y>VVg&T", 'rMG4^oZ"', 'agy.yft"', "pz19sRq7", "N`+TG/nv", "X=.:y7Ii", "M@Vn_<?i", "QC:9=,g", "s9~B1n%]k", 'CX*"3xlxh', "v@#tL2G,k", "!ad[^hcHl~D=71.J|aMi10?", "19Oil(^7>6QJM!Sa{kHDE^w~4q5uzTP", ")/R_rp[@dbB#!yY1T/E+yju", 'y]hqz})lWD>o#uJ*^4,f;)"k6GZ`v9Q', "NoW*0u`DKEtHPis3JG)Bf`C1qegkhmZ", ")/R_rp[@Pe0z_Lf&41R{_.$@p)e", "&_z!%Pv", "y/E+v}zX", "M`U{", "*<K;;#)L", "ZeBd/,Vh", "W+K>JyQ4", "|hW}bQ({hp1Y)>ss9Dt3WW;[(VUMBq~", ":)F6ImrZZU?", "eZa{:m;D", "Ms<tGtOD", "eZDtNV3D", "i0S7?,E", "?PvllFjo", "AXIj$nI5", "c#akI)NA", 'r[ek*P&NRd6h"2$L_uiO88Yg%ETaow$L%5(t%_r!M.a]J/_[w[4lO', 'r[ek*P&NRd6h"2$L_uiO88Yg%ETaow$Lh^|tss:A_*6,y("@~>', "n^akhSVA", "2*!>t*^c", "7DOySM^c", "xDX$`M1N", "kRz#UI.N", "b6Gc", ":+ZW+y`S", "g3vR", "APu+SCAS", "]2H&p>f5"]), Wp(Qp = function(...tt) {
      Wp(tt[lp[12]] = lp[1], tt[lp[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], tt[-lp[13]] = lp[18], tt[lp[4]] = []);
      try {
        Wp(tt[-lp[13]] = Object, tt[lp[4]][lp[24]]("".__proto__.constructor.name))
      } catch (Ip) {}
      tt: for (tt[lp[14]] = lp[1]; tt[lp[14]] < tt[lp[15]][lp[12]]; tt[lp[14]]++) try {
        for (tt[-lp[13]] = tt[lp[15]][tt[lp[14]]](), tt[lp[16]] = lp[1]; tt[lp[16]] < tt[lp[4]][lp[12]]; tt[lp[16]]++)
          if (typeof tt[-lp[13]][tt[lp[4]][tt[lp[16]]]] === lp[17]) continue tt;
        return tt[-lp[13]]
      } catch (Ip) {}
      return tt[-lp[13]] || this
    }() || {}, Yp = Qp.TextDecoder, Bp = Qp.Uint8Array, Dp = Qp.Um, Mp = Qp.String || String, Cp = Qp.Array || Array, jp = function(...tt) {
      return Wp(tt[lp[12]] = lp[1], tt[lp[25]] = new Cp(lp[60]), tt[lp[4]] = Mp[lp[21]] || Mp.fromCharCode, tt[lp[14]] = []),
        function(...pt) {
          for (Wp(pt[lp[12]] = lp[2], pt[lp[2]] = lp[18], pt[lp[19]] = lp[18], pt[lp[4]] = pt[lp[1]][lp[12]], tt[lp[14]][lp[12]] = lp[1]), pt[lp[14]] = lp[1]; pt[lp[14]] < pt[lp[4]];) Wp(pt[lp[19]] = pt[lp[1]][pt[lp[14]]++], pt[lp[19]] <= lp[57] ? pt[lp[2]] = pt[lp[19]] : pt[lp[19]] <= 223 ? pt[lp[2]] = (pt[lp[19]] & lp[62]) << lp[9] | pt[lp[1]][pt[lp[14]]++] & lp[20] : pt[lp[19]] <= 239 ? pt[lp[2]] = (pt[lp[19]] & lp[63]) << lp[23] | (pt[lp[1]][pt[lp[14]]++] & lp[20]) << lp[9] | pt[lp[1]][pt[lp[14]]++] & lp[20] : Mp[lp[21]] ? pt[lp[2]] = (pt[lp[19]] & lp[22]) << lp[64] | (pt[lp[1]][pt[lp[14]]++] & lp[20]) << lp[23] | (pt[lp[1]][pt[lp[14]]++] & lp[20]) << lp[9] | pt[lp[1]][pt[lp[14]]++] & lp[20] : (pt[lp[2]] = lp[20], pt[lp[14]] += lp[35]), tt[lp[14]][lp[24]](tt[lp[25]][pt[lp[2]]] || (tt[lp[25]][pt[lp[2]]] = tt[lp[4]](pt[lp[2]]))));
          return tt[lp[14]].join("")
        }
    }()), Wp(qp = (...tt) => {
      tt[lp[12]] = lp[2],
        function(tt) {
          return typeof op[tt] === lp[17] ? op[tt] = function(...tt) {
            for (Wp(tt[lp[12]] = lp[2], tt[lp[2]] = '+T<KM*4[V.|RXxNC)mGQB&JfS!Ay0e8j/#="61Io@ukca~Ws^`7n2:ULDh3EgrF?iYvP%Z};pwt,q5l_$]H9(z{dOb>', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[-lp[27]] = tt[lp[19]].length, tt[lp[14]] = [], tt[lp[8]] = lp[1], tt[-lp[30]] = lp[1], tt[lp[22]] = -lp[2]), tt[lp[26]] = lp[1]; tt[lp[26]] < tt[-lp[27]]; tt[lp[26]]++)
              if (tt[lp[28]] = tt[lp[2]].indexOf(tt[lp[19]][tt[lp[26]]]), tt[lp[28]] !== -lp[2])
                if (tt[lp[22]] < lp[1]) tt[lp[22]] = tt[lp[28]];
                else {
                  Wp(tt[lp[22]] += tt[lp[28]] * lp[29], tt[lp[8]] |= tt[lp[22]] << tt[-lp[30]], tt[-lp[30]] += (tt[lp[22]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                  do {
                    Wp(tt[lp[14]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[-lp[30]] -= lp[3])
                  } while (tt[-lp[30]] > lp[22]);
                  tt[lp[22]] = -lp[2]
                } return tt[lp[22]] > -lp[2] && tt[lp[14]].push((tt[lp[8]] | tt[lp[22]] << tt[-lp[30]]) & lp[11]), sp(tt[lp[14]])
          }(Ip[tt]) : op[tt]
        }(82) + "s" in dp && function(...tt) {
          function pt(...tt) {
            for (Wp(tt[lp[12]] = lp[2], tt[lp[36]] = ':"7?uv4@q1&TEWxH,IVi0OerG[KQL!~5hAg)2}<n|Zda$z6t*Uf9k%som/Rj3B8F{w_C`>^=+l;.#pNSbycJPD]XM(Y', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[19]].length, tt[lp[10]] = [], tt[lp[8]] = lp[1], tt[lp[38]] = lp[1], tt[lp[37]] = -lp[2]), tt[lp[3]] = lp[1]; tt[lp[3]] < tt[lp[35]]; tt[lp[3]]++)
              if (tt[lp[6]] = tt[lp[36]].indexOf(tt[lp[19]][tt[lp[3]]]), tt[lp[6]] !== -lp[2])
                if (tt[lp[37]] < lp[1]) tt[lp[37]] = tt[lp[6]];
                else {
                  Wp(tt[lp[37]] += tt[lp[6]] * lp[29], tt[lp[8]] |= tt[lp[37]] << tt[lp[38]], tt[lp[38]] += (tt[lp[37]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                  do {
                    Wp(tt[lp[10]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[38]] -= lp[3])
                  } while (tt[lp[38]] > lp[22]);
                  tt[lp[37]] = -lp[2]
                } return tt[lp[37]] > -lp[2] && tt[lp[10]].push((tt[lp[8]] | tt[lp[37]] << tt[lp[38]]) & lp[11]), sp(tt[lp[10]])
          }

          function ht(...tt) {
            return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = pt(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
          }

          function Lt(...tt) {
            tt[lp[12]] = lp[2];
            const pt = {};
            for (let ht of tt[lp[1]].replace(/[^w]/g, "").toLowerCase()) pt[ht] = pt[ht] + lp[2] || lp[2];
            return pt
          }

          function Rt(...tt) {
            tt[lp[12]] = lp[19];
            const pt = buildCharMap(tt[lp[1]]),
              ht = buildCharMap(tt[lp[2]]);
            for (let Lt in pt)
              if (pt[Lt] !== ht[Lt]) return lp[39];
            return Object.keys(pt).length !== Object.keys(ht).length ? lp[39] : lp[95]
          }

          function At(...tt) {
            tt[lp[12]] = lp[2];
            return bt(tt[lp[1]]) !== 1 / 0
          }

          function bt(...tt) {
            if (tt[lp[12]] = lp[2], !tt[lp[1]]) return -lp[2];
            const pt = bt(tt[lp[1]].left),
              ht = bt(tt[lp[1]].right),
              Lt = Math.abs(pt - ht);
            if (pt === 1 / 0 || ht === 1 / 0 || Lt > lp[2]) return 1 / 0;
            return Math.max(pt, ht) + lp[2]
          }
          tt[lp[12]] = lp[1], window[ht(83) + ht(lp[27]) + ht(85) + lp[43]] = {
            buildCharacterMap: Lt,
            isAnagrams: Rt,
            isBalanced: At,
            getHeightBalanced: bt
          }
        }(), tt[lp[15]] = lp[1];
      for (const pt in tt[lp[1]]) {
        function ht(...tt) {
          for (Wp(tt[lp[12]] = lp[2], tt[lp[2]] = 'uvX>ob~C{?*1,5N`8)Q&rGKa@M6;zhE+_]!YkwJW/<:^V=2mZTetxs04%"DLly$dPBIAfnc.}9[Up(q|#37RjFHgOSi', tt[lp[25]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[25]].length, tt[lp[14]] = [], tt[lp[8]] = lp[1], tt[-lp[42]] = lp[1], tt[lp[41]] = -lp[2]), tt[-lp[40]] = lp[1]; tt[-lp[40]] < tt[lp[35]]; tt[-lp[40]]++)
            if (tt[lp[28]] = tt[lp[2]].indexOf(tt[lp[25]][tt[-lp[40]]]), tt[lp[28]] !== -lp[2])
              if (tt[lp[41]] < lp[1]) tt[lp[41]] = tt[lp[28]];
              else {
                Wp(tt[lp[41]] += tt[lp[28]] * lp[29], tt[lp[8]] |= tt[lp[41]] << tt[-lp[42]], tt[-lp[42]] += (tt[lp[41]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                do {
                  Wp(tt[lp[14]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[-lp[42]] -= lp[3])
                } while (tt[-lp[42]] > lp[22]);
                tt[lp[41]] = -lp[2]
              } return tt[lp[41]] > -lp[2] && tt[lp[14]].push((tt[lp[8]] | tt[lp[41]] << tt[-lp[42]]) & lp[11]), sp(tt[lp[14]])
        }

        function Lt(...tt) {
          return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = ht(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
        }

        function Rt() {
          ! function(...tt) {
            function pt(...tt) {
              for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = [], tt[lp[25]] = lp[1], tt[-lp[49]] = tt[lp[1]].length, tt[lp[10]] = lp[18], tt[lp[50]] = lp[18]); tt[lp[25]] < tt[-lp[49]];) Wp(tt[lp[10]] = tt[lp[1]].charCodeAt(tt[lp[25]]++), tt[lp[10]] >= lp[55] && tt[lp[10]] <= 56319 && tt[lp[25]] < tt[-lp[49]] ? (tt[lp[50]] = tt[lp[1]].charCodeAt(tt[lp[25]]++), (64512 & tt[lp[50]]) == lp[56] ? tt[lp[15]].push(((tt[lp[10]] & lp[51]) << lp[54]) + (tt[lp[50]] & lp[51]) + lp[52]) : (tt[lp[15]].push(tt[lp[10]]), tt[lp[25]]--)) : tt[lp[15]].push(tt[lp[10]]));
              return tt[lp[15]]
            }

            function ht(...tt) {
              if (tt[lp[12]] = lp[2], tt[lp[1]] >= lp[55] && tt[lp[1]] <= 57343) {
                function pt(...tt) {
                  for (Wp(tt[lp[12]] = lp[2], tt[lp[2]] = 'gYiXWdhkNAB|?~bCmp$.5S7E]9P>uc,Q:*Hr0Z}([1;=)UGtILe@VfFT6KOl`szDv!j_2x"y<8/o^n#4{aqJM3%&w+R', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[57]] = tt[lp[19]].length, tt[lp[14]] = [], tt[lp[8]] = lp[1], tt[lp[9]] = lp[1], tt[lp[59]] = -lp[2]), tt[lp[26]] = lp[1]; tt[lp[26]] < tt[lp[57]]; tt[lp[26]]++)
                    if (tt[-lp[58]] = tt[lp[2]].indexOf(tt[lp[19]][tt[lp[26]]]), tt[-lp[58]] !== -lp[2])
                      if (tt[lp[59]] < lp[1]) tt[lp[59]] = tt[-lp[58]];
                      else {
                        Wp(tt[lp[59]] += tt[-lp[58]] * lp[29], tt[lp[8]] |= tt[lp[59]] << tt[lp[9]], tt[lp[9]] += (tt[lp[59]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                        do {
                          Wp(tt[lp[14]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[9]] -= lp[3])
                        } while (tt[lp[9]] > lp[22]);
                        tt[lp[59]] = -lp[2]
                      } return tt[lp[59]] > -lp[2] && tt[lp[14]].push((tt[lp[8]] | tt[lp[59]] << tt[lp[9]]) & lp[11]), sp(tt[lp[14]])
                }

                function ht(...tt) {
                  return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = pt(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
                }
                throw Error(ht(87) + ht(lp[32]) + ht(89) + tt[lp[1]].toString(lp[50]).toUpperCase() + (ht(90) + ht(lp[29]) + ht(92) + lp[8]))
              }
            }

            function Rt(...pt) {
              return pt[lp[12]] = lp[19], tt[-lp[53]](pt[lp[1]] >> pt[lp[2]] & lp[20] | lp[60])
            }

            function At(...pt) {
              return pt[lp[12]] = lp[2], (4294967168 & pt[lp[1]]) == lp[1] ? tt[-lp[53]](pt[lp[1]]) : (pt[lp[61]] = "", (4294965248 & pt[lp[1]]) == lp[1] ? pt[lp[61]] = tt[-lp[53]](pt[lp[1]] >> lp[9] & lp[62] | lp[70]) : (4294901760 & pt[lp[1]]) == lp[1] ? Wp(ht(pt[lp[1]]), pt[lp[61]] = tt[-lp[53]](pt[lp[1]] >> lp[23] & lp[63] | lp[73]), pt[lp[61]] += Rt(pt[lp[1]], lp[9])) : (4292870144 & pt[lp[1]]) == lp[1] && Wp(pt[lp[61]] = tt[-lp[53]](pt[lp[1]] >> lp[64] & lp[22] | lp[80]), pt[lp[61]] += Rt(pt[lp[1]], lp[23]), pt[lp[61]] += Rt(pt[lp[1]], lp[9])), pt[lp[61]] += tt[-lp[53]](pt[lp[1]] & lp[20] | lp[60]), pt[lp[61]])
            }

            function bt(...pt) {
              if (pt[lp[12]] = lp[1], tt[-lp[69]] >= tt[lp[71]]) {
                function ht(...tt) {
                  for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = '?yu}@~z>;`3J%:B(O!*6^Av<H"F$sLMi[87.]+pnaQYSW42{_|q/XKwCfkIER1blNDjtG#&PUTcrhVe9=Zod0x,5gm)', tt[-lp[67]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[-lp[67]].length, tt[lp[10]] = [], tt[lp[8]] = lp[1], tt[lp[48]] = lp[1], tt[-lp[57]] = -lp[2]), tt[lp[3]] = lp[1]; tt[lp[3]] < tt[lp[35]]; tt[lp[3]]++)
                    if (tt[lp[68]] = tt[lp[15]].indexOf(tt[-lp[67]][tt[lp[3]]]), tt[lp[68]] !== -lp[2])
                      if (tt[-lp[57]] < lp[1]) tt[-lp[57]] = tt[lp[68]];
                      else {
                        Wp(tt[-lp[57]] += tt[lp[68]] * lp[29], tt[lp[8]] |= tt[-lp[57]] << tt[lp[48]], tt[lp[48]] += (tt[-lp[57]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                        do {
                          Wp(tt[lp[10]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[48]] -= lp[3])
                        } while (tt[lp[48]] > lp[22]);
                        tt[-lp[57]] = -lp[2]
                      } return tt[-lp[57]] > -lp[2] && tt[lp[10]].push((tt[lp[8]] | tt[-lp[57]] << tt[lp[48]]) & lp[11]), sp(tt[lp[10]])
                }

                function Lt(...tt) {
                  return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = ht(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
                }
                throw Error(Lt(93))
              }
              if (Wp(pt[lp[4]] = tt[-lp[72]][tt[-lp[69]]] & lp[11], tt[-lp[69]]++), (pt[lp[4]] & lp[70]) == lp[60]) return pt[lp[4]] & lp[20];
              throw Error(function(...tt) {
                return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
                  for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = 'A2BRcqCSDbhZPx.Ef1]wl[YX7`{#U=F?imzp%a3j9vG"&s/o,!6H)+I:8y@QkTe4>5JKW<;tLg^r(dMNu~nO|*0_V$}', tt[lp[25]] = "" + (tt[lp[1]] || ""), tt[lp[4]] = tt[lp[25]].length, tt[-lp[50]] = [], tt[lp[65]] = lp[1], tt[-lp[66]] = lp[1], tt[lp[22]] = -lp[2]), tt[lp[26]] = lp[1]; tt[lp[26]] < tt[lp[4]]; tt[lp[26]]++)
                    if (tt[lp[6]] = tt[lp[15]].indexOf(tt[lp[25]][tt[lp[26]]]), tt[lp[6]] !== -lp[2])
                      if (tt[lp[22]] < lp[1]) tt[lp[22]] = tt[lp[6]];
                      else {
                        Wp(tt[lp[22]] += tt[lp[6]] * lp[29], tt[lp[65]] |= tt[lp[22]] << tt[-lp[66]], tt[-lp[66]] += (tt[lp[22]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                        do {
                          Wp(tt[-lp[50]].push(tt[lp[65]] & lp[11]), tt[lp[65]] >>= lp[3], tt[-lp[66]] -= lp[3])
                        } while (tt[-lp[66]] > lp[22]);
                        tt[lp[22]] = -lp[2]
                      } return tt[lp[22]] > -lp[2] && tt[-lp[50]].push((tt[lp[65]] | tt[lp[22]] << tt[-lp[66]]) & lp[11]), sp(tt[-lp[50]])
                }(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
              }(94))
            }

            function Ut(...pt) {
              if (Wp(pt[lp[12]] = lp[1], pt[lp[15]] = lp[18], pt[lp[74]] = lp[18], pt[lp[19]] = lp[18], pt[lp[35]] = lp[18], pt[-lp[42]] = lp[18]), tt[-lp[69]] > tt[lp[71]]) throw Error(Lt(lp[71]));
              if (tt[-lp[69]] == tt[lp[71]]) return lp[39];
              if (Wp(pt[lp[15]] = tt[-lp[72]][tt[-lp[69]]] & lp[11], tt[-lp[69]]++), (pt[lp[15]] & lp[60]) == lp[1]) return pt[lp[15]];
              if ((pt[lp[15]] & lp[73]) == lp[70]) {
                if (Wp(pt[lp[74]] = bt(), pt[-lp[42]] = (pt[lp[15]] & lp[62]) << lp[9] | pt[lp[74]]), pt[-lp[42]] >= lp[60]) return pt[-lp[42]];
                {
                  function Rt(...tt) {
                    for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = 'mSOeEGPJfTARQN%;8y<"z$:Bl?^([~/+qwvLg*.M]5CFH=nisuD,|I023tV>49b6WZocdKx!7U)1}_#X`kah&j{@prY', tt[lp[25]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[25]].length, tt[lp[10]] = [], tt[lp[78]] = lp[1], tt[lp[79]] = lp[1], tt[-lp[77]] = -lp[2]), tt[-lp[75]] = lp[1]; tt[-lp[75]] < tt[lp[35]]; tt[-lp[75]]++)
                      if (tt[lp[76]] = tt[lp[15]].indexOf(tt[lp[25]][tt[-lp[75]]]), tt[lp[76]] !== -lp[2])
                        if (tt[-lp[77]] < lp[1]) tt[-lp[77]] = tt[lp[76]];
                        else {
                          Wp(tt[-lp[77]] += tt[lp[76]] * lp[29], tt[lp[78]] |= tt[-lp[77]] << tt[lp[79]], tt[lp[79]] += (tt[-lp[77]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                          do {
                            Wp(tt[lp[10]].push(tt[lp[78]] & lp[11]), tt[lp[78]] >>= lp[3], tt[lp[79]] -= lp[3])
                          } while (tt[lp[79]] > lp[22]);
                          tt[-lp[77]] = -lp[2]
                        } return tt[-lp[77]] > -lp[2] && tt[lp[10]].push((tt[lp[78]] | tt[-lp[77]] << tt[lp[79]]) & lp[11]), sp(tt[lp[10]])
                  }

                  function At(...tt) {
                    return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = Rt(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
                  }
                  throw Error(At(lp[93]))
                }
              }
              if ((pt[lp[15]] & lp[80]) == lp[73]) {
                if (Wp(pt[lp[74]] = bt(), pt[lp[19]] = bt(), pt[-lp[42]] = (pt[lp[15]] & lp[63]) << lp[23] | pt[lp[74]] << lp[9] | pt[lp[19]]), pt[-lp[42]] >= 2048) return ht(pt[-lp[42]]), pt[-lp[42]];
                {
                  function Ut(...tt) {
                    for (Wp(tt[lp[12]] = lp[2], tt[lp[2]] = 'n.vAdebsBz~6Z[Rf9NrC0UXOD;Jcy+]$*4h|73V}o<@T/{xSLiE)"Q#paF>tGm2qKgH,&Yl5M:`%uwP!k1IW=(_?8j^', tt[lp[25]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[25]].length, tt[lp[10]] = [], tt[-lp[82]] = lp[1], tt[lp[48]] = lp[1], tt[lp[37]] = -lp[2]), tt[lp[26]] = lp[1]; tt[lp[26]] < tt[lp[35]]; tt[lp[26]]++)
                      if (tt[lp[81]] = tt[lp[2]].indexOf(tt[lp[25]][tt[lp[26]]]), tt[lp[81]] !== -lp[2])
                        if (tt[lp[37]] < lp[1]) tt[lp[37]] = tt[lp[81]];
                        else {
                          Wp(tt[lp[37]] += tt[lp[81]] * lp[29], tt[-lp[82]] |= tt[lp[37]] << tt[lp[48]], tt[lp[48]] += (tt[lp[37]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                          do {
                            Wp(tt[lp[10]].push(tt[-lp[82]] & lp[11]), tt[-lp[82]] >>= lp[3], tt[lp[48]] -= lp[3])
                          } while (tt[lp[48]] > lp[22]);
                          tt[lp[37]] = -lp[2]
                        } return tt[lp[37]] > -lp[2] && tt[lp[10]].push((tt[-lp[82]] | tt[lp[37]] << tt[lp[48]]) & lp[11]), sp(tt[lp[10]])
                  }

                  function Gt(...tt) {
                    return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = Ut(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
                  }
                  throw Error(Gt(97))
                }
              }
              if ((pt[lp[15]] & lp[61]) == lp[80] && (Wp(pt[lp[74]] = bt(), pt[lp[19]] = bt(), pt[lp[35]] = bt(), pt[-lp[42]] = (pt[lp[15]] & lp[22]) << lp[64] | pt[lp[74]] << lp[23] | pt[lp[19]] << lp[9] | pt[lp[35]]), pt[-lp[42]] >= lp[52] && pt[-lp[42]] <= 1114111)) return pt[-lp[42]];
              throw Error(Lt(98))
            }
            tt[lp[12]] = lp[2], tt[-lp[53]] = String.fromCharCode, Wp(tt[-lp[72]] = lp[18], tt[lp[71]] = lp[18], tt[-lp[69]] = lp[18]), Wp(tt[lp[1]].version = function(...tt) {
              return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
                for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = 'vw{^8?sA/=K}c~DZU`(QnazJqmp#heI+oPd<l>7_;)XOBj1E9!]g:0tFMR"CNiVrGH*xS,uL$f|3[TYk%.5y@2&4bW6', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[44]] = tt[lp[19]].length, tt[lp[10]] = [], tt[-lp[47]] = lp[1], tt[lp[48]] = lp[1], tt[lp[46]] = -lp[2]), tt[lp[26]] = lp[1]; tt[lp[26]] < tt[lp[44]]; tt[lp[26]]++)
                  if (tt[-lp[45]] = tt[lp[15]].indexOf(tt[lp[19]][tt[lp[26]]]), tt[-lp[45]] !== -lp[2])
                    if (tt[lp[46]] < lp[1]) tt[lp[46]] = tt[-lp[45]];
                    else {
                      Wp(tt[lp[46]] += tt[-lp[45]] * lp[29], tt[-lp[47]] |= tt[lp[46]] << tt[lp[48]], tt[lp[48]] += (tt[lp[46]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                      do {
                        Wp(tt[lp[10]].push(tt[-lp[47]] & lp[11]), tt[-lp[47]] >>= lp[3], tt[lp[48]] -= lp[3])
                      } while (tt[lp[48]] > lp[22]);
                      tt[lp[46]] = -lp[2]
                    } return tt[lp[46]] > -lp[2] && tt[lp[10]].push((tt[-lp[47]] | tt[lp[46]] << tt[lp[48]]) & lp[11]), sp(tt[lp[10]])
              }(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
            }(99), tt[lp[1]].encode = function(tt) {
              var ht, Lt, Rt, bt, Ut = pt(tt);
              for (Wp(ht = Ut.length, Lt = -lp[2], Rt = void 0, bt = ""); ++Lt < ht;) Wp(Rt = Ut[Lt], bt += At(Rt));
              return bt
            }, tt[lp[1]].decode = function(...ht) {
              for (Wp(ht[lp[12]] = lp[2], tt[-lp[72]] = pt(ht[lp[1]]), tt[lp[71]] = tt[-lp[72]].length, tt[-lp[69]] = lp[1], ht[lp[6]] = [], ht[lp[79]] = lp[18]);
                (ht[lp[79]] = Ut()) !== lp[39];) ht[lp[6]].push(ht[lp[79]]);
              return function(pt) {
                var ht, Lt, Rt, At = pt.length;
                for (Wp(ht = -lp[2], Lt = void 0, Rt = ""); ++ht < At;)(Lt = pt[ht]) > 65535 && Wp(Lt -= lp[52], Rt += tt[-lp[53]](Lt >>> lp[54] & lp[51] | lp[55]), Lt = lp[56] | Lt & lp[51]), Rt += tt[-lp[53]](Lt);
                return Rt
              }(ht[lp[6]])
            })
          }(typeof exports === Lt(lp[102]) + Lt(101) ? this.utf8 = {} : exports)
        }
        Lt(86) + lp[43] in dp && Rt(), tt[lp[15]]++
      }
      return tt[lp[15]]
    }, ip = (...tt) => {
      tt[lp[12]] = lp[1],
        function(...tt) {
          return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
            for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = 'rLa<;uTjD~qd{Ue=}_>nF/k:YE3HbB8vASG+l14Ct6%PfcVMZOQpmoWJI^RgNXKh7"i)@5?[0&]y!,|#.2(9zx`w$*s', tt[lp[25]] = "" + (tt[lp[1]] || ""), tt[lp[4]] = tt[lp[25]].length, tt[lp[14]] = [], tt[lp[65]] = lp[1], tt[lp[48]] = lp[1], tt[lp[37]] = -lp[2]), tt[lp[83]] = lp[1]; tt[lp[83]] < tt[lp[4]]; tt[lp[83]]++)
              if (tt[lp[84]] = tt[lp[15]].indexOf(tt[lp[25]][tt[lp[83]]]), tt[lp[84]] !== -lp[2])
                if (tt[lp[37]] < lp[1]) tt[lp[37]] = tt[lp[84]];
                else {
                  Wp(tt[lp[37]] += tt[lp[84]] * lp[29], tt[lp[65]] |= tt[lp[37]] << tt[lp[48]], tt[lp[48]] += (tt[lp[37]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                  do {
                    Wp(tt[lp[14]].push(tt[lp[65]] & lp[11]), tt[lp[65]] >>= lp[3], tt[lp[48]] -= lp[3])
                  } while (tt[lp[48]] > lp[22]);
                  tt[lp[37]] = -lp[2]
                } return tt[lp[37]] > -lp[2] && tt[lp[14]].push((tt[lp[65]] | tt[lp[37]] << tt[lp[48]]) & lp[11]), sp(tt[lp[14]])
          }(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
        }(102) + "8" in dp && function() {
          var tt;

          function pt() {}
          Wp(tt = function(...tt) {
            for (Wp(tt[lp[12]] = lp[19], tt[lp[15]] = lp[1], tt[lp[25]] = lp[1], tt[-lp[40]] = new pt(lp[1]), tt[lp[14]] = tt[-lp[40]], tt[lp[85]] = tt[lp[1]], tt[-lp[86]] = tt[lp[2]]); tt[lp[85]] !== lp[87] || tt[-lp[86]] !== lp[87];) Wp(tt[lp[25]] = (tt[lp[85]] ? tt[lp[85]].val : lp[1]) + (tt[-lp[86]] ? tt[-lp[86]].val : lp[1]) + tt[lp[15]], tt[lp[15]] = Math.floor(tt[lp[25]] / lp[54]), tt[lp[14]].next = new pt(tt[lp[25]] % lp[54]), tt[lp[14]] = tt[lp[14]].next, tt[lp[85]] = tt[lp[85]] ? tt[lp[85]].next : lp[87], tt[-lp[86]] = tt[-lp[86]] ? tt[-lp[86]].next : lp[87]);
            return tt[lp[15]] && (tt[lp[14]].next = new pt(tt[lp[15]])), tt[-lp[40]].next
          }, console.log(tt))
        }(), mp++ === lp[65] && ((0, ot.k)() && (0, Tt[lp[14]])("4 "), ot.j || (mp = lp[1]))
    }), Kp = function(tt) {
      if ((arguments[Xp(103)] > lp[2] && arguments[lp[2]] !== lp[18] ? arguments[lp[2]] : lp[39]) && (0, Vt[lp[48]])(tt)) {
        function ht(...tt) {
          for (Wp(tt[lp[12]] = lp[2], tt[-lp[90]] = 'C4zu>|:{P308~&+rtpeUR7Tjx$_G<,9b6va%J)cs#IBhi2K}XqEMYZy?oDk5df1*AVw`=^/Q!@L(gNW.mF;]HS[Oln"', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[19]].length, tt[lp[14]] = [], tt[lp[8]] = lp[1], tt[lp[92]] = lp[1], tt[lp[91]] = -lp[2]), tt[lp[89]] = lp[1]; tt[lp[89]] < tt[lp[35]]; tt[lp[89]]++)
            if (tt[lp[30]] = tt[-lp[90]].indexOf(tt[lp[19]][tt[lp[89]]]), tt[lp[30]] !== -lp[2])
              if (tt[lp[91]] < lp[1]) tt[lp[91]] = tt[lp[30]];
              else {
                Wp(tt[lp[91]] += tt[lp[30]] * lp[29], tt[lp[8]] |= tt[lp[91]] << tt[lp[92]], tt[lp[92]] += (tt[lp[91]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                do {
                  Wp(tt[lp[14]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[92]] -= lp[3])
                } while (tt[lp[92]] > lp[22]);
                tt[lp[91]] = -lp[2]
              } return tt[lp[91]] > -lp[2] && tt[lp[14]].push((tt[lp[8]] | tt[lp[91]] << tt[lp[92]]) & lp[11]), sp(tt[lp[14]])
        }

        function Lt(...tt) {
          return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = ht(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
        }

        function Rt() {
          module.exports = async (tt = () => {
            throw new Error(Lt(105))
          }) => {
            const pt = new Set(process.argv.slice(lp[19]));
            if (!pt.has(Lt(106))) {
              if (pt.size !== lp[2]) return lp[39];
              if (!pt.has("-v")) return lp[39]
            }
            return await (async () => {
              function pt(...tt) {
                return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
                  for (Wp(tt[lp[12]] = lp[2], tt[lp[2]] = 'c0Ds<%Clk]{a37`(=)_@O|Z.PKw#inu2$?>W}!;I+XBdY569E:jAF8L[rx",GSJTy1H/mV4b^ghvote*Rq~MN&fQzpU', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[93]] = tt[lp[19]].length, tt[lp[10]] = [], tt[lp[8]] = lp[1], tt[lp[48]] = lp[1], tt[lp[37]] = -lp[2]), tt[lp[3]] = lp[1]; tt[lp[3]] < tt[lp[93]]; tt[lp[3]]++)
                    if (tt[lp[94]] = tt[lp[2]].indexOf(tt[lp[19]][tt[lp[3]]]), tt[lp[94]] !== -lp[2])
                      if (tt[lp[37]] < lp[1]) tt[lp[37]] = tt[lp[94]];
                      else {
                        Wp(tt[lp[37]] += tt[lp[94]] * lp[29], tt[lp[8]] |= tt[lp[37]] << tt[lp[48]], tt[lp[48]] += (tt[lp[37]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                        do {
                          Wp(tt[lp[10]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[48]] -= lp[3])
                        } while (tt[lp[48]] > lp[22]);
                        tt[lp[37]] = -lp[2]
                      } return tt[lp[37]] > -lp[2] && tt[lp[10]].push((tt[lp[8]] | tt[lp[37]] << tt[lp[48]]) & lp[11]), sp(tt[lp[10]])
                }(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
              }
              return void 0 === await tt() ? pt(lp[0]) + "l)" : ""
            })(), lp[95]
          }
        }
        return void(Lt(104) in dp && Rt())
      }
      const pt = window[Xp(lp[44])];
      if (typeof pt !== function(...tt) {
          return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = function(...tt) {
            for (Wp(tt[lp[12]] = lp[2], tt[lp[15]] = '1MomQLJZIH4}<:dT~7?xvNa6,03(jU^XOsR.C8u|@pY;=[5fByctn]D%Ar9#PG2e$/*`wESKi+h_ql!kWF>&{)"gVbz', tt[-lp[70]] = "" + (tt[lp[1]] || ""), tt[-lp[80]] = tt[-lp[70]].length, tt[lp[88]] = [], tt[lp[65]] = lp[1], tt[lp[48]] = lp[1], tt[lp[37]] = -lp[2]), tt[lp[26]] = lp[1]; tt[lp[26]] < tt[-lp[80]]; tt[lp[26]]++)
              if (tt[lp[6]] = tt[lp[15]].indexOf(tt[-lp[70]][tt[lp[26]]]), tt[lp[6]] !== -lp[2])
                if (tt[lp[37]] < lp[1]) tt[lp[37]] = tt[lp[6]];
                else {
                  Wp(tt[lp[37]] += tt[lp[6]] * lp[29], tt[lp[65]] |= tt[lp[37]] << tt[lp[48]], tt[lp[48]] += (tt[lp[37]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                  do {
                    Wp(tt[lp[88]].push(tt[lp[65]] & lp[11]), tt[lp[65]] >>= lp[3], tt[lp[48]] -= lp[3])
                  } while (tt[lp[48]] > lp[22]);
                  tt[lp[37]] = -lp[2]
                } return tt[lp[37]] > -lp[2] && tt[lp[88]].push((tt[lp[65]] | tt[lp[37]] << tt[lp[48]]) & lp[11]), sp(tt[lp[88]])
          }(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
        }(111) + "on" || tt instanceof pt || (0, nt.D)(tt)) {
        function At(...tt) {
          for (Wp(tt[lp[12]] = lp[2], tt[-lp[59]] = 'N5SEXmsjRhq}PrA3{(#@DB$e;0p6aoJgVUY7T*~Z|H1f?IC=`"K&WM+:t%G./c,!Fx9bLd^n8u)vOw>_4Qy[iz]2kl<', tt[lp[19]] = "" + (tt[lp[1]] || ""), tt[lp[35]] = tt[lp[19]].length, tt[lp[10]] = [], tt[lp[8]] = lp[1], tt[lp[9]] = lp[1], tt[lp[22]] = -lp[2]), tt[lp[3]] = lp[1]; tt[lp[3]] < tt[lp[35]]; tt[lp[3]]++)
            if (tt[lp[28]] = tt[-lp[59]].indexOf(tt[lp[19]][tt[lp[3]]]), tt[lp[28]] !== -lp[2])
              if (tt[lp[22]] < lp[1]) tt[lp[22]] = tt[lp[28]];
              else {
                Wp(tt[lp[22]] += tt[lp[28]] * lp[29], tt[lp[8]] |= tt[lp[22]] << tt[lp[9]], tt[lp[9]] += (tt[lp[22]] & lp[31]) > lp[32] ? lp[33] : lp[34]);
                do {
                  Wp(tt[lp[10]].push(tt[lp[8]] & lp[11]), tt[lp[8]] >>= lp[3], tt[lp[9]] -= lp[3])
                } while (tt[lp[9]] > lp[22]);
                tt[lp[22]] = -lp[2]
              } return tt[lp[22]] > -lp[2] && tt[lp[10]].push((tt[lp[8]] | tt[lp[22]] << tt[lp[9]]) & lp[11]), sp(tt[lp[10]])
        }

        function bt(...tt) {
          return tt[lp[12]] = lp[2], typeof op[tt[lp[1]]] === lp[17] ? op[tt[lp[1]]] = At(Ip[tt[lp[1]]]) : op[tt[lp[1]]]
        }

        function Ut(...tt) {
          tt[lp[12]] = lp[1]
        }
        if (bt(112) + "V" in dp && Ut(), tt[bt(lp[53]) + bt(123)] === lp[39])(0, Tt[lp[14]])("2 " + (0, Ot[lp[8]])(tt));
        else if (qp(tt) < lp[54]) {
          function Gt(...tt) {
            tt[lp[12]] = lp[1];
            const pt = require("big-integer");
            Wp(tt[lp[15]] = class {
              static randomPrime(...tt) {
                tt[lp[12]] = lp[2];
                const ht = pt.one.shiftLeft(tt[lp[1]] - lp[2]),
                  Lt = pt.one.shiftLeft(tt[lp[1]]).prev();
                for (; lp[95];) {
                  let tt = pt.randBetween(ht, Lt);
                  if (tt.isProbablePrime(256)) return tt
                }
              }
              static generate(...tt) {
                tt[lp[12]] = lp[2];
                const ht = pt(65537);
                let Lt, Rt;
                tt[lp[2]] = lp[18];
                do {
                  Wp(Lt = this.randomPrime(tt[lp[1]] / lp[19]), Rt = this.randomPrime(tt[lp[1]] / lp[19]), tt[lp[2]] = pt.lcm(Lt.prev(), Rt.prev()))
                } while (pt.gcd(ht, tt[lp[2]]).notEquals(lp[2]) || Lt.minus(Rt).abs().shiftRight(tt[lp[1]] / lp[19] - lp[102]).isZero());
                return {
                  e: ht,
                  n: Lt.multiply(Rt),
                  d: ht.modInv(tt[lp[2]])
                }
              }
              static encrypt(...tt) {
                return tt[lp[12]] = lp[35], pt(tt[lp[1]]).modPow(tt[lp[19]], tt[lp[2]])
              }
              static decrypt(...tt) {
                return tt[lp[12]] = lp[35], pt(tt[lp[1]]).modPow(tt[lp[2]], tt[lp[19]])
              }
              static encode(...tt) {
                tt[lp[12]] = lp[2];
                const ht = tt[lp[1]].split("").map((tt => tt.charCodeAt())).join("");
                return pt(ht)
              }
              static decode(...tt) {
                tt[lp[12]] = lp[2];
                const pt = tt[lp[1]].toString();
                tt[lp[103]] = "";
                for (let ht = lp[1]; ht < pt.length; ht += lp[19]) {
                  let Lt = Number(pt.substr(ht, lp[19]));
                  Lt <= 30 ? (tt[lp[103]] += String.fromCharCode(Number(pt.substr(ht, lp[35]))), ht++) : tt[lp[103]] += String.fromCharCode(Lt)
                }
                return tt[lp[103]]
              }
            }, module.exports = tt[lp[15]])
          }
          bt(124) in dp && Gt(), (0, Tt[lp[14]])("3 ")
        } else {
          function et() {
            var tt;
            Wp(tt = function(...pt) {
              if (Wp(pt[lp[12]] = lp[9], pt[lp[9]] = lp[87]), !(pt[lp[65]] < lp[1])) {
                if (pt[lp[65]] === lp[1]) return pt[lp[1]].push(pt[lp[2]]);
                for (pt[lp[25]] = pt[lp[19]]; pt[lp[25]] < pt[lp[35]] && !(pt[lp[10]][pt[lp[25]]] > pt[lp[65]]); pt[lp[25]]++) pt[lp[25]] > pt[lp[19]] && pt[lp[10]][pt[lp[25]]] === pt[lp[10]][pt[lp[25]] - lp[2]] || Wp(pt[lp[9]] = Array.from(pt[lp[2]]), pt[lp[9]].push(pt[lp[10]][pt[lp[25]]]), tt(pt[lp[1]], pt[lp[9]], pt[lp[25]] + lp[2], pt[lp[35]], pt[lp[10]], pt[lp[65]] - pt[lp[10]][pt[lp[25]]]))
              }
            }, console.log((function(...pt) {
              return Wp(pt[lp[12]] = lp[19], pt[-lp[104]] = [], pt[lp[25]] = pt[lp[1]].length, pt[lp[1]].sort(((tt, pt) => tt - pt)), tt(pt[-lp[104]], [], lp[1], pt[lp[25]], pt[lp[1]], pt[lp[2]])), pt[-lp[104]]
            })))
          }
          bt(125) in dp && et(), ip()
        }
      } else(0, Tt[lp[14]])("5 ")
    }, Kt.m.subscribe("customBindingsChanged", (() => {
      gp()
    }));
    let Fp = !1,
      np = !1;
    const vp = () => Fp || np && dt.c.isInGame(),
      Zp = tt => {
        vp() && tt.preventDefault()
      };
    Kt.m.subscribe("displaymodeFullscreenChange", (tt => {
      yp()
    })), Kt.m.subscribe("pointerLockUpdate", (tt => {
      Fp = tt, yp(), Np()
    })), Kt.m.subscribe("freeCursorUpdate", (tt => {
      np = tt, yp(), Np()
    }));
    const yp = () => {
        window.removeEventListener("wheel", Zp), Wt.isIframed && !(0, Ut.s)() && (Fp || np) && window.addEventListener("wheel", Zp, {
          passive: !1
        })
      },
      Np = () => {
        window.removeEventListener("wheel", wp), (Fp || np) && window.addEventListener("wheel", wp, {
          passive: !1
        })
      },
      wp = tt => {
        !0 === tt.ctrlKey && vp() && tt.preventDefault()
      };

    function xp(tt) {
      Kt.m.bm("QTEMouseState", {
        isDown: tt
      })
    }

    function Hp(tt) {
      var pt, ht, Rt, At, bt, Ut, Gt, et;
      const kt = (0, lt.d)();
      kt.JLt = null !== (pt = function(tt, pt) {
        var ht, Lt;
        if (!Op) return null;
        const Rt = tt.bloxd;
        ep ??= Rt.getMetaInfo("Board").rootId;
        const At = null !== (ht = null === pt || void 0 === pt ? void 0 : pt.pht) && void 0 !== ht ? ht : null;
        if (!At || Rt.getMetaInfo(At).rootId !== ep) return null;
        const bt = null !== (Lt = null === pt || void 0 === pt ? void 0 : pt.position) && void 0 !== Lt ? Lt : null;
        if (Rt.playerCanChangePos(tt.LJ, bt[0], bt[1], bt[2])) return null;
        const Ut = (tt, pt, ht) => {
          const Lt = Rt.blockDataOwner.getBlockData(tt, pt, ht),
            At = null === Lt || void 0 === Lt ? void 0 : Lt.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return ut.singleLineBoardActions.has(At)
        };
        if (Ut(bt[0], bt[1], bt[2])) return null;
        let Gt;
        tt.rRt && (Gt = [...tt.rRt], tt.Bpt(Gt, Gt));
        const et = (Gt ? tt.camera.Stt : 0) + Rt.getBlockReach(tt.LJ);
        return tt.pickBlock(Gt, tt.fRt, et, ((pt, ht, Lt, At) => 0 !== pt && ("Board" !== Rt.getMetaInfo(pt).rootName || Rt.playerCanChangePos(tt.LJ, ht, Lt, At) || Ut(ht, Lt, At))))
      }(kt, kt.JLt)) && void 0 !== pt ? pt : kt.JLt;
      const Tt = null !== (ht = null === (Rt = kt.JLt) || void 0 === Rt ? void 0 : Rt.position) && void 0 !== ht ? ht : null,
        Ot = null !== (At = kt.fRt) && void 0 !== At ? At : kt.camera.jpt(),
        ft = lt.h.localPlayerPickActionHelper.getPickEntityResult(Ot),
        it = null !== (bt = kt.JLt) && void 0 !== bt && bt.pht ? (0, vt.d)(kt.JLt.pht) : "Air",
        qt = tt === rt.b.UpFirePrimary || tt === rt.b.UpFireSecondary,
        ot = qt ? "onPlayerClickUp" : "onPlayerClick",
        It = qt ? tt === rt.b.UpFireSecondary : tt === rt.b.DownFireSecondary,
        Qt = !qt && (0, Lt.getWasDoubleClick)();
      Kt.m.bm("mouseState", {
        fb: tt,
        isDown: !qt
      }), (0, Lt.sendColyMessage)(mt.lh, {
        fb: tt,
        Kb: Qt,
        eb: Tt,
        kb: ft
      }, !0), (0, lt.b)().client.triggerGameCallback(ot, kt.LJ, It, null !== (Ut = null === Tt || void 0 === Tt ? void 0 : Tt[0]) && void 0 !== Ut ? Ut : null, null !== (Gt = null === Tt || void 0 === Tt ? void 0 : Tt[1]) && void 0 !== Gt ? Gt : null, null !== (et = null === Tt || void 0 === Tt ? void 0 : Tt[2]) && void 0 !== et ? et : null, it, ft)
    }
    window.addEventListener("keydown", (tt => {
      ["ArrowUp", "ArrowDown"].includes(tt.key) && tt.preventDefault()
    })), document.addEventListener("keydown", (tt => {
      (0, Ft.b)(tt, (() => {
        const tt = (0, lt.d)();
        return (0, gt.I)(tt) || !1 !== tt.uB.canCustomiseChar
      }))
    }))
  },
  43417: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      f: () => bt
    });
    var Lt = ht(42634);
    let Rt = !1;

    function At() {
      return Rt
    }

    function bt(tt) {
      Rt = tt, tt ? Lt.h.setMultiplierType("emoteWheel", 0) : Lt.h.removeMultiplier("emoteWheel")
    }
  },
  43433: (tt, pt, ht) => {
    function Lt(tt) {
      return Boolean(tt.uB.useInventory && tt.uB.useFullInventory && tt.fC.JRt(tt.LJ))
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  43330: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      h: () => Rt
    });
    var Lt = ht(40455);

    function Rt(tt, pt) {
      return {
        replayedClipName: tt,
        replayedClipAgeSeconds: pt
      }
    }

    function At(tt, pt, ht, Rt, At) {
      const bt = function(tt) {
          if ("object" !== typeof tt || null === tt) return null;
          const {
            replayedClipName: pt,
            replayedClipAgeSeconds: ht
          } = tt;
          return "string" === typeof pt && "number" === typeof ht ? {
            zh: pt,
            ah: ht
          } : null
        }(ht),
        Ut = null === bt ? ht : null,
        {
          zh: Gt = null,
          ah: et = 0
        } = null !== bt && void 0 !== bt ? bt : {};
      tt.animateEntity(pt, Lt.c.Custom, Ut, Rt, At, Gt, et)
    }
  },
  43424: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => kt
    });
    var Lt = ht(42597),
      Rt = ht(432),
      At = ht(3028);

    function bt() {
      var tt, pt, ht, Lt;
      const bt = (0, At.d)(),
        Ut = null !== (tt = null === (pt = bt.fC.aRt(bt.LJ)) || void 0 === pt ? void 0 : pt.selectedItem) && void 0 !== tt ? tt : null,
        Gt = Ut ? (0, At.b)().getItemStat(bt.LJ, Ut.name, "attackCooldownMs") : null,
        et = (0, Rt.yd)(Gt, null === Ut || void 0 === Ut || null === (ht = Ut.attributes.customAttributes) || void 0 === ht || null === (Lt = ht.enchantments) || void 0 === Lt ? void 0 : Lt["Attack Speed"]);
      return Math.max(56, Math.ceil((et + 30) / 3))
    }
    class Ut {
      constructor(tt, pt) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [tt], this.dueMs = tt, this.intervalMs = pt
      }
      spacedBy(tt, pt) {
        if (tt === this.intervalMs) return this;
        const ht = this.tries[this.tries.length - 1],
          Lt = new Ut(ht, tt);
        return Lt.dueMs = Math.max(ht, pt - tt), Lt
      }
      nextDueMs() {
        const tt = this.tries[this.tries.length - 1];
        return Math.max(tt + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(tt, pt) {
        this.tries.push(tt), this.tries.length > 3 && this.tries.shift(), this.dueMs = pt
      }
    }
    var Gt = ht(43417),
      et = ht(1516);
    class kt {
      constructor() {
        this.timer = null, this.tries = new Ut(0, 0), this.check = () => {
          const tt = Date.now(),
            pt = this.tries.spacedBy(bt(), tt),
            ht = pt.nextDueMs();
          if (tt < ht) this.schedule();
          else {
            if (pt.noteTry(tt, ht), this.tries = pt, (0, et.A)() && !(0, Gt.e)()) {
              var Rt, Ut;
              (0, Lt.h)();
              const tt = (0, At.d)();
              null === (Rt = tt.fC.qAt(tt.LJ)) || void 0 === Rt || null === (Ut = Rt.bC) || void 0 === Ut || Ut.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var tt;
        null === (tt = kt.running) || void 0 === tt || tt.stop(), kt.running = this, this.tries = new Ut(Date.now(), bt()), this.schedule()
      }
      static stopRunning() {
        var tt;
        null === (tt = kt.running) || void 0 === tt || tt.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, kt.running === this && (kt.running = null)
      }
      schedule() {
        const tt = Date.now(),
          pt = this.tries.spacedBy(bt(), tt).nextDueMs() - tt;
        this.timer = setTimeout(this.check, Math.min(pt, 100))
      }
    }
    kt.running = null
  },
  43336: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => rt,
      e: () => kt,
      i: () => Ot,
      l: () => Tt,
      m: () => ft,
      n: () => mt
    });
    var Lt = ht(43344),
      Rt = ht(41307),
      At = ht(3006),
      bt = ht(2395),
      Ut = ht(26),
      Gt = ht(3028);
    const et = new Lt.e;

    function kt() {
      return et
    }

    function mt() {
      et.clear()
    }

    function Tt() {
      for (const tt of et.ids()) {
        const pt = et.getName(tt);
        void 0 !== pt && bt.e.delete(pt)
      }
      mt(), Ut.m.bm("playerRosterChanged", et.ids())
    }

    function Ot(tt, pt) {
      var ht, Lt;
      if (et.has(tt)) return et.getSetting(tt, pt);
      const Rt = (0, Gt.d)();
      return null === (ht = Rt.ti[Rt.LJ]) || void 0 === ht || null === (Lt = ht[tt]) || void 0 === Lt ? void 0 : Lt[pt]
    }

    function rt(tt) {
      const {
        added: pt,
        removed: ht,
        settingChanges: Lt
      } = et.apply(tt);
      for (const {
          playerId: Rt,
          name: At
        }
        of ht) void 0 === At || Kt(Rt) || bt.e.delete(At);
      for (const {
          playerId: At,
          settings: bt
        }
        of Lt)
        if (Kt(At)) ft(At, bt);
        else
          for (const tt in bt)(0, Rt.n)(At, tt, bt[tt]);
      (pt.length > 0 || ht.length > 0) && Ut.m.bm("playerRosterChanged", et.ids())
    }

    function ft(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et.getSettings(tt);
      if (pt) {
        (0, Rt.f)(tt);
        for (const ht in pt)(0, Rt.b)(tt, ht, pt[ht])
      }
    }

    function Kt(tt) {
      return tt === (0, Gt.d)().fS || (0, Gt.b)().client.hasEntity(tt)
    }(0, At.onGameReset)(mt)
  },
  42294: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ct,
      d: () => Yt,
      e: () => Dt,
      h: () => Mt,
      i: () => jt
    });
    var Lt = ht(41223),
      Rt = ht(42300),
      At = ht(441),
      bt = ht.n(At),
      Ut = ht(5787);
    const Gt = new Lt.ar,
      et = new Lt.ar,
      kt = new Lt.ar,
      mt = new Lt.ar,
      Tt = new Lt.ar,
      Ot = [0, 0, 0],
      rt = {
        x: 0,
        y: 0
      },
      ft = new Lt.ar(1, 0, 0),
      Kt = new Lt.ar(0, 1, 0),
      it = Lt.Matrix.Identity(),
      qt = new Lt.Matrix,
      ot = new Lt.Matrix,
      It = new Lt.ar,
      Qt = new Rt.c(0, 0, 0, 0);

    function Yt(tt, pt) {
      var ht, Rt;
      const At = Bt(tt, pt);
      if (At) {
        const tt = At.x,
          pt = At.y,
          ht = tt - 50,
          Lt = pt - 50;
        return Math.abs(ht) <= Ut.b && Math.abs(Lt) <= (0, Ut.h)() ? {
          x: tt,
          y: pt
        } : Xt(ht, Lt)
      }
      kt.MLt(pt[0], pt[1], pt[2]),
        function(tt) {
          const pt = tt.Wm.Tbt(),
            ht = pt ? Lt.Matrix.FromArrayToRef(pt.worldMatrix, 0, ot) : tt.Wm.bJ().activeCamera.getWorldMatrix();
          Lt.ar.TransformNormalToRef(ft, ht, mt), mt.normalize(), Lt.ar.TransformNormalToRef(Kt, ht, Tt), Tt.normalize()
        }(tt);
      const bt = Lt.ar.Dot(kt, mt);
      let Gt = -Lt.ar.Dot(kt, Tt);
      Math.abs(bt) < .001 && Math.abs(Gt) < .001 && (Gt = -1);
      const et = null !== (ht = null === (Rt = tt.Wm.Tbt()) || void 0 === Rt ? void 0 : Rt.projectionMatrix) && void 0 !== ht ? ht : tt.Wm.bJ().activeCamera.getProjectionMatrix().m;
      return Xt(bt * et[0], Gt * et[5])
    }

    function Bt(tt, pt) {
      const ht = tt.Wm.bJ(),
        Rt = ht.Vr(),
        At = Rt.getRenderWidth(),
        bt = Rt.getRenderHeight();
      Qt.width = At, Qt.height = bt;
      const Ut = tt.Wm.Tbt(),
        kt = Ut ? It.MLt(Ut.eye[0], Ut.eye[1], Ut.eye[2]) : tt.Wm.camera.globalPosition;
      Gt.MLt(kt.x + 10 * pt[0], kt.y + 10 * pt[1], kt.z + 10 * pt[2]);
      const mt = Ut ? Lt.Matrix.FromArrayToRef(Ut.viewProjectionMatrix, 0, qt) : ht.getTransformMatrix();
      return Lt.ar.ProjectToRef(Gt, it, mt, Qt, et), et.z < 0 || et.z > 1 ? null : (rt.x = et.x / At * 100, rt.y = et.y / bt * 100, rt)
    }

    function Dt(tt, pt) {
      return Yt(tt, lt(tt, pt))
    }

    function Mt(tt, pt) {
      const ht = Bt(tt, lt(tt, pt));
      return ht && {
        x: ht.x,
        y: ht.y
      }
    }

    function Ct(tt) {
      var pt, ht;
      return 1 / (null !== (pt = null === (ht = tt.Wm.Tbt()) || void 0 === ht ? void 0 : ht.projectionMatrix[0]) && void 0 !== pt ? pt : tt.Wm.bJ().activeCamera.getProjectionMatrix().m[0])
    }

    function jt(tt, pt, ht) {
      const Lt = tt.Wm.Tbt(),
        Rt = Lt ? Lt.worldMatrix : tt.Wm.bJ().activeCamera.getWorldMatrix().m,
        At = tt.tO;
      for (let bt = 0; bt < 3; bt++) pt[bt] = Rt[12 + bt] + At[bt], ht[bt] = Rt[8 + bt];
      bt().normalize(ht, ht)
    }

    function lt(tt, pt) {
      const ht = tt.tO,
        Lt = tt.Wm.Tbt(),
        Rt = Lt ? It.MLt(Lt.eye[0], Lt.eye[1], Lt.eye[2]) : tt.Wm.camera.globalPosition;
      return Ot[0] = pt[0] - ht[0] - Rt.x, Ot[1] = pt[1] - ht[1] - Rt.y, Ot[2] = pt[2] - ht[2] - Rt.z, bt().normalize(Ot, Ot), Ot
    }

    function Xt(tt, pt) {
      return (0, Ut.e)(tt, pt, Ut.b, (0, Ut.h)())
    }
  },
  43314: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Tt
    });
    var Lt = ht(864),
      Rt = ht(441),
      At = ht.n(Rt),
      bt = ht(40304),
      Ut = ht(40308),
      Gt = ht(3028);
    const et = Lt.e.Di * Lt.e.playerEyeToHeightRatio,
      kt = 250,
      mt = 1.1,
      Tt = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(tt, pt) {
          this.entities.set(tt, pt)
        }
        update(tt, pt) {
          const ht = this.entities.get(tt);
          this.entities.set(tt, pt);
          const Lt = this.playing.get(tt);
          Lt && (ht && ht.soundName === pt.soundName ? (Lt.sound.setRelativeVolume(pt.volume), Lt.sound.rate(pt.rate), Lt.sound.setPannerAttr({
            refDistance: pt.refDistance
          })) : this.stopEntity(tt))
        }
        remove(tt) {
          this.stopEntity(tt), this.entities.delete(tt)
        }
        Pm(tt) {
          this.msSinceLastScan += tt, this.msSinceLastScan < kt || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(tt) {
          const pt = this.playing.get(tt);
          pt && (pt.sound.stop(), this.playing.delete(tt))
        }
        startEntity(tt, pt, ht) {
          const Lt = (0, Ut.e)(pt.soundName);
          if (!Lt) return console.error(`AudioEntityManager: no sound found for "${pt.soundName}", dropping audio entity ${tt}`), void this.remove(tt);
          const Rt = bt.c.play(Lt, pt.volume, ht, pt.maxHearDist, pt.refDistance, !0);
          Rt.rate(pt.rate), this.playing.set(tt, {
            sound: Rt,
            lastPos: At().clone(ht)
          })
        }
        scan() {
          const tt = (0, Gt.d)();
          if (!tt) return;
          const pt = tt.fC.EY(tt.LJ);
          if (pt)
            for (const [ht, Lt] of this.entities) {
              if (!tt.fC.TRt(ht, "position")) continue;
              const Rt = tt.fC.EY(ht),
                bt = At().sqrDist(pt, Rt),
                Ut = this.playing.get(ht);
              if (Ut) {
                const tt = Lt.maxHearDist * mt;
                bt > tt * tt ? this.stopEntity(ht) : At().equals(Rt, Ut.lastPos) || (Ut.sound.setPosition([Rt[0], Rt[1] + et, Rt[2]]), At().copy(Ut.lastPos, Rt))
              } else bt <= Lt.maxHearDist * Lt.maxHearDist && this.startEntity(ht, Lt, Rt)
            }
        }
      }
  },
  40116: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt
    });
    var Lt = ht(11613),
      Rt = ht(8860),
      At = ht(40122);
    const bt = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      Ut = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Gt(tt, pt) {
      if (tt instanceof Rt.i) return {
        at: bt[pt],
        code: 0
      };
      const ht = (0, Lt.f)(tt),
        Gt = "number" === typeof ht ? ht : 0;
      return null !== (0, At.e)(Gt).name ? {
        at: "refused",
        code: Gt
      } : {
        at: Ut[pt],
        code: Gt
      }
    }
  },
  11613: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Gt,
      f: () => bt,
      i: () => kt,
      j: () => mt,
      m: () => Ot,
      q: () => Tt
    });
    var Lt = ht(864),
      Rt = ht(6550);

    function At(tt) {
      return bt(tt) === Lt.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function bt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }
    const Ut = new Set([Lt.c.failedConnectionArgs.code, Lt.c.failedConnectionArgs2.code, Lt.c.failedConnectionArgs4.code, Lt.c.failedConnectionArgs5.code]);

    function Gt(tt) {
      return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Ut.has(tt.code)
    }
    let et = 0;

    function kt() {
      return et++, 1 === et ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function mt(tt) {
      var pt;
      return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
    }

    function Tt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ot = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  43356: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt
    });
    var Lt = ht(417),
      Rt = ht(118),
      At = ht(22),
      bt = ht(1605),
      Ut = ht(1613),
      Gt = ht(1847),
      et = ht(40510);

    function kt(tt) {
      let {
        ct: pt,
        zt: ht
      } = tt;
      const kt = null !== pt && void 0 !== pt ? pt : (0, Ut.d)().gameNameWithVariation;
      (0, Lt.G)(kt) && ((0, et.m)(), (0, bt.U)((() => {
        console.log("Received matchmaking order from game server to game", pt), (0, At.k)("inGameReplay"), (0, Gt.navigatePreserveSearch)((0, Rt.e)(kt, null !== ht && void 0 !== ht ? ht : void 0))
      }), "video_start"))
    }
  },
  43353: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      d: () => Gt,
      e: () => et,
      f: () => mt
    });
    var Lt = ht(2391),
      Rt = ht(26),
      At = ht(1631),
      bt = ht(1472);
    const Ut = new Map;

    function Gt(tt, pt) {
      Rt.m.bm("newUiRequest", {
        id: tt,
        clientParameters: pt
      }, !0)
    }

    function et(tt) {
      Rt.m.bm("removeUiRequest", tt, !0);
      const pt = Ut.get(tt);
      pt && (pt.tearDownNotification(), Ut.delete(tt))
    }

    function kt() {
      Rt.m.bm("clearUiRequests");
      for (const tt of Ut.values()) tt.tearDownNotification();
      Ut.clear()
    }

    function mt(tt, pt, ht, Rt) {
      const Gt = "string" === typeof pt ? {
          translationKey: pt
        } : pt,
        et = At.NotificationProvider.showPromptPopup({
          title: Gt.translationKey,
          textOpts: {
            title: (0, bt.h)(Gt.params, Lt.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: ht,
          unlockPointerKey: "uiRequestPopup"
        });
      Ut.set(tt, et), et.getResult().then((pt => {
        Ut.delete(tt), "notificationTornDown" !== pt && Rt(pt)
      }))
    }
  },
  40122: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      e: () => et,
      i: () => Ut,
      m: () => At
    });
    var Lt = ht(864),
      Rt = ht(3120);

    function At(tt) {
      const pt = tt.endsWith(Lt.j);
      return {
        text: (pt ? tt.slice(0, -Lt.j.length) : tt) || null,
        dropsCache: pt
      }
    }
    const bt = "Either your internet isn't working or this is a bug.";

    function Ut(tt, pt) {
      const ht = et(tt);
      return null !== ht.name && "" === Lt.c[ht.name].text && null !== pt ? pt : ht.reason
    }
    const Gt = "You were removed from the game.";

    function et(tt) {
      var pt;
      let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const At = null !== (pt = Object.keys(Lt.c).find((pt => Lt.c[pt].code === tt))) && void 0 !== pt ? pt : null;
      if (null === At) return {
        code: tt,
        name: At,
        reason: null !== ht && void 0 !== ht ? ht : `${bt}\nCode: ${tt}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ut,
        canReconnect: et = !1
      } = Lt.c[At], kt = tt === Lt.c.outdatedVersion.code || tt === Lt.c.loadRecaptchaError.code;
      return {
        code: tt,
        name: At,
        reason: "" !== Ut ? Ut : null !== ht && void 0 !== ht ? ht : tt === Lt.c.gameOrPluginKick.code ? Gt : `Code: ${tt}`,
        canReconnect: et,
        automaticallyReconnect: (0, Rt.q)(tt),
        requiresRefresh: kt
      }
    }
  },
  43344: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Lt
    });
    class Lt {
      constructor() {
        this.members = new Map
      }
      apply(tt) {
        const pt = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Lt of tt.NA) {
          let tt = this.members.get(Lt.wA);
          if (tt || (tt = {
              name: null,
              settings: {}
            }, this.members.set(Lt.wA, tt), pt.added.push(Lt.wA)), null !== Lt.xA && (tt.name = Lt.xA), null !== Lt.HA || Lt.VA.length > 0) {
            const ht = null === Lt.HA ? {} : JSON.parse(Lt.HA);
            Object.assign(tt.settings, ht);
            for (const pt of Lt.VA) delete tt.settings[pt], ht[pt] = void 0;
            pt.settingChanges.push({
              playerId: Lt.wA,
              settings: ht
            })
          }
        }
        for (const Lt of tt.cA) {
          const tt = this.members.get(Lt);
          var ht;
          if (tt) this.members.delete(Lt), pt.removed.push({
            playerId: Lt,
            name: null !== (ht = tt.name) && void 0 !== ht ? ht : void 0
          })
        }
        return pt
      }
      has(tt) {
        return this.members.has(tt)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(tt) {
        var pt, ht;
        return null !== (pt = null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.name) && void 0 !== pt ? pt : void 0
      }
      getSettings(tt) {
        var pt;
        return null === (pt = this.members.get(tt)) || void 0 === pt ? void 0 : pt.settings
      }
      getSetting(tt, pt) {
        var ht;
        return null === (ht = this.members.get(tt)) || void 0 === ht ? void 0 : ht.settings[pt]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  43370: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      e: () => Rt
    });
    const Lt = ["description", "label"];

    function Rt(tt) {
      const pt = tt.type;
      return {
        type: pt,
        params: tt[pt]
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);