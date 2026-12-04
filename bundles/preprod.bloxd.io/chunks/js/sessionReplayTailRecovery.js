export const id = 71;
export const ids = [71];
export const modules = {
  43285: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      recoverReplayTails: () => Cs
    });
    var fs = xs(43215),
      Bs = xs(31),
      Gs = xs(43200),
      Ys = xs(43180),
      Xs = xs(43213),
      rs = xs(1446);
    const Es = 35e3;
    async function qs(ss, ds, xs) {
      const fs = {
          token: ss.token,
          sequence: ds
        },
        Bs = (0, rs.v)(Es),
        Gs = void 0 === xs ? Bs : (0, rs.h)([xs, Bs]);
      let Ys = !1;
      try {
        const ds = await fetch(ss.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(fs),
          signal: Gs
        });
        if (503 === ds.status) {
          const {
            reason: ss
          } = await ds.json();
          Ys = "release_retrying" === ss || "shutting_down" === ss
        }
        if (!ds.ok) throw new Error(`HTTP ${ds.status}`);
        const xs = await ds.json();
        return "stored" === xs.outcome ? xs.stored : null
      } catch (Xs) {
        if (Gs.aborted || Ys) throw Xs;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${ds}; uploading it from the journal.`, Xs), null
      }
    }
    var Ns = xs(43225),
      Ks = xs(43261),
      ws = xs(6151),
      Ls = xs(43228);
    async function Vs(ss, ds, xs) {
      if (!ss.mayStartUpload()) return "retryLater";
      const {
        kind: fs,
        sequence: Bs,
        contentType: Gs
      } = xs;
      let Ys;
      try {
        Ys = await xs.bytes()
      } catch (Xs) {
        return console.warn(`Session replay couldn't mux late ${fs} segment ${Bs}; skipping it.`, Xs), "refused"
      }
      try {
        const xs = ss.transportFor(ds),
          Xs = await xs.requestPutUrl({
            uploadToken: ds.uploadToken,
            kind: fs,
            sequence: Bs,
            contentType: Gs,
            byteLength: Ys.byteLength,
            late: !0
          });
        return "rejected" in Xs ? (console.warn(`Session replay late ${fs} segment ${Bs} refused: ${Xs.reason}`), Xs.retryable ? "retryLater" : "refused") : (await xs.put(Xs.uploadUrl, Ys, Gs, Xs.ifNoneMatch), "uploaded")
      } catch (Xs) {
        return console.warn(`Session replay late ${fs} segment ${Bs} upload failed; trying again later.`, Xs), "retryLater"
      }
    }
    async function Fs(ss, ds, xs) {
      var fs;
      const Bs = ss.nowMs(),
        Gs = (null !== (fs = xs.domSegments) && void 0 !== fs ? fs : []).filter((ss => ss.endMs <= Bs));
      for (const Ys of [...xs.videoSegments, ...xs.telemetrySegments, ...Gs]) xs.endedAtMs = Math.max(xs.endedAtMs, Ys.endMs);
      for (const Ys of (0, Ls.h)({
          uploadToken: ds.uploadToken,
          manifest: xs,
          creatorGrants: [],
          late: !0
        })) {
        const xs = await ss.postManifest(ds, Ys);
        if ("uploaded" !== xs) return xs
      }
      return "uploaded"
    }
    var is = xs(43294),
      Os = xs(43312),
      ps = xs(43358),
      us = xs(43390),
      gs = xs(43373);
    class es {
      constructor(ss, ds, xs, fs, Bs) {
        this.frameDurationS = xs, this.onFragment = Bs, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = ds, this.lastTimestampUs = ds;
        const Gs = ss => {
          this.boxes.push(ss)
        };
        this.output = new is.e({
          format: new Os.j({
            fastStart: "fragmented",
            minimumFragmentDuration: fs,
            onFtyp: Gs,
            onMoov: Gs,
            onMoof: Gs,
            onMdat: ss => {
              Gs(ss), this.fragmentDone()
            }
          }),
          target: new ps.f
        }), this.source = new us.j(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ss, ds) {
        const xs = new Uint8Array(ss.byteLength);
        ss.copyTo(xs), this.addData(xs, ss.type, ss.timestamp, ds)
      }
      addData(ss, ds, xs, fs) {
        const Bs = new gs.b(ss, ds, (xs - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Gs = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, xs), this.pending = this.pending.then((() => (this.addingTimestampUs = xs, this.source.add(Bs, Gs ? {
          decoderConfig: fs
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ss;
        const ds = Rs(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: ds,
          endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Rs(ss) {
      const ds = new Uint8Array(ss.reduce(((ss, ds) => ss + ds.byteLength), 0));
      let xs = 0;
      for (const fs of ss) ds.set(fs, xs), xs += fs.byteLength;
      return ds
    }
    xs(43206);

    function Ss(ss, ds, xs, fs) {
      const Bs = ss / 1e3 + xs;
      return {
        startMs: Bs,
        endMs: Bs + ds / 1e3 + 1e3 / fs
      }
    }
    const bs = 2,
      Ws = 18e5;

    function cs(ss, ds) {
      const xs = ds[ds.length - 1].timestampUs - ss.firstTimestampUs,
        {
          startMs: fs,
          endMs: Bs
        } = Ss(ss.firstTimestampUs, xs, ss.epochOffsetMs, ss.fps);
      return {
        startMs: Math.round(fs),
        endMs: Math.round(Bs),
        width: ss.width,
        height: ss.height,
        codec: ss.codec
      }
    }
    async function Hs(ss, ds) {
      const xs = [],
        fs = new es(ss.containerCodec, ss.firstTimestampUs, 1 / ss.fps, bs, (ss => {
          let {
            bytes: ds
          } = ss;
          xs.push(ds)
        }));
      for (const Bs of ds) fs.addData(Bs.data, Bs.key ? "key" : "delta", Bs.timestampUs, ss.decoderConfig);
      return await fs.finish(), Rs(xs).buffer
    }

    function vs(ss, ds, xs) {
      var fs;
      const Bs = null === (fs = ss.videoProgress) || void 0 === fs ? void 0 : fs.find((ss => ss.segmentId === ds));
      return void 0 !== Bs && (null === xs || Bs.partsLanded > xs.partsLanded) ? Bs : xs
    }
    const Us = 6e5;
    async function Ts(ss, ds) {
      const xs = {
        recordingId: ds.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (ss.nowMs() > ss.lateUploadUntilMs(ds) - Us) return {
        ...xs,
        outcome: "expired"
      };
      const fs = new Set;
      let Bs;
      try {
        Bs = await async function(ss, ds, xs, fs) {
          const {
            partJoiner: Bs
          } = ds;
          if (void 0 === Bs) return xs;
          const Gs = ss.nowMs() > ds.manifest.endedAtMs + Ws,
            Ys = new Map;
          for (const {
              header: rs,
              sequence: Es,
              progress: qs
            }
            of xs.video)
            if (null !== Es && null === vs(ds, rs.segmentId, qs)) {
              let ds;
              try {
                ds = await ss.releaseJoined(Bs, Es)
              } catch (Xs) {
                if (!Gs) {
                  fs.add(rs.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Es} in time; uploading it from the journal.`, Xs), ds = null
              }
              null !== ds && Ys.set(rs.segmentId, ds)
            } return {
            ...xs,
            joined: Ys
          }
        }(ss, ds, await ss.store.read(ds), fs)
      } catch (is) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${ds.recordingId}; trying again later.`, is), {
          ...xs,
          outcome: "retryLater"
        }
      }
      const Gs = [],
        Ys = {
          ...ds.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Bs.dom.length + Bs.domTails.length > 0 ? {
            domSegments: Gs
          } : {}
        },
        Xs = () => Ys.videoSegments.length + Ys.telemetrySegments.length + Gs.length > 0,
        rs = function(ss, ds) {
          let xs = ss.video.reduce(((ss, ds) => {
            let {
              sequence: xs
            } = ds;
            return null === xs ? ss : Math.max(ss, xs + 1)
          }), ds.nextVideoSequence);
          return {
            segments: [...ss.video].sort(((ss, ds) => ss.header.segmentId - ds.header.segmentId)).map((fs => {
              var Bs, Gs, Ys;
              let {
                header: Xs,
                sequence: rs,
                progress: Es,
                chunks: qs
              } = fs;
              const Ns = vs(ds, Xs.segmentId, Es),
                Ks = null === (Bs = ss.joined) || void 0 === Bs ? void 0 : Bs.get(Xs.segmentId),
                ws = null !== rs && void 0 !== Ks ? {
                  sequence: rs,
                  ...Ks.meta
                } : null !== rs && null !== Ns ? {
                  sequence: rs,
                  ...Ns.meta,
                  startMs: Math.round(Ns.meta.startMs),
                  endMs: Math.round(Ns.meta.endMs),
                  parts: Ns.partsLanded
                } : null,
                Ls = null !== (Gs = null !== (Ys = null === Ks || void 0 === Ks ? void 0 : Ks.completeUntilUs) && void 0 !== Ys ? Ys : null === Ns || void 0 === Ns ? void 0 : Ns.completeUntilUs) && void 0 !== Gs ? Gs : null,
                Vs = function(ss) {
                  const ds = [...ss].sort(((ss, ds) => ss.index - ds.index)),
                    xs = [];
                  for (const fs of ds) {
                    if (0 === xs.length ? !fs.key : fs.index !== xs[0].index + xs.length) break;
                    xs.push(fs)
                  }
                  return xs
                }(null === Ls ? qs : qs.filter((ss => ss.timestampUs >= Ls))),
                Fs = 0 === Vs.length ? null : {
                  sequence: xs++,
                  header: {
                    ...Xs,
                    firstTimestampUs: Vs[0].timestampUs
                  },
                  chunks: Vs
                };
              return {
                segmentId: Xs.segmentId,
                landed: ws,
                tail: Fs
              }
            })),
            nextSequence: xs
          }
        }(Bs, ds),
        Es = function(ss, ds) {
          var xs;
          let fs = ss.dom.reduce(((ss, ds) => {
            let {
              sequence: xs
            } = ds;
            return Math.max(ss, xs + 1)
          }), null !== (xs = ds.nextDomSequence) && void 0 !== xs ? xs : 0);
          const Bs = [...ss.domTails].sort(((ss, ds) => ss.chunkIndex - ds.chunkIndex || ss.fromChar - ds.fromChar)),
            Gs = [];
          for (const Ys of Bs) {
            const ss = Gs[Gs.length - 1],
              ds = (null === ss || void 0 === ss ? void 0 : ss.chunkIndex) === Ys.chunkIndex;
            Ys.fromChar === (ds ? ss.text.length : 0) && (ds ? (ss.text += Ys.text, ss.last = Ys) : Gs.push({
              chunkIndex: Ys.chunkIndex,
              sequence: fs++,
              text: Ys.text,
              last: Ys
            }))
          }
          return {
            tails: Gs,
            nextSequence: fs
          }
        }(Bs, ds),
        qs = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let Ns = !1;
      const Ks = async Bs => {
        if (Xs()) {
          const Xs = await Fs(ss, ds, Ys);
          if ("retryLater" === Bs && "uploaded" === Xs) try {
            var Gs;
            const xs = Es.tails.find((ss => {
                let {
                  chunkIndex: ds
                } = ss;
                return !qs.domTailChunks.includes(ds)
              })),
              fs = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.sequence) && void 0 !== Gs ? Gs : Es.nextSequence;
            await ss.store.forgetSent({
              ...ds,
              nextVideoSequence: rs.nextSequence,
              nextDomSequence: fs
            }, qs)
          } catch (is) {
            console.warn(`Session replay couldn't drop what it sent of ${ds.recordingId} from its journal.`, is)
          }
          if ("refused" === Xs && fs.size > 0) return {
            ...xs,
            outcome: "refused"
          }
        }
        return {
          ...xs,
          outcome: Bs
        }
      };
      for (const {
          segmentId: Fs,
          landed: Os,
          tail: ps
        }
        of rs.segments)
        if (!fs.has(Fs)) {
          if (null !== Os && Ys.videoSegments.push(Os), null !== ps) {
            const fs = await Vs(ss, ds, {
              kind: "video",
              sequence: ps.sequence,
              contentType: "video/mp4",
              bytes: () => ss.mux(ps.header, ps.chunks)
            });
            if ("retryLater" === fs) return await Ks(fs);
            "refused" === fs ? Ns = !0 : (Ys.videoSegments.push({
              sequence: ps.sequence,
              ...cs(ps.header, ps.chunks)
            }), xs.videoSegments++)
          }
          qs.videoSegmentIds.push(Fs)
        } const ws = [...Bs.telemetry].sort(((ss, ds) => ss.sequence - ds.sequence));
      for (const Fs of ws) {
        const fs = Fs.landed ? "uploaded" : await Vs(ss, ds, {
          kind: "telemetry",
          sequence: Fs.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Fs.bytes
        });
        if ("retryLater" === fs) return await Ks(fs);
        qs.telemetrySequences.push(Fs.sequence), "refused" !== fs ? (Ys.telemetrySegments.push({
          sequence: Fs.sequence,
          startMs: Math.round(Fs.startMs),
          endMs: Math.round(Fs.endMs)
        }), xs.telemetrySegments++) : Ns = !0
      }
      const Ls = [...Bs.dom].sort(((ss, ds) => ss.sequence - ds.sequence));
      for (const {
          sequence: Fs,
          chunk: Os,
          bytes: ps
        }
        of Ls) {
        const fs = null === ps ? "uploaded" : await Vs(ss, ds, {
          kind: "dom",
          sequence: Fs,
          contentType: "application/octet-stream",
          bytes: async () => ps
        });
        if ("retryLater" === fs) return await Ks(fs);
        qs.domSequences.push(Fs), Gs.push({
          sequence: Fs,
          ...Os
        }), "uploaded" === fs && xs.domSegments++
      }
      for (const {
          chunkIndex: Fs,
          sequence: Os,
          text: ps,
          last: us
        }
        of Es.tails) {
        let fs;
        const Bs = await Vs(ss, ds, {
          kind: "dom",
          sequence: Os,
          contentType: "application/octet-stream",
          bytes: async () => (fs = await ss.packDom(ps), fs.bytes.buffer)
        });
        if ("retryLater" === Bs) return await Ks(Bs);
        if (qs.domTailChunks.push(Fs), "refused" === Bs) {
          Ns = !0;
          continue
        }
        const {
          bytes: Ys,
          inflatedBytes: Xs
        } = fs, {
          startMs: rs,
          endMs: Es,
          summary: ws
        } = us;
        Gs.push({
          sequence: Os,
          startMs: rs,
          endMs: Es,
          byteLength: Ys.byteLength,
          summary: {
            ...ws,
            size: Xs
          }
        }), xs.domSegments++
      }
      return fs.size > 0 ? await Ks("retryLater") : Xs() ? {
        ...xs,
        outcome: await Fs(ss, ds, Ys)
      } : Ns ? {
        ...xs,
        outcome: "refused"
      } : xs
    }
    var ys = xs(43237),
      Zs = xs(43245);
    async function Cs() {
      const ss = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!Ks.b.supported || void 0 === ss) return;
      const ds = new Ks.b,
        xs = new ys.c,
        rs = new Gs.b,
        Es = await async function(ss) {
          const ds = [];
          for (const fs of await ss.store.listRecordings()) {
            let Bs = {
              recordingId: fs.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await ss.withLock(fs.recordingId, (async () => {
                const ds = (await ss.store.listRecordings()).find((ss => {
                  let {
                    recordingId: ds
                  } = ss;
                  return ds === fs.recordingId
                }));
                if (void 0 !== ds) {
                  try {
                    Bs = await Ts(ss, ds)
                  } catch (xs) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${fs.recordingId}; forgetting it.`, xs), Bs = {
                      ...Bs,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Bs.outcome && await ss.store.deleteRecording(fs.recordingId)
                } else Bs = {
                  ...Bs,
                  outcome: "nothing"
                }
              }))
            } catch (xs) {
              console.warn(`Session replay couldn't forget ${fs.recordingId}'s journal.`, xs)
            }
            ds.push(Bs)
          }
          return ds
        }({
          store: ds,
          transportFor: ss => {
            var ds;
            return new Zs.g((null !== (ds = ss.endpoints) && void 0 !== ds ? ds : (0, Xs.d)()).segmentUploadUrl, {
              relay: xs.for(ss)
            })
          },
          postManifest: (ss, ds) => {
            var xs;
            return (0, Ns.e)((null !== (xs = ss.endpoints) && void 0 !== xs ? xs : (0, Xs.d)()).manifestUrl, ds)
          },
          withLock: async (ds, xs) => {
            await ss.request((0, ws.s)(ds), {
              ifAvailable: !0
            }, (async ss => {
              null !== ss && await xs()
            }))
          },
          mux: Hs,
          packDom: ss => rs.pack(ss).catch((() => (0, Ys.e)(ss))),
          releaseJoined: qs,
          nowMs: Date.now,
          lateUploadUntilMs: ss => {
            var ds;
            return null !== (ds = ss.lateUploadUntilMs) && void 0 !== ds ? ds : ss.expiresAtMs + fs.h
          },
          mayStartUpload: () => !0
        }).finally((() => {
          rs.close()
        }));
      for (const fs of Es) "live" !== fs.outcome && console.info(`Session replay: ${fs.outcome} what an earlier page load left of ${fs.recordingId} (${fs.videoSegments} video, ${fs.telemetrySegments} telemetry, ${fs.domSegments} page recording).`);
      0 === (await ds.listRecordings()).length && Bs.i.removeItem(ws.l)
    }
  },
  43367: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);