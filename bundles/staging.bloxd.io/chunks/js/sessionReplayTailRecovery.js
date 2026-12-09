export const id = 71;
export const ids = [71];
export const modules = {
  44382: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      recoverReplayTails: () => gt
    });
    var Lt = ht(44286),
      Rt = ht(39),
      At = ht(44265),
      bt = ht(44247),
      Ut = ht(44279),
      Gt = ht(1434);
    const et = 35e3;
    async function kt(tt, pt, ht) {
      const Lt = {
          token: tt.token,
          sequence: pt
        },
        Rt = (0, Gt.t)(et),
        At = void 0 === ht ? Rt : (0, Gt.j)([ht, Rt]);
      let bt = !1;
      try {
        const pt = await fetch(tt.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Lt),
          signal: At
        });
        if (503 === pt.status) {
          const {
            reason: tt
          } = await pt.json();
          bt = "release_retrying" === tt || "shutting_down" === tt
        }
        if (!pt.ok) throw new Error(`HTTP ${pt.status}`);
        const ht = await pt.json();
        return "stored" === ht.outcome ? ht.stored : null
      } catch (Ut) {
        if (At.aborted || bt) throw Ut;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${pt}; uploading it from the journal.`, Ut), null
      }
    }
    var mt = ht(44310),
      Tt = ht(44351),
      Ot = ht(6686),
      rt = ht(44373);
    var ft = ht(44314);
    async function Kt(tt, pt, ht) {
      if (!tt.mayStartUpload()) return "retryLater";
      const {
        kind: Lt,
        sequence: Rt,
        contentType: At
      } = ht;
      let bt;
      try {
        bt = await ht.bytes()
      } catch (Ut) {
        return console.warn(`Session replay couldn't mux late ${Lt} segment ${Rt}; skipping it.`, Ut), "refused"
      }
      try {
        const ht = tt.transportFor(pt),
          Ut = await ht.requestPutUrl({
            uploadToken: pt.uploadToken,
            kind: Lt,
            sequence: Rt,
            contentType: At,
            byteLength: bt.byteLength,
            late: !0
          });
        return "rejected" in Ut ? (console.warn(`Session replay late ${Lt} segment ${Rt} refused: ${Ut.reason}`), Ut.retryable ? "retryLater" : "refused") : (await ht.put(Ut.uploadUrl, bt, At, Ut.ifNoneMatch), "uploaded")
      } catch (Ut) {
        return console.warn(`Session replay late ${Lt} segment ${Rt} upload failed; trying again later.`, Ut), "retryLater"
      }
    }
    async function it(tt, pt, ht) {
      var Lt;
      const Rt = tt.nowMs(),
        At = (null !== (Lt = ht.domSegments) && void 0 !== Lt ? Lt : []).filter((tt => tt.endMs <= Rt));
      for (const bt of [...ht.videoSegments, ...ht.telemetrySegments, ...At]) ht.endedAtMs = Math.max(ht.endedAtMs, bt.endMs);
      for (const bt of (0, ft.e)({
          uploadToken: pt.uploadToken,
          manifest: ht,
          creatorGrants: [],
          late: !0
        })) {
        const ht = await tt.postManifest(pt, bt);
        if ("uploaded" !== ht) return ht
      }
      return "uploaded"
    }
    var qt = ht(44391),
      ot = ht(44403),
      It = ht(44459),
      Qt = ht(44485),
      Yt = ht(44468);
    class Bt {
      constructor(tt, pt, ht, Lt, Rt) {
        this.frameDurationS = ht, this.onFragment = Rt, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = pt, this.lastTimestampUs = pt;
        const At = tt => {
          this.boxes.push(tt)
        };
        this.output = new qt.d({
          format: new ot.k({
            fastStart: "fragmented",
            minimumFragmentDuration: Lt,
            onFtyp: At,
            onMoov: At,
            onMoof: At,
            onMdat: tt => {
              At(tt), this.fragmentDone()
            }
          }),
          target: new It.d
        }), this.source = new Qt.j(tt), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(tt, pt) {
        const ht = new Uint8Array(tt.byteLength);
        tt.copyTo(ht), this.addData(ht, tt.type, tt.timestamp, pt)
      }
      addData(tt, pt, ht, Lt) {
        const Rt = new Yt.c(tt, pt, (ht - this.firstTimestampUs) / 1e6, this.frameDurationS),
          At = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, ht), this.pending = this.pending.then((() => (this.addingTimestampUs = ht, this.source.add(Rt, At ? {
          decoderConfig: Lt
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var tt;
        const pt = Dt(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: pt,
          endUs: null !== (tt = this.addingTimestampUs) && void 0 !== tt ? tt : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Dt(tt) {
      const pt = new Uint8Array(tt.reduce(((tt, pt) => tt + pt.byteLength), 0));
      let ht = 0;
      for (const Lt of tt) pt.set(Lt, ht), ht += Lt.byteLength;
      return pt
    }
    ht(44270);

    function Mt(tt, pt, ht, Lt) {
      const Rt = tt / 1e3 + ht;
      return {
        startMs: Rt,
        endMs: Rt + pt / 1e3 + 1e3 / Lt
      }
    }
    const Ct = 2,
      jt = 18e5;

    function lt(tt, pt) {
      const ht = pt[pt.length - 1].timestampUs - tt.firstTimestampUs,
        {
          startMs: Lt,
          endMs: Rt
        } = Mt(tt.firstTimestampUs, ht, tt.epochOffsetMs, tt.fps);
      return {
        startMs: Math.round(Lt),
        endMs: Math.round(Rt),
        width: tt.width,
        height: tt.height,
        codec: tt.codec
      }
    }
    async function Xt(tt, pt) {
      const ht = [],
        Lt = new Bt(tt.containerCodec, tt.firstTimestampUs, 1 / tt.fps, Ct, (tt => {
          let {
            bytes: pt
          } = tt;
          ht.push(pt)
        }));
      for (const Rt of pt) Lt.addData(Rt.data, Rt.key ? "key" : "delta", Rt.timestampUs, tt.decoderConfig);
      return await Lt.finish(), Dt(ht).buffer
    }

    function st(tt, pt, ht) {
      var Lt;
      const Rt = null === (Lt = tt.videoProgress) || void 0 === Lt ? void 0 : Lt.find((tt => tt.segmentId === pt));
      return void 0 !== Rt && (null === ht || Rt.partsLanded > ht.partsLanded) ? Rt : ht
    }
    const dt = 6e5;
    async function Wt(tt, pt) {
      const ht = {
        recordingId: pt.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (tt.nowMs() > tt.lateUploadUntilMs(pt) - dt) return {
        ...ht,
        outcome: "expired"
      };
      const Lt = new Set;
      let Rt;
      try {
        Rt = await async function(tt, pt, ht, Lt) {
          const {
            partJoiner: Rt
          } = pt;
          if (void 0 === Rt) return ht;
          const At = tt.nowMs() > pt.manifest.endedAtMs + jt,
            bt = new Map;
          for (const {
              header: Gt,
              sequence: et,
              progress: kt
            }
            of ht.video)
            if (null !== et && null === st(pt, Gt.segmentId, kt)) {
              let pt;
              try {
                pt = await tt.releaseJoined(Rt, et)
              } catch (Ut) {
                if (!At) {
                  Lt.add(Gt.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${et} in time; uploading it from the journal.`, Ut), pt = null
              }
              null !== pt && bt.set(Gt.segmentId, pt)
            } return {
            ...ht,
            joined: bt
          }
        }(tt, pt, await tt.store.read(pt), Lt)
      } catch (Qt) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${pt.recordingId}; trying again later.`, Qt), {
          ...ht,
          outcome: "retryLater"
        }
      }
      const At = [],
        bt = {
          ...pt.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Rt.dom.length + Rt.domTails.length > 0 ? {
            domSegments: At
          } : {}
        },
        Ut = () => bt.videoSegments.length + bt.telemetrySegments.length + At.length > 0,
        Gt = function(tt, pt) {
          let ht = tt.video.reduce(((tt, pt) => {
            let {
              sequence: ht
            } = pt;
            return null === ht ? tt : Math.max(tt, ht + 1)
          }), pt.nextVideoSequence);
          return {
            segments: [...tt.video].sort(((tt, pt) => tt.header.segmentId - pt.header.segmentId)).map((Lt => {
              var Rt, At, bt;
              let {
                header: Ut,
                sequence: Gt,
                progress: et,
                chunks: kt
              } = Lt;
              const mt = st(pt, Ut.segmentId, et),
                Tt = null === (Rt = tt.joined) || void 0 === Rt ? void 0 : Rt.get(Ut.segmentId),
                Ot = null !== Gt && void 0 !== Tt ? {
                  sequence: Gt,
                  ...Tt.meta
                } : null !== Gt && null !== mt ? {
                  sequence: Gt,
                  ...mt.meta,
                  startMs: Math.round(mt.meta.startMs),
                  endMs: Math.round(mt.meta.endMs),
                  parts: mt.partsLanded
                } : null,
                rt = null !== (At = null !== (bt = null === Tt || void 0 === Tt ? void 0 : Tt.completeUntilUs) && void 0 !== bt ? bt : null === mt || void 0 === mt ? void 0 : mt.completeUntilUs) && void 0 !== At ? At : null,
                ft = function(tt) {
                  const pt = [...tt].sort(((tt, pt) => tt.index - pt.index)),
                    ht = [];
                  for (const Lt of pt) {
                    if (0 === ht.length ? !Lt.key : Lt.index !== ht[0].index + ht.length) break;
                    ht.push(Lt)
                  }
                  return ht
                }(null === rt ? kt : kt.filter((tt => tt.timestampUs >= rt))),
                Kt = 0 === ft.length ? null : {
                  sequence: ht++,
                  header: {
                    ...Ut,
                    firstTimestampUs: ft[0].timestampUs
                  },
                  chunks: ft
                };
              return {
                segmentId: Ut.segmentId,
                landed: Ot,
                tail: Kt
              }
            })),
            nextSequence: ht
          }
        }(Rt, pt),
        et = function(tt, pt) {
          var ht;
          let Lt = tt.dom.reduce(((tt, pt) => {
            let {
              sequence: ht
            } = pt;
            return Math.max(tt, ht + 1)
          }), null !== (ht = pt.nextDomSequence) && void 0 !== ht ? ht : 0);
          const Rt = [...tt.domTails].sort(((tt, pt) => tt.chunkIndex - pt.chunkIndex || tt.fromChar - pt.fromChar)),
            At = [];
          for (const bt of Rt) {
            const tt = At[At.length - 1],
              pt = (null === tt || void 0 === tt ? void 0 : tt.chunkIndex) === bt.chunkIndex;
            bt.fromChar === (pt ? tt.text.length : 0) && (pt ? (tt.text += bt.text, tt.last = bt) : At.push({
              chunkIndex: bt.chunkIndex,
              sequence: Lt++,
              text: bt.text,
              last: bt
            }))
          }
          return {
            tails: At,
            nextSequence: Lt
          }
        }(Rt, pt),
        kt = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let mt = !1;
      const Tt = async () => {
        if (0 !== kt.timelineUuids.length) try {
          await tt.store.forgetSent(pt, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: kt.timelineUuids
          })
        } catch (Qt) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${pt.recordingId} from its journal.`, Qt)
        }
      }, Ot = async Rt => {
        let At = !1;
        if (Ut()) {
          const Ut = await it(tt, pt, bt);
          if ("retryLater" === Rt && "uploaded" === Ut) {
            At = !0;
            try {
              var mt;
              const ht = et.tails.find((tt => {
                  let {
                    chunkIndex: pt
                  } = tt;
                  return !kt.domTailChunks.includes(pt)
                })),
                Lt = null !== (mt = null === ht || void 0 === ht ? void 0 : ht.sequence) && void 0 !== mt ? mt : et.nextSequence;
              await tt.store.forgetSent({
                ...pt,
                nextVideoSequence: Gt.nextSequence,
                nextDomSequence: Lt
              }, kt)
            } catch (Qt) {
              console.warn(`Session replay couldn't drop what it sent of ${pt.recordingId} from its journal.`, Qt)
            }
          }
          if ("refused" === Ut && Lt.size > 0) return {
            ...ht,
            outcome: "refused"
          }
        }
        return "retryLater" !== Rt || At || await Tt(), {
          ...ht,
          outcome: Rt
        }
      };
      for (const {
          segmentId: rt,
          landed: it,
          tail: Yt
        }
        of Gt.segments)
        if (!Lt.has(rt)) {
          if (null !== it && bt.videoSegments.push(it), null !== Yt) {
            const Lt = await Kt(tt, pt, {
              kind: "video",
              sequence: Yt.sequence,
              contentType: "video/mp4",
              bytes: () => tt.mux(Yt.header, Yt.chunks)
            });
            if ("retryLater" === Lt) return await Ot(Lt);
            "refused" === Lt ? mt = !0 : (bt.videoSegments.push({
              sequence: Yt.sequence,
              ...lt(Yt.header, Yt.chunks)
            }), ht.videoSegments++)
          }
          kt.videoSegmentIds.push(rt)
        } const ft = [...Rt.telemetry].sort(((tt, pt) => tt.sequence - pt.sequence));
      for (const rt of ft) {
        const Lt = rt.landed ? "uploaded" : await Kt(tt, pt, {
          kind: "telemetry",
          sequence: rt.sequence,
          contentType: "application/octet-stream",
          bytes: async () => rt.bytes
        });
        if ("retryLater" === Lt) return await Ot(Lt);
        kt.telemetrySequences.push(rt.sequence), "refused" !== Lt ? (bt.telemetrySegments.push({
          sequence: rt.sequence,
          startMs: Math.round(rt.startMs),
          endMs: Math.round(rt.endMs)
        }), ht.telemetrySegments++) : mt = !0
      }
      const qt = [...Rt.dom].sort(((tt, pt) => tt.sequence - pt.sequence));
      for (const {
          sequence: rt,
          chunk: it,
          bytes: Yt
        }
        of qt) {
        const Lt = null === Yt ? "uploaded" : await Kt(tt, pt, {
          kind: "dom",
          sequence: rt,
          contentType: "application/octet-stream",
          bytes: async () => Yt
        });
        if ("retryLater" === Lt) return await Ot(Lt);
        kt.domSequences.push(rt), At.push({
          sequence: rt,
          ...it
        }), "uploaded" === Lt && ht.domSegments++
      }
      for (const {
          chunkIndex: rt,
          sequence: it,
          text: Yt,
          last: Bt
        }
        of et.tails) {
        let Lt;
        const Rt = await Kt(tt, pt, {
          kind: "dom",
          sequence: it,
          contentType: "application/octet-stream",
          bytes: async () => (Lt = await tt.packDom(Yt), Lt.bytes.buffer)
        });
        if ("retryLater" === Rt) return await Ot(Rt);
        if (kt.domTailChunks.push(rt), "refused" === Rt) {
          mt = !0;
          continue
        }
        const {
          bytes: bt,
          inflatedBytes: Ut
        } = Lt, {
          startMs: Gt,
          endMs: et,
          summary: Tt
        } = Bt;
        At.push({
          sequence: it,
          startMs: Gt,
          endMs: et,
          byteLength: bt.byteLength,
          summary: {
            ...Tt,
            size: Ut
          }
        }), ht.domSegments++
      }
      const ot = await async function(tt, pt, ht, Lt) {
        var Rt;
        const At = null === (Rt = pt.endpoints) || void 0 === Rt ? void 0 : Rt.timeline;
        let bt = 0;
        if (void 0 === At || 0 === ht.timeline.length) return {
          outcome: "done",
          sentEvents: bt
        };
        const Ut = [...ht.timeline].sort(((tt, pt) => tt.event.timestampMs - pt.event.timestampMs)).map((tt => {
            let {
              event: pt
            } = tt;
            return pt
          })),
          Gt = (0, rt.f)(pt.uploadToken, Ut, At, tt.nowMs());
        for (const [et, kt] of Gt.entries()) {
          if (!tt.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: bt
          };
          const pt = await tt.postTimeline(At.url, {
            ...kt,
            sentAtMs: tt.nowMs()
          });
          if ("retryLater" === pt) return {
            outcome: pt,
            sentEvents: bt
          };
          if ("refused" === pt) {
            for (const {
                uuid: tt
              }
              of Gt.slice(et).flatMap((tt => tt.events))) Lt.timelineUuids.push(tt);
            return {
              outcome: "done",
              sentEvents: bt
            }
          }
          for (const {
              uuid: tt
            }
            of kt.events) Lt.timelineUuids.push(tt);
          "uploaded" === pt && (bt += kt.events.length)
        }
        return {
          outcome: "done",
          sentEvents: bt
        }
      }(tt, pt, Rt, kt);
      if (ht.timelineEvents = ot.sentEvents, Lt.size > 0 || "retryLater" === ot.outcome) return await Ot("retryLater");
      if (!Ut()) return mt ? {
        ...ht,
        outcome: "refused"
      } : ot.sentEvents > 0 ? {
        ...ht,
        outcome: "uploaded"
      } : ht;
      const It = await it(tt, pt, bt);
      return "retryLater" === It && await Tt(), {
        ...ht,
        outcome: It
      }
    }
    var ut = ht(44321),
      Pt = ht(44328);
    async function gt() {
      const tt = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Tt.b.supported || void 0 === tt) return;
      const pt = new Tt.b,
        ht = new ut.b,
        Gt = new At.e,
        et = await async function(tt) {
          const pt = [];
          for (const Lt of await tt.store.listRecordings()) {
            let Rt = {
              recordingId: Lt.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await tt.withLock(Lt.recordingId, (async () => {
                const pt = (await tt.store.listRecordings()).find((tt => {
                  let {
                    recordingId: pt
                  } = tt;
                  return pt === Lt.recordingId
                }));
                if (void 0 !== pt) {
                  try {
                    Rt = await Wt(tt, pt)
                  } catch (ht) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Lt.recordingId}; forgetting it.`, ht), Rt = {
                      ...Rt,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Rt.outcome && await tt.store.deleteRecording(Lt.recordingId)
                } else Rt = {
                  ...Rt,
                  outcome: "nothing"
                }
              }))
            } catch (ht) {
              console.warn(`Session replay couldn't forget ${Lt.recordingId}'s journal.`, ht)
            }
            pt.push(Rt)
          }
          return pt
        }({
          store: pt,
          transportFor: tt => {
            var pt;
            return new Pt.f((null !== (pt = tt.endpoints) && void 0 !== pt ? pt : (0, Ut.d)()).segmentUploadUrl, {
              relay: ht.for(tt)
            })
          },
          postManifest: (tt, pt) => {
            var ht;
            return (0, mt.b)((null !== (ht = tt.endpoints) && void 0 !== ht ? ht : (0, Ut.d)()).manifestUrl, pt)
          },
          withLock: async (pt, ht) => {
            await tt.request((0, Ot.s)(pt), {
              ifAvailable: !0
            }, (async tt => {
              null !== tt && await ht()
            }))
          },
          postTimeline: rt.b,
          mux: Xt,
          packDom: tt => Gt.pack(tt).catch((() => (0, bt.b)(tt))),
          releaseJoined: kt,
          nowMs: Date.now,
          lateUploadUntilMs: tt => {
            var pt;
            return null !== (pt = tt.lateUploadUntilMs) && void 0 !== pt ? pt : tt.expiresAtMs + Lt.h
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Gt.close()
        }));
      for (const Lt of et) "live" !== Lt.outcome && console.info(`Session replay: ${Lt.outcome} what an earlier page load left of ${Lt.recordingId} (${Lt.videoSegments} video, ${Lt.telemetrySegments} telemetry, ${Lt.domSegments} page recording, ${Lt.timelineEvents} timeline events).`);
      0 === (await pt.listRecordings()).length && Rt.g.removeItem(Ot.p)
    }
  },
  44373: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      e: () => Ut,
      f: () => bt
    });
    var Lt = ht(44301),
      Rt = ht(1434);
    const At = 3e4;

    function bt(tt, pt, ht, Rt) {
      const At = (0, Lt.i)(JSON.stringify({
          uploadToken: tt,
          sentAtMs: Rt,
          events: []
        })),
        bt = [];
      let Ut = [],
        Gt = At;
      for (const et of pt) {
        const pt = (0, Lt.i)(JSON.stringify(et)) + 1;
        Ut.length > 0 && (Ut.length >= ht.maxEvents || Gt + pt > ht.maxBodyBytes) && (bt.push({
          uploadToken: tt,
          sentAtMs: Rt,
          events: Ut
        }), Ut = [], Gt = At), Ut.push(et), Gt += pt
      }
      return Ut.length > 0 && bt.push({
        uploadToken: tt,
        sentAtMs: Rt,
        events: Ut
      }), bt
    }
    async function Ut(tt) {
      if (!tt.ok) return {
        outcome: 408 === tt.status || 429 === tt.status || tt.status >= 500 ? "retryLater" : "dropped"
      };
      const pt = await tt.json();
      return "rejected" in pt ? {
        outcome: pt.retryable ? "retryLater" : "refused",
        reason: pt.reason
      } : {
        outcome: "sent"
      }
    }
    async function Gt(tt, pt, ht) {
      const Lt = (0, Rt.t)(At);
      try {
        const At = await fetch(tt, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(pt),
            signal: void 0 === ht ? Lt : (0, Rt.j)([Lt, ht])
          }),
          {
            outcome: bt,
            reason: Gt
          } = await Ut(At);
        return "refused" === bt || "dropped" === bt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gt&&void 0!==Gt?Gt:At.status}`), bt) : "sent" === bt ? "uploaded" : "retryLater"
      } catch (bt) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", bt), "retryLater"
      }
    }
  },
  44463: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);