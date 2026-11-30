export const id = 183;
export const ids = [183];
export const modules = {
  41177: (ss, Qs, fs) => {
    function Ts(ss) {
      return !(!ss.lobbyLeaderboardInfo && !ss.lobbyManage)
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  41102: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(28),
      ws = fs(2169);

    function Ds(ss) {
      let {
        taskId: Qs,
        progress: fs
      } = ss;
      const Ts = ws.b.get("_tasks");
      null !== Ts && void 0 !== Ts && Ts[Qs] && ws.b.apply({
        _tasks: {
          ...Ts,
          [Qs]: {
            ...Ts[Qs],
            progress: fs
          }
        }
      })
    }
    Ts.k.subscribe("clientTaskProgress", (ss => {
      Ds(ss)
    }))
  },
  41044: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Df,
      f: () => Tf,
      g: () => wf
    });
    var Ts = fs(2421),
      ws = fs(155),
      Ds = fs(192),
      Ks = fs(649),
      ls = fs(34),
      Fs = fs(2438),
      vs = fs(2536),
      Us = fs(2512),
      Hs = fs(1303);
    const as = new WeakMap;
    class Bs {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {
          iHs: !0
        };
        this.callbacks = Qs, this.options = fs, this.Zws = void 0, this.sessionId = void 0, this.pG = [], this.VHs = !1, this.nO = !1, this.EHs = void 0, this.rG = 0, this.Nls = 0, this.zHs = (ss, Qs) => {
          if (this.nO) return;
          const fs = Number(ss);
          this.VHs ? this.YHs(fs, Qs) : this.pG.push({
            id: fs,
            payload: Qs
          })
        }, this.dispose = () => {
          this.nO || (this.nO = !0, as.delete(this), this.pG.length = 0, this.EHs())
        }, this.Zws = ss, this.sessionId = ss.sessionId, as.set(this, []), this.EHs = this.gHs()
      }
      bHs(ss) {
        this.EHs(), this.Zws = ss, this.sessionId = ss.sessionId, this.rG = 0, this.Nls = 0, this.EHs = this.gHs()
      }
      get hG() {
        return this.Nls
      }
      gHs() {
        const ss = this.Zws.uM("*", this.zHs);
        return this.options.iHs && this.Zws.wG(this.dispose), ss
      }
      YHs(ss, Qs) {
        try {
          (0, vs.qc)(ss) && (Qs = (0, vs.b)(ss, Us.SU.from(Qs)));
          const fs = as.get(this)[ss];
          if ("function" !== typeof fs) {
            if (this.callbacks.WHs) return void this.callbacks.WHs(ss, Qs);
            throw new Error(`No onMessage handler registered for message id ${ss}`)
          }
          fs(Qs)
        } catch (fs) {
          this.callbacks.XHs(`Error in onMessage ${ss} with payload ${JSON.stringify(Qs)}`, fs)
        } finally {
          this.rG++
        }
      }
      RHs() {
        for (const {
            id: ss,
            payload: Qs
          }
          of this.pG) {
          if (this.nO) break;
          this.YHs(ss, Qs)
        }
        this.pG.length = 0
      }
      bZ() {
        return this.nO
      }
      PHs() {
        if (this.VHs || this.nO) throw new Error("Trying to getOnMessageRegistrationHandler after registration finished");
        return {
          uM: (ss, Qs) => {
            if (this.VHs || this.nO) throw new Error("Trying to call onMessage after registration finished");
            this.uM(ss, Qs)
          },
          finishRegistration: () => {
            if (this.nO) throw new Error("Cannot finish message registration after disposal");
            this.VHs = !0, this.RHs()
          }
        }
      }
      uM(ss, Qs) {
        var fs, Ts;
        null === (fs = (Ts = this.callbacks).oHs) || void 0 === fs || fs.call(Ts);
        const ws = as.get(this);
        for (; ss > ws.length;) ws[ws.length] = null;
        ws[ss] = Qs
      }
      send(ss, Qs) {
        this.SHs(), (0, Hs.J)(Qs) ? this.Zws.fC(ss, Qs) : this.Zws.send(ss, Qs)
      }
      SHs() {
        var ss, Qs;
        (this.Nls++, 5 === Os++) && (null === (ss = (Qs = this.callbacks).oHs) || void 0 === ss || ss.call(Qs), Os = 0)
      }
      IM() {
        this.dispose(), this.Zws.IM()
      }
      leave() {
        this.dispose(), this.Zws.leave()
      }
    }
    let Os = 0;
    var As = fs(2447);
    class Ms extends Bs {
      constructor(ss) {
        super(ss, {
          oHs: () => {
            (0, ls.r)(!0) && (0, Ts.yG)()
          },
          XHs: (ss, Qs) => {
            var fs;
            null === (fs = (0, Fs.h)()) || void 0 === fs || fs.nA(ss, Qs)
          }
        }, {
          iHs: !1
        }), (0, As.h)(ss)
      }
      xG(ss, Qs) {
        return !!(0, As.n)((0, As.e)(), this.Zws, ss, Qs) && (this.SHs(), !0)
      }
      bHs(ss) {
        this.Qas(), super.bHs(ss), (0, As.h)(ss)
      }
      IM() {
        super.IM(), this.Qas()
      }
      Qas() {
        this.Zws.lN.lH.Aq = void 0
      }
    }
    var ys = fs(28),
      es = fs(2169),
      ns = fs(1921),
      Ns = fs(38562),
      cs = fs(41049),
      Gs = fs(40057),
      Cs = fs(39818),
      ks = fs(641),
      hs = fs(40416);

    function Zs(ss, Qs, fs) {
      const Ts = function(ss) {
          const Qs = new Int32Array(ss.length * hs.h);
          return ss.forEach(((ss, fs) => {
            const Ts = fs * hs.h;
            if (4 === ss.length) {
              const [fs, ws, Ds, Ks] = ss;
              Qs.set([fs, ws, Ds, fs, ws, Ds, Ks], Ts)
            } else {
              const [fs, ws, Ds, Ks, ls, Fs, vs] = ss;
              Qs.set([fs, Ds, ls, ws, Ks, Fs, vs], Ts)
            }
          })), Qs
        }(fs),
        ws = (Qs, fs, Ts, ws) => {
          ss.setBlockNoMulti(Qs, fs, Ts, ws, !0)
        };
      ss.client.gameRecorder.isCapturing() ? (0, hs.ub)(Ts, (0, hs.qb)(Ts), ws) : ss.Ca.tH.YL(Ts, {
        pR: ws,
        isHookId: Qs => ss.blockChangeHasHooks(Qs),
        watched: () => function(ss, Qs, fs) {
          const Ts = [],
            ws = (ss, Qs, fs) => {
              Ts.push(ss, Qs, fs)
            },
            Ds = new Set;
          for (let Ks = 0; Ks < fs.length; Ks += hs.h)
            for (let Qs = (0, ks.Y)(fs[Ks]); Qs <= (0, ks.Y)(fs[Ks + 3]); Qs++)
              for (let Ts = (0, ks.Y)(fs[Ks + 1]); Ts <= (0, ks.Y)(fs[Ks + 4]); Ts++)
                for (let ls = (0, ks.Y)(fs[Ks + 2]); ls <= (0, ks.Y)(fs[Ks + 5]); ls++) {
                  const fs = `${Qs}|${Ts}|${ls}`;
                  Ds.has(fs) || (Ds.add(fs), ss.blockDataOwner.forEachDataCell(Qs, Ts, ls, ws))
                }
          return Qs.forEachCell(ws), Int32Array.from(Ts)
        }(ss, Qs, Ts)
      }), ss.Ca.hfs()
    }

    function Ls(ss) {
      ss.Aws = new Set, ss.nws = new Set, ss.Mws = new Set, ss.Nws = new Set, ss.yws = [], ss.cws = [], ss.EW = new Set, ss.lK = [], ss.oW = []
    }
    class ds {
      constructor(ss) {
        this.Ca = ss
      }
      register(ss) {
        const Qs = this.Ca,
          fs = (0, Fs.e)();
        ss.uM(vs.Q, (ss => {
          Qs.tH.Aws.add(ss), Qs.tH.nws.delete(ss)
        })), ss.uM(vs.W, (ss => {
          Qs.tH.nws.add(ss), Qs.tH.Aws.delete(ss)
        })), ss.uM(vs.ee, (ss => {
          Qs.tH.nws.delete(ss), Qs.tH.Aws.delete(ss)
        })), ss.uM(vs.V, (ss => {
          Qs.tH.Mws.add(ss), Qs.tH.Nws.delete(ss)
        })), ss.uM(vs._, (ss => {
          Qs.tH.Nws.add(ss), Qs.tH.Mws.delete(ss)
        })), ss.uM(vs.ie, (ss => {
          Qs.tH.Nws.delete(ss), Qs.tH.Mws.delete(ss)
        })), ss.uM(vs.U, (ss => {
          (0, Hs.eb)(ss, Qs.tH.cws), (0, Hs.eb)(ss, Qs.tH.yws), Qs.tH.yws.push(ss)
        })), ss.uM(vs.Z, (ss => {
          (0, Hs.eb)(ss, Qs.tH.yws), (0, Hs.eb)(ss, Qs.tH.cws), Qs.tH.cws.push(ss)
        })), ss.uM(vs.ge, (ss => {
          (0, Hs.eb)(ss, Qs.tH.yws), (0, Hs.eb)(ss, Qs.tH.cws)
        })), ss.uM(vs.yf, (ss => {
          let {
            EQ: fs,
            zQ: Ts
          } = ss;
          Ts ? Qs.tH.EW.delete(fs) : Qs.tH.EW.add(fs)
        })), ss.uM(vs.vf, (ss => {
          let {
            lK: Ts,
            FK: ws
          } = ss;
          fs.updateWalkThroughRect(Qs.qm, Ts, ws)
        })), (0, Ts.onGameResetOnce)((() => {
          Ls(Qs.tH)
        })), ss.uM(vs.lc, (ss => {
          Gs.c.applyServerUpdate(ss)
        })), ss.uM(vs.fb, (ss => {
          fs.applyServerBlocks((() => {
            ! function(ss, Qs) {
              for (const {
                  nT: fs,
                  NT: Ts
                }
                of Qs) {
                const Qs = Cs.b[Ts];
                if (Qs) {
                  const {
                    compX: Ts,
                    compY: ws,
                    compZ: Ds,
                    mainMultiblock: Ks
                  } = Qs;
                  ss.xM(fs[0] - Ts, fs[1] - ws, fs[2] - Ds, Ks)
                }
              }
              for (const {
                  nT: fs,
                  NT: Ts,
                  cT: ws
                }
                of Qs) ss.setBlockNoMulti(fs[0], fs[1], fs[2], Ts, !0), ss.blockDataOwner.setBlockData(fs[0], fs[1], fs[2], null === ws ? void 0 : JSON.parse(ws)), ss.blockAdded(fs[0], fs[1], fs[2], Ts)
            }(fs, ss)
          })), ys.k.oU("changeBlockFail", ss), ys.k.oU("blockChangeRefused"), fs.client.triggerGameCallback("onChangeBlockFail", ss), ys.k.oU("EditBoard", {
            pos: null
          }), ys.k.oU("EditCodeBlock", {
            pos: null,
            canChangePos: null
          })
        }));
        const ws = ss => {
          fs.applyServerBlocks((() => {
            Zs(fs, Gs.c, ss)
          }))
        };
        ss.uM(vs.Fb, ws), ss.uM(vs.ac, ws), ss.uM(vs.qf, (ss => {
          let {
            pD: Qs,
            xD: Ts
          } = ss;
          if (fs.U_(Qs[0], Qs[1], Qs[2])) {
            const ss = (0, Fs.e)().pN(Qs[0], Qs[1], Qs[2]);
            (0, Fs.e)().updateMailboxContents(Qs[0], Qs[1], Qs[2], ss, Ts)
          }
        })), ss.uM(vs.Ae, (ss => {
          let {
            pos: Qs,
            data: Ts
          } = ss;
          fs.blockDataOwner.setBlockData(Qs[0], Qs[1], Qs[2], Ts), fs.blockAdded(Qs[0], Qs[1], Qs[2], fs.pN(Qs[0], Qs[1], Qs[2]))
        }))
      }
    }
    var ts = fs(39110),
      rs = fs(38455),
      us = fs(40086),
      Is = fs(39927),
      ps = fs(40102);
    class xs {
      constructor(ss, Qs) {
        this.Ca = ss, this.setUpQueuedEntity = Qs
      }
      register(ss) {
        const Qs = this.Ca,
          fs = (0, Fs.e)();
        ss.uM(vs.O, (ss => {
          let {
            GQ: Qs,
            jQ: fs
          } = ss;
          this.setUpQueuedEntity(Qs), Qs = (0, rs.c)(Qs), (0, Fs.e)().client.gameRecorder.recordBulletShot(Qs, fs), ys.k.oU(`bulletShot|${Qs}`, {
            bulletDirections: fs
          })
        })), ss.uM(vs.pc, (ss => {
          let {
            jT: Qs,
            CT: fs
          } = ss;
          ys.k.oU("damagedByOtherPlayer", {
            jT: Qs,
            direction: fs
          }, !0)
        })), ss.uM(vs.Ed, (ss => {
          ys.k.oU("playerKilled", ss, !0), (0, rs.g)(ss.killerEId) && !(0, rs.g)(ss.deadEId) && ys.k.oU("sessionReplayPlayerKill", {
            killstreak: ss.killstreak
          }), (0, Fs.e)().client.gameRecorder.recordPlayerKilled(ss.deadEId, ss.killerEId, ss.withItem, ss.killstreak)
        })), ss.uM(vs.Ob, (ss => {
          ys.k.oU("customKillfeed", ss, !0), (0, Fs.e)().client.gameRecorder.recordCustomKillfeed(ss.killer, ss.victim, ss.withItem)
        })), ss.uM(vs.Ld, (ss => {
          let {
            gQ: fs,
            bQ: Ts
          } = ss;
          this.setUpQueuedEntity(fs);
          const ws = Qs.YC.WTs(fs);
          null !== ws && void 0 !== ws && ws.isGun() && ws.reload(Date.now(), Ts)
        })), ss.uM(vs.ye, (ss => {
          let {
            bD: fs,
            Uw: Ts
          } = ss;
          const ws = Ts ? (0, ps.f)(Qs, Ts) : void 0;
          ys.k.oU("sendHitmarker", {
            bD: fs,
            screenPos: ws
          }, !0)
        })), ss.uM(vs.Qc, (ss => {
          let {
            Kw: Ts,
            lw: ws,
            Hw: Ds,
            aw: Ks,
            Bw: ls,
            Ow: Fs,
            Aw: vs
          } = ss;
          this.setUpQueuedEntity(Ts), Ts = (0, rs.c)(Ts);
          const Us = Qs.YC.mTs(Ts);
          if (Us && (Us.lastHurtTime = performance.now()), (0, us.playRigHurt)(Qs, Ts, Fs), ys.k.oU("lifeformHurt", {
              eId: Ts,
              Aw: vs
            }), ws) {
            const ss = (0, ps.f)(Qs, ws.Uw);
            ys.k.oU("yourAttackHit", {
              bD: Ks,
              screenPos: ss,
              hitSelf: Ts === Qs.qm
            })
          }
          Ts === Qs.qm && (fs.shakePlayerCamera(Ts, ls / 40, 200), ys.k.oU("closeShopOnDamaged", null), ys.k.oU("damagedByOtherPlayer", {
            jT: null,
            direction: Fs,
            Bw: ls
          }, !0));
          const Hs = Qs.YC.oN(Ts);
          if (Hs && (Ds || Ks)) {
            const ss = [Hs[0], Hs[1] + 1, Hs[2]];
            Ds && (0, Is.j)(Qs, Is.z, ss, 15), Ks && (0, Is.j)(Qs, Is.n, ss, 10)
          }
        })), ss.uM(vs.Nc, (ss => {
          let {
            Ls: fs,
            ds: Ts,
            rs: ws
          } = ss;
          (0, ts.d)(Qs).setHealthFrac((0, rs.c)(fs), ws), ys.k.oU("lifeformHealthChanged", {
            eId: (0, rs.c)(fs),
            ds: Ts,
            rs: ws
          })
        })), ss.uM(vs.K, (ss => {
          let {
            vK: fs,
            UK: Ts
          } = ss;
          (0, Fs.e)().playerAttacked(Qs.qm, fs, Ts)
        })), ss.uM(vs.mb, (() => {
          const ss = Qs.YC.WTs(Qs.qm);
          null !== ss && void 0 !== ss && ss.isChargeable() && ss.finishCharging(!1, Date.now())
        })), ss.uM(vs.Vb, (ss => {
          let {
            ss: Qs,
            Qs: fs,
            Ts: Ts,
            ws: ws,
            Ds: Ds,
            Ks: Ks
          } = ss;
          Qs = (0, rs.c)(Qs), (0, Fs.e)().client.updateEffect(Qs, fs, {
            displayName: Ts,
            icon: ws,
            duration: Ds,
            level: Ks
          })
        })), ss.uM(vs.Md, (ss => {
          let {
            ss: Qs,
            Qs: fs
          } = ss;
          Qs = (0, rs.c)(Qs), (0, Fs.e)().client.removeEffect(Qs, fs)
        })), ss.uM(vs.lf, (ss => {
          ys.k.oU("ttbEffectMultiplier", ss)
        }))
      }
    }
    var qs = fs(41069),
      ms = fs(39106),
      is = fs(3035),
      Vs = fs(40118),
      Es = fs(38428),
      zs = fs(38435),
      Ys = fs(39032),
      gs = fs(39139),
      bs = fs(40121),
      Ws = fs(41075);
    class Xs {
      constructor(ss, Qs) {
        this.Ca = ss, this.setUpQueuedEntity = Qs
      }
      register(ss) {
        const Qs = this.Ca,
          fs = (0, Fs.e)();
        ss.uM(vs._c, (ss => {
          let {
            eId: fs,
            settings: Ts
          } = ss;
          (0, gs.f)(fs);
          for (const Qs in Ts)(0, gs.e)(fs, Qs, Ts[Qs]);
          if ("canSee" in Ts && Qs.YC.qfs(fs, "hidingMeshManager")) {
            const ss = Qs.YC.getState(fs, "hidingMeshManager");
            ss.canSee = (0, bs.b)("canSee", Ts.canSee), ss._forceUpdate = !0
          }
        })), ss.uM(vs.E, (ss => {
          let {
            MD: fs,
            yD: Ts,
            animationScript: ws,
            eD: Ds,
            nD: Ks,
            ND: ls,
            cD: vs
          } = ss;
          fs = (0, rs.c)(fs);
          const Us = null === ws && null !== ls ? (0, qs.i)(ls, vs) : ws;
          (0, Fs.e)().client.gameRecorder.recordAnimateEntity(fs, Ts, Us, Ds, Ks), (0, ts.d)(Qs).animations.animateEntity(fs, Ts, ws, Ds, Ks, ls, vs), null !== ws || fs === Qs.qm && Ts === ms.d.Emote && (0, Fs.e)().client.cameraController.endTemporaryThirdPerson()
        })), ss.uM(vs.ue, (ss => {
          (0, Ws.e)(ss)
        })), ss.uM(vs.Bd, (ss => {
          for (const Qs of ss)(0, Vs.x)(Qs);
          ys.k.oU("playerCosmeticsUpdated", ss, !0)
        })), ss.uM(vs.J, (ss => {
          for (const fs of ss)(0, Ys.h)(Qs, fs)
        })), ss.uM(vs.bd, (ss => {
          (0, Is.l)(Qs, (0, Hs.x)(ss))
        })), ss.uM(vs.fd, (ss => {
          is.h[ss.PD] ? (0, Is.l)(Qs, {
            ...is.h[ss.PD],
            pos1: ss.pos1,
            pos2: ss.pos2
          }) : console.error(`Unknown preset id: ${ss.PD}`)
        })), ss.uM(vs.yd, (ss => {
          var Qs, fs;
          let {
            Es: Ts,
            zs: ws,
            Ys: Ds,
            gs: Ks
          } = ss, {
            Ws: ls,
            Xs: vs
          } = null !== Ks && void 0 !== Ks ? Ks : {};
          const {
            bs: Us
          } = null !== Ks && void 0 !== Ks ? Ks : {};
          ls = null !== (Qs = ls) && void 0 !== Qs ? Qs : void 0, vs = null !== (fs = vs) && void 0 !== fs ? fs : void 0, "string" === typeof Us && this.setUpQueuedEntity(Us), (0, Fs.e)().client.gameRecorder.recordPlaySound(Ts, ws, Ds, Ks), Es.d.play((0, zs.f)(Ts), ws, Us, ls, vs).rate(Ds)
        })), ss.uM(vs.sf, (ss => {
          for (const Qs in ss) {
            const Ts = ss[Qs];
            for (const ss in Ts) fs.client.meshCreator.handleParticleSystemUpdate(Qs, ss, Ts[ss])
          }
        }))
      }
    }
    var Rs = fs(39795),
      Ps = fs(39756);
    class os {
      constructor(ss) {
        this.Ca = ss
      }
      register(ss) {
        const Qs = this.Ca,
          fs = (0, Fs.e)();

        function Ts() {
          return Qs.YC.CTs(Qs.qm)
        }
        ss.uM(vs.Ac, (ss => {
          let {
            CQ: fs,
            kQ: Ts,
            hQ: ws,
            ZQ: Ds,
            LQ: Ks,
            dQ: ls,
            tQ: Fs,
            JQ: vs,
            rQ: Us
          } = ss;
          if (!Qs.YC.qfs(fs, "itemState")) return void(0, Rs.o)(Qs, fs, [Ks, ls, Fs], Ts, {
            amount: ws,
            attributes: JSON.parse(Ds),
            JQ: vs,
            size: Us
          });
          const Hs = Qs.YC.getState(fs, "itemState");
          Hs.amount = ws, Hs.JQ = vs, Hs.creationTime = Date.now(), (0, Ps.setServerPosition)(Qs.YC.getState(fs, "smoothToServerPos"), Ks, ls, Fs)
        })), ss.uM(vs.bb, (ss => {
          (0, ts.d)(Qs).setCantPickUp(ss, !0), Qs.YC.qfs(ss, "itemState") && (Qs.YC.getState(ss, "itemState").JQ = !0)
        })), ss.uM(vs.ce, (ss => {
          (0, ts.d)(Qs).setCantPickUp(ss, !1), Qs.YC.qfs(ss, "itemState") && (Qs.YC.getState(ss, "itemState").JQ = !1)
        })), ss.uM(vs.rd, (ss => {
          let {
            pickUpItems: Qs,
            pickUpAckSeq: fs
          } = ss;
          for (const {
              name: ws,
              amount: Ds,
              attributes: Ks
            }
            of Qs) Ts().pickUpItem({
            name: ws,
            amount: Ds,
            typeObj: Rs.C[ws],
            attributes: Ks
          });
          (0, Fs.e)().client.inventoryPrediction.serverChangeApplied(fs)
        })), ss.uM(vs.Pe, (ss => {
          let {
            index: fs,
            name: Ts,
            amount: ws,
            attributes: Ds,
            setSlotAckSeq: Ks
          } = ss;
          const ls = Qs.YC.kTs(Qs.qm);
          (fs < ls.playerInventory.numSlots || ls.vs || ls.inCreative) && ls.setItemSlot(fs, Ts, ws, Ds), (0, Fs.e)().client.inventoryPrediction.serverChangeApplied(Ks)
        })), ss.uM(vs.xc, (ss => {
          (0, Fs.e)().client.inventoryPrediction.acknowledge(ss)
        })), ss.uM(vs.D, (ss => {
          let {
            gT: Qs,
            bT: fs,
            WT: Ts,
            XT: ws
          } = ss;
          (0, Fs.e)().client.itemDropPrediction.onActionItemDrops(Qs, fs, Ts, ws)
        })), ss.uM(vs.Ab, (ss => {
          Ts().clearInventory(), (0, Fs.e)().client.inventoryPrediction.serverChangeApplied(ss)
        })), ss.uM(vs.Re, (ss => {
          ys.k.oU("setSelectedInventorySlotI", ss, !0)
        })), ss.uM(vs.sb, (ss => {
          let {
            ys: fs,
            es: Ts,
            Ns: ws,
            cs: Ds,
            Gs: Ks,
            Cs: ls,
            ks: vs,
            hs: Us
          } = ss;
          const Hs = Qs.YC.kTs(Qs.qm);
          if (ls) {
            const {
              Fs: ss,
              Ms: Qs
            } = Us;
            return (0, Fs.e)().client.inventoryPrediction.bQs(Qs, (() => {
              Hs.chestRefreshed(Ts, ws, Ds, vs, ss)
            })) && ys.k.oU("chestToggleFromServer", !1, !0), void ys.k.oU("chestRefreshedFromServer")
          }(fs || Hs.vs) && (fs ? (Hs.chestOpened(Ts, ws, Ds, Ks, vs), null !== Ks && (0, Fs.e)().client.ironChestPasskeyCache.onChestOpened(Ds, Ks)) : Hs.chestClosed(), ys.k.oU("chestToggleFromServer", fs, !0))
        })), ss.uM(vs.Rb, (ss => {
          let {
            craftingRecipeItemName: Ts,
            recipesForItem: ws
          } = ss;
          Ts ? fs.craftingManager.editRecipesForPlayer(Qs.qm, Ts, ws) : fs.craftingManager.resetAllPlayerRecipes(Qs.qm), ys.k.oU("craftingRecipesEdited", {
            itemName: Ts,
            recipesForItem: ws
          })
        })), ss.uM(vs.Ud, (ss => {
          let {
            wK: Qs,
            DK: fs,
            KK: ws
          } = ss;
          Ts().removeItemName(Qs, fs), (0, Fs.e)().client.inventoryPrediction.serverChangeApplied(ws)
        })), ss.uM(vs.Qd, (ss => {
          let {
            YQ: Ts
          } = ss;
          fs.craftingManager.removeRecipes(Qs.qm, Ts), ys.k.oU("craftingRecipesEdited", {
            itemName: Ts,
            recipesForItem: []
          })
        }))
      }
    }
    var Ss = fs(7623),
      sQ = fs(39624),
      QQ = fs(363),
      fQ = fs.n(QQ),
      TQ = fs(5577),
      wQ = fs(39700),
      DQ = fs(40272),
      KQ = fs(39616);
    class lQ {
      constructor(ss, Qs) {
        this.Ca = ss, this.setUpQueuedEntity = Qs
      }
      register(ss) {
        const Qs = this.Ca,
          fs = (0, Fs.e)();
        ss.uM(vs.hf, (ss => {
          let {
            qD: fs,
            mD: ws,
            iD: Ds,
            VD: Ks
          } = ss;
          const ls = [ws, Ds, Ks];
          Qs.YC.setPosition(Qs.qm, ls), (0, Ts.sendColyMessage)(vs.Vg, {
            Dl: fs,
            Kl: TQ.g
          }), ys.k.oU("localPlayerTeleported", {
            pos: ls,
            isCorrection: !1
          })
        })), ss.uM(vs.ld, (ss => {
          let {
            oD: Qs,
            SD: fs,
            sK: Ts,
            QK: ws
          } = ss;
          this.setUpQueuedEntity(Qs);
          const Ds = [fs, Ts, ws];
          ys.k.oU(`otherPlayerTeleported|${Qs}`, {
            pos: Ds
          })
        })), ss.uM(vs.Id, (ss => {
          let {
            kT: fs,
            hT: ws,
            ZT: Ds,
            dT: Ks,
            tT: ls,
            JT: Fs,
            rT: Us,
            IT: Hs,
            uT: as,
            qT: Bs
          } = ss;
          const Os = [ws, Ds, Ks];
          Qs.YC.setPosition(Qs.qm, Os);
          const As = Qs.YC.fTs(Qs.qm),
            Ms = Qs.YC.yX(Qs.qm);
          fQ().set(Ms.FW, 0, 0, 0), fQ().set(Ms.UW, 0, 0, 0), fQ().set(Ms.vM, ls, Fs, Us), Ms.OW(), As._flying = null !== Bs, Bs ? (As.flyAccel.mT = Bs.mT, As.flyAccel.iT = Bs.iT) : As.flyAccel.reset(), Hs && As.movementType === Ss.o.GLIDING && (As.pT = Hs.pT, fQ().copy(As.xT, Hs.xT)), (0, Ts.sendColyMessage)(vs.Vg, {
            Dl: fs,
            Kl: TQ.g
          }), ys.k.oU("localPlayerTeleported", {
            pos: Os,
            isCorrection: !0
          })
        })), ss.uM(vs.Ue, (ss => {
          let {
            vehicleEId: Qs,
            overrides: fs
          } = ss;
          (0, Fs.e)().applyRiddenVehicleSettingOverrides(Qs, fs)
        })), ss.uM(vs.tf, (ss => {
          let {
            Tw: fs,
            ww: Ts,
            Dw: ws
          } = ss;
          const Ds = Qs.YC.fTs(Qs.qm).physicsState.type === Ss.s.SLEEPING && fs === Ss.s.DEFAULT;
          (0, Fs.e)().updatePositionAndPhysics(Qs.qm, {
            type: fs,
            tier: Ts
          }, !0, ws), Ds && (0, Fs.e)().updateHeldVehicleStatus()
        })), ss.uM(vs.ib, (ss => {
          let {
            BK: fs,
            AK: Ts
          } = ss;
          Qs.YC.GTs(Qs.qm).setPose(fs, Ts)
        })), ss.uM(vs.Be, (ss => {
          const {
            TH: fs,
            Tws: Ts
          } = (0, sQ.e)([ss[0], ss[1], ss[2]]);
          KQ.c.setLookDirection(Qs, fs, Ts), (0, wQ.w)(fs, Ts);
          const ws = Qs.YC.GTs(Qs.qm);
          ws && (ws.heading = fs)
        })), ss.uM(vs.Fe, (ss => {
          fs.client.cameraController.setCameraZoom(ss)
        })), ss.uM(vs.Ye, (ss => {
          let {
            HK: Ts,
            aK: ws
          } = ss;
          fs.shakePlayerCamera(Qs.qm, Ts, ws)
        })), ss.uM(vs.Fc, (ss => {
          Qs.YC.GTs(Qs.qm).jumpMultiplier.setMultiplierType("jumpEffectAmount", ss)
        })), (0, Ts.onGameResetOnce)((() => {
          Qs.YC.GTs(Qs.qm).jumpMultiplier.setMultiplierType("jumpEffectAmount", 1)
        })), ss.uM(vs.H, (ss => {
          Qs.YC.yX(Qs.qm).applyImpulse(ss)
        })), ss.uM(vs.We, (ss => {
          const fs = Qs.YC.yX(Qs.qm);
          fQ().set(fs.FW, 0, 0, 0), fQ().set(fs.UW, 0, 0, 0), fQ().copy(fs.vM, ss), fs.OW()
        })), (0, Ts.onGameResetOnce)((() => {
          (0, DQ.setFloatingYValue)(Qs.YC.getState(Qs.qm, "physics"), Qs.YC.E_(Qs.qm), null)
        })), ss.uM(vs.Zb, (ss => {
          let {
            Rs: fs,
            Ps: Ts,
            os: ws
          } = ss;
          const Ds = (0, rs.c)(fs);
          if (Ds === Qs.qm) {
            const ss = Qs.YC.E_(Qs.qm).position;
            ws ??= Math.floor(ss[1]) - 1, (0, DQ.setFloatingYValue)(Qs.YC.getState(Qs.qm, "physics"), Qs.YC.E_(Qs.qm), Ts ? ws : null)
          }(0, ts.d)(Qs).setFloating(Ds, Ts, ws);
          const Ks = Qs.YC.getState(Ds, "floating");
          Ks && (Ks.isFloating = Ts, Ks.os = Ts ? ws : null)
        }))
      }
    }

    function FQ(ss, Qs, fs, Ts, ws) {
      let Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      if (!ss.YC.jTs(ss.qm)) return console.log("Got resync inven but don't have inven component"), void Qs.acknowledge(Ts);
      Ds && console.error("Had to sync inven"), Qs.bQs(Ts, ws) && fs.oU("chestToggleFromServer", !1, !0), fs.oU("syncedInvenFromServer")
    }
    var vQ = fs(41085),
      UQ = fs(10333),
      HQ = fs(41087),
      aQ = fs(2178);
    var BQ = fs(5555);

    function OQ(ss) {
      const Qs = ss.tH;
      let fs = 0,
        ws = -1,
        Ks = -1 / 0,
        ls = null,
        Fs = !0;
      const Us = () => {
        if (++fs % 10 !== 0) return;
        const Us = (0, Ts.getLastReceivedPacketId)();
        if (Us <= ws) return;
        const [Hs, as, Bs] = ss.YC.oN(ss.qm), Os = ! function(ss) {
          var Qs;
          let fs = null === (Qs = ss.YC.Kws(ss.qm)) || void 0 === Qs ? void 0 : Qs.aO;
          if (void 0 === fs) return !1;
          const Ts = new Set;
          for (; void 0 !== fs && !Ts.has(fs);) {
            var ws;
            Ts.add(fs);
            const Qs = ss.YC.getState(fs, "smoothToServerPos"),
              Ds = Array.isArray(Qs) ? null : null === Qs || void 0 === Qs ? void 0 : Qs.serverPosition;
            if (Ds) {
              const Qs = ss.YC.oN(fs);
              if (Math.abs(Qs[0] - Ds[0]) > 10 || Math.abs(Qs[1] - Ds[1]) > 10 || Math.abs(Qs[2] - Ds[2]) > 10) return !0
            }
            fs = null === (ws = ss.YC.Kws(fs)) || void 0 === ws ? void 0 : ws.aO
          }
          return !1
        }(ss) && function(ss, Qs, fs, Ts) {
          const ws = Ds.i.BH;
          for (let Ds = 0; Ds < ss.length; Ds++) {
            const Ks = ss[Ds];
            if (!(0, BQ.l)(Qs, fs, Ts, Ks[0] * ws, Ks[1] * ws, Ks[2] * ws)) return !1
          }
          return !0
        }(Qs.XA.wH, Hs, as, Bs), As = null === ls || Math.abs(Hs - ls[0]) > 8 || Math.abs(as - ls[1]) > 8 || Math.abs(Bs - ls[2]) > 8, Ms = !Fs || As || performance.now() - Ks >= 1e4;
        Fs = Os, Os && Ms && (ws = Us, Ks = performance.now(), ls = [Hs, as, Bs], (0, Ts.sendColyMessage)(vs.vg, {
          tF: Us
        }))
      };
      return ss.on("kH", Us), () => {
        ss.off("kH", Us)
      }
    }
    var AQ = fs(41095),
      MQ = fs(1672),
      yQ = fs(4028),
      eQ = fs(2010),
      nQ = fs(4183),
      NQ = fs(5905);
    class cQ {
      constructor(ss, Qs, fs) {
        this.Ca = ss, this.gameNameWithVariation = Qs, this.connectionResume = fs, this.stopChunkReports = () => {}, this.replayResume = null
      }
      clearUiRequestsAndQTEs() {
        NQ.b.reset(), (0, vQ.b)()
      }
      startChunkReports() {
        const ss = function(ss) {
            let Qs = null,
              fs = -1 / 0,
              ws = null;
            const Ds = () => {
                ws = null;
                const Ds = Math.ceil(ss.Qp[0]),
                  Ks = Math.ceil(ss.Qp[1]);
                Qs && Qs[0] === Ds && Qs[1] === Ks || (Qs = [Ds, Ks], fs = performance.now(), (0, Ts.sendColyMessage)(vs.rg, {
                  Fl: Ds,
                  vl: Ks
                }))
              },
              Ks = () => {
                null === ws && (ws = setTimeout(Ds, Math.max(0, fs + 250 - performance.now())))
              };
            return Ds(), ss.on("addRemoveDistanceChanged", Ks), () => {
              ss.off("addRemoveDistanceChanged", Ks), null !== ws && (clearTimeout(ws), ws = null)
            }
          }(this.Ca.tH),
          Qs = OQ(this.Ca);
        this.stopChunkReports = () => {
          ss(), Qs()
        }
      }
      restartChunkStreaming() {
        (0, wQ.m)(this.Ca, (0, Fs.e)().recentChunkEdits.chunksEditedSince(this.connectionResume.getDroppedAt() - AQ.b)), this.startChunkReports()
      }
      register(ss) {
        const Qs = this.Ca,
          fs = (0, Fs.e)();
        ss.uM(vs.Wc, (ss => {
          es.b.applyNewClientOptions(ss)
        })), ss.uM(vs.vd, (ss => {
          yQ.d.onReceiveColyseusPing(ss)
        })), ss.uM(vs.He, (ss => {
          let {
            key: Qs,
            value: fs
          } = ss;
          (0, ns.setCookie)(this.gameNameWithVariation, Qs, fs)
        })), ss.uM(vs.Oe, (ss => {
          ys.k.oU("setDiscordReportKey", ss)
        })), (0, Ts.onGameResetOnce)((() => {
          this.stopChunkReports()
        })), ss.uM(vs.rc, (ws => {
          const {
            Rw: Ds,
            Pw: Ks
          } = ws;
          if ((0, Ts.setAdjustment)(Ks), this.connectionResume.onInitialInfo(ws.ow, ws.Sw), Ts.offlineInputReplay.JG(ws.sD), this.connectionResume.isResuming()) {
            console.log("Resumed the connection as eId", Ds);
            try {
              null === ws.QD && (0, Fs.e)().client.inventoryPrediction.dropPending(), this.stopChunkReports(), Ls(Qs.tH), es.b.apply({
                shopInfo: null,
                _shopVersion: aQ.e
              });
              const fs = Qs.YC.kTs(Qs.qm);
              fs.vs && (fs.chestClosed(), ys.k.oU("chestToggleFromServer", !1, !0)), this.clearUiRequestsAndQTEs(), ys.k.oU("initInfoReceived", ss)
            } finally {
              const ss = null === ws.QD ? null : {
                sync: null,
                endSeq: null
              };
              this.replayResume = ss, this.connectionResume.onResumeInitialInfo(ws.QD, (() => {
                ss.endSeq = (0, Fs.e)().client.inventoryPrediction.lastActionSeq
              })), null === ss && this.restartChunkStreaming()
            }
          } else console.log("Local client is eId", Ds), ys.k.oU("sessionReplayJoinTicket", ws.DD), eQ.c.markAdmitted(), (0, wQ.p)(Qs), ys.k.oU("loadingScreenState", "loadingPage:loadingWorld"), Qs.Jm = Ds, Qs.YC.qfs(Qs.qm, Qs.YC.names.entityName) && Qs.YC.rV(Qs.qm, Qs.YC.names.entityName), (0, Fs.e)().setEntityName(Qs.Jm, (0, Fs.e)().getRawEntityName(Qs.qm)), Qs.pM[Qs.Jm] = {}, Qs.YC.JV(Qs.qm, Qs.YC.names.entityName), ys.k.oU("initInfoReceived", ss), this.startChunkReports(), fs.client.onServerConnectionFinalised()
        })), ss.uM(vs.se, (() => {
          this.connectionResume.isResuming() ? this.connectionResume.onResumed((() => {
            const ss = this.replayResume;
            if (this.replayResume = null, !ss) return;
            this.restartChunkStreaming();
            const {
              inventoryPrediction: fs
            } = (0, Fs.e)().client, {
              sync: ws
            } = ss, Ds = new Set(Ts.offlineInputReplay.takeDroppedActions());
            if (ws) {
              var Ks;
              const Ts = null !== (Ks = ss.endSeq) && void 0 !== Ks ? Ks : fs.lastActionSeq;
              fs.forget((ss => ss > ws.Ms && ss <= Ts || Ds.has(ss))), FQ(Qs, fs, ys.k, ws.Ms, ws.load)
            } else fs.dropPending(), fs.askForSnapshot()
          })) : console.warn("ResumeComplete arrived without a resume")
        })), ss.uM(vs.ef, (ss => {
          let {
            ls: fs,
            Os: Ts,
            Ms: ws
          } = ss;
          const {
            inventoryPrediction: Ds
          } = (0, Fs.e)().client, Ks = () => {
            Qs.YC.kTs(Qs.qm).loadFromString(fs)
          };
          this.replayResume && (this.replayResume.sync = {
            Ms: ws,
            load: Ks
          }), FQ(Qs, Ds, ys.k, ws, Ks, Ts)
        })), ss.uM(vs.Kd, (ss => {
          let {
            type: Qs,
            location1: fs,
            location2: Ts,
            location3: ws,
            score: Ds
          } = ss;
          (0, nQ.logProgressionEvent)({
            type: Qs,
            location1: fs,
            location2: Ts,
            location3: ws,
            score: Ds
          })
        })), ss.uM(vs.pe, (ss => {
          let {
            type: Qs,
            resourceType: fs,
            amount: Ts,
            category: ws,
            itemName: Ds
          } = ss;
          (0, nQ.logResourceEvent)({
            type: Qs,
            resourceType: fs,
            amount: Ts,
            category: ws,
            itemName: Ds
          })
        })), ss.uM(vs.Kc, (ss => {
          let {
            leaveEventType: Qs,
            category: fs,
            subCategory: Ts,
            value: ws
          } = ss;
          (0, nQ.updateLeaveValue)({
            leaveEventType: Qs,
            category: fs,
            subCategory: Ts,
            value: ws
          })
        })), ss.uM(vs.Kb, (ss => {
          let {
            cat1: Qs,
            cat2: fs,
            cat3: Ts,
            value: ws
          } = ss;
          (0, nQ.logCustomAnalyticsEvent)({
            cat1: Qs,
            cat2: fs,
            cat3: Ts,
            value: ws
          })
        })), ss.uM(vs.Gc, (ss => {
          (0, Fs.e)().client.leaveGameUnwanted({
            reason: (0, UQ.d)(ss),
            requiresRefresh: !1,
            canReconnect: !1,
            automaticallyReconnect: !1
          }), (0, MQ.navigatePreserveSearch)("/")
        })), ss.uM(vs.ze, (ss => {
          ys.k.oU("serverUpdating", Date.now() + ss, !0)
        })), ss.uM(vs.Uc, HQ.e), ss.uM(vs.Rc, (ss => {
          console.error(`[logErrorToConsole]: ${ss}`)
        }))
      }
    }
    var GQ = fs(41102),
      jQ = fs(41114),
      CQ = fs(1132),
      kQ = fs(41108),
      hQ = fs(3508),
      ZQ = fs(5178);
    class LQ {
      constructor(ss, Qs) {
        this.Ca = ss, this.clientApi = Qs
      }
      register(ss) {
        const Qs = this.Ca,
          fs = (0, Fs.e)();
        ss.uM(vs.pb, (ss => {
          let {
            chatMsgId: Qs,
            worldCodeLineId: fs,
            content: Ts,
            chatterEId: ws,
            chatterObjectsToReplay: Ds
          } = ss;
          ys.k.oU("chat", {
            serverChatMsgId: Qs,
            worldCodeLineId: fs,
            content: Ts,
            chatterEId: ws,
            chatterObjectsToReplay: Ds
          }, !0)
        })), ss.uM(vs.nb, (ss => {
          let {
            chatMsgId: Qs
          } = ss;
          ys.k.oU("chatRemoved", Qs, !0)
        })), ss.uM(vs.if, (ss => {
          ys.k.oU("TopRightHelper", ss, !0)
        })), ss.uM(vs.ff, (ss => {
          (0, GQ.d)(ss)
        })), ss.uM(vs.Hc, (ss => {
          let {
            category: Qs,
            timeframe: fs,
            data: Ts
          } = ss;
          ys.k.oU("leaderboardResponse", {
            category: Qs,
            timeframe: fs,
            data: Ts
          })
        })), ss.uM(vs.af, (() => {
          ys.k.oU("showShopTutorial", null, !0)
        })), ss.uM(vs.Jd, (ss => {
          ys.k.oU("progressBarUpdate", ss, !0)
        })), ss.uM(vs.uc, (ss => {
          ys.k.oU("middleScreenBarInitiate", {
            duration: ss.WD,
            XD: ss.XD,
            horizBarRemOffset: ss.RD
          }, !0)
        })), ss.uM(vs.Yd, (() => {
          ys.k.oU("middleScreenBarRemove", !0)
        })), ss.uM(vs.Ke, (ss => {
          let {
            id: Qs,
            position: fs,
            style: Ts,
            xQ: ws,
            mQ: Ds
          } = ss;
          ys.k.oU("setDirectionArrow", {
            id: Qs,
            position: fs,
            style: Ts,
            text: (0, vs.u)(ws),
            mQ: Ds
          }, !0)
        })), ss.uM(vs.wb, (ss => {
          let {
            id: Qs
          } = ss;
          ys.k.oU("clearDirectionArrow", {
            id: Qs
          }, !0)
        })), ss.uM(vs.Hb, (ss => {
          (0, ZQ.onCosmeticPackGranted)(ss)
        })), ss.uM(vs.gd, (ss => {
          let {
            id: Qs,
            zf: fs
          } = ss;
          const {
            type: ws,
            params: Ds
          } = (0, jQ.d)(fs), Ks = {
            ...Ds
          };
          for (const Ts of jQ.b) Ts in Ks && Ks[Ts] && (Ks[Ts] = (0, vs.u)(Ks[Ts]));
          NQ.b.queueQTE(Qs, ws, Ks).getResult().then((ss => {
            "boolean" === typeof ss && (0, Ts.sendColyMessage)(vs.Di, {
              qteId: Qs,
              qteResponse: ss
            })
          }))
        })), ss.uM(vs.Zd, (ss => {
          NQ.b.cancelQTE(ss)
        })), (0, Ts.onGameResetOnce)((() => {
          NQ.b.reset()
        })), ss.uM(vs.jd, (ss => {
          let {
            id: Qs,
            clientParameters: fs
          } = ss;
          (0, vQ.f)(Qs, fs)
        })), ss.uM(vs.ae, (ss => {
          (0, vQ.j)(ss)
        })), ss.uM(vs.mf, (ss => {
          let {
            text: Qs,
            id: fs,
            destructive: ws
          } = ss;
          (0, vQ.n)(fs, Qs, ws, (ss => {
            (0, Ts.sendColyMessage)(vs.ak, {
              GF: fs,
              jF: ss,
              CF: 5
            })
          }))
        })), ss.uM(vs.pd, (ss => {
          let {
            info: Qs
          } = ss;
          ys.k.oU("overShopInfo", Qs, !0)
        })), ss.uM(vs.hc, (ss => {
          let {
            fK: fs,
            TK: Ts
          } = ss;
          this.clientApi.openShop(Qs.qm, fs, Ts)
        })), ss.uM(vs.ec, (ss => {
          let {
            Is: Qs,
            qs: fs,
            Vs: Ts
          } = ss;
          ys.k.oU("flyingMiddleMessage", {
            content: (0, vs.u)(Qs),
            qs: fs,
            Vs: Ts
          }, !0)
        })), ss.uM(vs.Af, (ss => {
          const Qs = ss === CQ.f ? null : {
            message: `Currently loaded as variation: ${ss}`,
            type: "Warning"
          };
          ys.k.oU("showPermanentBottomMessage", Qs, !0)
        })), ss.uM(vs.jc, (ss => {
          let {
            messageType: Qs,
            data: Ts
          } = ss;
          (0, kQ.g)(Qs) ? (0, kQ.e)(Qs, Ts) : ("freeCamPerms" === Qs && fs.client.freeCameraController.setPerms(Ts.key, Ts.value), fs.client.triggerGameCallback("onReceivedMessageFromServer", Qs, Ts))
        })), ss.uM(vs.Cb, hQ.l)
      }
    }
    class dQ {
      constructor(ss, Qs, fs, Ts) {
        this.gameNameWithVariation = ss, this.Ca = fs, this.connectionResume = Ts, this.stateReplicationHandler = void 0, this.stateReplicationHandler = new cs.d(Qs, this.Ca)
      }
      setupStateReplicationHandlers() {
        this.stateReplicationHandler.setup(), (0, Ts.onGameResetOnce)((() => {
          this.stateReplicationHandler.dispose()
        }))
      }
      bHs(ss) {
        this.stateReplicationHandler.dispose(), this.stateReplicationHandler = new cs.d(ss, this.Ca), this.stateReplicationHandler.setup()
      }
      setupOnMessageListeners(ss, Qs) {
        const fs = this.Ca,
          Ts = ss => {
            this.stateReplicationHandler.setUpIfQueued(ss)
          };
        new cQ(fs, this.gameNameWithVariation, this.connectionResume).register(ss), new ds(fs).register(ss), new os(fs).register(ss), new xs(fs, Ts).register(ss), new Xs(fs, Ts).register(ss), new LQ(fs, Qs).register(ss), new lQ(fs, Ts).register(ss)
      }
    }
    window.addEventListener("beforeunload", (() => {}));
    var tQ = fs(41116),
      JQ = fs(41118),
      rQ = fs(701),
      uQ = fs(1949);
    class IQ {
      constructor(ss, Qs, fs, Ts) {
        this.msgHandler = fs, this.listener = Ts, this.session = void 0, this.attachedRoom = null, this.detachRoomListeners = null, this.suspended = !1, this.droppedAt = 0, this.session = new tQ.c({
          reconnect: ss,
          isLive: () => Ts.isLive(),
          onReconnected: ss => {
            this.resumeOnRoom(ss)
          },
          onGaveUp: (ss, Qs) => {
            Ts.onGaveUp(ss, Qs)
          },
          freeze: Qs,
          releaseSeat: Qs => {
            ss(Qs).then((ss => {
              ss.leave(!0)
            }), (ss => {
              console.warn("Couldn't release the held seat of a game left while reconnecting", ss)
            }))
          }
        })
      }
      onInitialInfo(ss, Qs) {
        this.session.onInitialInfo(ss, Qs)
      }
      isResuming() {
        return this.session.isResuming()
      }
      getDroppedAt() {
        return this.droppedAt
      }
      onResumeInitialInfo(ss, Qs) {
        if (this.session.onResuming(), null === ss) {
          try {
            (0, Fs.e)().client.itemDropPrediction.reset()
          } catch (fs) {
            console.error("Error dropping the item drop predictions on resuming", fs)
          }
          return Ts.offlineInputReplay.discard(), void this.setSuspended(!1)
        }(0, Fs.e)().client.itemDropPrediction.onResumeReplayOffered(), Ts.offlineInputReplay.replayFrom(ss.TD, Qs)
      }
      onResumed(ss) {
        this.setSuspended(!1), (0, Ts.resendBeacons)();
        try {
          ss()
        } catch (Qs) {
          console.error("Error completing the resume", Qs)
        } finally {
          this.session.onResumed()
        }
      }
      attachRoom(ss) {
        const Qs = (0, rQ.onVisitSessionGameServerConnected)((() => ss.connection.isOpen));
        ss.wG(Qs);
        const fs = new JQ.b((() => {
          this.session.canHoldSeat() && this.listener.isLive() && (console.warn("The game server went silent, reconnecting"), this.onConnectionDropped(ss, "silent"), ss.leave(!1))
        }));
        ss.onStateChange((() => {
          fs.heard()
        }));
        const Ts = Qs => {
          Qs.persisted || ss.leave(!0)
        };
        window.addEventListener("pagehide", Ts), ss.wG(((Qs, fs) => {
          if (ss === this.attachedRoom && this.listener.isLive()) return (0, Ds.l)(Qs) && this.session.canHoldSeat() ? (console.warn(`Connection to the game server dropped with code ${Qs}, reconnecting`), this.listener.onDropped(Qs, fs), void this.onConnectionDropped(ss, String(Qs))) : void this.listener.onRoomLeft(Qs, fs)
        })), this.attachedRoom = ss, this.detachRoomListeners = () => {
          Qs(), fs.dispose(), window.removeEventListener("pagehide", Ts)
        }
      }
      dispose() {
        this.detachRoom(), this.session.leave(), this.setSuspended(!1)
      }
      setSuspended(ss) {
        ss !== this.suspended && (this.suspended = ss, (0, Ts.setConnectionSuspended)(ss), (0, Fs.e)().client.itemDropPrediction.setSuspended(ss))
      }
      detachRoom() {
        var ss;
        null === (ss = this.detachRoomListeners) || void 0 === ss || ss.call(this), this.detachRoomListeners = null, this.attachedRoom = null
      }
      onConnectionDropped(ss, Qs) {
        (0, uQ.reportClientError)("disconnect", "Left room", Qs), this.isResuming() || (this.droppedAt = Date.now()), this.detachRoom(), Ts.offlineInputReplay.onConnectionLost(), this.setSuspended(!0), this.session.onConnectionLost(ss.reconnectionToken)
      }
      resumeOnRoom(ss) {
        if (!this.listener.isLive()) return console.warn("Left the game while reconnecting, leaving the resumed room"), ss.leave(!0), void this.dispose();
        console.log("Reconnected to the game server, waiting for the game to resume"), (0, Ws.r)(), Ts.offlineInputReplay.onConnectionReplaced(), this.msgHandler.bHs(ss), this.listener.onReconnected(ss), this.attachRoom(ss)
      }
    }
    var pQ = fs(2526),
      xQ = fs(2528),
      qQ = fs(1461),
      mQ = fs(1380),
      iQ = fs(5785),
      VQ = fs(4600),
      EQ = fs(1384),
      zQ = fs(39725),
      YQ = fs(41125),
      gQ = fs(10348),
      bQ = fs(41133),
      WQ = fs(1284),
      XQ = fs(38223),
      RQ = fs(38279),
      PQ = fs(1896),
      oQ = fs(4037),
      SQ = fs(1467),
      sf = fs(1653);

    function Qf(ss) {
      var Qs, fs;
      if ("object" !== typeof ss || null === ss) return {
        errType: typeof ss
      };
      const Ts = ss;
      return {
        errType: null !== (Qs = null === (fs = ss.constructor) || void 0 === fs ? void 0 : fs.name) && void 0 !== Qs ? Qs : "",
        errName: "string" === typeof Ts.name ? Ts.name : "",
        eventType: "string" === typeof Ts.type ? Ts.type : "",
        errStack: "string" === typeof Ts.stack ? Ts.stack.split("\n").slice(1).join(" | ") : ""
      }
    }

    function ff(ss) {
      if ("undefined" !== typeof ProgressEvent && ss instanceof ProgressEvent) return !0;
      if (!(ss instanceof Error)) return !1;
      const Qs = ss.code;
      return "ServerError" === ss.name && void 0 === Qs || "AbortError" === ss.name || "seat reservation expired." === ss.message || "early_leave" === ss.message
    }(0, As.r)((ss => {
      (0, uQ.reportClientError)("wasm_net", ss)
    }));
    let Tf = !0;

    function wf() {
      Tf = !1
    }
    class Df {
      constructor(ss) {
        this.gameNameWithVariation = void 0, this.lobbyName = void 0, this.colyClient = void 0, this.userContext = void 0, this.joinedAt = null, this.joinAdHold = !1, this.checkSendPath = () => {}, this.Ca = void 0, this.connectionResume = void 0, this.incomingMsgInitialisor = void 0, this.gameNameWithVariation = ss.gameNameWithVariation, this.lobbyName = ss.lobbyName, this.colyClient = ss.colyClient, this.userContext = ss.userContext
      }
      async connectToServer(ss, Qs, fs) {
        es.b.reset(), ss.pM = {
          [ss.qm]: {}
        }, ss.Jm = void 0, (0, Ws.r)(), (0, Fs.e)().removeAllEntityNames(), (0, Fs.e)().setEntityName(ss.qm, this.userContext.getPlayerName()), (0, qQ.m)({
          lobbyName: this.lobbyName
        }), console.log("Waiting for clientConnection passed promise to resolve"), this.joinAdHold = (0, PQ.i)(), console.log("joining server with game", this.gameNameWithVariation, "lobbyName", this.lobbyName);
        const Ks = performance.now();
        fs.aborted || (0, mQ.G)("wasm_core_ready", Ks);
        const ls = (0, bQ.d)(this.userContext, (() => {
          const {
            roomName: Ts,
            joinOptions: ws
          } = (0, Ns.g)(this.userContext, this.gameNameWithVariation, this.lobbyName, Qs, (ss => VQ.d.isUsingCustomGameTexturePack(ss)));
          return ws.joinAdHold = this.joinAdHold, ws.renderBackend = (0, oQ.b)(ss.jH), (0, SQ.o)((() => (0, oQ.b)(ss.jH))), (0, YQ.g)((() => this.colyClient.joinOrCreateUntil(fs, Ts, ws)), fs)
        }));
        return ys.k.oU("loadingScreenState", "loadingPage:joiningLobby"), await ls.then((Qs => {
          if (this.joinedAt = performance.now(), (0, mQ.G)("wasm_joined", this.joinedAt), this.Ca = ss, this.joinAdHold) {
            const ss = (0, PQ.t)((() => {
              Qs.send(ws.f), (0, mQ.C)(), eQ.c.markJoinAdEnded()
            }));
            Qs.wG(ss), (0, Ts.onGameResetOnce)(ss)
          }
          const fs = new Ms(Qs);
          this.connectionResume = new IQ((ss => this.colyClient.reconnect(ss)), (Qs => {
            ss.xI(Qs)
          }), fs, {
            isLive: () => (0, Fs.e)().client.getMsgHandler() === fs,
            onDropped: (ss, Qs) => {
              (0, xQ.k)(ss) || this.logUnrecognisedConnectionLoss(ss, void 0, {
                site: "drop",
                closeReason: null !== Qs && void 0 !== Qs ? Qs : "",
                sinceJoined: this.sinceJoined()
              })
            },
            onRoomLeft: (ss, Qs) => {
              this.onRoomLeft(ss, Qs)
            },
            onReconnected: ss => {
              this.incomingMsgInitialisor.bHs(ss), this.checkSendPath = (0, zQ.i)(fs, ss, As.t)
            },
            onGaveUp: (ss, Qs) => {
              this.onResumeGaveUp(ss, Qs)
            }
          }), this.connectionResume.attachRoom(Qs), (0, Ts.onGameResetOnce)((() => {
            this.connectionResume.dispose()
          }));
          const Ds = fs.send,
            Ks = fs.uM,
            ls = fs.Zws.send,
            vs = fs.Zws.uM,
            Us = fs.YHs;
          this.checkSendPath = (0, zQ.i)(fs, Qs, As.t);
          const Hs = setInterval((() => {
            Ds === fs.send && Ks === fs.uM && ls === fs.Zws.send && vs === fs.Zws.uM && Us === fs.YHs || wf(), this.checkSendPath()
          }), 1e4);
          return (0, Ts.onGameResetOnce)((() => {
            clearInterval(Hs)
          })), {
            success: !0,
            successDetails: fs
          }
        })).catch((Qs => {
          if (fs.aborted && Qs === (0, WQ.d)(fs)) return {
            success: !1,
            failDetails: {
              reason: "Left the game while it loaded",
              requiresRefresh: !1,
              canReconnect: !1
            }
          };
          if (Qs instanceof XQ.g) return console.warn("Seat request timed out", this.lobbyName, this.gameNameWithVariation), {
            success: !1,
            failDetails: {
              reason: Qs.message,
              requiresRefresh: !1,
              canReconnect: !1,
              gameServerUnreachable: "timedOut",
              joinFailure: (0, RQ.d)(Qs, Qs.leg)
            }
          };
          ss.nA(`Failed to connect to bloxd room, check your internet connection. lobbyName: ${this.lobbyName}, gameNameWithVariation: ${this.gameNameWithVariation} code: ${Qs.code}\n`, Qs);
          const Ts = Qs.code;
          return Ts === Ds.e.serverUpdating.code ? (this.goToUpdateWaiting(), {
            success: !1,
            failDetails: {
              reason: Ds.e.serverUpdating.text,
              requiresRefresh: !1,
              canReconnect: !0,
              goesToUpdateWaiting: !0
            }
          }) : {
            success: !1,
            failDetails: {
              ...this.onConnectionToServerLost(Ts, Qs.message, {
                site: "join",
                sinceJoinStart: (0, xQ.e)(performance.now() - Ks),
                ...Qf(Qs)
              }, ff(Qs)),
              rematch: (0, YQ.d)(Qs),
              gameRefused: (0, gQ.d)(Qs),
              joinFailure: (0, RQ.d)(Qs, this.colyClient.legReached())
            }
          }
        }))
      }
      setupServerListeners(ss, Qs, fs) {
        ys.k.oU("loadingScreenState", "loadingPage:loadingPlayerInfo"), this.incomingMsgInitialisor = new dQ(this.gameNameWithVariation, Qs.Zws, ss, this.connectionResume), this.incomingMsgInitialisor.setupStateReplicationHandlers();
        const ws = Qs.PHs();
        this.incomingMsgInitialisor.setupOnMessageListeners(ws, fs), (0, Ts.onConnectionToServerReady)(ws, Qs), this.joinAdHold && eQ.c.markAdmissionAwaited(), ws.finishRegistration()
      }
      dispose() {
        this.connectionResume.dispose()
      }
      onResumeGaveUp(ss, Qs) {
        (0, EQ.NA)(new Error("Reconnect failed"), {
          ...(0, pQ.q)(Qs),
          game: this.gameNameWithVariation
        }), (0, uQ.reportClientError)("disconnect", "Reconnect failed", Qs.reason), (0, Fs.e)().client.leaveGameUnwanted({
          reason: {
            translationKey: "general:lostConnection"
          },
          canReconnect: !ss,
          canPlayAgain: ss,
          requiresRefresh: !1,
          automaticallyReconnect: !1
        }), (0, MQ.navigatePreserveSearch)("/")
      }
      sinceJoined() {
        return null === this.joinedAt ? "" : (0, xQ.e)(performance.now() - this.joinedAt)
      }
      onRoomLeft(ss, Qs) {
        var fs;
        if (ss === Ds.e.gameOrPluginKick.code) return;
        if (console.log(`Left room with code ${ss}`), ss === Ds.e.serverUpdating.code) return (0, uQ.reportClientError)("disconnect", "Left room", "serverUpdating"), (0, Fs.e)().client.leaveGame(this.getUpdateWaitingUrl()), void this.goToUpdateWaiting();
        this.Ca.nA(`Kicked from server with code ${ss}`, new Error);
        const Ts = Object.keys(Ds.e).find((Qs => Ds.e[Qs].code === ss));
        (0, uQ.reportClientError)("disconnect", "Left room", null !== Ts && void 0 !== Ts ? Ts : String(ss)), sf.c.leftGame(this.gameNameWithVariation, ss);
        const ws = this.onConnectionToServerLost(ss, void 0, {
          site: "leave",
          closeReason: null !== Qs && void 0 !== Qs ? Qs : "",
          sinceJoined: this.sinceJoined()
        });
        (0, Fs.e)().client.leaveGameUnwanted({
          reason: `You have disconnected from the server.\n${ws.reason}`,
          canReconnect: ws.canReconnect,
          requiresRefresh: ws.requiresRefresh,
          automaticallyReconnect: null !== (fs = ws.automaticallyReconnect) && void 0 !== fs && fs
        }), (0, MQ.navigatePreserveSearch)("/")
      }
      getUpdateWaitingUrl() {
        return (0, iQ.v)(this.gameNameWithVariation, this.lobbyName)
      }
      goToUpdateWaiting() {
        (0, MQ.navigatePreserveSearch)(this.getUpdateWaitingUrl())
      }
      onConnectionToServerLost(ss, Qs, fs) {
        var Ts;
        let ws = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (null !== (Ts = Qs) && void 0 !== Ts && Ts.endsWith(Ds.p) && (this.userContext.invalidateTrafficCode(), Qs = Qs.replace(Ds.p, "")), ss === Ds.e.outdatedVersion.code) return console.error("Outdated client with version ", Ks.d, ", refreshing page"), (0, ns.reloadBloxd)(), {
          reason: "Outdated client",
          requiresRefresh: !0,
          canReconnect: !1
        };
        if (ss === Ds.e.loadRecaptchaError.code) return console.error("Load recaptcha error, refreshing page"), (0, ns.reloadBloxd)(), {
          reason: "Failed to load recaptcha",
          requiresRefresh: !0,
          canReconnect: !1
        };
        for (const Ks in Ds.e) {
          const {
            code: fs,
            text: Ts,
            canReconnect: ws
          } = Ds.e[Ks];
          if (fs === ss) {
            console.log("matched known error", ss, "leaving game");
            return {
              reason: "" !== Ts ? Ts : Qs || `Code: ${ss}`,
              requiresRefresh: !1,
              canReconnect: ws,
              automaticallyReconnect: fs === Ds.e.customGameUpdated.code || fs === Ds.e.duplicateLobbyNameError.code
            }
          }
        }
        return console.log("Didn't match known error, leaving game"), (0, xQ.g)(ss) || ws ? console.warn("Connection lost", ss, Qs) : this.logUnrecognisedConnectionLoss(ss, Qs, fs), {
          reason: `Either your internet isn't working or this is a bug.\nCode: ${ss}`,
          requiresRefresh: !1,
          canReconnect: !1,
          gameServerUnreachable: ws ? "failed" : void 0
        }
      }
      logUnrecognisedConnectionLoss(ss, Qs, fs) {
        (0, EQ.NA)(new Error("Unrecognised connection loss"), {
          code: String(ss),
          cause: null !== Qs && void 0 !== Qs ? Qs : "",
          ...fs,
          game: this.gameNameWithVariation,
          ...(0, xQ.l)()
        })
      }
    }
  },
  41049: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Pf,
      f: () => TT
    });
    var Ts, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os, As, Ms, ys, es, ns, Ns, cs, Gs, Cs, ks, hs, Zs, Ls, ds, ts, rs, us, Is, ps, xs, qs, ms, is, Vs, Es, zs, Ys, gs, bs, Ws, Xs, Rs, Ps, os, Ss, sQ, QQ, fQ, TQ, wQ, DQ, KQ, lQ, FQ, vQ, UQ, HQ, aQ, BQ, OQ, AQ, MQ, yQ, eQ, nQ, NQ, cQ, GQ, jQ, CQ, kQ, hQ, ZQ, LQ, dQ, tQ, JQ, rQ, uQ, IQ, pQ, xQ, qQ, mQ, iQ, VQ, EQ, zQ, YQ, gQ, bQ, WQ, XQ, RQ, PQ, oQ, SQ, sf = fs(28),
      Qf = fs(39110),
      ff = fs(41054),
      Tf = fs(41063),
      wf = fs(10573),
      Df = fs(636),
      Kf = fs(632),
      lf = fs(38489);
    let Ff = (Ts = (0, wf.type)("number"), ws = (0, wf.type)("number"), Ds = (0, wf.type)("number"), Ks = (0, wf.type)("number"), ls = (0, wf.type)("number"), Fs = (0, wf.type)("number"), vs = (0, wf.type)("string"), Us = class extends wf.Schema {
        constructor() {
          super(...arguments), (0, ff.c)(this, "id", Hs, this), (0, ff.c)(this, "amount", as, this), (0, ff.c)(this, "x", Bs, this), (0, ff.c)(this, "y", Os, this), (0, ff.c)(this, "z", As, this), (0, ff.c)(this, "size", Ms, this), (0, ff.c)(this, "attributes", ys, this)
        }
      }, Hs = (0, Tf.d)(Us.prototype, "id", [Ts], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), as = (0, Tf.d)(Us.prototype, "amount", [ws], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Bs = (0, Tf.d)(Us.prototype, "x", [Ds], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Os = (0, Tf.d)(Us.prototype, "y", [Ks], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), As = (0, Tf.d)(Us.prototype, "z", [ls], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ms = (0, Tf.d)(Us.prototype, "size", [Fs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), ys = (0, Tf.d)(Us.prototype, "attributes", [vs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "{}"
        }
      }), Us),
      vf = (es = (0, wf.type)("string"), ns = (0, wf.type)("string"), Ns = class extends wf.Schema {
        constructor() {
          super(...arguments), (0, ff.c)(this, "itemName", cs, this), (0, ff.c)(this, "enchantmentTier", Gs, this)
        }
      }, cs = (0, Tf.d)(Ns.prototype, "itemName", [es], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Gs = (0, Tf.d)(Ns.prototype, "enchantmentTier", [ns], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ns),
      Uf = (Cs = (0, wf.type)("string"), ks = (0, wf.type)("string"), hs = (0, wf.type)("number"), Zs = (0, wf.type)("number"), Ls = (0, wf.type)("number"), ds = (0, wf.type)("float32"), ts = (0, wf.type)("float32"), rs = (0, wf.type)("float32"), us = (0, wf.type)("string"), Is = (0, wf.type)(["number"]), ps = (0, wf.type)("boolean"), xs = class extends wf.Schema {
        constructor() {
          super(...arguments), (0, ff.c)(this, "type", qs, this), (0, ff.c)(this, "name", ms, this), (0, ff.c)(this, "x", is, this), (0, ff.c)(this, "y", Vs, this), (0, ff.c)(this, "z", Es, this), (0, ff.c)(this, "xRotation", zs, this), (0, ff.c)(this, "yRotation", Ys, this), (0, ff.c)(this, "zRotation", gs, this), (0, ff.c)(this, "followingEId", bs, this), (0, ff.c)(this, "followingOffset", Ws, this), (0, ff.c)(this, "shouldMatchFollowingEntityRotation", Xs, this)
        }
      }, qs = (0, Tf.d)(xs.prototype, "type", [Cs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), ms = (0, Tf.d)(xs.prototype, "name", [ks], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), is = (0, Tf.d)(xs.prototype, "x", [hs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Vs = (0, Tf.d)(xs.prototype, "y", [Zs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Es = (0, Tf.d)(xs.prototype, "z", [Ls], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), zs = (0, Tf.d)(xs.prototype, "xRotation", [ds], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), Ys = (0, Tf.d)(xs.prototype, "yRotation", [ts], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), gs = (0, Tf.d)(xs.prototype, "zRotation", [rs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), bs = (0, Tf.d)(xs.prototype, "followingEId", [us], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), Ws = (0, Tf.d)(xs.prototype, "followingOffset", [Is], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new wf.ArraySchema(0, 0, 0)
        }
      }), Xs = (0, Tf.d)(xs.prototype, "shouldMatchFollowingEntityRotation", [ps], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !0
        }
      }), xs),
      Hf = (Rs = (0, wf.type)("float32"), Ps = (0, wf.type)("float32"), os = (0, wf.type)("boolean"), Ss = (0, wf.type)("boolean"), sQ = (0, wf.type)("float32"), QQ = (0, wf.type)("boolean"), fQ = (0, wf.type)("string"), TQ = (0, wf.type)("string"), wQ = (0, wf.type)("string"), DQ = (0, wf.type)("string"), KQ = (0, wf.type)(["number"]), lQ = (0, wf.type)("number"), FQ = (0, wf.type)({
        map: vf
      }), vQ = class extends Uf {
        constructor() {
          super(...arguments), (0, ff.c)(this, "scale", UQ, this), (0, ff.c)(this, "speed", HQ, this), (0, ff.c)(this, "jumping", aQ, this), (0, ff.c)(this, "crouching", BQ, this), (0, ff.c)(this, "cameraPitch", OQ, this), (0, ff.c)(this, "armSwinging", AQ, this), (0, ff.c)(this, "heldItemName", MQ, this), (0, ff.c)(this, "heldItemEnchantmentTier", yQ, this), (0, ff.c)(this, "pose", eQ, this), (0, ff.c)(this, "ridingVehicleEId", nQ, this), (0, ff.c)(this, "meshOffset", NQ, this), (0, ff.c)(this, "baseRenderHeading", cQ, this), (0, ff.c)(this, "armour", GQ, this)
        }
      }, UQ = (0, Tf.d)(vQ.prototype, "scale", [Rs], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 1
        }
      }), HQ = (0, Tf.d)(vQ.prototype, "speed", [Ps], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), aQ = (0, Tf.d)(vQ.prototype, "jumping", [os], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), BQ = (0, Tf.d)(vQ.prototype, "crouching", [Ss], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), OQ = (0, Tf.d)(vQ.prototype, "cameraPitch", [sQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), AQ = (0, Tf.d)(vQ.prototype, "armSwinging", [QQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return !1
        }
      }), MQ = (0, Tf.d)(vQ.prototype, "heldItemName", [fQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), yQ = (0, Tf.d)(vQ.prototype, "heldItemEnchantmentTier", [TQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: null
      }), eQ = (0, Tf.d)(vQ.prototype, "pose", [wQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "standing"
        }
      }), nQ = (0, Tf.d)(vQ.prototype, "ridingVehicleEId", [DQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), NQ = (0, Tf.d)(vQ.prototype, "meshOffset", [KQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new wf.ArraySchema(0, 0, 0)
        }
      }), cQ = (0, Tf.d)(vQ.prototype, "baseRenderHeading", [lQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), GQ = (0, Tf.d)(vQ.prototype, "armour", [FQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return new wf.MapSchema
        }
      }), vQ),
      af = (jQ = (0, wf.type)("string"), CQ = (0, wf.type)("string"), kQ = (0, wf.type)("string"), hQ = (0, wf.type)("uint8"), ZQ = class extends Hf {
        constructor() {
          super(...arguments), (0, ff.c)(this, "variation", LQ, this), (0, ff.c)(this, "ownerDbId", dQ, this), (0, ff.c)(this, "metaInfo", tQ, this), (0, ff.c)(this, "aiState", JQ, this)
        }
      }, LQ = (0, Tf.d)(ZQ.prototype, "variation", [jQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return "default"
        }
      }), dQ = (0, Tf.d)(ZQ.prototype, "ownerDbId", [CQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return null
        }
      }), tQ = (0, Tf.d)(ZQ.prototype, "metaInfo", [kQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return ""
        }
      }), JQ = (0, Tf.d)(ZQ.prototype, "aiState", [hQ], {
        configurable: !0,
        enumerable: !0,
        writable: !0,
        initializer: function() {
          return 0
        }
      }), ZQ);
    rQ = (0, wf.type)("string"), uQ = (0, wf.type)("string"), IQ = (0, wf.type)("string"), pQ = (0, wf.type)("string"), xQ = class extends Uf {
      constructor() {
        super(...arguments), (0, ff.c)(this, "meshKind", qQ, this), (0, ff.c)(this, "meshOpts", mQ, this), (0, ff.c)(this, "pose", iQ, this), (0, ff.c)(this, "leaderboardTop", VQ, this)
      }
    }, qQ = (0, Tf.d)(xQ.prototype, "meshKind", [rQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), mQ = (0, Tf.d)(xQ.prototype, "meshOpts", [uQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), iQ = (0, Tf.d)(xQ.prototype, "pose", [IQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    }), VQ = (0, Tf.d)(xQ.prototype, "leaderboardTop", [pQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: null
    });

    function Bf(ss) {
      return Object.keys(wf.Metadata.getFields(ss))
    }
    const Of = Bf(af);
    for (const wT of Df.t)
      if (!Of.includes(wT)) throw new Error(`Mob Schema is missing a networked property: "${wT}"`);
    const Af = Bf((EQ = (0, wf.type)("string"), zQ = (0, wf.type)("float32"), YQ = (0, wf.type)("float32"), gQ = (0, wf.type)("float32"), bQ = (0, wf.type)("float32"), WQ = class extends Uf {
      constructor() {
        super(...arguments), (0, ff.c)(this, "soundName", XQ, this), (0, ff.c)(this, "volume", RQ, this), (0, ff.c)(this, "refDistance", PQ, this), (0, ff.c)(this, "maxHearDist", oQ, this), (0, ff.c)(this, "rate", SQ, this)
      }
    }, XQ = (0, Tf.d)(WQ.prototype, "soundName", [EQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return ""
      }
    }), RQ = (0, Tf.d)(WQ.prototype, "volume", [zQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), PQ = (0, Tf.d)(WQ.prototype, "refDistance", [YQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return lf.e
      }
    }), oQ = (0, Tf.d)(WQ.prototype, "maxHearDist", [gQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return lf.b
      }
    }), SQ = (0, Tf.d)(WQ.prototype, "rate", [bQ], {
      configurable: !0,
      enumerable: !0,
      writable: !0,
      initializer: function() {
        return 1
      }
    }), WQ));
    for (const wT of Kf.f)
      if (!Af.includes(wT)) throw new Error(`AudioEntity Schema is missing a replicated property: "${wT}"`);
    var Mf = fs(40447),
      yf = fs(1319),
      ef = fs(641),
      nf = fs(40230),
      Nf = fs(3052),
      Gf = fs(351),
      jf = fs(39164),
      Cf = fs(40118),
      kf = fs(3174),
      hf = fs(39139),
      Zf = fs(40474),
      Lf = fs(39604),
      df = fs(363),
      tf = fs.n(df),
      Jf = fs(39942),
      rf = fs(39036),
      uf = fs(40090),
      If = fs(40136);
    class pf {
      constructor(ss, Qs) {
        this.bloxd = ss, this.eId = Qs, this.Ca = void 0, this.colyseusEntity = void 0, this.canSeeSub = void 0, this.canAttackSub = void 0, this.interactableSub = void 0, this.overlayColourSub = void 0, this.opacitySub = void 0, this.zIndexSub = void 0, this.multilineTextBoxSub = void 0, this.previousHidingMeshManagerState = void 0, this.meshKind = void 0, this.meshOpts = void 0, this.leaderboardTop = void 0, this.meshRebuildQueued = !1, this.nO = !1, this.Ca = ss.Ca
      }
      initClient(ss) {
        var Qs, fs, Ts;
        this.colyseusEntity = ss, this.meshKind = ss.meshKind, this.meshOpts = ss.meshOpts, this.leaderboardTop = ss.leaderboardTop, this.Ca.YC.add([ss.x, ss.y, ss.z], 1, 1, null, null, !1, !1, this.eId), this.Ca.YC.JV(this.eId, "smoothToServerPos");
        const ws = "Person" === this.meshKind;
        this.Ca.YC.JV(this.eId, "meshRotation", {
          isServerControlled: !0,
          ...ws ? {
            defaultRotationsPerSecond: .5
          } : {},
          childrenNodeParams: ws ? [{
            nodeName: "HeadMesh",
            softTolerance: Zf.g,
            hardTolerance: null
          }] : []
        }), this.updateHidingMeshMgr(), this.canSeeSub = sf.k.subscribe(`otherEntitySettings|${this.eId}|canSee`, (ss => {
          this.updateHidingMeshMgr()
        }));
        const Ds = () => {
          const ss = this.Ca.YC.MTs(this.eId);
          if (!ss) return;
          const Qs = (0, Lf.f)(this.eId);
          if ("number" === typeof ss.lV) {
            var fs, Ts, ws, Ds;
            const Ks = null === (fs = (0, kf.p)("head", null === (ws = this.getSpec()) || void 0 === ws || null === (Ds = ws.opts.textures) || void 0 === Ds ? void 0 : Ds.head)) || void 0 === fs || null === (Ts = fs.personModel) || void 0 === Ts ? void 0 : Ts.fullBody;
            return this.Ca.jH.KV.setPickable(ss.lV, Qs && !Ks), void(0, rf.updatePersonAttachmentPickability)(this.Ca, this.eId, Qs)
          }
          const Ks = ss.mesh;
          if (Ks)
            for (const ls of [Ks, ...Ks.getChildMeshes(!1)]) "iA" in ls && !ls.name.startsWith("Cape|") && (ls.iA = Qs)
        };
        this.canAttackSub = sf.k.subscribe(`otherEntitySettings|${this.eId}|canAttack`, Ds), this.interactableSub = sf.k.subscribe(`otherEntitySettings|${this.eId}|interactable`, Ds), this.overlayColourSub = sf.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|overlayColour`, (ss => {
          this.updateOverlayColour(ss)
        })), this.opacitySub = sf.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|opacity`, (ss => {
          this.updateOpacity(ss)
        })), this.zIndexSub = sf.k.subscribe(`otherEntitySettingsClientifiedEId|${this.eId}|zIndex`, (ss => {
          this.updateZIndex(ss)
        }));
        const Ks = this.Ca.pM[this.Ca.qm][this.eId];
        this.updateOverlayColour(null !== (Qs = null === Ks || void 0 === Ks ? void 0 : Ks.overlayColour) && void 0 !== Qs ? Qs : null), this.updateOpacity(null !== (fs = null === Ks || void 0 === Ks ? void 0 : Ks.opacity) && void 0 !== fs ? fs : 1), this.updateZIndex(null !== (Ts = null === Ks || void 0 === Ks ? void 0 : Ks.zIndex) && void 0 !== Ts ? Ts : 0), this.multilineTextBoxSub = (0, hf.t)(this.Ca, this.eId)
      }
      onChangeClient(ss, Qs) {
        if ("xRotation" === ss || "yRotation" === ss || "zRotation" === ss)(0, hf.v)(this.Ca, this.eId, ss, Qs);
        else if ("pose" === ss) {
          const ss = this.Ca.YC.GTs(this.eId);
          ss && (ss.pose = Qs || "standing")
        } else "meshKind" === ss || "meshOpts" === ss ? (this[ss] = Qs, this.queueMeshRebuild()) : "name" === ss && "" !== Qs ? this.updateHidingMeshMgr() : "leaderboardTop" === ss && (this.leaderboardTop = Qs, sf.k.oU(`leaderboardTop|${this.eId}`, Qs))
      }
      disposeClient() {
        this.nO = !0, this.Ca.YC.deleteEntity(this.eId), sf.k.unsubscribe(this.canSeeSub), sf.k.unsubscribe(this.canAttackSub), sf.k.unsubscribe(this.interactableSub), sf.k.unsubscribe(this.overlayColourSub), sf.k.unsubscribe(this.opacitySub), sf.k.unsubscribe(this.zIndexSub), sf.k.unsubscribe(this.multilineTextBoxSub)
      }
      getCurrentHidingMeshMgrState() {
        var ss, Qs;
        return {
          canSee: null !== (ss = null === (Qs = this.Ca.pM[this.Ca.qm][this.eId]) || void 0 === Qs ? void 0 : Qs.canSee) && void 0 !== ss && ss,
          name: this.colyseusEntity.name,
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        }
      }
      updateHidingMeshMgr() {
        var ss, Qs, fs;
        const {
          Ca: Ts
        } = this, {
          YC: ws
        } = Ts, Ds = this.getCurrentHidingMeshMgrState();
        if ((0, Gf.me)(this.previousHidingMeshManagerState, Ds)) return;
        if (this.previousHidingMeshManagerState = Ds, ws.rV(this.eId, "hidingMeshManager"), null === (ss = Ts.pM[Ts.qm][this.eId]) || void 0 === ss || !ss.canSee) return;
        const Ks = this.getSpec();
        if (!Ks) return;
        const {
          type: ls,
          opts: Fs
        } = Ks;
        "Person" === ls && (Fs.textures = (0, kf.u)(Fs.textures)), Fs.eId = this.eId, ws.JV(this.eId, "hidingMeshManager", {
          addMeshComponent: () => {
            var ss, Qs, fs;
            "Leaderboard" === ls && (Fs.leaderboardTop = this.leaderboardTop);
            const Ds = this.bloxd.client.meshCreator.getEntityMesh(ls, Fs, (ss => {
              var Qs, fs;
              if ("number" === typeof ss) {
                var ws, Ds, Ks;
                const Qs = Ts.jH.KV;
                Qs.setEntityId(ss, this.eId);
                const fs = "Person" === ls && (null === (ws = (0, kf.p)("head", null === (Ks = Fs.textures) || void 0 === Ks ? void 0 : Ks.head)) || void 0 === ws || null === (Ds = ws.personModel) || void 0 === Ds ? void 0 : Ds.fullBody);
                return void Qs.setPickable(ss, (0, Lf.f)(this.eId) && !fs)
              }
              const vs = ss;
              for (const ls of [vs, ...vs.getChildMeshes(!1)]) void 0 === ls.iA || ls.name.startsWith("Cape|") || (ls.iA = (0, Lf.f)(this.eId), ls.metadata ??= new Ts.jH.VA, ls.metadata.eId = this.eId);
              this.updateOpacity(null !== (Qs = null === (fs = Ts.pM[Ts.qm][this.eId]) || void 0 === fs ? void 0 : fs.opacity) && void 0 !== Qs ? Qs : 1)
            }));
            if (!Ds) return;
            const {
              lV: Ks,
              mesh: vs,
              meshOffset: Us,
              nameYOffset: Hs,
              modelLoaded: as
            } = Ds;
            null === as || void 0 === as || as.then((() => {
              var ss;
              (null === (ss = ws.MTs(this.eId)) || void 0 === ss ? void 0 : ss.mesh) === vs && (this.previousHidingMeshManagerState = null, this.updateHidingMeshMgr())
            }));
            const Bs = null === Ks ? null : Ts.jH.KV.Wws(Ks, 0);
            if (ws.JV(this.eId, ws.names.mesh, {
                lV: Ks,
                rws: Bs,
                mesh: vs,
                Nvs: !1,
                cvs: "Leaderboard" !== ls,
                offset: Us.slice(),
                nvs: "ParticleEmitter" === ls && Fs.followTargetMeshOffset ? ss => {
                  var Qs;
                  tf().copy(ss, Us);
                  const fs = null === (Qs = ws.Kws(this.eId)) || void 0 === Qs ? void 0 : Qs.aO,
                    Ts = void 0 === fs ? null : ws.GTs(fs);
                  if (Ts) {
                    var Ds, Ks;
                    const Qs = this.bloxd.getEntityHeading(null !== (Ds = Ts.ridingVehicleEId) && void 0 !== Ds ? Ds : fs, !0),
                      ws = Math.sin(Qs),
                      ls = Math.cos(Qs);
                    ss[0] += Ts.meshOffset[0] * ls + Ts.meshOffset[2] * ws, ss[1] += Ts.meshOffset[1], ss[2] += Ts.meshOffset[2] * ls - Ts.meshOffset[0] * ws;
                    const Fs = null !== (Ks = Ts.ridingVehicleEId) && void 0 !== Ks ? Ks : null;
                    null !== Fs && (0, If.e)(this.Ca, Fs, ss)
                  }
                } : null
              }), "Person" === ls) {
              var Os, As, Ms, ys;
              ws.JV(this.eId, ws.names.meshAttachments, {
                personFullBody: null !== (Os = null === (As = (0, kf.p)("head", null === (ys = Fs.textures) || void 0 === ys ? void 0 : ys.head)) || void 0 === As || null === (Ms = As.personModel) || void 0 === Ms ? void 0 : Ms.fullBody) && void 0 !== Os && Os
              });
              for (const ss of yf.u) {
                var es, ns, Ns;
                const Qs = null === (es = Fs.textures) || void 0 === es ? void 0 : es[ss];
                Qs && null !== (ns = (0, kf.p)(ss, Qs)) && void 0 !== ns && null !== (Ns = ns.attachments) && void 0 !== Ns && Ns.length && Cf.d.Player.meshApi.updatePlayerCosmetic(this.eId, Ks, ss, Qs)
              }
              ws.JV(this.eId, ws.names.moveState), ws.JV(this.eId, "updateWalkingState", {
                lV: Ks,
                rws: Bs,
                walkingLegSwingDuration: Zf.m
              }), ws.JV(this.eId, "humanoidMesh", {
                lV: Ks,
                rws: Bs,
                heldItemPositionParams: {},
                maxWalkingAngleOverride: null
              }), ws.JV(this.eId, "animator", {
                lV: Ks,
                rws: Bs,
                modelLifeformType: "Player"
              }), uf.c.hasAnimation("Person") && ws.JV(this.eId, "rigAnimation", {
                target: "Person",
                lV: Ks
              }), ws.GTs(this.eId).pose = this.colyseusEntity.pose || "standing"
            } else if ("BloxdBlock" === ls && null !== Ks) {
              ws.JV(this.eId, "animator", {
                lV: Ks,
                rws: Bs,
                modelLifeformType: null
              });
              const ss = (0, nf.s)(Fs.blockName);
              null !== ss && ws.JV(this.eId, "rigAnimation", {
                target: ss,
                lV: Ks
              })
            }
            ws.Yvs(this.eId, "entityName", {
              name: this.colyseusEntity.name,
              nameYOffset: Hs
            }), this.bloxd.setEntityName(this.eId, this.colyseusEntity.name), !0 === Fs.autoRotate && (ws.rV(this.eId, "meshRotation"), ws.JV(this.eId, "autoRotate"));
            const {
              lineToEId: cs
            } = Fs;
            (0, ef.O)(cs) || ws.JV(this.eId, "lineToEntity", {
              lineToEId: cs
            });
            const Gs = Ts.pM[Ts.qm][this.eId];
            this.updateOverlayColour(null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.overlayColour) && void 0 !== ss ? ss : null), this.updateOpacity(null !== (Qs = null === Gs || void 0 === Gs ? void 0 : Gs.opacity) && void 0 !== Qs ? Qs : 1), this.updateZIndex(null !== (fs = null === Gs || void 0 === Gs ? void 0 : Gs.zIndex) && void 0 !== fs ? fs : 0)
          },
          removeMeshComponent: () => {
            "Person" !== ls && "BloxdBlock" !== ls || ws.rV(this.eId, "rigAnimation"), ws.rV(this.eId, ws.names.mesh), ws.qfs(this.eId, ws.names.meshAttachments) && ws.rV(this.eId, ws.names.meshAttachments), ws.rV(this.eId, "entityName"), ws.rV(this.eId, "autoRotate"), ws.rV(this.eId, "lineToEntity"), "Person" === ls ? (ws.rV(this.eId, ws.names.moveState), ws.rV(this.eId, "updateWalkingState"), ws.rV(this.eId, "humanoidMesh"), ws.rV(this.eId, "animator")) : "BloxdBlock" === ls && ws.rV(this.eId, "animator")
          },
          hideDist: null !== (Qs = Fs.hideDist) && void 0 !== Qs ? Qs : 80,
          movingHideDist: null !== (fs = Fs.hideDist) && void 0 !== fs ? fs : 120,
          displayOutsideLoadedChunk: Fs.hideDist > 100,
          immediatelyUpdate: !0,
          HF: "BloxdBlock" === ls ? Fs.blockName : ls
        })
      }
      queueMeshRebuild() {
        this.meshRebuildQueued || (this.meshRebuildQueued = !0, queueMicrotask((() => {
          this.meshRebuildQueued = !1, this.nO || this.updateHidingMeshMgr()
        })))
      }
      getSpec() {
        return (0, Nf.j)({
          meshKind: this.meshKind,
          meshOpts: this.meshOpts
        })
      }
      updateOverlayColour(ss) {
        var Qs, fs;
        if ("Person" !== this.meshKind) return;
        let Ts = new jf.e(0, 0, 0, 0);
        if (null !== ss) {
          const Qs = (0, Gf.Z)(ss);
          Ts = new jf.e(Qs[0] / 255, Qs[1] / 255, Qs[2] / 255, .5)
        }
        const ws = null !== (Qs = null === (fs = this.Ca.YC.MTs(this.eId)) || void 0 === fs ? void 0 : fs.lV) && void 0 !== Qs ? Qs : null;
        null !== ws && Cf.d.Player.meshApi.updateMeshOverlayColour(ws, Ts)
      }
      updateZIndex(ss) {
        var Qs;
        if ("Person" !== this.meshKind) return;
        const fs = null === (Qs = this.Ca.YC.MTs(this.eId)) || void 0 === Qs ? void 0 : Qs.lV;
        "number" === typeof fs && this.Ca.jH.KV.setRenderingGroupId(fs, ss)
      }
      updateOpacity(ss) {
        const Qs = this.Ca.YC.MTs(this.eId);
        Qs && ("number" !== typeof Qs.lV ? Qs.mesh && "ParticleEmitter" !== this.meshKind && (0, Jf.f)(Qs.mesh, ss) : Cf.d.Player.meshApi.updateMeshOpacity(Qs.lV, ss))
      }
    }
    var xf = fs(41051);
    class qf {
      constructor(ss, Qs) {
        this.eId = Qs, this.Ca = void 0, this.schema = void 0, this.Ca = ss.Ca
      }
      initClient(ss) {
        this.schema = ss, this.Ca.YC.add([ss.x, ss.y, ss.z], .1, .1, null, null, !1, !1, this.eId), this.Ca.YC.JV(this.eId, "smoothToServerPos"), xf.d.add(this.eId, this.copyOpts())
      }
      onChangeClient(ss) {
        Kf.f.includes(ss) && xf.d.update(this.eId, this.copyOpts())
      }
      disposeClient() {
        xf.d.remove(this.eId), this.Ca.YC.deleteEntity(this.eId)
      }
      copyOpts() {
        const {
          soundName: ss,
          volume: Qs,
          refDistance: fs,
          maxHearDist: Ts,
          rate: ws
        } = this.schema;
        return {
          soundName: ss,
          volume: Qs,
          refDistance: fs,
          maxHearDist: Ts,
          rate: ws
        }
      }
    }
    var mf = fs(2421),
      Vf = fs(38455),
      Ef = fs(7623),
      zf = fs(39795),
      Yf = fs(2438),
      gf = fs(40177),
      bf = fs(10530),
      Wf = fs(40486),
      Xf = fs(39756),
      Rf = fs(1949);
    class Pf {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now();
        this.Zws = ss, this.Ca = Qs, this.setupBudgetMs = fs, this.now = Ts, this.createStateCallbacks = void 0, this.roomStateCallbacks = void 0, this.allItems = {}, this.detachers = new Map, this.deferredSetups = new Map, this.queuedSetups = new Map, this.promotedSetups = new Set, this.setupBudgetLeftMs = void 0, this.lastRefillMs = void 0, this.roomState = void 0, this.nO = !1, this.onFrame = () => {
          this.setUpQueuedEntities(!0)
        }, this.iN = () => {
          this.setUpQueuedEntities(this.now() - this.lastRefillMs > 100)
        }, this.setUpPromoted = () => {
          for (const ss of this.promotedSetups) {
            this.promotedSetups.delete(ss);
            const Qs = this.queuedSetups.get(ss);
            Qs && (this.queuedSetups.delete(ss), this.timedSetup(Qs, ss))
          }
        }, this.createStateCallbacks = (0, bf.getStateCallbacks)(ss), this.roomStateCallbacks = this.createStateCallbacks(ss.state), this.roomState = ss.state, this.setupBudgetLeftMs = fs, this.lastRefillMs = Ts()
      }
      setup() {
        this.setupEntityHandlers(), this.setupItemHandlers(), this.Zws.onStateChange(this.setUpPromoted), this.Ca.on("beforeInputs", this.onFrame), this.Ca.on("kH", this.iN)
      }
      setUpQueuedEntities(ss) {
        var Qs;
        if ((null === (Qs = (0, Yf.e)().client.getMsgHandler()) || void 0 === Qs ? void 0 : Qs.Zws) !== this.Zws) return this.Ca.off("beforeInputs", this.onFrame), this.Ca.off("kH", this.iN), this.queuedSetups.clear(), void this.promotedSetups.clear();
        if (ss && (this.setupBudgetLeftMs = this.setupBudgetMs, this.lastRefillMs = this.now()), this.setUpPromoted(), 0 !== this.queuedSetups.size)
          for (tf().copy(of, this.Ca.YC.oN(this.Ca.qm)); this.setupBudgetLeftMs > 0;) {
            const ss = this.nearestQueued(of);
            if (null === ss) return;
            this.setUpIfQueued(ss), this.setUpPromoted()
          }
      }
      nearestQueued(ss) {
        let Qs = null,
          fs = 1 / 0;
        return this.queuedSetups.forEach(((Ts, ws) => {
          const Ds = function(ss, Qs) {
            return (Qs.x - ss[0]) ** 2 + (Qs.y - ss[1]) ** 2 + (Qs.z - ss[2]) ** 2
          }(ss, Ts);
          (null === Qs || Ds < fs) && (Qs = ws, fs = Ds)
        })), Qs
      }
      setUpOrQueue(ss, Qs) {
        0 === this.queuedSetups.size && this.setupBudgetLeftMs > 0 || this.mustSetUpNow(ss, Qs) ? this.timedSetup(ss, Qs) : this.queuedSetups.set(Qs, ss)
      }
      mustSetUpNow(ss, Qs) {
        const fs = this.Ca.Jm;
        if (Qs === fs) return !0;
        const Ts = this.roomState.entities.get(fs);
        return !(!Ts || Ts.ridingVehicleEId !== Qs && Ts.followingEId !== Qs) || (Sf(ss.type) === Mf.d || (0, Yf.e)().getFollowingEntities(Qs).length > 0)
      }
      setUpIfQueued(ss) {
        const Qs = this.queuedSetups.get(ss);
        Qs && (this.queuedSetups.delete(ss), this.timedSetup(Qs, ss))
      }
      promoteIfQueued(ss) {
        null !== ss && this.queuedSetups.has(ss) && this.promotedSetups.add(ss)
      }
      timedSetup(ss, Qs) {
        const fs = this.now();
        this.setupEntity(ss, Qs), this.setupBudgetLeftMs -= this.now() - fs
      }
      setupEntityHandlers() {
        this.roomStateCallbacks.entities.zC(((ss, Qs) => {
          this.Ca.Jm ? this.setUpOrQueue(ss, Qs) : this.deferEntitySetupUntilInitInfo(ss, Qs)
        })), this.roomStateCallbacks.entities.Bx(((ss, Qs) => {
          const fs = this.deferredSetups.get(Qs);
          fs && (sf.k.unsubscribe(fs), this.deferredSetups.delete(Qs)), this.queuedSetups.delete(Qs), this.detach(Qs), (0, Yf.e)().client.disposeEntity(Qs)
        }))
      }
      deferEntitySetupUntilInitInfo(ss, Qs) {
        const fs = sf.k.Py("initInfoReceived", (() => {
          this.deferredSetups.delete(Qs), this.setUpOrQueue(ss, Qs)
        }));
        this.deferredSetups.set(Qs, fs), (0, mf.onGameResetOnce)((() => {
          this.deferredSetups.get(Qs) === fs && (sf.k.unsubscribe(fs), this.deferredSetups.delete(Qs)), (0, Yf.e)().updatePositionAndPhysics(this.Ca.qm, {
            type: Ef.s.DEFAULT,
            tier: null
          }, !0), (0, Yf.e)().takeHeldPlayerBodySize(this.Ca.qm);
          const ss = this.Ca.YC.fTs(this.Ca.qm);
          ss && (ss.movementType = Ef.o.NORMAL)
        }))
      }
      setupEntity(ss, Qs) {
        const fs = Qs === this.Ca.Jm;
        if (fs)(0, Yf.e)().client.i_(this.Ca.qm, null, null);
        else {
          const {
            type: fs
          } = ss, Ts = Sf(fs);
          if (void 0 === Ts) return void
          function(ss, Qs) {
            const fs = String(ss);
            if (sT.has(fs)) return;
            sT.add(fs);
            const Ts = fs.length > 80 ? `${fs.slice(0,80)}...` : fs,
              ws = `No client handler for entity type ${JSON.stringify(Ts)}, so entity ${Qs} is not set up`;
            console.warn(ws), (0, Rf.reportClientError)("uncaught", ws, "unknown_entity_type")
          }(fs, Qs);
          (0, Yf.e)().client.i_(Qs, ss, new Ts((0, Yf.e)(), Qs, fs))
        }
        const Ts = this.createStateCallbacks(ss);
        if (fs) return this.setupMapSchemaCallbacks(Qs, ss, Ts, "armour"), this.setupScalarField(Qs, ss, Ts, "scale"), this.setupScalarField(Qs, ss, Ts, "ridingVehicleEId"), this.setupScalarField(Qs, ss, Ts, "followingEId"), this.setupScalarField(Qs, ss, Ts, "followingOffset"), void this.setupScalarField(Qs, ss, Ts, "shouldMatchFollowingEntityRotation");
        for (const ws of Bf(ss.constructor)) ss[ws] instanceof wf.MapSchema ? this.setupMapSchemaCallbacks(Qs, ss, Ts, ws) : this.setupScalarField(Qs, ss, Ts, ws)
      }
      setupMapSchemaCallbacks(ss, Qs, fs, Ts) {
        const ws = fs[Ts],
          Ds = new Map;
        ws.zC(((fs, ws) => {
          if (this.onEntityFieldChange(ss, Qs, Ts, {
              key: ws,
              value: fs
            }), !(fs instanceof wf.Schema)) return;
          const Ks = this.createStateCallbacks(fs),
            ls = [];
          for (const Ds of Bf(fs.constructor)) ls.push(this.listenForFutureChanges(Ks, Ds, (() => {
            this.onEntityFieldChange(ss, Qs, Ts, {
              key: ws,
              value: fs
            })
          })));
          Ds.set(ws, (() => {
            for (const ss of ls) ss()
          }))
        })), ws.Bx(((fs, ws) => {
          var Ks;
          null === (Ks = Ds.get(ws)) || void 0 === Ks || Ks(), Ds.delete(ws), this.onEntityFieldChange(ss, Qs, Ts, {
            key: ws,
            value: null
          })
        })), this.addDetacher(ss, (() => {
          for (const ss of Ds.values()) ss();
          Ds.clear()
        }))
      }
      setupScalarField(ss, Qs, fs, Ts) {
        this.onEntityFieldChange(ss, Qs, Ts, Qs[Ts]);
        const ws = this.listenForFutureChanges(fs, Ts, (fs => {
          this.onEntityFieldChange(ss, Qs, Ts, fs)
        }));
        this.addDetacher(ss, ws)
      }
      addDetacher(ss, Qs) {
        let fs = this.detachers.get(ss);
        fs || (fs = [], this.detachers.set(ss, fs)), fs.push(Qs)
      }
      detach(ss) {
        for (const fs of null !== (Qs = this.detachers.get(ss)) && void 0 !== Qs ? Qs : []) {
          var Qs;
          fs()
        }
        this.detachers.delete(ss)
      }
      listenForFutureChanges(ss, Qs, fs) {
        return ss.listen(Qs, fs, !1)
      }
      onEntityFieldChange(ss, Qs, fs, Ts) {
        switch (fs) {
          case "ridingVehicleEId": {
            this.promoteIfQueued(Ts);
            const Qs = this.Ca.YC.GTs((0, Vf.c)(ss));
            Qs && (Qs.ridingVehicleEId = Ts);
            break
          }
          case "armour":
            this.handleArmourChange(ss, Ts);
            break;
          case "followingEId":
            this.promoteIfQueued(Ts), this.handleFollowingEIdChange(ss, Qs, Ts);
            break;
          case "xRotation":
          case "yRotation":
          case "zRotation":
            this.handleRotationChange(ss, fs, Ts);
            break;
          case "scale":
            this.handleScaleChange(ss, Ts);
            break;
          case "baseRenderHeading":
            this.handleBaseRenderHeadingChange(ss, Ts);
            break;
          case "followingOffset":
            this.handleFollowingOffsetChange(ss, Ts);
            break;
          case "shouldMatchFollowingEntityRotation":
            this.handleShouldMatchFollowingEntityRotationChange(ss, Ts);
            break;
          case "x":
          case "y":
          case "z":
            return void this.handlePositionChange(ss, fs, Ts)
        }(0, Yf.e)().client.updateEntityField(ss, fs, Ts)
      }
      handleArmourChange(ss, Qs) {
        var fs, Ts;
        const {
          key: ws,
          value: Ds
        } = Qs;
        (0, Cf.w)(ss, ws, null !== (fs = null === Ds || void 0 === Ds ? void 0 : Ds.itemName) && void 0 !== fs ? fs : null, null !== (Ts = null === Ds || void 0 === Ds ? void 0 : Ds.enchantmentTier) && void 0 !== Ts ? Ts : null)
      }
      handleFollowingEIdChange(ss, Qs, fs) {
        const Ts = (0, Vf.c)(ss),
          ws = Ts === this.Ca.qm;
        if (this.Ca.YC.rV(Ts, this.Ca.YC.names.mC), fs) this.Ca.YC.rV(Ts, "smoothToServerPos"), this.Ca.YC.JV(Ts, this.Ca.YC.names.mC, {
          aO: (0, Vf.c)(fs),
          offset: Array.from(Qs.followingOffset),
          lws: Qs.shouldMatchFollowingEntityRotation,
          Hws: !0,
          Bws: (ss, Ts) => {
            if (tf().copy(ss, Qs.followingOffset), Qs.ridingVehicleEId === fs) {
              const Qs = (0, Vf.c)(fs),
                ws = (0, Yf.e)().getEntityHeading(Qs, Ts);
              tf().PA(ss, ss, tf().ZERO, ws)
            }
          }
        });
        else if (!ws) {
          this.Ca.YC.qfs(Ts, "smoothToServerPos") || this.Ca.YC.JV(Ts, "smoothToServerPos");
          const ss = this.Ca.YC.getState(Ts, "smoothToServerPos"),
            Qs = this.Ca.YC.E_(Ts).position;
          (0, Xf.setServerPosition)(ss, Qs[0], Qs[1], Qs[2])
        }
      }
      handleRotationChange(ss, Qs, fs) {
        const Ts = "xRotation" === Qs ? 0 : "yRotation" === Qs ? 1 : 2;
        for (const ws of (0, Yf.e)().getFollowingEntities(ss)) {
          const ss = this.Ca.YC.getState(ws, "meshRotation"),
            Qs = this.Ca.YC.Kws(ws);
          ss && Qs.lws && (ss.serverSetRotation[Ts] = fs)
        }
      }
      handleScaleChange(ss, Qs) {
        const fs = (0, Vf.c)(ss);
        if (sf.k.oU(`entityScale|${fs}`, Qs), fs === this.Ca.qm) {
          var Ts;
          (0, Yf.e)().removeFromEyeHeightCache(fs);
          const ss = this.Ca.YC.fTs(this.Ca.qm),
            Qs = null !== (Ts = null === ss || void 0 === ss ? void 0 : ss.physicsState) && void 0 !== Ts ? Ts : {
              type: Ef.s.DEFAULT,
              tier: null
            };
          return void(0, Yf.e)().updatePositionAndPhysics(this.Ca.qm, Qs, !1)
        }
        const ws = (0, Yf.e)().getLifeformType(fs);
        if (null === ws) return;
        const {
          physicsBodyWidth: Ds,
          physicsBodyHeight: Ks
        } = (0, Wf.g)(Qs, ws);
        this.Ca.YC.wws(fs, Ds, Ks, Ds)
      }
      handleBaseRenderHeadingChange(ss, Qs) {
        const fs = this.Ca.YC.getState(ss, "meshRotation");
        fs && (fs.baseRenderRotation[1] = Qs);
        for (const Ts of (0, Yf.e)().getFollowingEntities(ss)) {
          const ss = this.Ca.YC.getState(Ts, "meshRotation"),
            fs = this.Ca.YC.Kws(Ts);
          ss && fs.lws && (ss.baseRenderRotation[1] = Qs)
        }
      }
      handleFollowingOffsetChange(ss, Qs) {
        const fs = this.Ca.YC.Kws((0, Vf.c)(ss));
        if (fs && fs.offset) {
          const ss = Qs ? Array.from(Qs) : tf().ZERO;
          fs.offset[0] = ss[0], fs.offset[1] = ss[1], fs.offset[2] = ss[2]
        }
      }
      handleShouldMatchFollowingEntityRotationChange(ss, Qs) {
        const fs = this.Ca.YC.Kws((0, Vf.c)(ss));
        fs && (fs.lws = null === Qs || void 0 === Qs || Qs)
      }
      handlePositionChange(ss, Qs, fs) {
        if (this.Ca.YC.qfs(ss, "smoothToServerPos")) {
          const Ts = this.Ca.YC.getState(ss, "smoothToServerPos");
          (0, Xf.setServerPositionAxis)(Ts, QT[Qs], fs)
        }
      }
      setupItemHandlers() {
        this.roomStateCallbacks.items.zC(((ss, Qs) => {
          this.allItems[Qs] = ss, (0, zf.o)(this.Ca, Qs, [ss.x, ss.y, ss.z], ss.id, {
            amount: ss.amount,
            attributes: JSON.parse(ss.attributes),
            JQ: (0, Qf.d)(this.Ca).cantPickUpItem(Qs),
            size: ss.size,
            predictedAt: (0, Yf.e)().client.itemDropPrediction.onServerItemAdded(Qs)
          });
          const fs = this.createStateCallbacks(ss);
          for (const Ts of Bf(Ff)) this.onItemFieldChange(Qs, Ts, ss[Ts]), this.addDetacher(Qs, this.listenForFutureChanges(fs, Ts, (ss => {
            this.onItemFieldChange(Qs, Ts, ss)
          })))
        })), this.roomStateCallbacks.items.Bx(((ss, Qs) => {
          delete this.allItems[Qs], this.detach(Qs), (0, Yf.e)().client.itemDropPrediction.onServerItemRemoved(Qs), this.Ca.YC.qfs(Qs, this.Ca.YC.names.itemState) && this.Ca.YC.deleteEntity(Qs), (0, Qf.d)(this.Ca).disposeEntity(Qs)
        }))
      }
      onItemFieldChange(ss, Qs, fs) {
        if (Qs in QT) {
          if (this.Ca.YC.qfs(ss, "itemState")) {
            const Ts = this.Ca.YC.getState(ss, "smoothToServerPos");
            (0, Xf.setServerPositionAxis)(Ts, QT[Qs], fs), (0, Yf.e)().client.itemDropPrediction.onServerItemMoved(ss)
          }
          return
        }
        if (!this.Ca.YC.qfs(ss, "itemState")) return;
        const Ts = this.Ca.YC.getState(ss, "itemState");
        "amount" === Qs && fs !== Ts.amount && (Ts.creationTime = Date.now()), Ts[Qs] = "attributes" === Qs ? JSON.parse(fs) : fs
      }
      dispose() {
        if (!this.nO) {
          this.nO = !0, this.Ca.off("beforeInputs", this.onFrame), this.Ca.off("kH", this.iN), this.queuedSetups.clear(), this.promotedSetups.clear();
          for (const ss of this.deferredSetups.values()) sf.k.unsubscribe(ss);
          this.deferredSetups.clear(), this.Ca.YC.rV(this.Ca.qm, this.Ca.YC.names.mC);
          for (const ss in this.allItems) this.Ca.YC.deleteEntity(ss), delete this.allItems[ss];
          for (const ss of [...this.detachers.keys()]) this.detach(ss);
          (0, Qf.d)(this.Ca).clear();
          for (const ss of (0, Yf.e)().client.iterateEntityIds())(0, Yf.e)().client.disposeEntity(ss)
        }
      }
    }
    const of = [0, 0, 0];

    function Sf(ss) {
      if ("string" !== typeof ss) return;
      const Qs = ss.indexOf("|"),
        fs = -1 === Qs ? ss : ss.slice(0, Qs),
        Ts = TT();
      return Object.hasOwn(Ts, fs) ? Ts[fs] : void 0
    }
    const sT = new Set;
    const QT = {
      x: 0,
      y: 1,
      z: 2
    };
    let fT = null;

    function TT() {
      return null !== fT || (fT = {
        ...Object.fromEntries(Kf.j.map((ss => {
          const {
            HF: Qs
          } = (0, gf.b)(ss);
          return [ss, Qs]
        }))),
        Pebble: Mf.d,
        Snowball: Mf.d,
        "Snowball Launcher": Mf.d,
        "Reinforced Pebble": Mf.d,
        Bullet: Mf.d,
        "Reinforced Ball": Mf.d,
        Ball: Mf.d,
        Mango: Mf.d,
        "Moonstone Orb": Mf.d,
        ...Object.fromEntries(Df.x.map((ss => [(0, Gf.oc)(ss), Mf.d]))),
        Arrow: Mf.d,
        "Arrow of Speed": Mf.d,
        "Arrow of Poison": Mf.d,
        "Arrow of Slowness": Mf.d,
        "Arrow of Weakness": Mf.d,
        "Arrow of Knockback": Mf.d,
        "Arrow of Strength": Mf.d,
        "Arrow of Invisibility": Mf.d,
        "Arrow of Jumping": Mf.d,
        "Arrow of Defense": Mf.d,
        "Arrow of Instant Healing": Mf.d,
        "Arrow of Instant Damage": Mf.d,
        "Arrow of Regeneration": Mf.d,
        "Arrow of Haste": Mf.d,
        "Arrow of Shield": Mf.d,
        "Arrow of Double Jump": Mf.d,
        "Arrow of Heat Resistance": Mf.d,
        "Arrow of X-Ray Vision": Mf.d,
        "Arrow of Mining Yield": Mf.d,
        "Arrow of Brain Rot": Mf.d,
        "Arrow of Milk": Mf.d,
        Fireball: Mf.d,
        "Bouncy Bomb": Mf.d,
        RPG: Mf.d,
        "Obby RPG": Mf.d,
        "Super RPG": Mf.d,
        "Grenade Launcher": Mf.d,
        Iceball: Mf.d,
        Coconut: Mf.d,
        "Splash Speed Potion": Mf.d,
        "Splash Defense Potion": Mf.d,
        "Splash Strength Potion": Mf.d,
        "Splash Invisibility Potion": Mf.d,
        "Splash Jump Potion": Mf.d,
        "Splash Knockback Potion": Mf.d,
        "Splash Poison Potion": Mf.d,
        "Splash Speed Potion II": Mf.d,
        "Splash Defense Potion II": Mf.d,
        "Splash Strength Potion II": Mf.d,
        "Splash Jump Potion II": Mf.d,
        "Splash Knockback Potion II": Mf.d,
        "Splash Poison Potion II": Mf.d,
        "Splash Slowness Potion": Mf.d,
        "Splash Slowness Potion II": Mf.d,
        "Splash Weakness Potion": Mf.d,
        "Splash Weakness Potion II": Mf.d,
        "Splash Milk Potion": Mf.d,
        "Splash Instant Damage Potion": Mf.d,
        "Splash Instant Damage Potion II": Mf.d,
        "Splash Instant Healing Potion": Mf.d,
        "Splash Instant Healing Potion II": Mf.d,
        "Splash Regeneration Potion": Mf.d,
        "Splash Regeneration Potion II": Mf.d,
        "Splash Haste Potion": Mf.d,
        "Splash Haste Potion II": Mf.d,
        "Splash Shield Potion": Mf.d,
        "Splash Shield Potion II": Mf.d,
        "Splash Double Jump Potion": Mf.d,
        "Splash Heat Resistance Potion": Mf.d,
        "Splash X-Ray Vision Potion": Mf.d,
        "Splash Mining Yield Potion": Mf.d,
        "Splash Mining Yield Potion II": Mf.d,
        "Splash Brain Rot Potion": Mf.d,
        "Yellow Paintball Gun": Mf.d,
        "White Paintball Gun": Mf.d,
        "Red Paintball Gun": Mf.d,
        "Purple Paintball Gun": Mf.d,
        "Pink Paintball Gun": Mf.d,
        "Orange Paintball Gun": Mf.d,
        "Magenta Paintball Gun": Mf.d,
        "Lime Paintball Gun": Mf.d,
        "Light Gray Paintball Gun": Mf.d,
        "Light Blue Paintball Gun": Mf.d,
        "Green Paintball Gun": Mf.d,
        "Gray Paintball Gun": Mf.d,
        "Cyan Paintball Gun": Mf.d,
        "Brown Paintball Gun": Mf.d,
        "Blue Paintball Gun": Mf.d,
        "Black Paintball Gun": Mf.d,
        "Yellow Heavy Paintball Gun": Mf.d,
        "White Heavy Paintball Gun": Mf.d,
        "Red Heavy Paintball Gun": Mf.d,
        "Purple Heavy Paintball Gun": Mf.d,
        "Pink Heavy Paintball Gun": Mf.d,
        "Orange Heavy Paintball Gun": Mf.d,
        "Magenta Heavy Paintball Gun": Mf.d,
        "Lime Heavy Paintball Gun": Mf.d,
        "Light Gray Heavy Paintball Gun": Mf.d,
        "Light Blue Heavy Paintball Gun": Mf.d,
        "Green Heavy Paintball Gun": Mf.d,
        "Gray Heavy Paintball Gun": Mf.d,
        "Cyan Heavy Paintball Gun": Mf.d,
        "Brown Heavy Paintball Gun": Mf.d,
        "Blue Heavy Paintball Gun": Mf.d,
        "Black Heavy Paintball Gun": Mf.d,
        "Toxin Ball": Mf.d,
        "Splash Aura XP Potion": Mf.d,
        "Splash Aura XP Potion II": Mf.d,
        "Arrow of Aura XP": Mf.d,
        Firecracker: Mf.d,
        "Rainbow Firecracker": Mf.d,
        "White Firecracker": Mf.d,
        "Orange Firecracker": Mf.d,
        "Magenta Firecracker": Mf.d,
        "Light Blue Firecracker": Mf.d,
        "Yellow Firecracker": Mf.d,
        "Lime Firecracker": Mf.d,
        "Pink Firecracker": Mf.d,
        "Gray Firecracker": Mf.d,
        "Light Gray Firecracker": Mf.d,
        "Cyan Firecracker": Mf.d,
        "Purple Firecracker": Mf.d,
        "Blue Firecracker": Mf.d,
        "Brown Firecracker": Mf.d,
        "Green Firecracker": Mf.d,
        "Red Firecracker": Mf.d,
        "Black Firecracker": Mf.d,
        "Firecracker Pebble": Mf.d,
        "Rainbow Firecracker Pebble": Mf.d,
        "White Firecracker Pebble": Mf.d,
        "Orange Firecracker Pebble": Mf.d,
        "Magenta Firecracker Pebble": Mf.d,
        "Light Blue Firecracker Pebble": Mf.d,
        "Yellow Firecracker Pebble": Mf.d,
        "Lime Firecracker Pebble": Mf.d,
        "Pink Firecracker Pebble": Mf.d,
        "Gray Firecracker Pebble": Mf.d,
        "Light Gray Firecracker Pebble": Mf.d,
        "Cyan Firecracker Pebble": Mf.d,
        "Purple Firecracker Pebble": Mf.d,
        "Blue Firecracker Pebble": Mf.d,
        "Brown Firecracker Pebble": Mf.d,
        "Green Firecracker Pebble": Mf.d,
        "Red Firecracker Pebble": Mf.d,
        "Black Firecracker Pebble": Mf.d,
        "Blinding Pebble": Mf.d,
        Poop: Mf.d,
        "Wood Boomerang": Mf.d,
        "Stone Boomerang": Mf.d,
        "Iron Boomerang": Mf.d,
        "Gold Boomerang": Mf.d,
        "Diamond Boomerang": Mf.d,
        "Amethite Boomerang": Mf.d,
        "Magmasteel Boomerang": Mf.d,
        "Rubellite Boomerang": Mf.d,
        "Serpentite Boomerang": Mf.d,
        "Moonstone Boomerang": Mf.d,
        "67 Base Projectile": Mf.d,
        "67 Boosted Projectile": Mf.d,
        "Capitano Grenade": Mf.d,
        "Scatter Pellet": Mf.d,
        "Lucky Bomb": Mf.d,
        "Unlucky Bomb": Mf.d,
        "Swap Orb": Mf.d,
        Mesh: pf,
        AudioEntity: qf
      }), fT
    }
  },
  41095: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      f: () => Ks
    });
    var Ts = fs(641),
      ws = fs(39730);
    const Ds = 4e4;
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now;
        this.now = ss, this.editedAt = new Map, this.lastChunkX = NaN, this.lastChunkY = NaN, this.lastChunkZ = NaN, this.lastChunkId = ""
      }
      noteEdit(ss, Qs, fs) {
        const Ds = (0, Ts.Y)(ss),
          Ks = (0, Ts.Y)(Qs),
          ls = (0, Ts.Y)(fs),
          Fs = this.now();
        if (Ds !== this.lastChunkX || Ks !== this.lastChunkY || ls !== this.lastChunkZ) {
          this.lastChunkX = Ds, this.lastChunkY = Ks, this.lastChunkZ = ls, this.lastChunkId = (0, ws.d)(Ds, Ks, ls), this.editedAt.delete(this.lastChunkId), this.editedAt.set(this.lastChunkId, Fs);
          for (const [ss, Qs] of this.editedAt) {
            if (Qs >= Fs - 3e5) break;
            this.editedAt.delete(ss)
          }
        } else this.editedAt.set(this.lastChunkId, Fs)
      }
      chunksEditedSince(ss) {
        const Qs = [];
        for (const [fs, Ts] of this.editedAt) Ts >= ss && Qs.push(fs);
        return Qs
      }
    }
  },
  41138: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => MQ,
      e: () => YQ,
      i: () => IQ,
      l: () => gQ
    });
    var Ts = fs(2421),
      ws = fs(10150),
      Ds = fs(38711),
      Ks = fs(38718),
      ls = fs(1588),
      Fs = fs(38428),
      vs = fs(41051),
      Us = fs(41044),
      Hs = fs(2536),
      as = fs(39877),
      Bs = fs(41144),
      Os = fs(1319),
      As = fs(340),
      Ms = fs(28),
      ys = fs(2169),
      es = fs(101),
      ns = fs(34),
      Ns = fs(2207),
      cs = fs(2110),
      Gs = fs(4272);
    class Cs {
      constructor(ss) {
        this.storeForMs = ss, this.clicks = new Gs.b
      }
      click() {
        this.clicks.enqueue(Date.now());
        const ss = Date.now() - this.storeForMs;
        for (; this.clicks.size > 0 && this.clicks.peek() < ss;) this.clicks.dequeue()
      }
      getNumClicksInMs(ss) {
        let Qs = 0;
        return this.clicks.forEach((fs => {
          fs > Date.now() - ss && Qs++
        })), Qs
      }
      getMaxClickSeparationInMs(ss) {
        if (0 === this.clicks.size) return this.storeForMs;
        let Qs = 0,
          fs = Date.now() - ss;
        this.clicks.forEach((Ts => {
          Ts < Date.now() - ss || (Qs = Math.max(Qs, Math.abs(Ts - fs)), fs = Ts)
        }));
        const Ts = Math.abs(Date.now() - fs);
        return Math.max(Qs, Ts)
      }
    }
    class ks {
      constructor(ss) {
        this.storeForMs = ss, this.clickDownDurations = new Gs.b
      }
      registerClickDownDuration(ss) {
        this.clickDownDurations.enqueue({
          dur: ss,
          atTime: Date.now()
        });
        const Qs = Date.now() - this.storeForMs;
        for (; this.clickDownDurations.size > 0 && this.clickDownDurations.peek().atTime < Qs;) this.clickDownDurations.dequeue()
      }
      clickDownDurationsCheck(ss) {
        if (ss > this.storeForMs) return console.error("overDuration is greater than storeForMs"), "0:0";
        let Qs = 0,
          fs = 0;
        return this.clickDownDurations.forEach((Ts => {
          Ts.atTime > Date.now() - ss && (Qs++, fs = Math.max(fs, Ts.dur))
        })), `${Qs}:${fs}`
      }
    }
    var hs = fs(38584),
      Zs = fs(41151),
      Ls = fs(20),
      ds = fs(2438),
      ts = fs(1461),
      rs = fs(3508),
      us = fs(5484),
      Is = fs(128),
      ps = fs(40180),
      xs = fs(40391),
      qs = fs(641),
      ms = fs(38575),
      is = fs(8),
      Vs = fs(10664),
      Es = fs(1303),
      zs = fs(192),
      Ys = fs(41159),
      gs = fs(41167),
      bs = fs(41169),
      Ws = fs(40205),
      Xs = fs(41180),
      Rs = fs(40102),
      Ps = fs(4889),
      os = fs(1794),
      Ss = fs(3551),
      sQ = fs(4071),
      QQ = fs(38397),
      fQ = fs(38403),
      TQ = fs(41177),
      wQ = fs(39950);
    const DQ = {
      forward: "freeCamForward",
      backward: "freeCamBackward",
      left: "freeCamLeft",
      right: "freeCamRight",
      jump: "freeCamUp",
      crouch: "freeCamDown"
    };

    function KQ() {
      var ss, Qs;
      return !(null === (ss = (0, ds.e)().client) || void 0 === ss || null === (Qs = ss.freeCameraController) || void 0 === Qs || !Qs.movesFly())
    }

    function lQ(ss) {
      const Qs = ss.on.bind(ss);
      ss.on = (ss, fs) => {
        Ns.D.has(ss) ? Qs(ss, fs) : Qs(ss, (Qs => {
          var Ts;
          return null !== (Ts = (0, ds.e)().client) && void 0 !== Ts && Ts.isReplayMode() ? function(ss) {
            return ss in DQ
          }(ss) && KQ() ? fs(Qs) : void 0 : fs(Qs)
        }))
      }
    }
    const FQ = 5e3,
      vQ = 1;
    let UQ, HQ = vQ,
      aQ = 0;
    const BQ = !0;
    let OQ = BQ;
    ys.b.subscribe("_ignoreBasicBoards", (ss => {
      OQ = ss
    })), (0, Ts.onGameReset)((() => {
      OQ = BQ
    }));
    let AQ = null;
    const MQ = () => AQ;
    let yQ, eQ, nQ;
    var NQ, cQ, GQ, jQ, CQ, kQ, hQ, ZQ, LQ;
    const dQ = [41, 0, 1, "h", "c", 209, 46, 100, "e", 146, "d", 8, 255, "length", 2, 3, "b", "f", "undefined", void 0, 57, 63, 6, "fromCodePoint", 7, 12, "push", "a", 95, 223, 187, 178, "g", 91, 11, 191, 8191, 88, 13, 14, 152, 75, 4, 154, 190, 125, "n", null, 155, "i", 34, 127, 128, 51, 119, 5, 238, 241, 9, !1, 21, 240, 148, 137, 193];

    function tQ(...ss) {
      return ss[dQ[13]] = dQ[2], typeof NQ[ss[dQ[1]]] === dQ[18] ? NQ[ss[dQ[1]]] = function(...ss) {
        for (uQ(ss[dQ[13]] = dQ[2], ss[-dQ[5]] = 'M5#dF;&X8UxE3vYH0~@uz7Dm`oO)>!,QnwVNk"ZC|fc]Wg[R{eh/^bBiJ2_AG=}qaKptT<I.slL+4y$j*1PS6(9:?%r', ss[-dQ[0]] = "" + (ss[dQ[1]] || ""), ss[dQ[4]] = ss[-dQ[0]].length, ss[dQ[10]] = [], ss[dQ[8]] = dQ[1], ss[-dQ[9]] = dQ[1], ss[dQ[7]] = -dQ[2]), ss[dQ[3]] = dQ[1]; ss[dQ[3]] < ss[dQ[4]]; ss[dQ[3]]++)
          if (ss[dQ[6]] = ss[-dQ[5]].indexOf(ss[-dQ[0]][ss[dQ[3]]]), ss[dQ[6]] !== -dQ[2])
            if (ss[dQ[7]] < dQ[1]) ss[dQ[7]] = ss[dQ[6]];
            else {
              uQ(ss[dQ[7]] += ss[dQ[6]] * dQ[33], ss[dQ[8]] |= ss[dQ[7]] << ss[-dQ[9]], ss[-dQ[9]] += (ss[dQ[7]] & dQ[36]) > dQ[37] ? dQ[38] : dQ[39]);
              do {
                uQ(ss[dQ[10]].push(ss[dQ[8]] & dQ[12]), ss[dQ[8]] >>= dQ[11], ss[-dQ[9]] -= dQ[11])
              } while (ss[-dQ[9]] > dQ[24]);
              ss[dQ[7]] = -dQ[2]
            } return ss[dQ[7]] > -dQ[2] && ss[dQ[10]].push((ss[dQ[8]] | ss[dQ[7]] << ss[-dQ[9]]) & dQ[12]), JQ(ss[dQ[10]])
      }(cQ[ss[dQ[1]]]) : NQ[ss[dQ[1]]]
    }

    function JQ(ss) {
      return typeof jQ !== dQ[18] && jQ ? (new jQ).decode(new CQ(ss)) : typeof kQ !== dQ[18] && kQ ? kQ.from(ss).toString("utf-8") : LQ(ss)
    }

    function rQ() {}

    function uQ() {
      uQ = function() {}
    }

    function IQ(ss) {
      function Qs() {
        return ss.YC.WTs(ss.qm)
      }
      lQ(ss.inputs.down), lQ(ss.inputs.up);
      for (const Ts of ["forward", "backward", "left", "right", "sprint", "jump", "crouch"]) {
        const Qs = (Qs, fs) => {
          var ws, Ds;
          if (KQ()) {
            var Ks;
            const ws = DQ[Ts];
            var ls, Fs;
            if (ws) null === (ls = (0, ds.e)().client) || void 0 === ls || null === (Fs = ls.freeCameraController) || void 0 === Fs || Fs.handlefreeCamKeyPress(ws, Qs, fs);
            return void(fs || null !== (Ks = (0, ds.e)().client) && void 0 !== Ks && Ks.isReplayMode() || (ss.YC.STs()[Ts] = !1))
          }
          if (null !== (ws = (0, ds.e)().client) && void 0 !== ws && null !== (Ds = ws.freeCameraController) && void 0 !== Ds && Ds.isKeyPressOverriden(Qs)) return;
          ss.YC.STs()[Ts] = fs
        };
        ss.inputs.down.on(Ts, (ss => Qs(ss, !0))), ss.inputs.up.on(Ts, (ss => Qs(ss, !1)))
      }
      ss.inputs.down.on("crouch", (() => {
        if (KQ()) return;
        if (!ss.aG.canCrouch) return;
        const Qs = ss.YC.STs();
        Ls.d.get("clientEscMenuOptions").crouchIsToggle && (Qs.crouchToggled = !Qs.crouchToggled && !Qs.padSneakToggled), Qs.padSneakToggled = !1
      }));
      const fs = () => {
        const ss = Qs();
        ss.isGun() && ss.inaccuracyCalculator.jump()
      };
      ss.inputs.down.on("jump", (ss => {
        KQ() || (fs(), yQ(ss))
      }));
      for (const Ts of Ns.k) ss.inputs.down.on(Ts, (ss => {
        var Qs, fs;
        null !== (Qs = (0, ds.e)().client) && void 0 !== Qs && null !== (fs = Qs.freeCameraController) && void 0 !== fs && fs.handlefreeCamKeyPress(Ts, ss, !0) && (ss.preventDefault(), ss.stopPropagation())
      })), ss.inputs.up.on(Ts, (ss => {
        var Qs, fs;
        null !== (Qs = (0, ds.e)().client) && void 0 !== Qs && null !== (fs = Qs.freeCameraController) && void 0 !== fs && fs.handlefreeCamKeyPress(Ts, ss, !1) && (ss.preventDefault(), ss.stopPropagation())
      }));
      ss.inputs.down.on("recordGame", (() => {
        var ss, Qs;
        null === (ss = (0, ds.e)().client) || void 0 === ss || null === (Qs = ss.gameRecorder) || void 0 === Qs || Qs.toggleRecording()
      })), ss.inputs.down.on("recordClip", (() => {
        var ss, Qs;
        (0, hs.c)() || null === (ss = (0, ds.e)().client) || void 0 === ss || null === (Qs = ss.gameRecorder) || void 0 === Qs || Qs.saveClip()
      }));
      for (const Ts of Ns.D) ss.inputs.down.on(Ts, (() => {
        var ss;
        if ((0, Zs.b)()) return;
        if ("replayViewerOpen" === Ts) return void Ms.k.oU("replayViewer|requested", "toggle");
        const Qs = null === (ss = (0, ds.e)().client) || void 0 === ss ? void 0 : ss.gameReplayer;
        ((0, hs.c)() || null !== Qs && void 0 !== Qs && Qs.isReplayMode()) && (null === Qs || void 0 === Qs || Qs.handleAction(Ts))
      }));
      const ls = new Cs(3e4),
        as = new ks(4e4);
      let Bs = 0;
      const ns = ss => {
          let Qs = 0,
            fs = null;
          const Ts = Qs => null !== Qs && Qs === fs && (fs = null, ss(), !0);
          return {
            press: () => (Qs++, (0, Ys.d)() || (Ts(fs), fs = Qs), Qs),
            owns: ss => ss === fs,
            release: Ts
          }
        },
        Gs = (ss, fs) => {
          fs && gQ(Os.c.TouchDownFirePrimary), ss ? Vs() : ((0, xs.d)(), Qs().Yws()), fs || gQ(Os.c.DownFirePrimary), YQ(!0), ls.click();
          const ws = ls.getMaxClickSeparationInMs(3e4) < 1e3 / 30,
            Ds = ls.getMaxClickSeparationInMs(1e4) < 20,
            Ks = ls.getMaxClickSeparationInMs(4e3) < 1e3 / 70;
          if (ws || Ds || Ks) {
            let ss;
            if (ws) ss = 30;
            else if (Ds) ss = 50;
            else {
              if (!Ks) throw new Error("???");
              ss = 70
            }(0, Ts.sendColyMessage)(Hs.tk, ss)
          }
        },
        us = new gs.d,
        Is = ns((() => {
          gs.d.stopRunning();
          const ss = Date.now() - Bs;
          as.registerClickDownDuration(ss), Qs().Vws(), gQ(Os.c.UpFirePrimary), YQ(!1);
          const fs = as.clickDownDurationsCheck(4e4);
          (0, Ts.sendColyMessage)(Hs.wg, fs)
        }));
      let ps = 0;
      ss.inputs.down.on("primary-fire", (function(ss) {
        ps = Is.press(), Is.owns(ps) && (Bs = Date.now(), Math.abs(performance.now() - ss.timeStamp) > 5e3 || (Gs(ss.altKey, "changedTouches" in ss), yQ(ss)))
      })), ss.inputs.up.on("primary-fire", (function(ss) {
        Is.release(ps) && yQ(ss, !0)
      }));
      const qs = () => {
          Qs().pHs(), gQ(Os.c.DownFireSecondary), YQ(!0), ss.Cfs && !ss.Cfs.position && (0, Us.g)()
        },
        ms = ns((() => {
          Qs().mws(), gQ(Os.c.UpFireSecondary), YQ(!1)
        }));
      let is = 0;
      ss.inputs.down.on("alt-fire", (function(ss) {
        is = ms.press(), ms.owns(is) && (qs(), yQ(ss))
      })), ss.inputs.up.on("alt-fire", (function(ss) {
        ms.release(is) && yQ(ss, !0)
      }));
      const Vs = () => Qs().mHs();
      ss.inputs.down.on("mid-fire", (() => {
        (0, Ys.d)() || Vs()
      }));
      const Xs = ss => {
          (0, Ts.sendColyMessage)(Hs.Jh, ss, !0)
        },
        UQ = ss => {
          (0, Ts.sendColyMessage)(Hs.Mh, {
            il: ss,
            Vl: BQ()
          }, !0)
        };
      for (const Ts of ["SpecialAction1", "SpecialAction2"]) ss.inputs.down.on(Ts, (() => {
        Xs(Ts)
      })), ss.inputs.up.on(Ts, (() => {
        UQ(Ts)
      }));
      const aQ = () => {
        const ss = Qs();
        ss.isGun() && ss.reload(Date.now())
      };
      ss.inputs.down.on("ReloadGun", aQ);
      const BQ = () => {
        let Qs = "a";
        return ss.physics.testSolid.toString().includes("ga") || (Qs = "b"), Qs
      };
      ss.inputs.down.on("OpenInventory", (ss => {
        (0, os.u)() || ss.preventDefault(), (0, os.B)(ss, "inventory", (0, bs.b)((0, ds.h)()))
      })), ss.inputs.bind("ShiftHeld", "ShiftLeft", "ShiftRight");
      const OQ = ss => {
        Ms.k.oU("DropItemKeyPressed", ss)
      };
      ss.inputs.down.on("DropItem", (() => {
        OQ(ss.YC.STs().crouch)
      })), ss.inputs.down.on("OpenShop", (Qs => {
        (0, hs.c)() || "inGame" === Ls.d.get("gameState") && (0, os.A)(Qs, As.p.SHOP, !(0, ws.b)(ss.aG.shopInfo))
      })), ss.inputs.down.on("OpenLobbyLeaderboard", (Qs => {
        (0, hs.c)() || "inGame" === Ls.d.get("gameState") && (0, os.E)(Qs, (0, TQ.c)(ss.aG), (0, Ss.q)())
      })), ss.inputs.down.on("HideUi", (() => {
        Ms.k.oU("showUi", !1)
      })), ss.inputs.up.on("HideUi", (() => {
        Ms.k.oU("showUi", !0)
      }));
      const MQ = ss => {
        0 === ss && (ss = 10), Ms.k.oU("setSelectedInventorySlotI", ss - 1), Ms.k.oU("numkeyPressed", ss)
      };
      for (let Ts = 1; Ts <= 10; Ts++) ss.inputs.down.on("HotBarSlot" + Ts.toString(), (() => {
        MQ(Ts)
      }));
      ss.inputs.down.on("OpenTasksAndLeaderboard", (Qs => {
        const fs = (0, Ss.t)();
        fs ? (0, os.I)(Qs, !0, fs) : (0, os.B)(Qs, "retentionFeatures", !(!ss.aG._tasks && !ss.aG._availableLeaderboards))
      })), ss.inputs.down.on("OpenCodeEditor", (Qs => {
        (0, os.I)(Qs, (0, rs.d)((0, ts.e)()), (() => {
          (0, rs.k)(ss.YC.oN(ss.qm))
        }))
      })), ss.inputs.bind("ToggleFullCoordinateOverlay", "F3"), ss.inputs.down.on("ToggleFullCoordinateOverlay", (() => {
        Ms.k.oU("toggleFullCoordinateOverlay")
      }));
      const nQ = () => {
        (0, ds.e)().client.cameraController.swapCameraZoom()
      };
      ss.inputs.down.on("SwapCameraZoom", nQ), ss.inputs.down.on("OpenInviteLink", (ss => {
        (0, os.B)(ss, "inviteLink", es.featureFlags.canUseInviteLinks)
      })), ss.inputs.bind("Y", "KeyY"), ss.inputs.down.on("Y", (ss => {
        (0, hs.c)() || Ms.k.oU("YKeyPressed")
      })), ss.inputs.bind("X", "KeyX"), ss.inputs.down.on("X", (ss => {
        (0, hs.c)() || Ms.k.oU("XKeyPressed")
      })), ss.inputs.down.on("OpenEmoteWheel", (() => {
        Ms.k.oU("requestEmoteWheelHoldOpen")
      })), ss.inputs.up.on("OpenEmoteWheel", (() => {
        Ms.k.oU("requestEmoteWheelHoldRelease")
      })), ss.inputs.down.on("Zoom", (() => {
        "inGame" === Ls.d.get("gameState") && (0, ds.e)().client.cameraController.setZoomKeyHeld("keys", !0)
      })), ss.inputs.up.on("Zoom", (() => {
        (0, ds.e)().client.cameraController.setZoomKeyHeld("keys", !1)
      })), pQ();
      const NQ = ss => function() {
        return eQ(), ss(...arguments)
      };

      function cQ(ss) {
        "inGame" !== Ls.d.get("gameState") || (0, os.n)() || (Ms.k.oU("ctrlCrouchWithoutFullscreen"), ss.preventDefault())
      }
      AQ = {
        primaryFireDown: NQ((ss => {
          const Qs = Is.press();
          return Is.owns(Qs) && (Bs = Date.now(), Gs(!1, !1), ss && us.start()), Qs
        })),
        primaryFireUp: NQ((ss => {
          Is.release(ss)
        })),
        altFireDown: NQ((() => {
          const ss = ms.press();
          return ms.owns(ss) && qs(), ss
        })),
        altFireUp: NQ((ss => {
          ms.release(ss)
        })),
        jumpDown: NQ(fs),
        specialActionDown: NQ(Xs),
        specialActionUp: NQ(UQ),
        reloadGun: NQ(aQ),
        dropItem: NQ(OQ),
        swapCameraZoom: NQ(nQ),
        zoom: NQ((ss => {
          (0, ds.e)().client.cameraController.setZoomKeyHeld("pad", ss)
        })),
        pickBlock: NQ(Vs)
      }, ss.inputs.down.on("ctrlCrouch", cQ), ss.inputs.up.on("ctrlCrouch", cQ), ss.inputs.bind("ctrlCrouch", "ControlLeft");
      const GQ = ss => {
        "inGame" === Ls.d.get("gameState") && ss.ctrlKey && !(0, os.n)() && ss.preventDefault()
      };
      document.addEventListener("keydown", GQ), document.addEventListener("keyup", GQ), document.addEventListener("keypress", GQ), ss.inputs.bind("Alt", "AltLeft", "AltRight"), ss.inputs.down.on("Alt", (ss => {
        ss.preventDefault()
      }));
      const jQ = Qs => (0, Rs.i)(ss, Qs),
        CQ = Qs => (0, Rs.k)(ss, Qs),
        kQ = [0, 0, 0],
        hQ = [0, 0, 1];
      ss.on("afterRender", (Qs => {
        fQ.n.frame(Qs, ss.camera.heading, ss.camera.pitch, fQ.k.drawn), (0, Ds.g)(ss.camera.heading), (0, Ks.e)(ss.camera.heading), (0, Rs.o)(ss, kQ, hQ), (0, ds.e)().client.triggerGameCallback("onAfterRender", Qs, {
          cameraHeading: ss.camera.heading,
          cameraPitch: ss.camera.pitch,
          cameraPosition: kQ,
          cameraDirection: hQ,
          tanHalfFovX: (0, Rs.e)(ss),
          tanHalfFovY: Math.tan(ss.jH.sss().fov / 2),
          screenBandPct: {
            x: Ps.d,
            y: (0, Ps.j)()
          },
          projectWorldPosToScreenPos: jQ,
          projectWorldPosToViewport: CQ
        })
      })), ss.camera.hq = (0, QQ.startLookDebug)("js"), ss.inputs.Tm = QQ.noteLookDroppedCopy, (0, sQ.o)("remesh") && (0, wQ.k)(ss), ss.on("beforeInputs", (() => {
        if ((0, Zs.b)()) return ss.inputs.T_.dx = 0, void(ss.inputs.T_.dy = 0);
        if (ss.camera.T_.dx += ss.inputs.T_.dx, ss.camera.T_.dy += ss.inputs.T_.dy, 0 !== ss.inputs.T_.dx || 0 !== ss.inputs.T_.dy) {
          ss.YC.getState(ss.qm, "playerCameraAdjustment").lastPointerMove = Date.now()
        }
        ss.inputs.T_.dx = 0, ss.inputs.T_.dy = 0
      }));
      let ZQ = 0;
      const LQ = [0, 0, 0],
        dQ = [0, 0, 0],
        tQ = {
          base: LQ,
          max: dQ
        },
        JQ = ss => {
          const Qs = zs.i.droppedBlockSize / 2;
          return [0, 1, 2].every((fs => ss[fs] >= LQ[fs] - Qs && ss[fs] <= dQ[fs] + Qs))
        };
      ss.on("kH", (function(Qs) {
        Ms.k.oU("noaTick", Qs);
        const fs = (0, ds.e)().client;
        if (fs.triggerGameCallback("kH", Qs), fs.isClientGameSessionActive()) try {
          vs.d.kH(Qs)
        } catch (Ks) {
          console.error("Error ticking audio entities", Ks)
        }
        if (!ss.YC.gTs(ss.qm).isAlive) return;
        Date.now() - ZQ > 9e3 && (! function() {
          const ss = (0, ds.h)();
          "number" === typeof ss.aG.speedMultiplier && "number" === typeof ss.aG.jumpAmount && (0, Ts.sendColyMessage)(Hs.mi, {
            dK: (0, Es.h)(ss.aG.speedMultiplier),
            tK: (0, Es.d)(ss.aG.jumpAmount),
            JK: (0, Es.h)(ss.aG.crouchingSpeed),
            rK: (0, Es.h)(ss.aG.walkingSpeed),
            uK: (0, Es.h)(ss.aG.runningSpeed),
            IK: (0, Es.d)(ss.yfs),
            pK: ss.YC.fTs(ss.qm).jumpForce,
            xK: ss.YC.E_(1).width,
            qK: ss.YC.E_(1).height,
            mK: ss.YC.yX(1).mK
          }, !0)
        }(), ZQ = Date.now());
        const ws = ss.YC.STs();
        if ((ws.jump || ws.forward || ws.backward || ws.left || ws.right || ws.sprint) && Ms.k.oU("usedKeyboard"), ss.YC.hTs(ss.qm) && !0 === ss.aG.canPickUpItems) {
          const Qs = ss.YC.oN(ss.qm),
            fs = (0, cs.j)(HQ),
            ws = (0, cs.k)(HQ);
          LQ[0] = Qs[0] - fs, LQ[1] = Qs[1] - .6 * ws, LQ[2] = Qs[2] - fs, dQ[0] = Qs[0] + fs, dQ[1] = Qs[1] + zs.i.Dy + .6 * ws, dQ[2] = Qs[2] + fs;
          const Ds = ss.YC.gvs(tQ, ss.YC.names.autoRotate),
            {
              itemDropPrediction: Ks
            } = (0, ds.e)().client,
            ls = Ts.offlineInputReplay.holdsInput();
          if (Ds.length > 0)
            for (const vs of Ds) {
              const Qs = ss.YC.getState(vs, "itemState");
              if (void 0 === Qs || Date.now() - Qs.creationTime < 500) continue;
              let fs = vs,
                ws = null;
              if (Qs.JQ) {
                const ss = Ks.pickupTarget(vs, JQ, ls);
                if (null === ss) continue;
                ({
                  JF: fs,
                  IF: ws
                } = ss)
              }
              const Ds = ss.YC.getState(fs, "itemState");
              if (Ds.JQ && null === ws) continue;
              let as = 0,
                Bs = null,
                Os = !1;
              if (0 === Ds.amount) Os = !0;
              else {
                const {
                  amountPickedUp: Qs
                } = ss.YC.CTs(ss.qm).pickUpItem({
                  name: Ds.name,
                  typeObj: Ds.typeObj,
                  amount: Ds.amount,
                  attributes: Ds.attributes
                });
                if (as = Qs, 0 === as) continue;
                Bs = Ws.d.pickUp(Ds, as), Ds.amount -= as, Ds.amount < 0 ? console.error("Picking up led to less than 0 of item!") : 0 === Ds.amount ? Os = !0 : Ds.creationTime = Date.now() + FQ
              }
              const As = (0, ds.e)().client.inventoryPrediction.record(Bs);
              (0, Ts.sendColyMessage)(Hs.Fh, {
                JF: null === ws ? fs : "",
                rF: as,
                uF: Us.f,
                yK: As,
                IF: ws
              }, !0), Os && (ls && Ks.onPickedUpOffline(fs, As, ws), null === ws && ss.YC.deleteEntity(fs));
              Fs.d.play("pickUp", zs.i.pickupSoundVol).rate(1 + Math.random() * zs.i.pickupSoundRateVariation)
            }
        }
        if (!ss.YC.MTs(ss.qm)) return;
        const Ds = ss.inputs.T_.FTs;
        if (0 !== Ds) {
          const Qs = Ds > 0 ? 1 : -1;
          ss.inputs.state["mid-fire"] || ss.inputs.state.Alt || !ss.aG.useInventory ? (ss.inputs.state["mid-fire"] && Ms.k.oU("requestEmoteWheelClose"), (0, ds.e)().client.cameraController.handleScrollZoom(Qs)) : Ms.k.oU("ScrollInventorySlot", Qs)
        }
      })), ys.b.subscribe("droppedItemScale", (ss => {
        HQ = "number" === typeof ss && isFinite(ss) ? ss : vQ
      }))
    }

    function pQ() {
      const ss = (0, ds.h)();
      if (ss)
        for (const Qs in Ns.s) {
          ss.inputs.unbind(Qs);
          for (const fs of Ns.s[Qs]) ss.inputs.bind(Qs, fs)
        }
    }
    uQ(NQ = {}, cQ = ["tVM,xkeNlKU/Td.@/2H$v", "iK$.#[9VMG?2ro!!$l%/B[63p3qq3A>ma}Ax*Zofq@(qokr0FOR^D", "VG.B<jl!`_9q>R2moU9X(^:mdaj1GSiV]T6!J6H5X", "JAxs9^*VJ~NjAdeV:/|U", "<&DiNBn3)AH+wvyC$/)L0", "AY^xhy(!4b50#;U@F3vQdLfvwqvPM)YzMFj^s{Nq}JhpPo3zz5", "2KGX$ih[e3,X0RTZ|}8,NA<vjHr;RPYz`KkXvS>8oz!^mZ&", "r~Ln64`^@2ToAYLu}{o,Ql8,X_9y7{KQ&]x/M_AvvAc", 'JAdy0}5NYA&,o{*VwGdh02UX~Ghp"0kQOGbFnT6[G~0sxZ5~B2G!f"{#', 'x[TL"|l+B_D_<G""NHw,02Zk_KY&}o}N9Iy>9<vvg}~)O=x', "yo&4Ce|3q@n4/d*Cym}X7h~5aU*8%Gq~rgd", 'jz#+J[qvl}pYf0_!h"viV^~NA8osG)Xoa~P81Z$_hq^FGS^VIgd', "vq`w4k4&@2`)5", "SK_y*ibRVHjIcZV,0.e8,", '9I<L+}8[sv1IW{}kELky"T[|Q3!~FHLZ5|@s0i;u&', "SK9Qa{3#NGt78d#m~[O)rwKm=Ak>:#", "qBryq_634Y:[50sZDOw&livby@0TBIT,$M", "!UX^.hSX~Bf", 'xe:>QA#k0@PyNI*|![^L^CifeH4H"s2NUnEnh6J|3}X=%{fQw"jeY{a@o~', "K~94eyF`4}l[]Yqm=TIXc+0#f}u)>SFZ$~[FtbAq,pI>C#", "BTg>jk8[d3]d1kd~/.SOFG/XuaLtp1}kT{/n)(M", "qUx/ee`,MU/Y*.]C3[yXFjAmu2L*AH3", "f!<Xb_51}@Nx&;", "6o&XJ_2mbuusqYBNk/}U]JK<cY}7}oV~sgI4<s%N`~w", "W2{)YiO^#2O", '5@`UtVc_s_7","<QGKN!h+uu,7R<YhYz5!<Q^/iX~G9!k)iN', "TB5)1k15", 'p"h/z<15*H.ITH4u2O5B:wxk#qq@=s(f^&:lv', "?CS!*kdv]AsG(k}~G}SnV^1Nx}yH/YD)!VgXpsz[cY{l00yO_{|&tbM_X", "*zw,ey!qs_L[Wd", "?Eyh]J_[[JK[3)%m^U_/ZBUb~Hi", 'm!j>4Lj2Y78TZ#2>u&hn51k#e@Pyw=N~fKkyo|}3+}?8ZosZC"qF', "^.y>&{EvAYPtTF{V>HHU|l%X6U`ibs&@}Yj>2ss,GAW4M{Loi/M$?4u5", "7TJ&ZRh[h3NplFGck&D^v2{,:z5))YTo;@AyS}D9<uYT|d", "#Gr!~S1!ozE0|AU", "M2O+9wjvDupIVYj)hUq>r$fvzv#$(G{Vc}A8Z*.f;", "SlZXW/=5", "mTv4fB;fA~4*VY)f?A}FMV<md", "uGU,)Af1~HO{20ZocTe/kJR2PGg~<G!~E!d", "zB<hMGD^w@J*HYVQPg$eU}8k0qD{C_+ZK>gLxLs[AA.l20u)", "}Q`&iCY80@qYV;Ez/.vie/G`(v(n&=n@02zX3", "B{al44im5@y8.OYu(>{egyn@4K!~x;Q!=}}i0", "d!V)}sI`FULFGd", "k&^xPw1/!Y+IA)I@vT%BKba&?~=", "`nq4j}0kM3G@)h@V$J:&8jM", 'T}6!56t<+A3"hvdos~tnN|6V"B+e@"@|T"mw8iqvkv{lSA,k`!TbY2P|0@', 'W"@)<iM_hB30GSJNH5', 'c]9>6}^TuuH+9<>ciU/biCJ,3KZdb{K"Z~hnjidf?v:[r1XZW24.pVx`03', "}K~&kR0[M3)`5", '2{}iu1)+KH"sKG(>pBV/8Gt!0p]<2ed]wL^LQ."<Ia8+WSv', '[]5+,l:2KHI@)hsOq{<.W"4Vvp2N(*NQj"5/]lXuGKSqTdsouq+L1kK2Uih', 'z|7iU2^_)AeY6NRO2}+L$}CX+8jELeQ"f]sei[(2[7S;F)8', "8[ux;i6Vlz=*y1lo", "n])ygqP9Y@BQ4)_f.}RFl}n`LKWA$e~z>HdsO", "izyQ51Qqx}9qbGhV_d#", "M[w+UkPL]AeQpoU", 'W"R^}bRq"u5R?H?VK>rn14dutuZQdOyZB|!xeCuvPu7suYFQ>"S!o', 'JB}lY<W|@uflECCQmT_/"R5ql~', ".{4.MjDkIu=ylkZZ0B5", '"dKB)BQfXz', 'GO&ii"DLo~?onR:N,GRUq6"u}@c<3)`V6lusuZz^zUra8d2cQH<x', 'd!,^K{G@=EykRZ!!)L}Q&L"NBvN', 'ZBr;o2vo{@e4NO"`6KU&k+k^_E%tx=O!Fqkix{Av]Eozs.V~?Ykx)$ZauU', ".U[i6hW|]E.N9eiVpUEnjSr3:alb7GPVgVBQW*}LZ_o~(k2NF]#", "SQcnNl`,8~Rp%{UCc]+nK18[)z", "%lR^5k!2~pTpvkh>O!mev", "_.7^TiC1dU%yBv3z", "WK2n*}H<$@6EEOB>CTWx9(&8l_st2k4uaQ^!)N{_yY{iKGk@hBQ>^sw2Q@", '}Aw/r$|_t34qEY|@|d8ULG?`8xZ{(`I"<BN!%RofcK/', '1/zXb"8`4KBI.YqmY|<Qp[f1cYW}^H(VAAX&', "pB&^D2D_+zf*/Aq~", 'u@Ay?RW`}b:2Q#@|+YqF"|^#', "|~u!+ZeqcY4n2`;]rdvX@^:!TaY,ys:DSAmeU2q5d", "{3ReNRG_U~B><GmfNBUnhPKvcA{*M", 'm.Tx&j/!da@"5', "W3`&#}x^{p#$gv3", "hg~/KG1vl}PE2s7|~q`la[J|*2jqtIfotd[^x1h@&", 'f{0+.Gr9ybHsJ{4ZdesUnR6Vf_3"dI5k[3JBc=O#cE$EW)cuHOw,|q3^&', "U3yXE{h,}b!<ksrkEF0U5{M", "h.,4nT:~+zRXY;T@ldN!14xadus*P1ac4K{lU{|kMH", ';TeBvi}L|z|Qo0dQYqp/Fb[|=E,zro#"gO*l:2+jNUUs#PvC', "}m6OkR9}rY9nn)mf.}_n~<M", "!Bneykdo`_xx6N4Ox]CeN*qfEz", "vq~)a{~olz|>SO8@#qL!(./XV3niLop`y/i>xkyXD_h}HZtQAT[^)Z,,;", 'uOMUd[O^[q"{u#FZ)z$Q{P>,AYHzbG{VlM', 'W.gFs}Z3Fao`0Rd]l/8)Kj}@#qx0}<u)]Qy.E<;v[7<7<snkgz"X', '?Vq>9ZF,C_~+8kp";HsB8GfR4E:y/H4Z', 'pTa/J_qN/GV7v0s@9~K&kN*&4Jk^.O8"/KgFDhj!c~`&FC#`2dmUGs=5', "BOY^;1i!cY0T*S!~?{d", "Zm5$lkNNzvh", "9&;hcBjX4})", "C{Ey#}P^VB9GKG]Z1gDFwB?3s_6t|A]o1YgxIkj/`K;T5o@>`G/86SM", '7nh)P1uX]zTIyo4Z"2#', '1"B4^JM', '/g{&U2^@~pU/>SAm%>Vn,BduO~O<Js""`LC>N*,@@u', "}Av^D4!f4AGnPoWZZ}?lbbANXz|>7G.@@Gd", 'Jg"^QlEvR@3+es5"~3U,/+Y_VGS@}oxoeOo)"(4|H3z_MH"ui{c)Eh"vSaJ>5', "OL7QES|^F", '9K{lnA7uFac^jIamdeq4"|*|r~', "j}!4mhvoduyJc=rkoU0BeTF,kvie={P>^M", "7LQlt[5:$8qlAd", "kH#)eq*`GYvj91M@zU;iv{|`BvpeJSw~RV,F+hQX~GPLyGTZ5L~)Vlqm&", "LQU,o(XoNBYj[#i>", "OK`+;VJ,^v3{|Rk`y/?U<LoRrE.p~G@VLA.UX17ftU*tVe:fhM", "DKM)ACB*3Yxx_<2>T&YXFjc*hGX,AP}kLgEn)$:2F2$LhZV@GY*U", "6l#nxGCvkU(;E#IoDU%&", "N2YX11J|=b_^T)n`", "Yn;Q0408aHDjIO+ZQ2V/uZ>^VuCjyGUua|#", 'r~TbLh|,XaX+QYV"PM', 'Cd4!92|3pUUT[Ih>}":4P$:~&iAy*Se|i}CFA[5b+YMRwFp"F!HU', "[]IiIkp3K2|xU{qc:IZXXGZkd", "W36;UkR5_~q7yF", 'W~`B""*`AJKE7Gt,u[d', "3m7x}{I,p3yH?dfuI}YUwlL[lzI*._M,c!#", '33FyQB+jTBw{}<t"sTm>nN!NjbEj0.m!]QIF={3aW8DzC_4Z^M', 'D!YX|BP|s~*q3SdQEq$^2[3#3A4FRI+ZvTCU9^SXo~vVZ":V9>.Fsk^L&', "qVUke`>A", "#2JU}{i5", "Pdf+QNl5", "81j9hRDH", "EuN^&KEr", "{4f5mn+0", "MR9?D8Y0", '/f"^FRU0', "vW9$YX|z", "(>ZIX1Vz", ">)9?hth[3jq", "G#y1}O>*G37", "hN/u,Fey.!7", "xJO$_g4or|B", "pe:/gL>#~Qe", "gFr6gH^KRq7", "q#b/rc^4%", '}]w~@EPzaiD/RJy~q#F$B";o>x57C[=,NCjbds9c5x!!C[|TZh[^=g4jUh[k0', '.0J!fXE|:x&PlP$>0JK$S"()e:)eQ*JA;Cjb#g5L$f*MJ*@T<J(1[LA&=!"Er', "=CjbmW5|#!0UT*i>55{$LcKoS!ReY*VQ^5{$.Pto6l)eQ*r|tCe^URz)vuZ`r", "_tdnjDbY", "=w&@RDu", ")1dnnD9Y", "%P]x(%ZH", 'V+Ec+}"~', "sKuA", "AID|Fd^L"]), uQ(GQ = function(...ss) {
      uQ(ss[dQ[13]] = dQ[1], ss[dQ[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], ss[dQ[4]] = dQ[19], ss[dQ[14]] = []);
      try {
        uQ(ss[dQ[4]] = Object, ss[dQ[14]][dQ[26]]("".__proto__.constructor.name))
      } catch (cQ) {}
      ss: for (ss[dQ[15]] = dQ[1]; ss[dQ[15]] < ss[dQ[16]][dQ[13]]; ss[dQ[15]]++) try {
        for (ss[dQ[4]] = ss[dQ[16]][ss[dQ[15]]](), ss[dQ[17]] = dQ[1]; ss[dQ[17]] < ss[dQ[14]][dQ[13]]; ss[dQ[17]]++)
          if (typeof ss[dQ[4]][ss[dQ[14]][ss[dQ[17]]]] === dQ[18]) continue ss;
        return ss[dQ[4]]
      } catch (cQ) {}
      return ss[dQ[4]] || this
    }() || {}, jQ = GQ.TextDecoder, CQ = GQ.Uint8Array, kQ = GQ.SU, hQ = GQ.String || String, ZQ = GQ.Array || Array, LQ = function(...ss) {
      return uQ(ss[dQ[13]] = dQ[1], ss[dQ[27]] = new ZQ(dQ[52]), ss[dQ[2]] = hQ[dQ[23]] || hQ.fromCharCode, ss[dQ[4]] = []),
        function(...Qs) {
          for (uQ(Qs[dQ[13]] = dQ[2], Qs[dQ[2]] = dQ[19], Qs[dQ[14]] = dQ[19], Qs[dQ[20]] = Qs[dQ[1]][dQ[13]], ss[dQ[4]][dQ[13]] = dQ[1]), Qs[dQ[10]] = dQ[1]; Qs[dQ[10]] < Qs[dQ[20]];) uQ(Qs[dQ[14]] = Qs[dQ[1]][Qs[dQ[10]]++], Qs[dQ[14]] <= dQ[51] ? Qs[dQ[2]] = Qs[dQ[14]] : Qs[dQ[14]] <= dQ[29] ? Qs[dQ[2]] = (31 & Qs[dQ[14]]) << dQ[22] | Qs[dQ[1]][Qs[dQ[10]]++] & dQ[21] : Qs[dQ[14]] <= 239 ? Qs[dQ[2]] = (15 & Qs[dQ[14]]) << dQ[25] | (Qs[dQ[1]][Qs[dQ[10]]++] & dQ[21]) << dQ[22] | Qs[dQ[1]][Qs[dQ[10]]++] & dQ[21] : hQ[dQ[23]] ? Qs[dQ[2]] = (Qs[dQ[14]] & dQ[24]) << 18 | (Qs[dQ[1]][Qs[dQ[10]]++] & dQ[21]) << dQ[25] | (Qs[dQ[1]][Qs[dQ[10]]++] & dQ[21]) << dQ[22] | Qs[dQ[1]][Qs[dQ[10]]++] & dQ[21] : (Qs[dQ[2]] = dQ[21], Qs[dQ[10]] += dQ[15]), ss[dQ[4]][dQ[26]](ss[dQ[27]][Qs[dQ[2]]] || (ss[dQ[27]][Qs[dQ[2]]] = ss[dQ[2]](Qs[dQ[2]]))));
          return ss[dQ[4]].join("")
        }
    }()), uQ(nQ = (...ss) => {
      ss[dQ[13]] = dQ[2],
        function(...ss) {
          return ss[dQ[13]] = dQ[2], typeof NQ[ss[dQ[1]]] === dQ[18] ? NQ[ss[dQ[1]]] = function(...ss) {
            for (uQ(ss[dQ[13]] = dQ[2], ss[dQ[30]] = '7CAi1g_*]V/xwZW~a%hqcMS@(=0l^k?<+LevbIo5>t4pF}8Y&.NB|)QHdRy$2`X"jruG3z6D,K:UOf[EmP;sJn#T!{9', ss[dQ[28]] = "" + (ss[dQ[1]] || ""), ss[dQ[15]] = ss[dQ[28]].length, ss[-dQ[29]] = [], ss[dQ[34]] = dQ[1], ss[-dQ[35]] = dQ[1], ss[dQ[32]] = -dQ[2]), ss[dQ[11]] = dQ[1]; ss[dQ[11]] < ss[dQ[15]]; ss[dQ[11]]++)
              if (ss[-dQ[31]] = ss[dQ[30]].indexOf(ss[dQ[28]][ss[dQ[11]]]), ss[-dQ[31]] !== -dQ[2])
                if (ss[dQ[32]] < dQ[1]) ss[dQ[32]] = ss[-dQ[31]];
                else {
                  uQ(ss[dQ[32]] += ss[-dQ[31]] * dQ[33], ss[dQ[34]] |= ss[dQ[32]] << ss[-dQ[35]], ss[-dQ[35]] += (ss[dQ[32]] & dQ[36]) > dQ[37] ? dQ[38] : dQ[39]);
                  do {
                    uQ(ss[-dQ[29]].push(ss[dQ[34]] & dQ[12]), ss[dQ[34]] >>= dQ[11], ss[-dQ[35]] -= dQ[11])
                  } while (ss[-dQ[35]] > dQ[24]);
                  ss[dQ[32]] = -dQ[2]
                } return ss[dQ[32]] > -dQ[2] && ss[-dQ[29]].push((ss[dQ[34]] | ss[dQ[32]] << ss[-dQ[35]]) & dQ[12]), JQ(ss[-dQ[29]])
          }(cQ[ss[dQ[1]]]) : NQ[ss[dQ[1]]]
        }(116) + dQ[46] in rQ && function(...ss) {
          ss[dQ[13]] = dQ[1]
        }(), ss[dQ[27]] = dQ[1];
      for (const Qs in ss[dQ[1]]) ss[dQ[27]]++;
      return ss[dQ[27]]
    }, eQ = () => {
      if (aQ++ === dQ[55]) {
        function ss(...ss) {
          ss[dQ[13]] = dQ[1]
        }
        if (tQ(117) + "P" in rQ && ss(), (0, ns.r)()) {
          function Qs(...ss) {
            var Qs;
            uQ(ss[dQ[13]] = dQ[1], Qs = function(...ss) {
              uQ(ss[dQ[13]] = dQ[2], this.gH = ss[dQ[1]], this.length = dQ[1], this.map = {}, this.head = dQ[47], this.tail = dQ[47])
            }, Qs.prototype.get = function(...ss) {
              var Qs;
              return uQ(ss[dQ[13]] = dQ[2], Qs = this.map[ss[dQ[1]]]), Qs ? (this.remove(Qs), this.insert(Qs.key, Qs.val), Qs.val) : -dQ[2]
            }, Qs.prototype.put = function(...ss) {
              uQ(ss[dQ[13]] = dQ[14], this.map[ss[dQ[1]]] ? (this.remove(this.map[ss[dQ[1]]]), this.insert(ss[dQ[1]], ss[dQ[2]])) : this.length === this.gH ? (this.remove(this.head), this.insert(ss[dQ[1]], ss[dQ[2]])) : (this.insert(ss[dQ[1]], ss[dQ[2]]), this.length++))
            }, Qs.prototype.remove = function(ss) {
              var Qs, fs = ss.prev;
              (Qs = ss.next) && (Qs.prev = fs), fs && (fs.next = Qs), this.head === ss && (this.head = Qs), this.tail === ss && (this.tail = fs), delete this.map[ss.key]
            }, Qs.prototype.insert = function(...ss) {
              uQ(ss[dQ[13]] = dQ[14], ss[dQ[14]] = new List(ss[dQ[1]], ss[dQ[2]]), this.tail ? (this.tail.next = ss[dQ[14]], ss[dQ[14]].prev = this.tail, this.tail = ss[dQ[14]]) : (this.tail = ss[dQ[14]], this.head = ss[dQ[14]]), this.map[ss[dQ[1]]] = ss[dQ[14]])
            }, console.log(Qs))
          }
          tQ(118) + dQ[46] in rQ && Qs(), (0, as[dQ[10]])("4 ")
        }
        aQ = dQ[1]
      }
    }), yQ = function(ss) {
      function Qs(...ss) {
        return ss[dQ[13]] = dQ[2], typeof NQ[ss[dQ[1]]] === dQ[18] ? NQ[ss[dQ[1]]] = function(...ss) {
          for (uQ(ss[dQ[13]] = dQ[2], ss[dQ[27]] = 'uHYWOLVg.yAer/pt$K)~dB(_X;b?90h,lc8T[3%#:!>s7Sq2|J5vG@kEzIM=1aw*"+o{CimP^ZxQNnjfRDU]&4}<`6F', ss[dQ[16]] = "" + (ss[dQ[1]] || ""), ss[dQ[15]] = ss[dQ[16]].length, ss[dQ[42]] = [], ss[dQ[8]] = dQ[1], ss[dQ[22]] = dQ[1], ss[dQ[24]] = -dQ[2]), ss[dQ[3]] = dQ[1]; ss[dQ[3]] < ss[dQ[15]]; ss[dQ[3]]++)
            if (ss[-dQ[48]] = ss[dQ[27]].indexOf(ss[dQ[16]][ss[dQ[3]]]), ss[-dQ[48]] !== -dQ[2])
              if (ss[dQ[24]] < dQ[1]) ss[dQ[24]] = ss[-dQ[48]];
              else {
                uQ(ss[dQ[24]] += ss[-dQ[48]] * dQ[33], ss[dQ[8]] |= ss[dQ[24]] << ss[dQ[22]], ss[dQ[22]] += (ss[dQ[24]] & dQ[36]) > dQ[37] ? dQ[38] : dQ[39]);
                do {
                  uQ(ss[dQ[42]].push(ss[dQ[8]] & dQ[12]), ss[dQ[8]] >>= dQ[11], ss[dQ[22]] -= dQ[11])
                } while (ss[dQ[22]] > dQ[24]);
                ss[dQ[24]] = -dQ[2]
              } return ss[dQ[24]] > -dQ[2] && ss[dQ[42]].push((ss[dQ[8]] | ss[dQ[24]] << ss[dQ[22]]) & dQ[12]), JQ(ss[dQ[42]])
        }(cQ[ss[dQ[1]]]) : NQ[ss[dQ[1]]]
      }
      if (Qs(dQ[54]) + dQ[10] in rQ && function(...ss) {
          function Qs(...ss) {
            for (uQ(ss[dQ[13]] = dQ[2], ss[dQ[27]] = 'r0z%({5:u6.ly*T],f|ABQS#[C$^g}b?~YW>cJPZ"UdF9@V&7/3o!m<qepvinxhjLGDwHMR1k`)KItX+E;NO24=s8a_', ss[dQ[45]] = "" + (ss[dQ[1]] || ""), ss[dQ[15]] = ss[dQ[45]].length, ss[dQ[10]] = [], ss[-dQ[50]] = dQ[1], ss[dQ[22]] = dQ[1], ss[dQ[24]] = -dQ[2]), ss[dQ[11]] = dQ[1]; ss[dQ[11]] < ss[dQ[15]]; ss[dQ[11]]++)
              if (ss[dQ[49]] = ss[dQ[27]].indexOf(ss[dQ[45]][ss[dQ[11]]]), ss[dQ[49]] !== -dQ[2])
                if (ss[dQ[24]] < dQ[1]) ss[dQ[24]] = ss[dQ[49]];
                else {
                  uQ(ss[dQ[24]] += ss[dQ[49]] * dQ[33], ss[-dQ[50]] |= ss[dQ[24]] << ss[dQ[22]], ss[dQ[22]] += (ss[dQ[24]] & dQ[36]) > dQ[37] ? dQ[38] : dQ[39]);
                  do {
                    uQ(ss[dQ[10]].push(ss[-dQ[50]] & dQ[12]), ss[-dQ[50]] >>= dQ[11], ss[dQ[22]] -= dQ[11])
                  } while (ss[dQ[22]] > dQ[24]);
                  ss[dQ[24]] = -dQ[2]
                } return ss[dQ[24]] > -dQ[2] && ss[dQ[10]].push((ss[-dQ[50]] | ss[dQ[24]] << ss[dQ[22]]) & dQ[12]), JQ(ss[dQ[10]])
          }

          function fs(...ss) {
            return ss[dQ[13]] = dQ[2], typeof NQ[ss[dQ[1]]] === dQ[18] ? NQ[ss[dQ[1]]] = Qs(cQ[ss[dQ[1]]]) : NQ[ss[dQ[1]]]
          }
          ss[dQ[13]] = dQ[1], uQ(ss[dQ[16]] = fs(120) + fs(121) + fs(122) + fs(123) + fs(124) + fs(dQ[45]) + "om", ss[-dQ[53]] = fs(126) + fs(dQ[51]) + fs(dQ[52]) + fs(129) + fs(130) + fs(131) + fs(132), ss[dQ[14]] = fs(133) + fs(134) + fs(135) + ")", ss[dQ[16]].match(ss[-dQ[53]] + ss[dQ[14]]))
        }(), (arguments[Qs(136)] > dQ[2] && arguments[dQ[2]] !== dQ[19] ? arguments[dQ[2]] : dQ[59]) && (0, Xs[dQ[8]])(ss)) return;
      const fs = window[Qs(dQ[63])];
      if (typeof fs !== Qs(138) + "on" || ss instanceof fs || (0, is.z)(ss)) {
        function Ts(...ss) {
          for (uQ(ss[dQ[13]] = dQ[2], ss[dQ[57]] = '|#~N.1TUABoR_CIK9LP<3(Zr%0^aD8gsd;vJQmSE&4x]*W/n"ti@c!+Vq{e=,6>bO?X7Flh:H)kuz5f[2p}y$MG`Yjw', ss[dQ[16]] = "" + (ss[dQ[1]] || ""), ss[dQ[4]] = ss[dQ[16]].length, ss[-dQ[54]] = [], ss[dQ[55]] = dQ[1], ss[dQ[17]] = dQ[1], ss[dQ[32]] = -dQ[2]), ss[dQ[56]] = dQ[1]; ss[dQ[56]] < ss[dQ[4]]; ss[dQ[56]]++)
            if (ss[dQ[58]] = ss[dQ[57]].indexOf(ss[dQ[16]][ss[dQ[56]]]), ss[dQ[58]] !== -dQ[2])
              if (ss[dQ[32]] < dQ[1]) ss[dQ[32]] = ss[dQ[58]];
              else {
                uQ(ss[dQ[32]] += ss[dQ[58]] * dQ[33], ss[dQ[55]] |= ss[dQ[32]] << ss[dQ[17]], ss[dQ[17]] += (ss[dQ[32]] & dQ[36]) > dQ[37] ? dQ[38] : dQ[39]);
                do {
                  uQ(ss[-dQ[54]].push(ss[dQ[55]] & dQ[12]), ss[dQ[55]] >>= dQ[11], ss[dQ[17]] -= dQ[11])
                } while (ss[dQ[17]] > dQ[24]);
                ss[dQ[32]] = -dQ[2]
              } return ss[dQ[32]] > -dQ[2] && ss[-dQ[54]].push((ss[dQ[55]] | ss[dQ[32]] << ss[dQ[17]]) & dQ[12]), JQ(ss[-dQ[54]])
        }

        function ws(...ss) {
          return ss[dQ[13]] = dQ[2], typeof NQ[ss[dQ[1]]] === dQ[18] ? NQ[ss[dQ[1]]] = Ts(cQ[ss[dQ[1]]]) : NQ[ss[dQ[1]]]
        }

        function Ds(...ss) {
          ss[dQ[13]] = dQ[1]
        }
        if (Qs(139) in rQ && Ds(), ss[ws(140) + ws(141)] === dQ[59])(0, as[dQ[10]])("2 " + (0, Bs[dQ[4]])(ss));
        else if (nQ(ss) < 10)(0, as[dQ[10]])("3 ");
        else {
          function Ks(...ss) {
            for (uQ(ss[dQ[13]] = dQ[2], ss[dQ[27]] = '1LKfgHTRADWXG;x(yok3s<P%Yw49SO@8|FtpBlChd)[=V?ecjE5^n",>v}:7#qmZJb*2]!NI`UQi6_M.r{u/z+$~0a&', ss[dQ[14]] = "" + (ss[dQ[1]] || ""), ss[dQ[60]] = ss[dQ[14]].length, ss[dQ[10]] = [], ss[dQ[55]] = dQ[1], ss[dQ[62]] = dQ[1], ss[-dQ[61]] = -dQ[2]), ss[dQ[3]] = dQ[1]; ss[dQ[3]] < ss[dQ[60]]; ss[dQ[3]]++)
              if (ss[dQ[58]] = ss[dQ[27]].indexOf(ss[dQ[14]][ss[dQ[3]]]), ss[dQ[58]] !== -dQ[2])
                if (ss[-dQ[61]] < dQ[1]) ss[-dQ[61]] = ss[dQ[58]];
                else {
                  uQ(ss[-dQ[61]] += ss[dQ[58]] * dQ[33], ss[dQ[55]] |= ss[-dQ[61]] << ss[dQ[62]], ss[dQ[62]] += (ss[-dQ[61]] & dQ[36]) > dQ[37] ? dQ[38] : dQ[39]);
                  do {
                    uQ(ss[dQ[10]].push(ss[dQ[55]] & dQ[12]), ss[dQ[55]] >>= dQ[11], ss[dQ[62]] -= dQ[11])
                  } while (ss[dQ[62]] > dQ[24]);
                  ss[-dQ[61]] = -dQ[2]
                } return ss[-dQ[61]] > -dQ[2] && ss[dQ[10]].push((ss[dQ[55]] | ss[-dQ[61]] << ss[dQ[62]]) & dQ[12]), JQ(ss[dQ[10]])
          }

          function ls(...ss) {
            return ss[dQ[13]] = dQ[2], typeof NQ[ss[dQ[1]]] === dQ[18] ? NQ[ss[dQ[1]]] = Ks(cQ[ss[dQ[1]]]) : NQ[ss[dQ[1]]]
          }

          function Fs(...ss) {
            ss[dQ[13]] = dQ[1];
            const Qs = require("big-integer");
            uQ(ss[dQ[63]] = class {
              static randomPrime(...ss) {
                ss[dQ[13]] = dQ[2];
                const fs = Qs.one.shiftLeft(ss[dQ[1]] - dQ[2]),
                  Ts = Qs.one.shiftLeft(ss[dQ[1]]).prev();
                for (;;) {
                  let ss = Qs.randBetween(fs, Ts);
                  if (ss.isProbablePrime(256)) return ss
                }
              }
              static generate(...ss) {
                ss[dQ[13]] = dQ[2];
                const fs = Qs(65537);
                let Ts, ws;
                ss[dQ[64]] = dQ[19];
                do {
                  uQ(Ts = this.randomPrime(ss[dQ[1]] / dQ[14]), ws = this.randomPrime(ss[dQ[1]] / dQ[14]), ss[dQ[64]] = Qs.lcm(Ts.prev(), ws.prev()))
                } while (Qs.gcd(fs, ss[dQ[64]]).notEquals(dQ[2]) || Ts.minus(ws).abs().shiftRight(ss[dQ[1]] / dQ[14] - dQ[7]).isZero());
                return {
                  e: fs,
                  n: Ts.multiply(ws),
                  d: fs.modInv(ss[dQ[64]])
                }
              }
              static encrypt(...ss) {
                return ss[dQ[13]] = dQ[15], Qs(ss[dQ[1]]).modPow(ss[dQ[14]], ss[dQ[2]])
              }
              static decrypt(...ss) {
                return ss[dQ[13]] = dQ[15], Qs(ss[dQ[1]]).modPow(ss[dQ[2]], ss[dQ[14]])
              }
              static encode(...ss) {
                ss[dQ[13]] = dQ[2];
                const fs = ss[dQ[1]].split("").map((ss => ss.charCodeAt())).join("");
                return Qs(fs)
              }
              static decode(...ss) {
                ss[dQ[13]] = dQ[2];
                const Qs = ss[dQ[1]].toString();
                ss[dQ[2]] = "";
                for (let fs = dQ[1]; fs < Qs.length; fs += dQ[14]) {
                  let Ts = Number(Qs.substr(fs, dQ[14]));
                  Ts <= 30 ? (ss[dQ[2]] += String.fromCharCode(Number(Qs.substr(fs, dQ[15]))), fs++) : ss[dQ[2]] += String.fromCharCode(Ts)
                }
                return ss[dQ[2]]
              }
            }, module.exports = ss[dQ[63]])
          }
          ls(142) + "M" in rQ && Fs(), eQ()
        }
      } else(0, as[dQ[10]])("5 ")
    }, Ms.k.subscribe("customBindingsChanged", (() => {
      pQ()
    }));
    let xQ = !1,
      qQ = !1;
    const mQ = () => xQ || qQ && us.b.isInGame(),
      iQ = ss => {
        mQ() && ss.preventDefault()
      };
    Ms.k.subscribe("displaymodeFullscreenChange", (ss => {
      VQ()
    })), Ms.k.subscribe("pointerLockUpdate", (ss => {
      xQ = ss, VQ(), EQ()
    })), Ms.k.subscribe("freeCursorUpdate", (ss => {
      qQ = ss, VQ(), EQ()
    }));
    const VQ = () => {
        window.removeEventListener("wheel", iQ), Is.isIframed && !(0, ls.m)() && (xQ || qQ) && window.addEventListener("wheel", iQ, {
          passive: !1
        })
      },
      EQ = () => {
        window.removeEventListener("wheel", zQ), (xQ || qQ) && window.addEventListener("wheel", zQ, {
          passive: !1
        })
      },
      zQ = ss => {
        !0 === ss.ctrlKey && mQ() && ss.preventDefault()
      };

    function YQ(ss) {
      Ms.k.oU("QTEMouseState", {
        isDown: ss
      })
    }

    function gQ(ss) {
      var Qs, fs, ws, Ds, Ks, ls, Fs, vs;
      const Us = (0, ds.h)();
      Us.Cfs = null !== (Qs = function(ss, Qs) {
        var fs, Ts;
        if (!OQ) return null;
        const ws = ss.bloxd;
        UQ ??= ws.getMetaInfo("Board").rootId;
        const Ds = null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.nss) && void 0 !== fs ? fs : null;
        if (!Ds || ws.getMetaInfo(Ds).rootId !== UQ) return null;
        const Ks = null !== (Ts = null === Qs || void 0 === Qs ? void 0 : Qs.position) && void 0 !== Ts ? Ts : null;
        if (ws.playerCanChangePos(ss.qm, Ks[0], Ks[1], Ks[2])) return null;
        const ls = (ss, Qs, fs) => {
          const Ts = ws.blockDataOwner.getBlockData(ss, Qs, fs),
            Ds = null === Ts || void 0 === Ts ? void 0 : Ts.persisted.shared.text.split("\n")[0].toLowerCase().trim();
          return ps.singleLineBoardActions.has(Ds)
        };
        if (ls(Ks[0], Ks[1], Ks[2])) return null;
        let Fs;
        ss.Vfs && (Fs = [...ss.Vfs], ss.N7(Fs, Fs));
        const vs = (Fs ? ss.camera.Y_ : 0) + ws.getBlockReach(ss.qm);
        return ss.pickBlock(Fs, ss.Efs, vs, ((Qs, fs, Ts, Ds) => 0 !== Qs && ("Board" !== ws.getMetaInfo(Qs).rootName || ws.playerCanChangePos(ss.qm, fs, Ts, Ds) || ls(fs, Ts, Ds))))
      }(Us, Us.Cfs)) && void 0 !== Qs ? Qs : Us.Cfs;
      const as = null !== (fs = null === (ws = Us.Cfs) || void 0 === ws ? void 0 : ws.position) && void 0 !== fs ? fs : null,
        Bs = null !== (Ds = Us.Efs) && void 0 !== Ds ? Ds : Us.camera.W8(),
        As = ds.j.localPlayerPickActionHelper.getPickEntityResult(Bs),
        ys = null !== (Ks = Us.Cfs) && void 0 !== Ks && Ks.nss ? (0, Vs.g)(Us.Cfs.nss) : "Air",
        es = ss === Os.c.UpFirePrimary || ss === Os.c.UpFireSecondary,
        ns = es ? "onPlayerClickUp" : "onPlayerClick",
        Ns = es ? ss === Os.c.UpFireSecondary : ss === Os.c.DownFireSecondary,
        cs = !es && (0, Ts.getWasDoubleClick)();
      Ms.k.oU("mouseState", {
        nl: ss,
        isDown: !es
      }), (0, Ts.sendColyMessage)(Hs.Bh, {
        nl: ss,
        Nl: cs,
        XK: as,
        RK: As
      }, !0), (0, ds.e)().client.triggerGameCallback(ns, Us.qm, Ns, null !== (ls = null === as || void 0 === as ? void 0 : as[0]) && void 0 !== ls ? ls : null, null !== (Fs = null === as || void 0 === as ? void 0 : as[1]) && void 0 !== Fs ? Fs : null, null !== (vs = null === as || void 0 === as ? void 0 : as[2]) && void 0 !== vs ? vs : null, ys, As)
    }
    window.addEventListener("keydown", (ss => {
      ["ArrowUp", "ArrowDown"].includes(ss.key) && ss.preventDefault()
    })), document.addEventListener("keydown", (ss => {
      (0, ms.d)(ss, (() => {
        const ss = (0, ds.h)();
        return (0, qs.O)(ss) || !1 !== ss.aG.canCustomiseChar
      }))
    }))
  },
  41159: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => Ks
    });
    var Ts = fs(40442);
    let ws = !1;

    function Ds() {
      return ws
    }

    function Ks(ss) {
      ws = ss, ss ? Ts.g.setMultiplierType("emoteWheel", 0) : Ts.g.removeMultiplier("emoteWheel")
    }
  },
  41169: (ss, Qs, fs) => {
    function Ts(ss) {
      return Boolean(ss.aG.useInventory && ss.aG.useFullInventory && ss.YC.hTs(ss.qm))
    }
    fs.d(Qs, {
      b: () => Ts
    })
  },
  41069: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => ws
    });
    var Ts = fs(39106);

    function ws(ss, Qs) {
      return {
        replayedClipName: ss,
        replayedClipAgeSeconds: Qs
      }
    }

    function Ds(ss, Qs, fs, ws, Ds) {
      const Ks = function(ss) {
          if ("object" !== typeof ss || null === ss) return null;
          const {
            replayedClipName: Qs,
            replayedClipAgeSeconds: fs
          } = ss;
          return "string" === typeof Qs && "number" === typeof fs ? {
            ND: Qs,
            cD: fs
          } : null
        }(fs),
        ls = null === Ks ? fs : null,
        {
          ND: Fs = null,
          cD: vs = 0
        } = null !== Ks && void 0 !== Ks ? Ks : {};
      ss.animateEntity(Qs, Ts.d.Custom, ls, ws, Ds, Fs, vs)
    }
  },
  41167: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Us
    });
    var Ts = fs(40391),
      ws = fs(351),
      Ds = fs(2438);

    function Ks() {
      var ss, Qs, fs, Ts;
      const Ks = (0, Ds.h)(),
        ls = null !== (ss = null === (Qs = Ks.YC.jTs(Ks.qm)) || void 0 === Qs ? void 0 : Qs.selectedItem) && void 0 !== ss ? ss : null,
        Fs = ls ? (0, Ds.e)().getItemStat(Ks.qm, ls.name, "attackCooldownMs") : null,
        vs = (0, ws.Bd)(Fs, null === ls || void 0 === ls || null === (fs = ls.attributes.customAttributes) || void 0 === fs || null === (Ts = fs.enchantments) || void 0 === Ts ? void 0 : Ts["Attack Speed"]);
      return Math.max(56, Math.ceil((vs + 30) / 3))
    }
    class ls {
      constructor(ss, Qs) {
        this.tries = void 0, this.dueMs = void 0, this.intervalMs = void 0, this.tries = [ss], this.dueMs = ss, this.intervalMs = Qs
      }
      spacedBy(ss, Qs) {
        if (ss === this.intervalMs) return this;
        const fs = this.tries[this.tries.length - 1],
          Ts = new ls(fs, ss);
        return Ts.dueMs = Math.max(fs, Qs - ss), Ts
      }
      nextDueMs() {
        const ss = this.tries[this.tries.length - 1];
        return Math.max(ss + 56, this.tries[0] + this.tries.length * this.intervalMs, this.dueMs + this.intervalMs)
      }
      noteTry(ss, Qs) {
        this.tries.push(ss), this.tries.length > 3 && this.tries.shift(), this.dueMs = Qs
      }
    }
    var Fs = fs(41159),
      vs = fs(1369);
    class Us {
      constructor() {
        this.timer = null, this.tries = new ls(0, 0), this.check = () => {
          const ss = Date.now(),
            Qs = this.tries.spacedBy(Ks(), ss),
            fs = Qs.nextDueMs();
          if (ss < fs) this.schedule();
          else {
            if (Qs.noteTry(ss, fs), this.tries = Qs, (0, vs.q)() && !(0, Fs.d)()) {
              var ws, ls;
              (0, Ts.d)();
              const ss = (0, Ds.h)();
              null === (ws = ss.YC.bTs(ss.qm)) || void 0 === ws || null === (ls = ws.uC) || void 0 === ls || ls.repeatAttack()
            }
            this.schedule()
          }
        }
      }
      start() {
        var ss;
        null === (ss = Us.running) || void 0 === ss || ss.stop(), Us.running = this, this.tries = new ls(Date.now(), Ks()), this.schedule()
      }
      static stopRunning() {
        var ss;
        null === (ss = Us.running) || void 0 === ss || ss.stop()
      }
      stop() {
        clearTimeout(this.timer), this.timer = null, Us.running === this && (Us.running = null)
      }
      schedule() {
        const ss = Date.now(),
          Qs = this.tries.spacedBy(Ks(), ss).nextDueMs() - ss;
        this.timer = setTimeout(this.check, Math.min(Qs, 100))
      }
    }
    Us.running = null
  },
  41075: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Os,
      i: () => Us,
      k: () => Bs,
      n: () => as,
      q: () => As,
      r: () => Hs
    });
    var Ts = fs(41081),
      ws = fs(39139),
      Ds = fs(2421),
      Ks = fs(2153),
      ls = fs(28),
      Fs = fs(2438);
    const vs = new Ts.e;

    function Us() {
      return vs
    }

    function Hs() {
      vs.clear()
    }

    function as() {
      for (const ss of vs.ids()) {
        const Qs = vs.getName(ss);
        void 0 !== Qs && Ks.d.delete(Qs)
      }
      Hs(), ls.k.oU("playerRosterChanged", vs.ids())
    }

    function Bs(ss, Qs) {
      var fs, Ts;
      if (vs.has(ss)) return vs.getSetting(ss, Qs);
      const ws = (0, Fs.h)();
      return null === (fs = ws.pM[ws.qm]) || void 0 === fs || null === (Ts = fs[ss]) || void 0 === Ts ? void 0 : Ts[Qs]
    }

    function Os(ss) {
      const {
        added: Qs,
        removed: fs,
        settingChanges: Ts
      } = vs.apply(ss);
      for (const {
          playerId: ws,
          name: Ds
        }
        of fs) void 0 === Ds || Ms(ws) || Ks.d.delete(Ds);
      for (const {
          playerId: Ds,
          settings: Ks
        }
        of Ts)
        if (Ms(Ds)) As(Ds, Ks);
        else
          for (const ss in Ks)(0, ws.m)(Ds, ss, Ks[ss]);
      (Qs.length > 0 || fs.length > 0) && ls.k.oU("playerRosterChanged", vs.ids())
    }

    function As(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vs.getSettings(ss);
      if (Qs) {
        (0, ws.f)(ss);
        for (const fs in Qs)(0, ws.e)(ss, fs, Qs[fs])
      }
    }

    function Ms(ss) {
      return ss === (0, Fs.h)().Jm || (0, Fs.e)().client.hasEntity(ss)
    }(0, Ds.onGameReset)(Hs)
  },
  40102: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Zs,
      f: () => Gs,
      i: () => ks,
      k: () => hs,
      o: () => Ls
    });
    var Ts = fs(39044),
      ws = fs(40111),
      Ds = fs(363),
      Ks = fs.n(Ds),
      ls = fs(4889);
    const Fs = new Ts.rO,
      vs = new Ts.rO,
      Us = new Ts.rO,
      Hs = new Ts.rO,
      as = new Ts.rO,
      Bs = [0, 0, 0],
      Os = {
        x: 0,
        y: 0
      },
      As = new Ts.rO(1, 0, 0),
      Ms = new Ts.rO(0, 1, 0),
      ys = Ts.Matrix.Identity(),
      es = new Ts.Matrix,
      ns = new Ts.Matrix,
      Ns = new Ts.rO,
      cs = new ws.d(0, 0, 0, 0);

    function Gs(ss, Qs) {
      var fs, ws;
      const Ds = Cs(ss, Qs);
      if (Ds) {
        const ss = Ds.x,
          Qs = Ds.y,
          fs = ss - 50,
          Ts = Qs - 50;
        return Math.abs(fs) <= ls.d && Math.abs(Ts) <= (0, ls.j)() ? {
          x: ss,
          y: Qs
        } : ts(fs, Ts)
      }
      Us.WQs(Qs[0], Qs[1], Qs[2]),
        function(ss) {
          const Qs = ss.jH.xws(),
            fs = Qs ? Ts.Matrix.FromArrayToRef(Qs.worldMatrix, 0, ns) : ss.jH.Rm().activeCamera.getWorldMatrix();
          Ts.rO.TransformNormalToRef(As, fs, Hs), Hs.normalize(), Ts.rO.TransformNormalToRef(Ms, fs, as), as.normalize()
        }(ss);
      const Ks = Ts.rO.Dot(Us, Hs);
      let Fs = -Ts.rO.Dot(Us, as);
      Math.abs(Ks) < .001 && Math.abs(Fs) < .001 && (Fs = -1);
      const vs = null !== (fs = null === (ws = ss.jH.xws()) || void 0 === ws ? void 0 : ws.projectionMatrix) && void 0 !== fs ? fs : ss.jH.Rm().activeCamera.getProjectionMatrix().m;
      return ts(Ks * vs[0], Fs * vs[5])
    }

    function Cs(ss, Qs) {
      const fs = ss.jH.Rm(),
        ws = fs.tO(),
        Ds = ws.getRenderWidth(),
        Ks = ws.getRenderHeight();
      cs.width = Ds, cs.height = Ks;
      const ls = ss.jH.xws(),
        Us = ls ? Ns.WQs(ls.eye[0], ls.eye[1], ls.eye[2]) : ss.jH.camera.globalPosition;
      Fs.WQs(Us.x + 10 * Qs[0], Us.y + 10 * Qs[1], Us.z + 10 * Qs[2]);
      const Hs = ls ? Ts.Matrix.FromArrayToRef(ls.viewProjectionMatrix, 0, es) : fs.getTransformMatrix();
      return Ts.rO.ProjectToRef(Fs, ys, Hs, cs, vs), vs.z < 0 || vs.z > 1 ? null : (Os.x = vs.x / Ds * 100, Os.y = vs.y / Ks * 100, Os)
    }

    function ks(ss, Qs) {
      return Gs(ss, ds(ss, Qs))
    }

    function hs(ss, Qs) {
      const fs = Cs(ss, ds(ss, Qs));
      return fs && {
        x: fs.x,
        y: fs.y
      }
    }

    function Zs(ss) {
      var Qs, fs;
      return 1 / (null !== (Qs = null === (fs = ss.jH.xws()) || void 0 === fs ? void 0 : fs.projectionMatrix[0]) && void 0 !== Qs ? Qs : ss.jH.Rm().activeCamera.getProjectionMatrix().m[0])
    }

    function Ls(ss, Qs, fs) {
      const Ts = ss.jH.xws(),
        ws = Ts ? Ts.worldMatrix : ss.jH.Rm().activeCamera.getWorldMatrix().m,
        Ds = ss.za;
      for (let Ks = 0; Ks < 3; Ks++) Qs[Ks] = ws[12 + Ks] + Ds[Ks], fs[Ks] = ws[8 + Ks];
      Ks().normalize(fs, fs)
    }

    function ds(ss, Qs) {
      const fs = ss.za,
        Ts = ss.jH.xws(),
        ws = Ts ? Ns.WQs(Ts.eye[0], Ts.eye[1], Ts.eye[2]) : ss.jH.camera.globalPosition;
      return Bs[0] = Qs[0] - fs[0] - ws.x, Bs[1] = Qs[1] - fs[1] - ws.y, Bs[2] = Qs[2] - fs[2] - ws.z, Ks().normalize(Bs, Bs), Bs
    }

    function ts(ss, Qs) {
      return (0, ls.g)(ss, Qs, ls.d, (0, ls.j)())
    }
  },
  41051: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => as
    });
    var Ts = fs(192),
      ws = fs(363),
      Ds = fs.n(ws),
      Ks = fs(38428),
      ls = fs(38435),
      Fs = fs(2438);
    const vs = Ts.i.Dy * Ts.i.playerEyeToHeightRatio,
      Us = 250,
      Hs = 1.1,
      as = new class {
        constructor() {
          this.entities = new Map, this.playing = new Map, this.msSinceLastScan = 0
        }
        add(ss, Qs) {
          this.entities.set(ss, Qs)
        }
        update(ss, Qs) {
          const fs = this.entities.get(ss);
          this.entities.set(ss, Qs);
          const Ts = this.playing.get(ss);
          Ts && (fs && fs.soundName === Qs.soundName ? (Ts.sound.setRelativeVolume(Qs.volume), Ts.sound.rate(Qs.rate), Ts.sound.setPannerAttr({
            refDistance: Qs.refDistance
          })) : this.stopEntity(ss))
        }
        remove(ss) {
          this.stopEntity(ss), this.entities.delete(ss)
        }
        kH(ss) {
          this.msSinceLastScan += ss, this.msSinceLastScan < Us || (this.msSinceLastScan = 0, this.scan())
        }
        stopEntity(ss) {
          const Qs = this.playing.get(ss);
          Qs && (Qs.sound.stop(), this.playing.delete(ss))
        }
        startEntity(ss, Qs, fs) {
          const Ts = (0, ls.f)(Qs.soundName);
          if (!Ts) return console.error(`AudioEntityManager: no sound found for "${Qs.soundName}", dropping audio entity ${ss}`), void this.remove(ss);
          const ws = Ks.d.play(Ts, Qs.volume, fs, Qs.maxHearDist, Qs.refDistance, !0);
          ws.rate(Qs.rate), this.playing.set(ss, {
            sound: ws,
            lastPos: Ds().clone(fs)
          })
        }
        scan() {
          const ss = (0, Fs.h)();
          if (!ss) return;
          const Qs = ss.YC.oN(ss.qm);
          if (Qs)
            for (const [fs, Ts] of this.entities) {
              if (!ss.YC.qfs(fs, "position")) continue;
              const ws = ss.YC.oN(fs),
                Ks = Ds().sqrDist(Qs, ws),
                ls = this.playing.get(fs);
              if (ls) {
                const ss = Ts.maxHearDist * Hs;
                Ks > ss * ss ? this.stopEntity(fs) : Ds().equals(ws, ls.lastPos) || (ls.sound.setPosition([ws[0], ws[1] + vs, ws[2]]), Ds().copy(ls.lastPos, ws))
              } else Ks <= Ts.maxHearDist * Ts.maxHearDist && this.startEntity(fs, Ts, ws)
            }
        }
      }
  },
  41108: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => vs,
      g: () => Fs
    });
    const Ts = "Plugin|RankBenefits|Popup",
      ws = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders"],
      Ds = 32;

    function Ks(ss) {
      if ("object" !== typeof ss || null === ss) return null;
      const {
        benefit: Qs,
        titleKey: fs,
        textKey: Ts,
        params: Ks,
        lapsed: ls,
        textKeyNoPurchase: Fs,
        details: vs,
        onlyWhereSold: Us
      } = ss;
      if (Hs = Qs, !ws.includes(Hs) || "string" !== typeof fs || "string" !== typeof Ts || "boolean" !== typeof ls) return null;
      var Hs;
      const as = {};
      if ("object" === typeof Ks && null !== Ks)
        for (const [ws, Ds] of Object.entries(Ks)) "string" !== typeof Ds && "number" !== typeof Ds || (as[ws] = Ds);
      const Bs = Array.isArray(vs) ? vs.filter((ss => "string" === typeof ss)).slice(0, Ds) : [];
      return {
        benefit: Qs,
        titleKey: fs,
        textKey: Ts,
        params: as,
        lapsed: ls,
        ..."string" === typeof Fs ? {
          textKeyNoPurchase: Fs
        } : {},
        ...Bs.length > 0 ? {
          details: Bs
        } : {},
        ...!0 === Us ? {
          onlyWhereSold: Us
        } : {}
      }
    }
    var ls = fs(28);

    function Fs(ss) {
      return "refetchCode" === ss || "devDownloadJson" === ss || ss.startsWith("Plugin")
    }

    function vs(ss, Qs) {
      if ("refetchCode" !== ss)
        if ("Plugin|MobAiPlugin|ShowPetUi" !== ss)
          if (ss !== Ts) Promise.all([fs.e(123), fs.e(124), fs.e(119), fs.e(121), fs.e(256)]).then((() => fs(54585))).then((fs => {
            let {
              runClientGameMessage: Ts
            } = fs;
            Ts(ss, Qs)
          })).catch((Qs => {
            console.error(`Game message ${ss} failed`, Qs)
          }));
          else {
            const Ts = Ks(Qs);
            if (null === Ts) return;
            Promise.all([fs.e(228), fs.e(628)]).then((() => fs(54580))).then((ss => {
              let {
                openRankBenefitPopup: Qs
              } = ss;
              Qs(Ts)
            })).catch((Qs => {
              console.error(`Game message ${ss} failed`, Qs)
            }))
          }
      else ls.k.oU("showPetUi", Qs);
      else ls.k.oU("refetchCode")
    }
  },
  38279: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Fs
    });
    var Ts = fs(10348),
      ws = fs(38223),
      Ds = fs(38287);
    const Ks = {
        seat: "seat_timeout",
        socket_unopened: "socket_timeout_unopened",
        socket: "socket_timeout"
      },
      ls = {
        seat: "seat_lost",
        socket_unopened: "socket_unopened",
        socket: "socket_closed"
      };

    function Fs(ss, Qs) {
      if (ss instanceof ws.g) return {
        at: Ks[Qs],
        code: 0
      };
      const fs = (0, Ts.h)(ss),
        Fs = "number" === typeof fs ? fs : 0;
      return null !== (0, Ds.e)(Fs).name ? {
        at: "refused",
        code: Fs
      } : {
        at: ls[Qs],
        code: Fs
      }
    }
  },
  10348: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => Ks,
      j: () => ls,
      n: () => vs,
      o: () => Fs
    });
    var Ts = fs(192),
      ws = fs(5674);

    function Ds(ss) {
      return Ks(ss) === Ts.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ks(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }

    function ls(ss) {
      var Qs;
      return null !== (Qs = Object.keys(ws.c).find((Qs => ws.c[Qs] === ss))) && void 0 !== Qs ? Qs : null
    }

    function Fs(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  41087: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Us
    });
    var Ts = fs(1303),
      ws = fs(1481),
      Ds = fs(20),
      Ks = fs(1452),
      ls = fs(1461),
      Fs = fs(1672),
      vs = fs(38565);

    function Us(ss) {
      let {
        iQ: Qs,
        VQ: fs
      } = ss;
      const Us = null !== Qs && void 0 !== Qs ? Qs : (0, ls.e)().gameNameWithVariation;
      (0, Ts.O)(Us) && ((0, vs.l)(), (0, Ks.bb)((() => {
        console.log("Received matchmaking order from game server to game", Qs), (0, Ds.l)("inGameReplay"), (0, Fs.navigatePreserveSearch)((0, ws.e)(Us, null !== fs && void 0 !== fs ? fs : void 0))
      }), "video_start"))
    }
  },
  41085: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Us,
      f: () => Fs,
      j: () => vs,
      n: () => Hs
    });
    var Ts = fs(2147),
      ws = fs(28),
      Ds = fs(1521),
      Ks = fs(1335);
    const ls = new Map;

    function Fs(ss, Qs) {
      ws.k.oU("newUiRequest", {
        id: ss,
        clientParameters: Qs
      }, !0)
    }

    function vs(ss) {
      ws.k.oU("removeUiRequest", ss, !0);
      const Qs = ls.get(ss);
      Qs && (Qs.tearDownNotification(), ls.delete(ss))
    }

    function Us() {
      ws.k.oU("clearUiRequests");
      for (const ss of ls.values()) ss.tearDownNotification();
      ls.clear()
    }

    function Hs(ss, Qs, fs, ws) {
      const Fs = "string" === typeof Qs ? {
          translationKey: Qs
        } : Qs,
        vs = Ds.NotificationProvider.showPromptPopup({
          title: Fs.translationKey,
          textOpts: {
            title: (0, Ks.i)(Fs.params, Ts.gameBridge.latest("hiddenPlayerNames"))
          },
          confirmText: "general:yes",
          cancelText: "general:no",
          destructive: fs,
          unlockPointerKey: "uiRequestPopup"
        });
      ls.set(ss, vs), vs.getResult().then((Qs => {
        ls.delete(ss), "notificationTornDown" !== Qs && ws(Qs)
      }))
    }
  },
  38287: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ds,
      e: () => Fs,
      g: () => Ks,
      h: () => ws
    });
    var Ts = fs(192);

    function ws(ss) {
      const Qs = ss.endsWith(Ts.p);
      return {
        text: (Qs ? ss.slice(0, -Ts.p.length) : ss) || null,
        dropsCache: Qs
      }
    }
    const Ds = "Either your internet isn't working or this is a bug.";

    function Ks(ss, Qs) {
      const fs = Fs(ss);
      return null !== fs.name && "" === Ts.e[fs.name].text && null !== Qs ? Qs : fs.reason
    }
    const ls = "You were removed from the game.";

    function Fs(ss) {
      var Qs;
      let fs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ws = null !== (Qs = Object.keys(Ts.e).find((Qs => Ts.e[Qs].code === ss))) && void 0 !== Qs ? Qs : null;
      if (null === ws) return {
        code: ss,
        name: ws,
        reason: null !== fs && void 0 !== fs ? fs : `${Ds}\nCode: ${ss}`,
        canReconnect: !1,
        automaticallyReconnect: !1,
        requiresRefresh: !1
      };
      const {
        text: Ks,
        canReconnect: Fs = !1
      } = Ts.e[ws], vs = ss === Ts.e.outdatedVersion.code || ss === Ts.e.loadRecaptchaError.code;
      return {
        code: ss,
        name: ws,
        reason: "" !== Ks ? Ks : null !== fs && void 0 !== fs ? fs : ss === Ts.e.gameOrPluginKick.code ? ls : `Code: ${ss}`,
        canReconnect: Fs,
        automaticallyReconnect: ss === Ts.e.customGameUpdated.code || ss === Ts.e.duplicateLobbyNameError.code,
        requiresRefresh: vs
      }
    }
  },
  41081: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      constructor() {
        this.members = new Map
      }
      apply(ss) {
        const Qs = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const Ts of ss.RT) {
          let ss = this.members.get(Ts.PT);
          if (ss || (ss = {
              name: null,
              settings: {}
            }, this.members.set(Ts.PT, ss), Qs.added.push(Ts.PT)), null !== Ts.oT && (ss.name = Ts.oT), null !== Ts.ST || Ts.Qw.length > 0) {
            const fs = null === Ts.ST ? {} : JSON.parse(Ts.ST);
            Object.assign(ss.settings, fs);
            for (const Qs of Ts.Qw) delete ss.settings[Qs], fs[Qs] = void 0;
            Qs.settingChanges.push({
              playerId: Ts.PT,
              settings: fs
            })
          }
        }
        for (const Ts of ss.fw) {
          const ss = this.members.get(Ts);
          var fs;
          if (ss) this.members.delete(Ts), Qs.removed.push({
            playerId: Ts,
            name: null !== (fs = ss.name) && void 0 !== fs ? fs : void 0
          })
        }
        return Qs
      }
      has(ss) {
        return this.members.has(ss)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(ss) {
        var Qs, fs;
        return null !== (Qs = null === (fs = this.members.get(ss)) || void 0 === fs ? void 0 : fs.name) && void 0 !== Qs ? Qs : void 0
      }
      getSettings(ss) {
        var Qs;
        return null === (Qs = this.members.get(ss)) || void 0 === Qs ? void 0 : Qs.settings
      }
      getSetting(ss, Qs) {
        var fs;
        return null === (fs = this.members.get(ss)) || void 0 === fs ? void 0 : fs.settings[Qs]
      }
      clear() {
        this.members.clear()
      }
    }
  },
  41114: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ts,
      d: () => ws
    });
    const Ts = ["description", "label"];

    function ws(ss) {
      const Qs = ss.type;
      return {
        type: Qs,
        params: ss[Qs]
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);