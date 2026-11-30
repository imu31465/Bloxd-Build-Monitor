export const id = 66;
export const ids = [66];
export const modules = {
  41940: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      recoverReplayTails: () => xs
    });
    var Ts = fs(41845),
      ws = fs(34),
      Ds = fs(41835),
      Ks = fs(41813),
      ls = fs(41838),
      Fs = fs(1284);
    const vs = 35e3;
    async function Us(ss, Qs, fs) {
      const Ts = {
          token: ss.token,
          sequence: Qs
        },
        ws = (0, Fs.r)(vs),
        Ds = void 0 === fs ? ws : (0, Fs.j)([fs, ws]);
      let Ks = !1;
      try {
        const Qs = await fetch(ss.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Ts),
          signal: Ds
        });
        if (503 === Qs.status) {
          const {
            reason: ss
          } = await Qs.json();
          Ks = "release_retrying" === ss || "shutting_down" === ss
        }
        if (!Qs.ok) throw new Error(`HTTP ${Qs.status}`);
        const fs = await Qs.json();
        return "stored" === fs.outcome ? fs.stored : null
      } catch (ls) {
        if (Ds.aborted || Ks) throw ls;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Qs}; uploading it from the journal.`, ls), null
      }
    }
    var Hs = fs(41876),
      as = fs(41905),
      Bs = fs(5763),
      Os = fs(41881);
    async function As(ss, Qs, fs) {
      if (!ss.mayStartUpload()) return "retryLater";
      const {
        kind: Ts,
        sequence: ws,
        contentType: Ds
      } = fs;
      let Ks;
      try {
        Ks = await fs.bytes()
      } catch (ls) {
        return console.warn(`Session replay couldn't mux late ${Ts} segment ${ws}; skipping it.`, ls), "refused"
      }
      try {
        const fs = ss.transportFor(Qs),
          ls = await fs.requestPutUrl({
            uploadToken: Qs.uploadToken,
            kind: Ts,
            sequence: ws,
            contentType: Ds,
            byteLength: Ks.byteLength,
            late: !0
          });
        return "rejected" in ls ? (console.warn(`Session replay late ${Ts} segment ${ws} refused: ${ls.reason}`), ls.retryable ? "retryLater" : "refused") : (await fs.put(ls.uploadUrl, Ks, Ds, ls.ifNoneMatch), "uploaded")
      } catch (ls) {
        return console.warn(`Session replay late ${Ts} segment ${ws} upload failed; trying again later.`, ls), "retryLater"
      }
    }
    async function Ms(ss, Qs, fs) {
      var Ts;
      const ws = ss.nowMs(),
        Ds = (null !== (Ts = fs.domSegments) && void 0 !== Ts ? Ts : []).filter((ss => ss.endMs <= ws));
      for (const Ks of [...fs.videoSegments, ...fs.telemetrySegments, ...Ds]) fs.endedAtMs = Math.max(fs.endedAtMs, Ks.endMs);
      for (const Ks of (0, Os.g)({
          uploadToken: Qs.uploadToken,
          manifest: fs,
          creatorGrants: [],
          late: !0
        })) {
        const fs = await ss.postManifest(Qs, Ks);
        if ("uploaded" !== fs) return fs
      }
      return "uploaded"
    }
    var ys = fs(41945),
      es = fs(41959),
      ns = fs(42013),
      Ns = fs(42051),
      cs = fs(42029);
    class Gs {
      constructor(ss, Qs, fs, Ts, ws) {
        this.frameDurationS = fs, this.onFragment = ws, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Qs, this.lastTimestampUs = Qs;
        const Ds = ss => {
          this.boxes.push(ss)
        };
        this.output = new ys.c({
          format: new es.f({
            fastStart: "fragmented",
            minimumFragmentDuration: Ts,
            onFtyp: Ds,
            onMoov: Ds,
            onMoof: Ds,
            onMdat: ss => {
              Ds(ss), this.fragmentDone()
            }
          }),
          target: new ns.d
        }), this.source = new Ns.g(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ss, Qs) {
        const fs = new Uint8Array(ss.byteLength);
        ss.copyTo(fs), this.addData(fs, ss.type, ss.timestamp, Qs)
      }
      addData(ss, Qs, fs, Ts) {
        const ws = new cs.c(ss, Qs, (fs - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Ds = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, fs), this.pending = this.pending.then((() => (this.addingTimestampUs = fs, this.source.add(ws, Ds ? {
          decoderConfig: Ts
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ss;
        const Qs = Cs(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Qs,
          endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Cs(ss) {
      const Qs = new Uint8Array(ss.reduce(((ss, Qs) => ss + Qs.byteLength), 0));
      let fs = 0;
      for (const Ts of ss) Qs.set(Ts, fs), fs += Ts.byteLength;
      return Qs
    }
    fs(41867);

    function ks(ss, Qs, fs, Ts) {
      const ws = ss / 1e3 + fs;
      return {
        startMs: ws,
        endMs: ws + Qs / 1e3 + 1e3 / Ts
      }
    }
    const hs = 2,
      Zs = 18e5;

    function Ls(ss, Qs) {
      const fs = Qs[Qs.length - 1].timestampUs - ss.firstTimestampUs,
        {
          startMs: Ts,
          endMs: ws
        } = ks(ss.firstTimestampUs, fs, ss.epochOffsetMs, ss.fps);
      return {
        startMs: Math.round(Ts),
        endMs: Math.round(ws),
        width: ss.width,
        height: ss.height,
        codec: ss.codec
      }
    }
    async function ds(ss, Qs) {
      const fs = [],
        Ts = new Gs(ss.containerCodec, ss.firstTimestampUs, 1 / ss.fps, hs, (ss => {
          let {
            bytes: Qs
          } = ss;
          fs.push(Qs)
        }));
      for (const ws of Qs) Ts.addData(ws.data, ws.key ? "key" : "delta", ws.timestampUs, ss.decoderConfig);
      return await Ts.finish(), Cs(fs).buffer
    }

    function ts(ss, Qs, fs) {
      var Ts;
      const ws = null === (Ts = ss.videoProgress) || void 0 === Ts ? void 0 : Ts.find((ss => ss.segmentId === Qs));
      return void 0 !== ws && (null === fs || ws.partsLanded > fs.partsLanded) ? ws : fs
    }
    const rs = 6e5;
    async function us(ss, Qs) {
      const fs = {
        recordingId: Qs.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (ss.nowMs() > ss.lateUploadUntilMs(Qs) - rs) return {
        ...fs,
        outcome: "expired"
      };
      const Ts = new Set;
      let ws;
      try {
        ws = await async function(ss, Qs, fs, Ts) {
          const {
            partJoiner: ws
          } = Qs;
          if (void 0 === ws) return fs;
          const Ds = ss.nowMs() > Qs.manifest.endedAtMs + Zs,
            Ks = new Map;
          for (const {
              header: Fs,
              sequence: vs,
              progress: Us
            }
            of fs.video)
            if (null !== vs && null === ts(Qs, Fs.segmentId, Us)) {
              let Qs;
              try {
                Qs = await ss.releaseJoined(ws, vs)
              } catch (ls) {
                if (!Ds) {
                  Ts.add(Fs.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${vs} in time; uploading it from the journal.`, ls), Qs = null
              }
              null !== Qs && Ks.set(Fs.segmentId, Qs)
            } return {
            ...fs,
            joined: Ks
          }
        }(ss, Qs, await ss.store.read(Qs), Ts)
      } catch (ys) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Qs.recordingId}; trying again later.`, ys), {
          ...fs,
          outcome: "retryLater"
        }
      }
      const Ds = [],
        Ks = {
          ...Qs.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...ws.dom.length + ws.domTails.length > 0 ? {
            domSegments: Ds
          } : {}
        },
        ls = () => Ks.videoSegments.length + Ks.telemetrySegments.length + Ds.length > 0,
        Fs = function(ss, Qs) {
          let fs = ss.video.reduce(((ss, Qs) => {
            let {
              sequence: fs
            } = Qs;
            return null === fs ? ss : Math.max(ss, fs + 1)
          }), Qs.nextVideoSequence);
          return {
            segments: [...ss.video].sort(((ss, Qs) => ss.header.segmentId - Qs.header.segmentId)).map((Ts => {
              var ws, Ds, Ks;
              let {
                header: ls,
                sequence: Fs,
                progress: vs,
                chunks: Us
              } = Ts;
              const Hs = ts(Qs, ls.segmentId, vs),
                as = null === (ws = ss.joined) || void 0 === ws ? void 0 : ws.get(ls.segmentId),
                Bs = null !== Fs && void 0 !== as ? {
                  sequence: Fs,
                  ...as.meta
                } : null !== Fs && null !== Hs ? {
                  sequence: Fs,
                  ...Hs.meta,
                  startMs: Math.round(Hs.meta.startMs),
                  endMs: Math.round(Hs.meta.endMs),
                  parts: Hs.partsLanded
                } : null,
                Os = null !== (Ds = null !== (Ks = null === as || void 0 === as ? void 0 : as.completeUntilUs) && void 0 !== Ks ? Ks : null === Hs || void 0 === Hs ? void 0 : Hs.completeUntilUs) && void 0 !== Ds ? Ds : null,
                As = function(ss) {
                  const Qs = [...ss].sort(((ss, Qs) => ss.index - Qs.index)),
                    fs = [];
                  for (const Ts of Qs) {
                    if (0 === fs.length ? !Ts.key : Ts.index !== fs[0].index + fs.length) break;
                    fs.push(Ts)
                  }
                  return fs
                }(null === Os ? Us : Us.filter((ss => ss.timestampUs >= Os))),
                Ms = 0 === As.length ? null : {
                  sequence: fs++,
                  header: {
                    ...ls,
                    firstTimestampUs: As[0].timestampUs
                  },
                  chunks: As
                };
              return {
                segmentId: ls.segmentId,
                landed: Bs,
                tail: Ms
              }
            })),
            nextSequence: fs
          }
        }(ws, Qs),
        vs = function(ss, Qs) {
          var fs;
          let Ts = ss.dom.reduce(((ss, Qs) => {
            let {
              sequence: fs
            } = Qs;
            return Math.max(ss, fs + 1)
          }), null !== (fs = Qs.nextDomSequence) && void 0 !== fs ? fs : 0);
          const ws = [...ss.domTails].sort(((ss, Qs) => ss.chunkIndex - Qs.chunkIndex || ss.fromChar - Qs.fromChar)),
            Ds = [];
          for (const Ks of ws) {
            const ss = Ds[Ds.length - 1],
              Qs = (null === ss || void 0 === ss ? void 0 : ss.chunkIndex) === Ks.chunkIndex;
            Ks.fromChar === (Qs ? ss.text.length : 0) && (Qs ? (ss.text += Ks.text, ss.last = Ks) : Ds.push({
              chunkIndex: Ks.chunkIndex,
              sequence: Ts++,
              text: Ks.text,
              last: Ks
            }))
          }
          return {
            tails: Ds,
            nextSequence: Ts
          }
        }(ws, Qs),
        Us = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let Hs = !1;
      const as = async ws => {
        if (ls()) {
          const ls = await Ms(ss, Qs, Ks);
          if ("retryLater" === ws && "uploaded" === ls) try {
            var Ds;
            const fs = vs.tails.find((ss => {
                let {
                  chunkIndex: Qs
                } = ss;
                return !Us.domTailChunks.includes(Qs)
              })),
              Ts = null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.sequence) && void 0 !== Ds ? Ds : vs.nextSequence;
            await ss.store.forgetSent({
              ...Qs,
              nextVideoSequence: Fs.nextSequence,
              nextDomSequence: Ts
            }, Us)
          } catch (ys) {
            console.warn(`Session replay couldn't drop what it sent of ${Qs.recordingId} from its journal.`, ys)
          }
          if ("refused" === ls && Ts.size > 0) return {
            ...fs,
            outcome: "refused"
          }
        }
        return {
          ...fs,
          outcome: ws
        }
      };
      for (const {
          segmentId: Ms,
          landed: es,
          tail: ns
        }
        of Fs.segments)
        if (!Ts.has(Ms)) {
          if (null !== es && Ks.videoSegments.push(es), null !== ns) {
            const Ts = await As(ss, Qs, {
              kind: "video",
              sequence: ns.sequence,
              contentType: "video/mp4",
              bytes: () => ss.mux(ns.header, ns.chunks)
            });
            if ("retryLater" === Ts) return await as(Ts);
            "refused" === Ts ? Hs = !0 : (Ks.videoSegments.push({
              sequence: ns.sequence,
              ...Ls(ns.header, ns.chunks)
            }), fs.videoSegments++)
          }
          Us.videoSegmentIds.push(Ms)
        } const Bs = [...ws.telemetry].sort(((ss, Qs) => ss.sequence - Qs.sequence));
      for (const Ms of Bs) {
        const Ts = Ms.landed ? "uploaded" : await As(ss, Qs, {
          kind: "telemetry",
          sequence: Ms.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Ms.bytes
        });
        if ("retryLater" === Ts) return await as(Ts);
        Us.telemetrySequences.push(Ms.sequence), "refused" !== Ts ? (Ks.telemetrySegments.push({
          sequence: Ms.sequence,
          startMs: Math.round(Ms.startMs),
          endMs: Math.round(Ms.endMs)
        }), fs.telemetrySegments++) : Hs = !0
      }
      const Os = [...ws.dom].sort(((ss, Qs) => ss.sequence - Qs.sequence));
      for (const {
          sequence: Ms,
          chunk: es,
          bytes: ns
        }
        of Os) {
        const Ts = null === ns ? "uploaded" : await As(ss, Qs, {
          kind: "dom",
          sequence: Ms,
          contentType: "application/octet-stream",
          bytes: async () => ns
        });
        if ("retryLater" === Ts) return await as(Ts);
        Us.domSequences.push(Ms), Ds.push({
          sequence: Ms,
          ...es
        }), "uploaded" === Ts && fs.domSegments++
      }
      for (const {
          chunkIndex: Ms,
          sequence: es,
          text: ns,
          last: Ns
        }
        of vs.tails) {
        let Ts;
        const ws = await As(ss, Qs, {
          kind: "dom",
          sequence: es,
          contentType: "application/octet-stream",
          bytes: async () => (Ts = await ss.packDom(ns), Ts.bytes.buffer)
        });
        if ("retryLater" === ws) return await as(ws);
        if (Us.domTailChunks.push(Ms), "refused" === ws) {
          Hs = !0;
          continue
        }
        const {
          bytes: Ks,
          inflatedBytes: ls
        } = Ts, {
          startMs: Fs,
          endMs: vs,
          summary: Bs
        } = Ns;
        Ds.push({
          sequence: es,
          startMs: Fs,
          endMs: vs,
          byteLength: Ks.byteLength,
          summary: {
            ...Bs,
            size: ls
          }
        }), fs.domSegments++
      }
      return Ts.size > 0 ? await as("retryLater") : ls() ? {
        ...fs,
        outcome: await Ms(ss, Qs, Ks)
      } : Hs ? {
        ...fs,
        outcome: "refused"
      } : fs
    }
    var Is = fs(41855),
      ps = fs(41889);
    async function xs() {
      const ss = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!as.e.supported || void 0 === ss) return;
      const Qs = new as.e,
        fs = new Is.e,
        Fs = new Ds.e,
        vs = await async function(ss) {
          const Qs = [];
          for (const Ts of await ss.store.listRecordings()) {
            let ws = {
              recordingId: Ts.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await ss.withLock(Ts.recordingId, (async () => {
                const Qs = (await ss.store.listRecordings()).find((ss => {
                  let {
                    recordingId: Qs
                  } = ss;
                  return Qs === Ts.recordingId
                }));
                if (void 0 !== Qs) {
                  try {
                    ws = await us(ss, Qs)
                  } catch (fs) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Ts.recordingId}; forgetting it.`, fs), ws = {
                      ...ws,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== ws.outcome && await ss.store.deleteRecording(Ts.recordingId)
                } else ws = {
                  ...ws,
                  outcome: "nothing"
                }
              }))
            } catch (fs) {
              console.warn(`Session replay couldn't forget ${Ts.recordingId}'s journal.`, fs)
            }
            Qs.push(ws)
          }
          return Qs
        }({
          store: Qs,
          transportFor: ss => {
            var Qs;
            return new ps.d((null !== (Qs = ss.endpoints) && void 0 !== Qs ? Qs : (0, ls.c)()).segmentUploadUrl, {
              relay: fs.for(ss)
            })
          },
          postManifest: (ss, Qs) => {
            var fs;
            return (0, Hs.d)((null !== (fs = ss.endpoints) && void 0 !== fs ? fs : (0, ls.c)()).manifestUrl, Qs)
          },
          withLock: async (Qs, fs) => {
            await ss.request((0, Bs.r)(Qs), {
              ifAvailable: !0
            }, (async ss => {
              null !== ss && await fs()
            }))
          },
          mux: ds,
          packDom: ss => Fs.pack(ss).catch((() => (0, Ks.e)(ss))),
          releaseJoined: Us,
          nowMs: Date.now,
          lateUploadUntilMs: ss => {
            var Qs;
            return null !== (Qs = ss.lateUploadUntilMs) && void 0 !== Qs ? Qs : ss.expiresAtMs + Ts.c
          },
          mayStartUpload: () => !0
        }).finally((() => {
          Fs.close()
        }));
      for (const Ts of vs) "live" !== Ts.outcome && console.info(`Session replay: ${Ts.outcome} what an earlier page load left of ${Ts.recordingId} (${Ts.videoSegments} video, ${Ts.telemetrySegments} telemetry, ${Ts.domSegments} page recording).`);
      0 === (await Qs.listRecordings()).length && ws.k.removeItem(Bs.k)
    }
  },
  42022: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);