export const id = 71;
export const ids = [71];
export const modules = {
  44069: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      recoverReplayTails: () => ts
    });
    var us = Gs(43954),
      ns = Gs(41),
      cs = Gs(43945),
      Es = Gs(43925),
      Ks = Gs(43951),
      bs = Gs(1412);
    const os = 35e3;
    async function Zs(ss, ws, Gs) {
      const us = {
          token: ss.token,
          sequence: ws
        },
        ns = (0, bs.x)(os),
        cs = void 0 === Gs ? ns : (0, bs.q)([Gs, ns]);
      let Es = !1;
      try {
        const ws = await fetch(ss.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(us),
          signal: cs
        });
        if (503 === ws.status) {
          const {
            reason: ss
          } = await ws.json();
          Es = "release_retrying" === ss || "shutting_down" === ss
        }
        if (!ws.ok) throw new Error(`HTTP ${ws.status}`);
        const Gs = await ws.json();
        return "stored" === Gs.outcome ? Gs.stored : null
      } catch (Ks) {
        if (cs.aborted || Es) throw Ks;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${ws}; uploading it from the journal.`, Ks), null
      }
    }
    var Us = Gs(43975),
      Ps = Gs(44026),
      xs = Gs(6575),
      qs = Gs(44064);
    var ks = Gs(43981);
    async function Qs(ss, ws, Gs) {
      if (!ss.mayStartUpload()) return "retryLater";
      const {
        kind: us,
        sequence: ns,
        contentType: cs
      } = Gs;
      let Es;
      try {
        Es = await Gs.bytes()
      } catch (Ks) {
        return console.warn(`Session replay couldn't mux late ${us} segment ${ns}; skipping it.`, Ks), "refused"
      }
      try {
        const Gs = ss.transportFor(ws),
          Ks = await Gs.requestPutUrl({
            uploadToken: ws.uploadToken,
            kind: us,
            sequence: ns,
            contentType: cs,
            byteLength: Es.byteLength,
            late: !0
          });
        return "rejected" in Ks ? (console.warn(`Session replay late ${us} segment ${ns} refused: ${Ks.reason}`), Ks.retryable ? "retryLater" : "refused") : (await Gs.put(Ks.uploadUrl, Es, cs, Ks.ifNoneMatch), "uploaded")
      } catch (Ks) {
        return console.warn(`Session replay late ${us} segment ${ns} upload failed; trying again later.`, Ks), "retryLater"
      }
    }
    async function Ms(ss, ws, Gs) {
      var us;
      const ns = ss.nowMs(),
        cs = (null !== (us = Gs.domSegments) && void 0 !== us ? us : []).filter((ss => ss.endMs <= ns));
      for (const Es of [...Gs.videoSegments, ...Gs.telemetrySegments, ...cs]) Gs.endedAtMs = Math.max(Gs.endedAtMs, Es.endMs);
      for (const Es of (0, ks.d)({
          uploadToken: ws.uploadToken,
          manifest: Gs,
          creatorGrants: [],
          late: !0
        })) {
        const Gs = await ss.postManifest(ws, Es);
        if ("uploaded" !== Gs) return Gs
      }
      return "uploaded"
    }
    var ls = Gs(44073),
      Cs = Gs(44088),
      ms = Gs(44137),
      gs = Gs(44169),
      rs = Gs(44147);
    class Ds {
      constructor(ss, ws, Gs, us, ns) {
        this.frameDurationS = Gs, this.onFragment = ns, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = ws, this.lastTimestampUs = ws;
        const cs = ss => {
          this.boxes.push(ss)
        };
        this.output = new ls.c({
          format: new Cs.j({
            fastStart: "fragmented",
            minimumFragmentDuration: us,
            onFtyp: cs,
            onMoov: cs,
            onMoof: cs,
            onMdat: ss => {
              cs(ss), this.fragmentDone()
            }
          }),
          target: new ms.h
        }), this.source = new gs.h(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ss, ws) {
        const Gs = new Uint8Array(ss.byteLength);
        ss.copyTo(Gs), this.addData(Gs, ss.type, ss.timestamp, ws)
      }
      addData(ss, ws, Gs, us) {
        const ns = new rs.d(ss, ws, (Gs - this.firstTimestampUs) / 1e6, this.frameDurationS),
          cs = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Gs), this.pending = this.pending.then((() => (this.addingTimestampUs = Gs, this.source.add(ns, cs ? {
          decoderConfig: us
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ss;
        const ws = ys(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: ws,
          endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function ys(ss) {
      const ws = new Uint8Array(ss.reduce(((ss, ws) => ss + ws.byteLength), 0));
      let Gs = 0;
      for (const us of ss) ws.set(us, Gs), Gs += us.byteLength;
      return ws
    }
    Gs(43947);

    function Fs(ss, ws, Gs, us) {
      const ns = ss / 1e3 + Gs;
      return {
        startMs: ns,
        endMs: ns + ws / 1e3 + 1e3 / us
      }
    }
    const zs = 2,
      Os = 18e5;

    function Is(ss, ws) {
      const Gs = ws[ws.length - 1].timestampUs - ss.firstTimestampUs,
        {
          startMs: us,
          endMs: ns
        } = Fs(ss.firstTimestampUs, Gs, ss.epochOffsetMs, ss.fps);
      return {
        startMs: Math.round(us),
        endMs: Math.round(ns),
        width: ss.width,
        height: ss.height,
        codec: ss.codec
      }
    }
    async function es(ss, ws) {
      const Gs = [],
        us = new Ds(ss.containerCodec, ss.firstTimestampUs, 1 / ss.fps, zs, (ss => {
          let {
            bytes: ws
          } = ss;
          Gs.push(ws)
        }));
      for (const ns of ws) us.addData(ns.data, ns.key ? "key" : "delta", ns.timestampUs, ss.decoderConfig);
      return await us.finish(), ys(Gs).buffer
    }

    function Bs(ss, ws, Gs) {
      var us;
      const ns = null === (us = ss.videoProgress) || void 0 === us ? void 0 : us.find((ss => ss.segmentId === ws));
      return void 0 !== ns && (null === Gs || ns.partsLanded > Gs.partsLanded) ? ns : Gs
    }
    const Hs = 6e5;
    async function Ts(ss, ws) {
      const Gs = {
        recordingId: ws.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (ss.nowMs() > ss.lateUploadUntilMs(ws) - Hs) return {
        ...Gs,
        outcome: "expired"
      };
      const us = new Set;
      let ns;
      try {
        ns = await async function(ss, ws, Gs, us) {
          const {
            partJoiner: ns
          } = ws;
          if (void 0 === ns) return Gs;
          const cs = ss.nowMs() > ws.manifest.endedAtMs + Os,
            Es = new Map;
          for (const {
              header: bs,
              sequence: os,
              progress: Zs
            }
            of Gs.video)
            if (null !== os && null === Bs(ws, bs.segmentId, Zs)) {
              let ws;
              try {
                ws = await ss.releaseJoined(ns, os)
              } catch (Ks) {
                if (!cs) {
                  us.add(bs.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${os} in time; uploading it from the journal.`, Ks), ws = null
              }
              null !== ws && Es.set(bs.segmentId, ws)
            } return {
            ...Gs,
            joined: Es
          }
        }(ss, ws, await ss.store.read(ws), us)
      } catch (gs) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${ws.recordingId}; trying again later.`, gs), {
          ...Gs,
          outcome: "retryLater"
        }
      }
      const cs = [],
        Es = {
          ...ws.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...ns.dom.length + ns.domTails.length > 0 ? {
            domSegments: cs
          } : {}
        },
        Ks = () => Es.videoSegments.length + Es.telemetrySegments.length + cs.length > 0,
        bs = function(ss, ws) {
          let Gs = ss.video.reduce(((ss, ws) => {
            let {
              sequence: Gs
            } = ws;
            return null === Gs ? ss : Math.max(ss, Gs + 1)
          }), ws.nextVideoSequence);
          return {
            segments: [...ss.video].sort(((ss, ws) => ss.header.segmentId - ws.header.segmentId)).map((us => {
              var ns, cs, Es;
              let {
                header: Ks,
                sequence: bs,
                progress: os,
                chunks: Zs
              } = us;
              const Us = Bs(ws, Ks.segmentId, os),
                Ps = null === (ns = ss.joined) || void 0 === ns ? void 0 : ns.get(Ks.segmentId),
                xs = null !== bs && void 0 !== Ps ? {
                  sequence: bs,
                  ...Ps.meta
                } : null !== bs && null !== Us ? {
                  sequence: bs,
                  ...Us.meta,
                  startMs: Math.round(Us.meta.startMs),
                  endMs: Math.round(Us.meta.endMs),
                  parts: Us.partsLanded
                } : null,
                qs = null !== (cs = null !== (Es = null === Ps || void 0 === Ps ? void 0 : Ps.completeUntilUs) && void 0 !== Es ? Es : null === Us || void 0 === Us ? void 0 : Us.completeUntilUs) && void 0 !== cs ? cs : null,
                ks = function(ss) {
                  const ws = [...ss].sort(((ss, ws) => ss.index - ws.index)),
                    Gs = [];
                  for (const us of ws) {
                    if (0 === Gs.length ? !us.key : us.index !== Gs[0].index + Gs.length) break;
                    Gs.push(us)
                  }
                  return Gs
                }(null === qs ? Zs : Zs.filter((ss => ss.timestampUs >= qs))),
                Qs = 0 === ks.length ? null : {
                  sequence: Gs++,
                  header: {
                    ...Ks,
                    firstTimestampUs: ks[0].timestampUs
                  },
                  chunks: ks
                };
              return {
                segmentId: Ks.segmentId,
                landed: xs,
                tail: Qs
              }
            })),
            nextSequence: Gs
          }
        }(ns, ws),
        os = function(ss, ws) {
          var Gs;
          let us = ss.dom.reduce(((ss, ws) => {
            let {
              sequence: Gs
            } = ws;
            return Math.max(ss, Gs + 1)
          }), null !== (Gs = ws.nextDomSequence) && void 0 !== Gs ? Gs : 0);
          const ns = [...ss.domTails].sort(((ss, ws) => ss.chunkIndex - ws.chunkIndex || ss.fromChar - ws.fromChar)),
            cs = [];
          for (const Es of ns) {
            const ss = cs[cs.length - 1],
              ws = (null === ss || void 0 === ss ? void 0 : ss.chunkIndex) === Es.chunkIndex;
            Es.fromChar === (ws ? ss.text.length : 0) && (ws ? (ss.text += Es.text, ss.last = Es) : cs.push({
              chunkIndex: Es.chunkIndex,
              sequence: us++,
              text: Es.text,
              last: Es
            }))
          }
          return {
            tails: cs,
            nextSequence: us
          }
        }(ns, ws),
        Zs = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let Us = !1;
      const Ps = async () => {
        if (0 !== Zs.timelineUuids.length) try {
          await ss.store.forgetSent(ws, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Zs.timelineUuids
          })
        } catch (gs) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${ws.recordingId} from its journal.`, gs)
        }
      }, xs = async ns => {
        let cs = !1;
        if (Ks()) {
          const Ks = await Ms(ss, ws, Es);
          if ("retryLater" === ns && "uploaded" === Ks) {
            cs = !0;
            try {
              var Us;
              const Gs = os.tails.find((ss => {
                  let {
                    chunkIndex: ws
                  } = ss;
                  return !Zs.domTailChunks.includes(ws)
                })),
                us = null !== (Us = null === Gs || void 0 === Gs ? void 0 : Gs.sequence) && void 0 !== Us ? Us : os.nextSequence;
              await ss.store.forgetSent({
                ...ws,
                nextVideoSequence: bs.nextSequence,
                nextDomSequence: us
              }, Zs)
            } catch (gs) {
              console.warn(`Session replay couldn't drop what it sent of ${ws.recordingId} from its journal.`, gs)
            }
          }
          if ("refused" === Ks && us.size > 0) return {
            ...Gs,
            outcome: "refused"
          }
        }
        return "retryLater" !== ns || cs || await Ps(), {
          ...Gs,
          outcome: ns
        }
      };
      for (const {
          segmentId: qs,
          landed: Ms,
          tail: rs
        }
        of bs.segments)
        if (!us.has(qs)) {
          if (null !== Ms && Es.videoSegments.push(Ms), null !== rs) {
            const us = await Qs(ss, ws, {
              kind: "video",
              sequence: rs.sequence,
              contentType: "video/mp4",
              bytes: () => ss.mux(rs.header, rs.chunks)
            });
            if ("retryLater" === us) return await xs(us);
            "refused" === us ? Us = !0 : (Es.videoSegments.push({
              sequence: rs.sequence,
              ...Is(rs.header, rs.chunks)
            }), Gs.videoSegments++)
          }
          Zs.videoSegmentIds.push(qs)
        } const ks = [...ns.telemetry].sort(((ss, ws) => ss.sequence - ws.sequence));
      for (const qs of ks) {
        const us = qs.landed ? "uploaded" : await Qs(ss, ws, {
          kind: "telemetry",
          sequence: qs.sequence,
          contentType: "application/octet-stream",
          bytes: async () => qs.bytes
        });
        if ("retryLater" === us) return await xs(us);
        Zs.telemetrySequences.push(qs.sequence), "refused" !== us ? (Es.telemetrySegments.push({
          sequence: qs.sequence,
          startMs: Math.round(qs.startMs),
          endMs: Math.round(qs.endMs)
        }), Gs.telemetrySegments++) : Us = !0
      }
      const ls = [...ns.dom].sort(((ss, ws) => ss.sequence - ws.sequence));
      for (const {
          sequence: qs,
          chunk: Ms,
          bytes: rs
        }
        of ls) {
        const us = null === rs ? "uploaded" : await Qs(ss, ws, {
          kind: "dom",
          sequence: qs,
          contentType: "application/octet-stream",
          bytes: async () => rs
        });
        if ("retryLater" === us) return await xs(us);
        Zs.domSequences.push(qs), cs.push({
          sequence: qs,
          ...Ms
        }), "uploaded" === us && Gs.domSegments++
      }
      for (const {
          chunkIndex: qs,
          sequence: Ms,
          text: rs,
          last: Ds
        }
        of os.tails) {
        let us;
        const ns = await Qs(ss, ws, {
          kind: "dom",
          sequence: Ms,
          contentType: "application/octet-stream",
          bytes: async () => (us = await ss.packDom(rs), us.bytes.buffer)
        });
        if ("retryLater" === ns) return await xs(ns);
        if (Zs.domTailChunks.push(qs), "refused" === ns) {
          Us = !0;
          continue
        }
        const {
          bytes: Es,
          inflatedBytes: Ks
        } = us, {
          startMs: bs,
          endMs: os,
          summary: Ps
        } = Ds;
        cs.push({
          sequence: Ms,
          startMs: bs,
          endMs: os,
          byteLength: Es.byteLength,
          summary: {
            ...Ps,
            size: Ks
          }
        }), Gs.domSegments++
      }
      const Cs = await async function(ss, ws, Gs, us) {
        var ns;
        const cs = null === (ns = ws.endpoints) || void 0 === ns ? void 0 : ns.timeline;
        let Es = 0;
        if (void 0 === cs || 0 === Gs.timeline.length) return {
          outcome: "done",
          sentEvents: Es
        };
        const Ks = [...Gs.timeline].sort(((ss, ws) => ss.event.timestampMs - ws.event.timestampMs)).map((ss => {
            let {
              event: ws
            } = ss;
            return ws
          })),
          bs = (0, qs.h)(ws.uploadToken, Ks, cs, ss.nowMs());
        for (const [os, Zs] of bs.entries()) {
          if (!ss.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Es
          };
          const ws = await ss.postTimeline(cs.url, {
            ...Zs,
            sentAtMs: ss.nowMs()
          });
          if ("retryLater" === ws) return {
            outcome: ws,
            sentEvents: Es
          };
          if ("refused" === ws) {
            for (const {
                uuid: ss
              }
              of bs.slice(os).flatMap((ss => ss.events))) us.timelineUuids.push(ss);
            return {
              outcome: "done",
              sentEvents: Es
            }
          }
          for (const {
              uuid: ss
            }
            of Zs.events) us.timelineUuids.push(ss);
          "uploaded" === ws && (Es += Zs.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Es
        }
      }(ss, ws, ns, Zs);
      if (Gs.timelineEvents = Cs.sentEvents, us.size > 0 || "retryLater" === Cs.outcome) return await xs("retryLater");
      if (!Ks()) return Us ? {
        ...Gs,
        outcome: "refused"
      } : Cs.sentEvents > 0 ? {
        ...Gs,
        outcome: "uploaded"
      } : Gs;
      const ms = await Ms(ss, ws, Es);
      return "retryLater" === ms && await Ps(), {
        ...Gs,
        outcome: ms
      }
    }
    var hs = Gs(43990),
      Ss = Gs(44001);
    async function ts() {
      const ss = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Ps.d.supported || void 0 === ss) return;
      const ws = new Ps.d,
        Gs = new hs.e,
        bs = new cs.d,
        os = await async function(ss) {
          const ws = [];
          for (const us of await ss.store.listRecordings()) {
            let ns = {
              recordingId: us.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await ss.withLock(us.recordingId, (async () => {
                const ws = (await ss.store.listRecordings()).find((ss => {
                  let {
                    recordingId: ws
                  } = ss;
                  return ws === us.recordingId
                }));
                if (void 0 !== ws) {
                  try {
                    ns = await Ts(ss, ws)
                  } catch (Gs) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${us.recordingId}; forgetting it.`, Gs), ns = {
                      ...ns,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== ns.outcome && await ss.store.deleteRecording(us.recordingId)
                } else ns = {
                  ...ns,
                  outcome: "nothing"
                }
              }))
            } catch (Gs) {
              console.warn(`Session replay couldn't forget ${us.recordingId}'s journal.`, Gs)
            }
            ws.push(ns)
          }
          return ws
        }({
          store: ws,
          transportFor: ss => {
            var ws;
            return new Ss.f((null !== (ws = ss.endpoints) && void 0 !== ws ? ws : (0, Ks.c)()).segmentUploadUrl, {
              relay: Gs.for(ss)
            })
          },
          postManifest: (ss, ws) => {
            var Gs;
            return (0, Us.e)((null !== (Gs = ss.endpoints) && void 0 !== Gs ? Gs : (0, Ks.c)()).manifestUrl, ws)
          },
          withLock: async (ws, Gs) => {
            await ss.request((0, xs.w)(ws), {
              ifAvailable: !0
            }, (async ss => {
              null !== ss && await Gs()
            }))
          },
          postTimeline: qs.c,
          mux: es,
          packDom: ss => bs.pack(ss).catch((() => (0, Es.b)(ss))),
          releaseJoined: Zs,
          nowMs: Date.now,
          lateUploadUntilMs: ss => {
            var ws;
            return null !== (ws = ss.lateUploadUntilMs) && void 0 !== ws ? ws : ss.expiresAtMs + us.g
          },
          mayStartUpload: () => !0
        }).finally((() => {
          bs.close()
        }));
      for (const us of os) "live" !== us.outcome && console.info(`Session replay: ${us.outcome} what an earlier page load left of ${us.recordingId} (${us.videoSegments} video, ${us.telemetrySegments} telemetry, ${us.domSegments} page recording, ${us.timelineEvents} timeline events).`);
      0 === (await ws.listRecordings()).length && ns.f.removeItem(xs.m)
    }
  },
  44064: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      e: () => Ks,
      h: () => Es
    });
    var us = Gs(43970),
      ns = Gs(1412);
    const cs = 3e4;

    function Es(ss, ws, Gs, ns) {
      const cs = (0, us.e)(JSON.stringify({
          uploadToken: ss,
          sentAtMs: ns,
          events: []
        })),
        Es = [];
      let Ks = [],
        bs = cs;
      for (const os of ws) {
        const ws = (0, us.e)(JSON.stringify(os)) + 1;
        Ks.length > 0 && (Ks.length >= Gs.maxEvents || bs + ws > Gs.maxBodyBytes) && (Es.push({
          uploadToken: ss,
          sentAtMs: ns,
          events: Ks
        }), Ks = [], bs = cs), Ks.push(os), bs += ws
      }
      return Ks.length > 0 && Es.push({
        uploadToken: ss,
        sentAtMs: ns,
        events: Ks
      }), Es
    }
    async function Ks(ss) {
      if (!ss.ok) return {
        outcome: 408 === ss.status || 429 === ss.status || ss.status >= 500 ? "retryLater" : "dropped"
      };
      const ws = await ss.json();
      return "rejected" in ws ? {
        outcome: ws.retryable ? "retryLater" : "refused",
        reason: ws.reason
      } : {
        outcome: "sent"
      }
    }
    async function bs(ss, ws, Gs) {
      const us = (0, ns.x)(cs);
      try {
        const cs = await fetch(ss, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(ws),
            signal: void 0 === Gs ? us : (0, ns.q)([us, Gs])
          }),
          {
            outcome: Es,
            reason: bs
          } = await Ks(cs);
        return "refused" === Es || "dropped" === Es ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==bs&&void 0!==bs?bs:cs.status}`), Es) : "sent" === Es ? "uploaded" : "retryLater"
      } catch (Es) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Es), "retryLater"
      }
    }
  },
  44142: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);