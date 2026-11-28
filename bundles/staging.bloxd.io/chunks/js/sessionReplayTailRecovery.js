export const id = 65;
export const ids = [65];
export const modules = {
  41358: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      recoverReplayTails: () => Ut
    });
    var dt = bt(41270),
      qt = bt(27),
      Kt = bt(41261),
      Wt = bt(41234),
      Dt = bt(41264),
      Qt = bt(1226);
    const Ct = 35e3;
    async function Jt(tt, jt, bt) {
      const dt = {
          token: tt.token,
          sequence: jt
        },
        qt = (0, Qt.x)(Ct),
        Kt = void 0 === bt ? qt : (0, Qt.n)([bt, qt]);
      let Wt = !1;
      try {
        const jt = await fetch(tt.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(dt),
          signal: Kt
        });
        if (503 === jt.status) {
          const {
            reason: tt
          } = await jt.json();
          Wt = "release_retrying" === tt || "shutting_down" === tt
        }
        if (!jt.ok) throw new Error(`HTTP ${jt.status}`);
        const bt = await jt.json();
        return "stored" === bt.outcome ? bt.stored : null
      } catch (Dt) {
        if (Kt.aborted || Wt) throw Dt;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${jt}; uploading it from the journal.`, Dt), null
      }
    }
    var Vt = bt(41295),
      pt = bt(41327),
      It = bt(5442),
      Tt = bt(41297);
    async function nt(tt, jt, bt) {
      if (!tt.mayStartUpload()) return "retryLater";
      const {
        kind: dt,
        sequence: qt,
        contentType: Kt
      } = bt;
      let Wt;
      try {
        Wt = await bt.bytes()
      } catch (Dt) {
        return console.warn(`Session replay couldn't mux late ${dt} segment ${qt}; skipping it.`, Dt), "refused"
      }
      try {
        const bt = tt.transportFor(jt),
          Dt = await bt.requestPutUrl({
            uploadToken: jt.uploadToken,
            kind: dt,
            sequence: qt,
            contentType: Kt,
            byteLength: Wt.byteLength,
            late: !0
          });
        return "rejected" in Dt ? (console.warn(`Session replay late ${dt} segment ${qt} refused: ${Dt.reason}`), Dt.retryable ? "retryLater" : "refused") : (await bt.put(Dt.uploadUrl, Wt, Kt, Dt.ifNoneMatch), "uploaded")
      } catch (Dt) {
        return console.warn(`Session replay late ${dt} segment ${qt} upload failed; trying again later.`, Dt), "retryLater"
      }
    }
    async function ot(tt, jt, bt) {
      var dt;
      const qt = tt.nowMs(),
        Kt = (null !== (dt = bt.domSegments) && void 0 !== dt ? dt : []).filter((tt => tt.endMs <= qt));
      for (const Wt of [...bt.videoSegments, ...bt.telemetrySegments, ...Kt]) bt.endedAtMs = Math.max(bt.endedAtMs, Wt.endMs);
      for (const Wt of (0, Tt.g)({
          uploadToken: jt.uploadToken,
          manifest: bt,
          creatorGrants: [],
          late: !0
        })) {
        const bt = await tt.postManifest(jt, Wt);
        if ("uploaded" !== bt) return bt
      }
      return "uploaded"
    }
    var rt = bt(41367),
      it = bt(41379),
      Rt = bt(41428),
      zt = bt(41457),
      lt = bt(41439);
    class Bt {
      constructor(tt, jt, bt, dt, qt) {
        this.frameDurationS = bt, this.onFragment = qt, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = jt, this.lastTimestampUs = jt;
        const Kt = tt => {
          this.boxes.push(tt)
        };
        this.output = new rt.c({
          format: new it.j({
            fastStart: "fragmented",
            minimumFragmentDuration: dt,
            onFtyp: Kt,
            onMoov: Kt,
            onMoof: Kt,
            onMdat: tt => {
              Kt(tt), this.fragmentDone()
            }
          }),
          target: new Rt.g
        }), this.source = new zt.j(tt), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(tt, jt) {
        const bt = new Uint8Array(tt.byteLength);
        tt.copyTo(bt), this.addData(bt, tt.type, tt.timestamp, jt)
      }
      addData(tt, jt, bt, dt) {
        const qt = new lt.b(tt, jt, (bt - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Kt = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, bt), this.pending = this.pending.then((() => (this.addingTimestampUs = bt, this.source.add(qt, Kt ? {
          decoderConfig: dt
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var tt;
        const jt = Yt(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: jt,
          endUs: null !== (tt = this.addingTimestampUs) && void 0 !== tt ? tt : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Yt(tt) {
      const jt = new Uint8Array(tt.reduce(((tt, jt) => tt + jt.byteLength), 0));
      let bt = 0;
      for (const dt of tt) jt.set(dt, bt), bt += dt.byteLength;
      return jt
    }
    bt(41291);

    function Nt(tt, jt, bt, dt) {
      const qt = tt / 1e3 + bt;
      return {
        startMs: qt,
        endMs: qt + jt / 1e3 + 1e3 / dt
      }
    }
    const vt = 2,
      Ot = 18e5;

    function St(tt, jt) {
      const bt = jt[jt.length - 1].timestampUs - tt.firstTimestampUs,
        {
          startMs: dt,
          endMs: qt
        } = Nt(tt.firstTimestampUs, bt, tt.epochOffsetMs, tt.fps);
      return {
        startMs: Math.round(dt),
        endMs: Math.round(qt),
        width: tt.width,
        height: tt.height,
        codec: tt.codec
      }
    }
    async function Mt(tt, jt) {
      const bt = [],
        dt = new Bt(tt.containerCodec, tt.firstTimestampUs, 1 / tt.fps, vt, (tt => {
          let {
            bytes: jt
          } = tt;
          bt.push(jt)
        }));
      for (const qt of jt) dt.addData(qt.data, qt.key ? "key" : "delta", qt.timestampUs, tt.decoderConfig);
      return await dt.finish(), Yt(bt).buffer
    }

    function Ht(tt, jt, bt) {
      var dt;
      const qt = null === (dt = tt.videoProgress) || void 0 === dt ? void 0 : dt.find((tt => tt.segmentId === jt));
      return void 0 !== qt && (null === bt || qt.partsLanded > bt.partsLanded) ? qt : bt
    }
    const ct = 6e5;
    async function st(tt, jt) {
      const bt = {
        recordingId: jt.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (tt.nowMs() > tt.lateUploadUntilMs(jt) - ct) return {
        ...bt,
        outcome: "expired"
      };
      const dt = new Set;
      let qt;
      try {
        qt = await async function(tt, jt, bt, dt) {
          const {
            partJoiner: qt
          } = jt;
          if (void 0 === qt) return bt;
          const Kt = tt.nowMs() > jt.manifest.endedAtMs + Ot,
            Wt = new Map;
          for (const {
              header: Qt,
              sequence: Ct,
              progress: Jt
            }
            of bt.video)
            if (null !== Ct && null === Ht(jt, Qt.segmentId, Jt)) {
              let jt;
              try {
                jt = await tt.releaseJoined(qt, Ct)
              } catch (Dt) {
                if (!Kt) {
                  dt.add(Qt.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Ct} in time; uploading it from the journal.`, Dt), jt = null
              }
              null !== jt && Wt.set(Qt.segmentId, jt)
            } return {
            ...bt,
            joined: Wt
          }
        }(tt, jt, await tt.store.read(jt), dt)
      } catch (rt) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${jt.recordingId}; trying again later.`, rt), {
          ...bt,
          outcome: "retryLater"
        }
      }
      const Kt = [],
        Wt = {
          ...jt.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...qt.dom.length + qt.domTails.length > 0 ? {
            domSegments: Kt
          } : {}
        },
        Dt = () => Wt.videoSegments.length + Wt.telemetrySegments.length + Kt.length > 0,
        Qt = function(tt, jt) {
          let bt = tt.video.reduce(((tt, jt) => {
            let {
              sequence: bt
            } = jt;
            return null === bt ? tt : Math.max(tt, bt + 1)
          }), jt.nextVideoSequence);
          return {
            segments: [...tt.video].sort(((tt, jt) => tt.header.segmentId - jt.header.segmentId)).map((dt => {
              var qt, Kt, Wt;
              let {
                header: Dt,
                sequence: Qt,
                progress: Ct,
                chunks: Jt
              } = dt;
              const Vt = Ht(jt, Dt.segmentId, Ct),
                pt = null === (qt = tt.joined) || void 0 === qt ? void 0 : qt.get(Dt.segmentId),
                It = null !== Qt && void 0 !== pt ? {
                  sequence: Qt,
                  ...pt.meta
                } : null !== Qt && null !== Vt ? {
                  sequence: Qt,
                  ...Vt.meta,
                  startMs: Math.round(Vt.meta.startMs),
                  endMs: Math.round(Vt.meta.endMs),
                  parts: Vt.partsLanded
                } : null,
                Tt = null !== (Kt = null !== (Wt = null === pt || void 0 === pt ? void 0 : pt.completeUntilUs) && void 0 !== Wt ? Wt : null === Vt || void 0 === Vt ? void 0 : Vt.completeUntilUs) && void 0 !== Kt ? Kt : null,
                nt = function(tt) {
                  const jt = [...tt].sort(((tt, jt) => tt.index - jt.index)),
                    bt = [];
                  for (const dt of jt) {
                    if (0 === bt.length ? !dt.key : dt.index !== bt[0].index + bt.length) break;
                    bt.push(dt)
                  }
                  return bt
                }(null === Tt ? Jt : Jt.filter((tt => tt.timestampUs >= Tt))),
                ot = 0 === nt.length ? null : {
                  sequence: bt++,
                  header: {
                    ...Dt,
                    firstTimestampUs: nt[0].timestampUs
                  },
                  chunks: nt
                };
              return {
                segmentId: Dt.segmentId,
                landed: It,
                tail: ot
              }
            })),
            nextSequence: bt
          }
        }(qt, jt),
        Ct = function(tt, jt) {
          var bt;
          let dt = tt.dom.reduce(((tt, jt) => {
            let {
              sequence: bt
            } = jt;
            return Math.max(tt, bt + 1)
          }), null !== (bt = jt.nextDomSequence) && void 0 !== bt ? bt : 0);
          const qt = [...tt.domTails].sort(((tt, jt) => tt.chunkIndex - jt.chunkIndex || tt.fromChar - jt.fromChar)),
            Kt = [];
          for (const Wt of qt) {
            const tt = Kt[Kt.length - 1],
              jt = (null === tt || void 0 === tt ? void 0 : tt.chunkIndex) === Wt.chunkIndex;
            Wt.fromChar === (jt ? tt.text.length : 0) && (jt ? (tt.text += Wt.text, tt.last = Wt) : Kt.push({
              chunkIndex: Wt.chunkIndex,
              sequence: dt++,
              text: Wt.text,
              last: Wt
            }))
          }
          return {
            tails: Kt,
            nextSequence: dt
          }
        }(qt, jt),
        Jt = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let Vt = !1;
      const pt = async qt => {
        if (Dt()) {
          const Dt = await ot(tt, jt, Wt);
          if ("retryLater" === qt && "uploaded" === Dt) try {
            var Kt;
            const bt = Ct.tails.find((tt => {
                let {
                  chunkIndex: jt
                } = tt;
                return !Jt.domTailChunks.includes(jt)
              })),
              dt = null !== (Kt = null === bt || void 0 === bt ? void 0 : bt.sequence) && void 0 !== Kt ? Kt : Ct.nextSequence;
            await tt.store.forgetSent({
              ...jt,
              nextVideoSequence: Qt.nextSequence,
              nextDomSequence: dt
            }, Jt)
          } catch (rt) {
            console.warn(`Session replay couldn't drop what it sent of ${jt.recordingId} from its journal.`, rt)
          }
          if ("refused" === Dt && dt.size > 0) return {
            ...bt,
            outcome: "refused"
          }
        }
        return {
          ...bt,
          outcome: qt
        }
      };
      for (const {
          segmentId: ot,
          landed: it,
          tail: Rt
        }
        of Qt.segments)
        if (!dt.has(ot)) {
          if (null !== it && Wt.videoSegments.push(it), null !== Rt) {
            const dt = await nt(tt, jt, {
              kind: "video",
              sequence: Rt.sequence,
              contentType: "video/mp4",
              bytes: () => tt.mux(Rt.header, Rt.chunks)
            });
            if ("retryLater" === dt) return await pt(dt);
            "refused" === dt ? Vt = !0 : (Wt.videoSegments.push({
              sequence: Rt.sequence,
              ...St(Rt.header, Rt.chunks)
            }), bt.videoSegments++)
          }
          Jt.videoSegmentIds.push(ot)
        } const It = [...qt.telemetry].sort(((tt, jt) => tt.sequence - jt.sequence));
      for (const ot of It) {
        const dt = ot.landed ? "uploaded" : await nt(tt, jt, {
          kind: "telemetry",
          sequence: ot.sequence,
          contentType: "application/octet-stream",
          bytes: async () => ot.bytes
        });
        if ("retryLater" === dt) return await pt(dt);
        Jt.telemetrySequences.push(ot.sequence), "refused" !== dt ? (Wt.telemetrySegments.push({
          sequence: ot.sequence,
          startMs: Math.round(ot.startMs),
          endMs: Math.round(ot.endMs)
        }), bt.telemetrySegments++) : Vt = !0
      }
      const Tt = [...qt.dom].sort(((tt, jt) => tt.sequence - jt.sequence));
      for (const {
          sequence: ot,
          chunk: it,
          bytes: Rt
        }
        of Tt) {
        const dt = null === Rt ? "uploaded" : await nt(tt, jt, {
          kind: "dom",
          sequence: ot,
          contentType: "application/octet-stream",
          bytes: async () => Rt
        });
        if ("retryLater" === dt) return await pt(dt);
        Jt.domSequences.push(ot), Kt.push({
          sequence: ot,
          ...it
        }), "uploaded" === dt && bt.domSegments++
      }
      for (const {
          chunkIndex: ot,
          sequence: it,
          text: Rt,
          last: zt
        }
        of Ct.tails) {
        let dt;
        const qt = await nt(tt, jt, {
          kind: "dom",
          sequence: it,
          contentType: "application/octet-stream",
          bytes: async () => (dt = await tt.packDom(Rt), dt.bytes.buffer)
        });
        if ("retryLater" === qt) return await pt(qt);
        if (Jt.domTailChunks.push(ot), "refused" === qt) {
          Vt = !0;
          continue
        }
        const {
          bytes: Wt,
          inflatedBytes: Dt
        } = dt, {
          startMs: Qt,
          endMs: Ct,
          summary: It
        } = zt;
        Kt.push({
          sequence: it,
          startMs: Qt,
          endMs: Ct,
          byteLength: Wt.byteLength,
          summary: {
            ...It,
            size: Dt
          }
        }), bt.domSegments++
      }
      return dt.size > 0 ? await pt("retryLater") : Dt() ? {
        ...bt,
        outcome: await ot(tt, jt, Wt)
      } : Vt ? {
        ...bt,
        outcome: "refused"
      } : bt
    }
    var mt = bt(41277),
      et = bt(41305);
    async function Ut() {
      const tt = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!pt.e.supported || void 0 === tt) return;
      const jt = new pt.e,
        bt = new mt.c,
        Qt = new Kt.b,
        Ct = await async function(tt) {
          const jt = [];
          for (const dt of await tt.store.listRecordings()) {
            let qt = {
              recordingId: dt.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await tt.withLock(dt.recordingId, (async () => {
                const jt = (await tt.store.listRecordings()).find((tt => {
                  let {
                    recordingId: jt
                  } = tt;
                  return jt === dt.recordingId
                }));
                if (void 0 !== jt) {
                  try {
                    qt = await st(tt, jt)
                  } catch (bt) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${dt.recordingId}; forgetting it.`, bt), qt = {
                      ...qt,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== qt.outcome && await tt.store.deleteRecording(dt.recordingId)
                } else qt = {
                  ...qt,
                  outcome: "nothing"
                }
              }))
            } catch (bt) {
              console.warn(`Session replay couldn't forget ${dt.recordingId}'s journal.`, bt)
            }
            jt.push(qt)
          }
          return jt
        }({
          store: jt,
          transportFor: tt => {
            var jt;
            return new et.e((null !== (jt = tt.endpoints) && void 0 !== jt ? jt : (0, Dt.d)()).segmentUploadUrl, {
              relay: bt.for(tt)
            })
          },
          postManifest: (tt, jt) => {
            var bt;
            return (0, Vt.c)((null !== (bt = tt.endpoints) && void 0 !== bt ? bt : (0, Dt.d)()).manifestUrl, jt)
          },
          withLock: async (jt, bt) => {
            await tt.request((0, It.v)(jt), {
              ifAvailable: !0
            }, (async tt => {
              null !== tt && await bt()
            }))
          },
          mux: Mt,
          packDom: tt => Qt.pack(tt).catch((() => (0, Wt.d)(tt))),
          releaseJoined: Jt,
          nowMs: Date.now,
          lateUploadUntilMs: tt => {
            var jt;
            return null !== (jt = tt.lateUploadUntilMs) && void 0 !== jt ? jt : tt.expiresAtMs + dt.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Qt.close()
        }));
      for (const dt of Ct) "live" !== dt.outcome && console.info(`Session replay: ${dt.outcome} what an earlier page load left of ${dt.recordingId} (${dt.videoSegments} video, ${dt.telemetrySegments} telemetry, ${dt.domSegments} page recording).`);
      0 === (await jt.listRecordings()).length && qt.f.removeItem(It.m)
    }
  },
  41437: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);