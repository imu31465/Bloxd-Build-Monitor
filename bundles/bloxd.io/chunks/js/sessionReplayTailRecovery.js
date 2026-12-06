export const id = 71;
export const ids = [71];
export const modules = {
  43156: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      recoverReplayTails: () => Rs
    });
    var ks = ts(43060),
      os = ts(21),
      Es = ts(43040),
      Ps = ts(43018),
      Os = ts(43052),
      zs = ts(1444);
    const hs = 35e3;
    async function ps(ss, Cs, ts) {
      const ks = {
          token: ss.token,
          sequence: Cs
        },
        os = (0, zs.A)(hs),
        Es = void 0 === ts ? os : (0, zs.n)([ts, os]);
      let Ps = !1;
      try {
        const Cs = await fetch(ss.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(ks),
          signal: Es
        });
        if (503 === Cs.status) {
          const {
            reason: ss
          } = await Cs.json();
          Ps = "release_retrying" === ss || "shutting_down" === ss
        }
        if (!Cs.ok) throw new Error(`HTTP ${Cs.status}`);
        const ts = await Cs.json();
        return "stored" === ts.outcome ? ts.stored : null
      } catch (Os) {
        if (Es.aborted || Ps) throw Os;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Cs}; uploading it from the journal.`, Os), null
      }
    }
    var xs = ts(43073),
      Ds = ts(43121),
      qs = ts(6194),
      fs = ts(43079);
    async function Hs(ss, Cs, ts) {
      if (!ss.mayStartUpload()) return "retryLater";
      const {
        kind: ks,
        sequence: os,
        contentType: Es
      } = ts;
      let Ps;
      try {
        Ps = await ts.bytes()
      } catch (Os) {
        return console.warn(`Session replay couldn't mux late ${ks} segment ${os}; skipping it.`, Os), "refused"
      }
      try {
        const ts = ss.transportFor(Cs),
          Os = await ts.requestPutUrl({
            uploadToken: Cs.uploadToken,
            kind: ks,
            sequence: os,
            contentType: Es,
            byteLength: Ps.byteLength,
            late: !0
          });
        return "rejected" in Os ? (console.warn(`Session replay late ${ks} segment ${os} refused: ${Os.reason}`), Os.retryable ? "retryLater" : "refused") : (await ts.put(Os.uploadUrl, Ps, Es, Os.ifNoneMatch), "uploaded")
      } catch (Os) {
        return console.warn(`Session replay late ${ks} segment ${os} upload failed; trying again later.`, Os), "retryLater"
      }
    }
    async function Ts(ss, Cs, ts) {
      var ks;
      const os = ss.nowMs(),
        Es = (null !== (ks = ts.domSegments) && void 0 !== ks ? ks : []).filter((ss => ss.endMs <= os));
      for (const Ps of [...ts.videoSegments, ...ts.telemetrySegments, ...Es]) ts.endedAtMs = Math.max(ts.endedAtMs, Ps.endMs);
      for (const Ps of (0, fs.d)({
          uploadToken: Cs.uploadToken,
          manifest: ts,
          creatorGrants: [],
          late: !0
        })) {
        const ts = await ss.postManifest(Cs, Ps);
        if ("uploaded" !== ts) return ts
      }
      return "uploaded"
    }
    var Ms = ts(43162),
      ws = ts(43178),
      Xs = ts(43213),
      As = ts(43240),
      Ss = ts(43227);
    class us {
      constructor(ss, Cs, ts, ks, os) {
        this.frameDurationS = ts, this.onFragment = os, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Cs, this.lastTimestampUs = Cs;
        const Es = ss => {
          this.boxes.push(ss)
        };
        this.output = new Ms.b({
          format: new ws.j({
            fastStart: "fragmented",
            minimumFragmentDuration: ks,
            onFtyp: Es,
            onMoov: Es,
            onMoof: Es,
            onMdat: ss => {
              Es(ss), this.fragmentDone()
            }
          }),
          target: new Xs.g
        }), this.source = new As.l(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ss, Cs) {
        const ts = new Uint8Array(ss.byteLength);
        ss.copyTo(ts), this.addData(ts, ss.type, ss.timestamp, Cs)
      }
      addData(ss, Cs, ts, ks) {
        const os = new Ss.b(ss, Cs, (ts - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Es = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, ts), this.pending = this.pending.then((() => (this.addingTimestampUs = ts, this.source.add(os, Es ? {
          decoderConfig: ks
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ss;
        const Cs = ns(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Cs,
          endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function ns(ss) {
      const Cs = new Uint8Array(ss.reduce(((ss, Cs) => ss + Cs.byteLength), 0));
      let ts = 0;
      for (const ks of ss) Cs.set(ks, ts), ts += ks.byteLength;
      return Cs
    }
    ts(43043);

    function vs(ss, Cs, ts, ks) {
      const os = ss / 1e3 + ts;
      return {
        startMs: os,
        endMs: os + Cs / 1e3 + 1e3 / ks
      }
    }
    const ls = 2,
      Vs = 18e5;

    function Gs(ss, Cs) {
      const ts = Cs[Cs.length - 1].timestampUs - ss.firstTimestampUs,
        {
          startMs: ks,
          endMs: os
        } = vs(ss.firstTimestampUs, ts, ss.epochOffsetMs, ss.fps);
      return {
        startMs: Math.round(ks),
        endMs: Math.round(os),
        width: ss.width,
        height: ss.height,
        codec: ss.codec
      }
    }
    async function as(ss, Cs) {
      const ts = [],
        ks = new us(ss.containerCodec, ss.firstTimestampUs, 1 / ss.fps, ls, (ss => {
          let {
            bytes: Cs
          } = ss;
          ts.push(Cs)
        }));
      for (const os of Cs) ks.addData(os.data, os.key ? "key" : "delta", os.timestampUs, ss.decoderConfig);
      return await ks.finish(), ns(ts).buffer
    }

    function Fs(ss, Cs, ts) {
      var ks;
      const os = null === (ks = ss.videoProgress) || void 0 === ks ? void 0 : ks.find((ss => ss.segmentId === Cs));
      return void 0 !== os && (null === ts || os.partsLanded > ts.partsLanded) ? os : ts
    }
    const Bs = 6e5;
    async function bs(ss, Cs) {
      const ts = {
        recordingId: Cs.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (ss.nowMs() > ss.lateUploadUntilMs(Cs) - Bs) return {
        ...ts,
        outcome: "expired"
      };
      const ks = new Set;
      let os;
      try {
        os = await async function(ss, Cs, ts, ks) {
          const {
            partJoiner: os
          } = Cs;
          if (void 0 === os) return ts;
          const Es = ss.nowMs() > Cs.manifest.endedAtMs + Vs,
            Ps = new Map;
          for (const {
              header: zs,
              sequence: hs,
              progress: ps
            }
            of ts.video)
            if (null !== hs && null === Fs(Cs, zs.segmentId, ps)) {
              let Cs;
              try {
                Cs = await ss.releaseJoined(os, hs)
              } catch (Os) {
                if (!Es) {
                  ks.add(zs.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${hs} in time; uploading it from the journal.`, Os), Cs = null
              }
              null !== Cs && Ps.set(zs.segmentId, Cs)
            } return {
            ...ts,
            joined: Ps
          }
        }(ss, Cs, await ss.store.read(Cs), ks)
      } catch (Ms) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Cs.recordingId}; trying again later.`, Ms), {
          ...ts,
          outcome: "retryLater"
        }
      }
      const Es = [],
        Ps = {
          ...Cs.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...os.dom.length + os.domTails.length > 0 ? {
            domSegments: Es
          } : {}
        },
        Os = () => Ps.videoSegments.length + Ps.telemetrySegments.length + Es.length > 0,
        zs = function(ss, Cs) {
          let ts = ss.video.reduce(((ss, Cs) => {
            let {
              sequence: ts
            } = Cs;
            return null === ts ? ss : Math.max(ss, ts + 1)
          }), Cs.nextVideoSequence);
          return {
            segments: [...ss.video].sort(((ss, Cs) => ss.header.segmentId - Cs.header.segmentId)).map((ks => {
              var os, Es, Ps;
              let {
                header: Os,
                sequence: zs,
                progress: hs,
                chunks: ps
              } = ks;
              const xs = Fs(Cs, Os.segmentId, hs),
                Ds = null === (os = ss.joined) || void 0 === os ? void 0 : os.get(Os.segmentId),
                qs = null !== zs && void 0 !== Ds ? {
                  sequence: zs,
                  ...Ds.meta
                } : null !== zs && null !== xs ? {
                  sequence: zs,
                  ...xs.meta,
                  startMs: Math.round(xs.meta.startMs),
                  endMs: Math.round(xs.meta.endMs),
                  parts: xs.partsLanded
                } : null,
                fs = null !== (Es = null !== (Ps = null === Ds || void 0 === Ds ? void 0 : Ds.completeUntilUs) && void 0 !== Ps ? Ps : null === xs || void 0 === xs ? void 0 : xs.completeUntilUs) && void 0 !== Es ? Es : null,
                Hs = function(ss) {
                  const Cs = [...ss].sort(((ss, Cs) => ss.index - Cs.index)),
                    ts = [];
                  for (const ks of Cs) {
                    if (0 === ts.length ? !ks.key : ks.index !== ts[0].index + ts.length) break;
                    ts.push(ks)
                  }
                  return ts
                }(null === fs ? ps : ps.filter((ss => ss.timestampUs >= fs))),
                Ts = 0 === Hs.length ? null : {
                  sequence: ts++,
                  header: {
                    ...Os,
                    firstTimestampUs: Hs[0].timestampUs
                  },
                  chunks: Hs
                };
              return {
                segmentId: Os.segmentId,
                landed: qs,
                tail: Ts
              }
            })),
            nextSequence: ts
          }
        }(os, Cs),
        hs = function(ss, Cs) {
          var ts;
          let ks = ss.dom.reduce(((ss, Cs) => {
            let {
              sequence: ts
            } = Cs;
            return Math.max(ss, ts + 1)
          }), null !== (ts = Cs.nextDomSequence) && void 0 !== ts ? ts : 0);
          const os = [...ss.domTails].sort(((ss, Cs) => ss.chunkIndex - Cs.chunkIndex || ss.fromChar - Cs.fromChar)),
            Es = [];
          for (const Ps of os) {
            const ss = Es[Es.length - 1],
              Cs = (null === ss || void 0 === ss ? void 0 : ss.chunkIndex) === Ps.chunkIndex;
            Ps.fromChar === (Cs ? ss.text.length : 0) && (Cs ? (ss.text += Ps.text, ss.last = Ps) : Es.push({
              chunkIndex: Ps.chunkIndex,
              sequence: ks++,
              text: Ps.text,
              last: Ps
            }))
          }
          return {
            tails: Es,
            nextSequence: ks
          }
        }(os, Cs),
        ps = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let xs = !1;
      const Ds = async os => {
        if (Os()) {
          const Os = await Ts(ss, Cs, Ps);
          if ("retryLater" === os && "uploaded" === Os) try {
            var Es;
            const ts = hs.tails.find((ss => {
                let {
                  chunkIndex: Cs
                } = ss;
                return !ps.domTailChunks.includes(Cs)
              })),
              ks = null !== (Es = null === ts || void 0 === ts ? void 0 : ts.sequence) && void 0 !== Es ? Es : hs.nextSequence;
            await ss.store.forgetSent({
              ...Cs,
              nextVideoSequence: zs.nextSequence,
              nextDomSequence: ks
            }, ps)
          } catch (Ms) {
            console.warn(`Session replay couldn't drop what it sent of ${Cs.recordingId} from its journal.`, Ms)
          }
          if ("refused" === Os && ks.size > 0) return {
            ...ts,
            outcome: "refused"
          }
        }
        return {
          ...ts,
          outcome: os
        }
      };
      for (const {
          segmentId: Ts,
          landed: ws,
          tail: Xs
        }
        of zs.segments)
        if (!ks.has(Ts)) {
          if (null !== ws && Ps.videoSegments.push(ws), null !== Xs) {
            const ks = await Hs(ss, Cs, {
              kind: "video",
              sequence: Xs.sequence,
              contentType: "video/mp4",
              bytes: () => ss.mux(Xs.header, Xs.chunks)
            });
            if ("retryLater" === ks) return await Ds(ks);
            "refused" === ks ? xs = !0 : (Ps.videoSegments.push({
              sequence: Xs.sequence,
              ...Gs(Xs.header, Xs.chunks)
            }), ts.videoSegments++)
          }
          ps.videoSegmentIds.push(Ts)
        } const qs = [...os.telemetry].sort(((ss, Cs) => ss.sequence - Cs.sequence));
      for (const Ts of qs) {
        const ks = Ts.landed ? "uploaded" : await Hs(ss, Cs, {
          kind: "telemetry",
          sequence: Ts.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Ts.bytes
        });
        if ("retryLater" === ks) return await Ds(ks);
        ps.telemetrySequences.push(Ts.sequence), "refused" !== ks ? (Ps.telemetrySegments.push({
          sequence: Ts.sequence,
          startMs: Math.round(Ts.startMs),
          endMs: Math.round(Ts.endMs)
        }), ts.telemetrySegments++) : xs = !0
      }
      const fs = [...os.dom].sort(((ss, Cs) => ss.sequence - Cs.sequence));
      for (const {
          sequence: Ts,
          chunk: ws,
          bytes: Xs
        }
        of fs) {
        const ks = null === Xs ? "uploaded" : await Hs(ss, Cs, {
          kind: "dom",
          sequence: Ts,
          contentType: "application/octet-stream",
          bytes: async () => Xs
        });
        if ("retryLater" === ks) return await Ds(ks);
        ps.domSequences.push(Ts), Es.push({
          sequence: Ts,
          ...ws
        }), "uploaded" === ks && ts.domSegments++
      }
      for (const {
          chunkIndex: Ts,
          sequence: ws,
          text: Xs,
          last: As
        }
        of hs.tails) {
        let ks;
        const os = await Hs(ss, Cs, {
          kind: "dom",
          sequence: ws,
          contentType: "application/octet-stream",
          bytes: async () => (ks = await ss.packDom(Xs), ks.bytes.buffer)
        });
        if ("retryLater" === os) return await Ds(os);
        if (ps.domTailChunks.push(Ts), "refused" === os) {
          xs = !0;
          continue
        }
        const {
          bytes: Ps,
          inflatedBytes: Os
        } = ks, {
          startMs: zs,
          endMs: hs,
          summary: qs
        } = As;
        Es.push({
          sequence: ws,
          startMs: zs,
          endMs: hs,
          byteLength: Ps.byteLength,
          summary: {
            ...qs,
            size: Os
          }
        }), ts.domSegments++
      }
      return ks.size > 0 ? await Ds("retryLater") : Os() ? {
        ...ts,
        outcome: await Ts(ss, Cs, Ps)
      } : xs ? {
        ...ts,
        outcome: "refused"
      } : ts
    }
    var cs = ts(43085),
      Ks = ts(43103);
    async function Rs() {
      const ss = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Ds.b.supported || void 0 === ss) return;
      const Cs = new Ds.b,
        ts = new cs.c,
        zs = new Es.b,
        hs = await async function(ss) {
          const Cs = [];
          for (const ks of await ss.store.listRecordings()) {
            let os = {
              recordingId: ks.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await ss.withLock(ks.recordingId, (async () => {
                const Cs = (await ss.store.listRecordings()).find((ss => {
                  let {
                    recordingId: Cs
                  } = ss;
                  return Cs === ks.recordingId
                }));
                if (void 0 !== Cs) {
                  try {
                    os = await bs(ss, Cs)
                  } catch (ts) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${ks.recordingId}; forgetting it.`, ts), os = {
                      ...os,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== os.outcome && await ss.store.deleteRecording(ks.recordingId)
                } else os = {
                  ...os,
                  outcome: "nothing"
                }
              }))
            } catch (ts) {
              console.warn(`Session replay couldn't forget ${ks.recordingId}'s journal.`, ts)
            }
            Cs.push(os)
          }
          return Cs
        }({
          store: Cs,
          transportFor: ss => {
            var Cs;
            return new Ks.g((null !== (Cs = ss.endpoints) && void 0 !== Cs ? Cs : (0, Os.c)()).segmentUploadUrl, {
              relay: ts.for(ss)
            })
          },
          postManifest: (ss, Cs) => {
            var ts;
            return (0, xs.c)((null !== (ts = ss.endpoints) && void 0 !== ts ? ts : (0, Os.c)()).manifestUrl, Cs)
          },
          withLock: async (Cs, ts) => {
            await ss.request((0, qs.r)(Cs), {
              ifAvailable: !0
            }, (async ss => {
              null !== ss && await ts()
            }))
          },
          mux: as,
          packDom: ss => zs.pack(ss).catch((() => (0, Ps.c)(ss))),
          releaseJoined: ps,
          nowMs: Date.now,
          lateUploadUntilMs: ss => {
            var Cs;
            return null !== (Cs = ss.lateUploadUntilMs) && void 0 !== Cs ? Cs : ss.expiresAtMs + ks.i
          },
          mayStartUpload: () => !0
        }).finally((() => {
          zs.close()
        }));
      for (const ks of hs) "live" !== ks.outcome && console.info(`Session replay: ${ks.outcome} what an earlier page load left of ${ks.recordingId} (${ks.videoSegments} video, ${ks.telemetrySegments} telemetry, ${ks.domSegments} page recording).`);
      0 === (await Cs.listRecordings()).length && os.i.removeItem(qs.m)
    }
  },
  43219: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);