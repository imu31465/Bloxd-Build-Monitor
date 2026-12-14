export const id = 72;
export const ids = [72];
export const modules = {
  41926: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      recoverReplayTails: () => Wp
    });
    var Zp = gp(41837),
      Tp = gp(33),
      zp = gp(41820),
      Op = gp(41799),
      Dp = gp(41833),
      ap = gp(1549);
    const Bp = 35e3;
    async function Ip(pp, op, gp) {
      const Zp = {
          token: pp.token,
          sequence: op
        },
        Tp = (0, ap.u)(Bp),
        zp = void 0 === gp ? Tp : (0, ap.o)([gp, Tp]);
      let Op = !1;
      try {
        const op = await fetch(pp.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Zp),
          signal: zp
        });
        if (503 === op.status) {
          const {
            reason: pp
          } = await op.json();
          Op = "release_retrying" === pp || "shutting_down" === pp
        }
        if (!op.ok) throw new Error(`HTTP ${op.status}`);
        const gp = await op.json();
        return "stored" === gp.outcome ? gp.stored : null
      } catch (Dp) {
        if (zp.aborted || Op) throw Dp;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${op}; uploading it from the journal.`, Dp), null
      }
    }
    var lp = gp(41851),
      bp = gp(41894),
      jp = gp(6937),
      qp = gp(41917);
    var Cp = gp(41854);
    async function ip(pp, op, gp) {
      if (!pp.mayStartUpload()) return "retryLater";
      const {
        kind: Zp,
        sequence: Tp,
        contentType: zp
      } = gp;
      let Op;
      try {
        Op = await gp.bytes()
      } catch (Dp) {
        return console.warn(`Session replay couldn't mux late ${Zp} segment ${Tp}; skipping it.`, Dp), "refused"
      }
      try {
        const gp = pp.transportFor(op),
          Dp = await gp.requestPutUrl({
            uploadToken: op.uploadToken,
            kind: Zp,
            sequence: Tp,
            contentType: zp,
            byteLength: Op.byteLength,
            late: !0
          });
        return "rejected" in Dp ? (console.warn(`Session replay late ${Zp} segment ${Tp} refused: ${Dp.reason}`), Dp.retryable ? "retryLater" : "refused") : (await gp.put(Dp.uploadUrl, Op, zp, Dp.ifNoneMatch), "uploaded")
      } catch (Dp) {
        return console.warn(`Session replay late ${Zp} segment ${Tp} upload failed; trying again later.`, Dp), "retryLater"
      }
    }
    async function Up(pp, op, gp) {
      var Zp;
      const Tp = pp.nowMs(),
        zp = (null !== (Zp = gp.domSegments) && void 0 !== Zp ? Zp : []).filter((pp => pp.endMs <= Tp));
      for (const Op of [...gp.videoSegments, ...gp.telemetrySegments, ...zp]) gp.endedAtMs = Math.max(gp.endedAtMs, Op.endMs);
      for (const Op of (0, Cp.c)({
          uploadToken: op.uploadToken,
          manifest: gp,
          creatorGrants: [],
          late: !0
        })) {
        const gp = await pp.postManifest(op, Op);
        if ("uploaded" !== gp) return gp
      }
      return "uploaded"
    }
    var rp = gp(41930),
      dp = gp(41947),
      Vp = gp(42015),
      vp = gp(42044),
      Sp = gp(42027);
    class Rp {
      constructor(pp, op, gp, Zp, Tp) {
        this.frameDurationS = gp, this.onFragment = Tp, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = op, this.lastTimestampUs = op;
        const zp = pp => {
          this.boxes.push(pp)
        };
        this.output = new rp.b({
          format: new dp.j({
            fastStart: "fragmented",
            minimumFragmentDuration: Zp,
            onFtyp: zp,
            onMoov: zp,
            onMoof: zp,
            onMdat: pp => {
              zp(pp), this.fragmentDone()
            }
          }),
          target: new Vp.f
        }), this.source = new vp.k(pp), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(pp, op) {
        const gp = new Uint8Array(pp.byteLength);
        pp.copyTo(gp), this.addData(gp, pp.type, pp.timestamp, op)
      }
      addData(pp, op, gp, Zp) {
        const Tp = new Sp.b(pp, op, (gp - this.firstTimestampUs) / 1e6, this.frameDurationS),
          zp = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, gp), this.pending = this.pending.then((() => (this.addingTimestampUs = gp, this.source.add(Tp, zp ? {
          decoderConfig: Zp
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var pp;
        const op = Fp(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: op,
          endUs: null !== (pp = this.addingTimestampUs) && void 0 !== pp ? pp : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Fp(pp) {
      const op = new Uint8Array(pp.reduce(((pp, op) => pp + op.byteLength), 0));
      let gp = 0;
      for (const Zp of pp) op.set(Zp, gp), gp += Zp.byteLength;
      return op
    }
    gp(41825);

    function Ap(pp, op, gp, Zp) {
      const Tp = pp / 1e3 + gp;
      return {
        startMs: Tp,
        endMs: Tp + op / 1e3 + 1e3 / Zp
      }
    }
    const yp = 2,
      sp = 18e5;

    function Jp(pp, op) {
      const gp = op[op.length - 1].timestampUs - pp.firstTimestampUs,
        {
          startMs: Zp,
          endMs: Tp
        } = Ap(pp.firstTimestampUs, gp, pp.epochOffsetMs, pp.fps);
      return {
        startMs: Math.round(Zp),
        endMs: Math.round(Tp),
        width: pp.width,
        height: pp.height,
        codec: pp.codec
      }
    }
    async function Lp(pp, op) {
      const gp = [],
        Zp = new Rp(pp.containerCodec, pp.firstTimestampUs, 1 / pp.fps, yp, (pp => {
          let {
            bytes: op
          } = pp;
          gp.push(op)
        }));
      for (const Tp of op) Zp.addData(Tp.data, Tp.key ? "key" : "delta", Tp.timestampUs, pp.decoderConfig);
      return await Zp.finish(), Fp(gp).buffer
    }

    function kp(pp, op, gp) {
      var Zp;
      const Tp = null === (Zp = pp.videoProgress) || void 0 === Zp ? void 0 : Zp.find((pp => pp.segmentId === op));
      return void 0 !== Tp && (null === gp || Tp.partsLanded > gp.partsLanded) ? Tp : gp
    }
    const Mp = 6e5;
    async function np(pp, op) {
      const gp = {
        recordingId: op.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (pp.nowMs() > pp.lateUploadUntilMs(op) - Mp) return {
        ...gp,
        outcome: "expired"
      };
      const Zp = new Set;
      let Tp;
      try {
        Tp = await async function(pp, op, gp, Zp) {
          const {
            partJoiner: Tp
          } = op;
          if (void 0 === Tp) return gp;
          const zp = pp.nowMs() > op.manifest.endedAtMs + sp,
            Op = new Map;
          for (const {
              header: ap,
              sequence: Bp,
              progress: Ip
            }
            of gp.video)
            if (null !== Bp && null === kp(op, ap.segmentId, Ip)) {
              let op;
              try {
                op = await pp.releaseJoined(Tp, Bp)
              } catch (Dp) {
                if (!zp) {
                  Zp.add(ap.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Bp} in time; uploading it from the journal.`, Dp), op = null
              }
              null !== op && Op.set(ap.segmentId, op)
            } return {
            ...gp,
            joined: Op
          }
        }(pp, op, await pp.store.read(op), Zp)
      } catch (vp) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${op.recordingId}; trying again later.`, vp), {
          ...gp,
          outcome: "retryLater"
        }
      }
      const zp = [],
        Op = {
          ...op.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Tp.dom.length + Tp.domTails.length > 0 ? {
            domSegments: zp
          } : {}
        },
        Dp = () => Op.videoSegments.length + Op.telemetrySegments.length + zp.length > 0,
        ap = function(pp, op) {
          let gp = pp.video.reduce(((pp, op) => {
            let {
              sequence: gp
            } = op;
            return null === gp ? pp : Math.max(pp, gp + 1)
          }), op.nextVideoSequence);
          return {
            segments: [...pp.video].sort(((pp, op) => pp.header.segmentId - op.header.segmentId)).map((Zp => {
              var Tp, zp, Op;
              let {
                header: Dp,
                sequence: ap,
                progress: Bp,
                chunks: Ip
              } = Zp;
              const lp = kp(op, Dp.segmentId, Bp),
                bp = null === (Tp = pp.joined) || void 0 === Tp ? void 0 : Tp.get(Dp.segmentId),
                jp = null !== ap && void 0 !== bp ? {
                  sequence: ap,
                  ...bp.meta
                } : null !== ap && null !== lp ? {
                  sequence: ap,
                  ...lp.meta,
                  startMs: Math.round(lp.meta.startMs),
                  endMs: Math.round(lp.meta.endMs),
                  parts: lp.partsLanded
                } : null,
                qp = null !== (zp = null !== (Op = null === bp || void 0 === bp ? void 0 : bp.completeUntilUs) && void 0 !== Op ? Op : null === lp || void 0 === lp ? void 0 : lp.completeUntilUs) && void 0 !== zp ? zp : null,
                Cp = function(pp) {
                  const op = [...pp].sort(((pp, op) => pp.index - op.index)),
                    gp = [];
                  for (const Zp of op) {
                    if (0 === gp.length ? !Zp.key : Zp.index !== gp[0].index + gp.length) break;
                    gp.push(Zp)
                  }
                  return gp
                }(null === qp ? Ip : Ip.filter((pp => pp.timestampUs >= qp))),
                ip = 0 === Cp.length ? null : {
                  sequence: gp++,
                  header: {
                    ...Dp,
                    firstTimestampUs: Cp[0].timestampUs
                  },
                  chunks: Cp
                };
              return {
                segmentId: Dp.segmentId,
                landed: jp,
                tail: ip
              }
            })),
            nextSequence: gp
          }
        }(Tp, op),
        Bp = function(pp, op) {
          var gp;
          let Zp = pp.dom.reduce(((pp, op) => {
            let {
              sequence: gp
            } = op;
            return Math.max(pp, gp + 1)
          }), null !== (gp = op.nextDomSequence) && void 0 !== gp ? gp : 0);
          const Tp = [...pp.domTails].sort(((pp, op) => pp.chunkIndex - op.chunkIndex || pp.fromChar - op.fromChar)),
            zp = [];
          for (const Op of Tp) {
            const pp = zp[zp.length - 1],
              op = (null === pp || void 0 === pp ? void 0 : pp.chunkIndex) === Op.chunkIndex;
            Op.fromChar === (op ? pp.text.length : 0) && (op ? (pp.text += Op.text, pp.last = Op) : zp.push({
              chunkIndex: Op.chunkIndex,
              sequence: Zp++,
              text: Op.text,
              last: Op
            }))
          }
          return {
            tails: zp,
            nextSequence: Zp
          }
        }(Tp, op),
        Ip = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let lp = !1;
      const bp = async () => {
        if (0 !== Ip.timelineUuids.length) try {
          await pp.store.forgetSent(op, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Ip.timelineUuids
          })
        } catch (vp) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${op.recordingId} from its journal.`, vp)
        }
      }, jp = async Tp => {
        let zp = !1;
        if (Dp()) {
          const Dp = await Up(pp, op, Op);
          if ("retryLater" === Tp && "uploaded" === Dp) {
            zp = !0;
            try {
              var lp;
              const gp = Bp.tails.find((pp => {
                  let {
                    chunkIndex: op
                  } = pp;
                  return !Ip.domTailChunks.includes(op)
                })),
                Zp = null !== (lp = null === gp || void 0 === gp ? void 0 : gp.sequence) && void 0 !== lp ? lp : Bp.nextSequence;
              await pp.store.forgetSent({
                ...op,
                nextVideoSequence: ap.nextSequence,
                nextDomSequence: Zp
              }, Ip)
            } catch (vp) {
              console.warn(`Session replay couldn't drop what it sent of ${op.recordingId} from its journal.`, vp)
            }
          }
          if ("refused" === Dp && Zp.size > 0) return {
            ...gp,
            outcome: "refused"
          }
        }
        return "retryLater" !== Tp || zp || await bp(), {
          ...gp,
          outcome: Tp
        }
      };
      for (const {
          segmentId: qp,
          landed: Up,
          tail: Sp
        }
        of ap.segments)
        if (!Zp.has(qp)) {
          if (null !== Up && Op.videoSegments.push(Up), null !== Sp) {
            const Zp = await ip(pp, op, {
              kind: "video",
              sequence: Sp.sequence,
              contentType: "video/mp4",
              bytes: () => pp.mux(Sp.header, Sp.chunks)
            });
            if ("retryLater" === Zp) return await jp(Zp);
            "refused" === Zp ? lp = !0 : (Op.videoSegments.push({
              sequence: Sp.sequence,
              ...Jp(Sp.header, Sp.chunks)
            }), gp.videoSegments++)
          }
          Ip.videoSegmentIds.push(qp)
        } const Cp = [...Tp.telemetry].sort(((pp, op) => pp.sequence - op.sequence));
      for (const qp of Cp) {
        const Zp = qp.landed ? "uploaded" : await ip(pp, op, {
          kind: "telemetry",
          sequence: qp.sequence,
          contentType: "application/octet-stream",
          bytes: async () => qp.bytes
        });
        if ("retryLater" === Zp) return await jp(Zp);
        Ip.telemetrySequences.push(qp.sequence), "refused" !== Zp ? (Op.telemetrySegments.push({
          sequence: qp.sequence,
          startMs: Math.round(qp.startMs),
          endMs: Math.round(qp.endMs)
        }), gp.telemetrySegments++) : lp = !0
      }
      const rp = [...Tp.dom].sort(((pp, op) => pp.sequence - op.sequence));
      for (const {
          sequence: qp,
          chunk: Up,
          bytes: Sp
        }
        of rp) {
        const Zp = null === Sp ? "uploaded" : await ip(pp, op, {
          kind: "dom",
          sequence: qp,
          contentType: "application/octet-stream",
          bytes: async () => Sp
        });
        if ("retryLater" === Zp) return await jp(Zp);
        Ip.domSequences.push(qp), zp.push({
          sequence: qp,
          ...Up
        }), "uploaded" === Zp && gp.domSegments++
      }
      for (const {
          chunkIndex: qp,
          sequence: Up,
          text: Sp,
          last: Rp
        }
        of Bp.tails) {
        let Zp;
        const Tp = await ip(pp, op, {
          kind: "dom",
          sequence: Up,
          contentType: "application/octet-stream",
          bytes: async () => (Zp = await pp.packDom(Sp), Zp.bytes.buffer)
        });
        if ("retryLater" === Tp) return await jp(Tp);
        if (Ip.domTailChunks.push(qp), "refused" === Tp) {
          lp = !0;
          continue
        }
        const {
          bytes: Op,
          inflatedBytes: Dp
        } = Zp, {
          startMs: ap,
          endMs: Bp,
          summary: bp
        } = Rp;
        zp.push({
          sequence: Up,
          startMs: ap,
          endMs: Bp,
          byteLength: Op.byteLength,
          summary: {
            ...bp,
            size: Dp
          }
        }), gp.domSegments++
      }
      const dp = await async function(pp, op, gp, Zp) {
        var Tp;
        const zp = null === (Tp = op.endpoints) || void 0 === Tp ? void 0 : Tp.timeline;
        let Op = 0;
        if (void 0 === zp || 0 === gp.timeline.length) return {
          outcome: "done",
          sentEvents: Op
        };
        const Dp = [...gp.timeline].sort(((pp, op) => pp.event.timestampMs - op.event.timestampMs)).map((pp => {
            let {
              event: op
            } = pp;
            return op
          })),
          ap = (0, qp.j)(op.uploadToken, Dp, zp, pp.nowMs());
        for (const [Bp, Ip] of ap.entries()) {
          if (!pp.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Op
          };
          const op = await pp.postTimeline(zp.url, {
            ...Ip,
            sentAtMs: pp.nowMs()
          });
          if ("retryLater" === op) return {
            outcome: op,
            sentEvents: Op
          };
          if ("refused" === op) {
            for (const {
                uuid: pp
              }
              of ap.slice(Bp).flatMap((pp => pp.events))) Zp.timelineUuids.push(pp);
            return {
              outcome: "done",
              sentEvents: Op
            }
          }
          for (const {
              uuid: pp
            }
            of Ip.events) Zp.timelineUuids.push(pp);
          "uploaded" === op && (Op += Ip.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Op
        }
      }(pp, op, Tp, Ip);
      if (gp.timelineEvents = dp.sentEvents, Zp.size > 0 || "retryLater" === dp.outcome) return await jp("retryLater");
      if (!Dp()) return lp ? {
        ...gp,
        outcome: "refused"
      } : dp.sentEvents > 0 ? {
        ...gp,
        outcome: "uploaded"
      } : gp;
      const Vp = await Up(pp, op, Op);
      return "retryLater" === Vp && await bp(), {
        ...gp,
        outcome: Vp
      }
    }
    var Xp = gp(41859),
      mp = gp(41867);
    async function Wp() {
      const pp = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!bp.d.supported || void 0 === pp) return;
      const op = new bp.d,
        gp = new Xp.e,
        ap = new zp.b,
        Bp = await async function(pp) {
          const op = [];
          for (const Zp of await pp.store.listRecordings()) {
            let Tp = {
              recordingId: Zp.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await pp.withLock(Zp.recordingId, (async () => {
                const op = (await pp.store.listRecordings()).find((pp => {
                  let {
                    recordingId: op
                  } = pp;
                  return op === Zp.recordingId
                }));
                if (void 0 !== op) {
                  try {
                    Tp = await np(pp, op)
                  } catch (gp) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Zp.recordingId}; forgetting it.`, gp), Tp = {
                      ...Tp,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Tp.outcome && await pp.store.deleteRecording(Zp.recordingId)
                } else Tp = {
                  ...Tp,
                  outcome: "nothing"
                }
              }))
            } catch (gp) {
              console.warn(`Session replay couldn't forget ${Zp.recordingId}'s journal.`, gp)
            }
            op.push(Tp)
          }
          return op
        }({
          store: op,
          transportFor: pp => {
            var op;
            return new mp.i((null !== (op = pp.endpoints) && void 0 !== op ? op : (0, Dp.d)()).segmentUploadUrl, {
              relay: gp.for(pp)
            })
          },
          postManifest: (pp, op) => {
            var gp;
            return (0, lp.e)((null !== (gp = pp.endpoints) && void 0 !== gp ? gp : (0, Dp.d)()).manifestUrl, op)
          },
          withLock: async (op, gp) => {
            await pp.request((0, jp.n)(op), {
              ifAvailable: !0
            }, (async pp => {
              null !== pp && await gp()
            }))
          },
          postTimeline: qp.b,
          mux: Lp,
          packDom: pp => ap.pack(pp).catch((() => (0, Op.b)(pp))),
          releaseJoined: Ip,
          nowMs: Date.now,
          lateUploadUntilMs: pp => {
            var op;
            return null !== (op = pp.lateUploadUntilMs) && void 0 !== op ? op : pp.expiresAtMs + Zp.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          ap.close()
        }));
      for (const Zp of Bp) "live" !== Zp.outcome && console.info(`Session replay: ${Zp.outcome} what an earlier page load left of ${Zp.recordingId} (${Zp.videoSegments} video, ${Zp.telemetrySegments} telemetry, ${Zp.domSegments} page recording, ${Zp.timelineEvents} timeline events).`);
      0 === (await op.listRecordings()).length && Tp.j.removeItem(jp.i)
    }
  },
  41917: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      f: () => Dp,
      j: () => Op
    });
    var Zp = gp(41849),
      Tp = gp(1549);
    const zp = 3e4;

    function Op(pp, op, gp, Tp) {
      const zp = (0, Zp.g)(JSON.stringify({
          uploadToken: pp,
          sentAtMs: Tp,
          events: []
        })),
        Op = [];
      let Dp = [],
        ap = zp;
      for (const Bp of op) {
        const op = (0, Zp.g)(JSON.stringify(Bp)) + 1;
        Dp.length > 0 && (Dp.length >= gp.maxEvents || ap + op > gp.maxBodyBytes) && (Op.push({
          uploadToken: pp,
          sentAtMs: Tp,
          events: Dp
        }), Dp = [], ap = zp), Dp.push(Bp), ap += op
      }
      return Dp.length > 0 && Op.push({
        uploadToken: pp,
        sentAtMs: Tp,
        events: Dp
      }), Op
    }
    async function Dp(pp) {
      if (!pp.ok) return {
        outcome: 408 === pp.status || 429 === pp.status || pp.status >= 500 ? "retryLater" : "dropped"
      };
      const op = await pp.json();
      return "rejected" in op ? {
        outcome: op.retryable ? "retryLater" : "refused",
        reason: op.reason
      } : {
        outcome: "sent"
      }
    }
    async function ap(pp, op, gp) {
      const Zp = (0, Tp.u)(zp);
      try {
        const zp = await fetch(pp, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(op),
            signal: void 0 === gp ? Zp : (0, Tp.o)([Zp, gp])
          }),
          {
            outcome: Op,
            reason: ap
          } = await Dp(zp);
        return "refused" === Op || "dropped" === Op ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==ap&&void 0!==ap?ap:zp.status}`), Op) : "sent" === Op ? "uploaded" : "retryLater"
      } catch (Op) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Op), "retryLater"
      }
    }
  },
  42018: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);