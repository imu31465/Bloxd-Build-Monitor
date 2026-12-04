export const id = 71;
export const ids = [71];
export const modules = {
  43063: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      recoverReplayTails: () => Ls
    });
    var Ps = qs(42994),
      as = qs(36),
      Ys = qs(42977),
      bs = qs(42955),
      gs = qs(42990),
      vs = qs(1492);
    const Fs = 35e3;
    async function zs(ss, Ms, qs) {
      const Ps = {
          token: ss.token,
          sequence: Ms
        },
        as = (0, vs.u)(Fs),
        Ys = void 0 === qs ? as : (0, vs.l)([qs, as]);
      let bs = !1;
      try {
        const Ms = await fetch(ss.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Ps),
          signal: Ys
        });
        if (503 === Ms.status) {
          const {
            reason: ss
          } = await Ms.json();
          bs = "release_retrying" === ss || "shutting_down" === ss
        }
        if (!Ms.ok) throw new Error(`HTTP ${Ms.status}`);
        const qs = await Ms.json();
        return "stored" === qs.outcome ? qs.stored : null
      } catch (gs) {
        if (Ys.aborted || bs) throw gs;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Ms}; uploading it from the journal.`, gs), null
      }
    }
    var Xs = qs(43005),
      ds = qs(43040),
      os = qs(6070),
      Bs = qs(43009);
    async function Os(ss, Ms, qs) {
      if (!ss.mayStartUpload()) return "retryLater";
      const {
        kind: Ps,
        sequence: as,
        contentType: Ys
      } = qs;
      let bs;
      try {
        bs = await qs.bytes()
      } catch (gs) {
        return console.warn(`Session replay couldn't mux late ${Ps} segment ${as}; skipping it.`, gs), "refused"
      }
      try {
        const qs = ss.transportFor(Ms),
          gs = await qs.requestPutUrl({
            uploadToken: Ms.uploadToken,
            kind: Ps,
            sequence: as,
            contentType: Ys,
            byteLength: bs.byteLength,
            late: !0
          });
        return "rejected" in gs ? (console.warn(`Session replay late ${Ps} segment ${as} refused: ${gs.reason}`), gs.retryable ? "retryLater" : "refused") : (await qs.put(gs.uploadUrl, bs, Ys, gs.ifNoneMatch), "uploaded")
      } catch (gs) {
        return console.warn(`Session replay late ${Ps} segment ${as} upload failed; trying again later.`, gs), "retryLater"
      }
    }
    async function is(ss, Ms, qs) {
      var Ps;
      const as = ss.nowMs(),
        Ys = (null !== (Ps = qs.domSegments) && void 0 !== Ps ? Ps : []).filter((ss => ss.endMs <= as));
      for (const bs of [...qs.videoSegments, ...qs.telemetrySegments, ...Ys]) qs.endedAtMs = Math.max(qs.endedAtMs, bs.endMs);
      for (const bs of (0, Bs.e)({
          uploadToken: Ms.uploadToken,
          manifest: qs,
          creatorGrants: [],
          late: !0
        })) {
        const qs = await ss.postManifest(Ms, bs);
        if ("uploaded" !== qs) return qs
      }
      return "uploaded"
    }
    var Ds = qs(43068),
      ts = qs(43083),
      Gs = qs(43134),
      Zs = qs(43170),
      Us = qs(43146);
    class Qs {
      constructor(ss, Ms, qs, Ps, as) {
        this.frameDurationS = qs, this.onFragment = as, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Ms, this.lastTimestampUs = Ms;
        const Ys = ss => {
          this.boxes.push(ss)
        };
        this.output = new Ds.d({
          format: new ts.h({
            fastStart: "fragmented",
            minimumFragmentDuration: Ps,
            onFtyp: Ys,
            onMoov: Ys,
            onMoof: Ys,
            onMdat: ss => {
              Ys(ss), this.fragmentDone()
            }
          }),
          target: new Gs.d
        }), this.source = new Zs.i(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(ss, Ms) {
        const qs = new Uint8Array(ss.byteLength);
        ss.copyTo(qs), this.addData(qs, ss.type, ss.timestamp, Ms)
      }
      addData(ss, Ms, qs, Ps) {
        const as = new Us.d(ss, Ms, (qs - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Ys = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, qs), this.pending = this.pending.then((() => (this.addingTimestampUs = qs, this.source.add(as, Ys ? {
          decoderConfig: Ps
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var ss;
        const Ms = Ws(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Ms,
          endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Ws(ss) {
      const Ms = new Uint8Array(ss.reduce(((ss, Ms) => ss + Ms.byteLength), 0));
      let qs = 0;
      for (const Ps of ss) Ms.set(Ps, qs), qs += Ps.byteLength;
      return Ms
    }
    qs(42985);

    function Es(ss, Ms, qs, Ps) {
      const as = ss / 1e3 + qs;
      return {
        startMs: as,
        endMs: as + Ms / 1e3 + 1e3 / Ps
      }
    }
    const cs = 2,
      Ss = 18e5;

    function ps(ss, Ms) {
      const qs = Ms[Ms.length - 1].timestampUs - ss.firstTimestampUs,
        {
          startMs: Ps,
          endMs: as
        } = Es(ss.firstTimestampUs, qs, ss.epochOffsetMs, ss.fps);
      return {
        startMs: Math.round(Ps),
        endMs: Math.round(as),
        width: ss.width,
        height: ss.height,
        codec: ss.codec
      }
    }
    async function Hs(ss, Ms) {
      const qs = [],
        Ps = new Qs(ss.containerCodec, ss.firstTimestampUs, 1 / ss.fps, cs, (ss => {
          let {
            bytes: Ms
          } = ss;
          qs.push(Ms)
        }));
      for (const as of Ms) Ps.addData(as.data, as.key ? "key" : "delta", as.timestampUs, ss.decoderConfig);
      return await Ps.finish(), Ws(qs).buffer
    }

    function Ks(ss, Ms, qs) {
      var Ps;
      const as = null === (Ps = ss.videoProgress) || void 0 === Ps ? void 0 : Ps.find((ss => ss.segmentId === Ms));
      return void 0 !== as && (null === qs || as.partsLanded > qs.partsLanded) ? as : qs
    }
    const ns = 6e5;
    async function Is(ss, Ms) {
      const qs = {
        recordingId: Ms.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (ss.nowMs() > ss.lateUploadUntilMs(Ms) - ns) return {
        ...qs,
        outcome: "expired"
      };
      const Ps = new Set;
      let as;
      try {
        as = await async function(ss, Ms, qs, Ps) {
          const {
            partJoiner: as
          } = Ms;
          if (void 0 === as) return qs;
          const Ys = ss.nowMs() > Ms.manifest.endedAtMs + Ss,
            bs = new Map;
          for (const {
              header: vs,
              sequence: Fs,
              progress: zs
            }
            of qs.video)
            if (null !== Fs && null === Ks(Ms, vs.segmentId, zs)) {
              let Ms;
              try {
                Ms = await ss.releaseJoined(as, Fs)
              } catch (gs) {
                if (!Ys) {
                  Ps.add(vs.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Fs} in time; uploading it from the journal.`, gs), Ms = null
              }
              null !== Ms && bs.set(vs.segmentId, Ms)
            } return {
            ...qs,
            joined: bs
          }
        }(ss, Ms, await ss.store.read(Ms), Ps)
      } catch (Ds) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Ms.recordingId}; trying again later.`, Ds), {
          ...qs,
          outcome: "retryLater"
        }
      }
      const Ys = [],
        bs = {
          ...Ms.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...as.dom.length + as.domTails.length > 0 ? {
            domSegments: Ys
          } : {}
        },
        gs = () => bs.videoSegments.length + bs.telemetrySegments.length + Ys.length > 0,
        vs = function(ss, Ms) {
          let qs = ss.video.reduce(((ss, Ms) => {
            let {
              sequence: qs
            } = Ms;
            return null === qs ? ss : Math.max(ss, qs + 1)
          }), Ms.nextVideoSequence);
          return {
            segments: [...ss.video].sort(((ss, Ms) => ss.header.segmentId - Ms.header.segmentId)).map((Ps => {
              var as, Ys, bs;
              let {
                header: gs,
                sequence: vs,
                progress: Fs,
                chunks: zs
              } = Ps;
              const Xs = Ks(Ms, gs.segmentId, Fs),
                ds = null === (as = ss.joined) || void 0 === as ? void 0 : as.get(gs.segmentId),
                os = null !== vs && void 0 !== ds ? {
                  sequence: vs,
                  ...ds.meta
                } : null !== vs && null !== Xs ? {
                  sequence: vs,
                  ...Xs.meta,
                  startMs: Math.round(Xs.meta.startMs),
                  endMs: Math.round(Xs.meta.endMs),
                  parts: Xs.partsLanded
                } : null,
                Bs = null !== (Ys = null !== (bs = null === ds || void 0 === ds ? void 0 : ds.completeUntilUs) && void 0 !== bs ? bs : null === Xs || void 0 === Xs ? void 0 : Xs.completeUntilUs) && void 0 !== Ys ? Ys : null,
                Os = function(ss) {
                  const Ms = [...ss].sort(((ss, Ms) => ss.index - Ms.index)),
                    qs = [];
                  for (const Ps of Ms) {
                    if (0 === qs.length ? !Ps.key : Ps.index !== qs[0].index + qs.length) break;
                    qs.push(Ps)
                  }
                  return qs
                }(null === Bs ? zs : zs.filter((ss => ss.timestampUs >= Bs))),
                is = 0 === Os.length ? null : {
                  sequence: qs++,
                  header: {
                    ...gs,
                    firstTimestampUs: Os[0].timestampUs
                  },
                  chunks: Os
                };
              return {
                segmentId: gs.segmentId,
                landed: os,
                tail: is
              }
            })),
            nextSequence: qs
          }
        }(as, Ms),
        Fs = function(ss, Ms) {
          var qs;
          let Ps = ss.dom.reduce(((ss, Ms) => {
            let {
              sequence: qs
            } = Ms;
            return Math.max(ss, qs + 1)
          }), null !== (qs = Ms.nextDomSequence) && void 0 !== qs ? qs : 0);
          const as = [...ss.domTails].sort(((ss, Ms) => ss.chunkIndex - Ms.chunkIndex || ss.fromChar - Ms.fromChar)),
            Ys = [];
          for (const bs of as) {
            const ss = Ys[Ys.length - 1],
              Ms = (null === ss || void 0 === ss ? void 0 : ss.chunkIndex) === bs.chunkIndex;
            bs.fromChar === (Ms ? ss.text.length : 0) && (Ms ? (ss.text += bs.text, ss.last = bs) : Ys.push({
              chunkIndex: bs.chunkIndex,
              sequence: Ps++,
              text: bs.text,
              last: bs
            }))
          }
          return {
            tails: Ys,
            nextSequence: Ps
          }
        }(as, Ms),
        zs = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let Xs = !1;
      const ds = async as => {
        if (gs()) {
          const gs = await is(ss, Ms, bs);
          if ("retryLater" === as && "uploaded" === gs) try {
            var Ys;
            const qs = Fs.tails.find((ss => {
                let {
                  chunkIndex: Ms
                } = ss;
                return !zs.domTailChunks.includes(Ms)
              })),
              Ps = null !== (Ys = null === qs || void 0 === qs ? void 0 : qs.sequence) && void 0 !== Ys ? Ys : Fs.nextSequence;
            await ss.store.forgetSent({
              ...Ms,
              nextVideoSequence: vs.nextSequence,
              nextDomSequence: Ps
            }, zs)
          } catch (Ds) {
            console.warn(`Session replay couldn't drop what it sent of ${Ms.recordingId} from its journal.`, Ds)
          }
          if ("refused" === gs && Ps.size > 0) return {
            ...qs,
            outcome: "refused"
          }
        }
        return {
          ...qs,
          outcome: as
        }
      };
      for (const {
          segmentId: is,
          landed: ts,
          tail: Gs
        }
        of vs.segments)
        if (!Ps.has(is)) {
          if (null !== ts && bs.videoSegments.push(ts), null !== Gs) {
            const Ps = await Os(ss, Ms, {
              kind: "video",
              sequence: Gs.sequence,
              contentType: "video/mp4",
              bytes: () => ss.mux(Gs.header, Gs.chunks)
            });
            if ("retryLater" === Ps) return await ds(Ps);
            "refused" === Ps ? Xs = !0 : (bs.videoSegments.push({
              sequence: Gs.sequence,
              ...ps(Gs.header, Gs.chunks)
            }), qs.videoSegments++)
          }
          zs.videoSegmentIds.push(is)
        } const os = [...as.telemetry].sort(((ss, Ms) => ss.sequence - Ms.sequence));
      for (const is of os) {
        const Ps = is.landed ? "uploaded" : await Os(ss, Ms, {
          kind: "telemetry",
          sequence: is.sequence,
          contentType: "application/octet-stream",
          bytes: async () => is.bytes
        });
        if ("retryLater" === Ps) return await ds(Ps);
        zs.telemetrySequences.push(is.sequence), "refused" !== Ps ? (bs.telemetrySegments.push({
          sequence: is.sequence,
          startMs: Math.round(is.startMs),
          endMs: Math.round(is.endMs)
        }), qs.telemetrySegments++) : Xs = !0
      }
      const Bs = [...as.dom].sort(((ss, Ms) => ss.sequence - Ms.sequence));
      for (const {
          sequence: is,
          chunk: ts,
          bytes: Gs
        }
        of Bs) {
        const Ps = null === Gs ? "uploaded" : await Os(ss, Ms, {
          kind: "dom",
          sequence: is,
          contentType: "application/octet-stream",
          bytes: async () => Gs
        });
        if ("retryLater" === Ps) return await ds(Ps);
        zs.domSequences.push(is), Ys.push({
          sequence: is,
          ...ts
        }), "uploaded" === Ps && qs.domSegments++
      }
      for (const {
          chunkIndex: is,
          sequence: ts,
          text: Gs,
          last: Zs
        }
        of Fs.tails) {
        let Ps;
        const as = await Os(ss, Ms, {
          kind: "dom",
          sequence: ts,
          contentType: "application/octet-stream",
          bytes: async () => (Ps = await ss.packDom(Gs), Ps.bytes.buffer)
        });
        if ("retryLater" === as) return await ds(as);
        if (zs.domTailChunks.push(is), "refused" === as) {
          Xs = !0;
          continue
        }
        const {
          bytes: bs,
          inflatedBytes: gs
        } = Ps, {
          startMs: vs,
          endMs: Fs,
          summary: os
        } = Zs;
        Ys.push({
          sequence: ts,
          startMs: vs,
          endMs: Fs,
          byteLength: bs.byteLength,
          summary: {
            ...os,
            size: gs
          }
        }), qs.domSegments++
      }
      return Ps.size > 0 ? await ds("retryLater") : gs() ? {
        ...qs,
        outcome: await is(ss, Ms, bs)
      } : Xs ? {
        ...qs,
        outcome: "refused"
      } : qs
    }
    var ks = qs(43015),
      xs = qs(43027);
    async function Ls() {
      const ss = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!ds.e.supported || void 0 === ss) return;
      const Ms = new ds.e,
        qs = new ks.b,
        vs = new Ys.b,
        Fs = await async function(ss) {
          const Ms = [];
          for (const Ps of await ss.store.listRecordings()) {
            let as = {
              recordingId: Ps.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await ss.withLock(Ps.recordingId, (async () => {
                const Ms = (await ss.store.listRecordings()).find((ss => {
                  let {
                    recordingId: Ms
                  } = ss;
                  return Ms === Ps.recordingId
                }));
                if (void 0 !== Ms) {
                  try {
                    as = await Is(ss, Ms)
                  } catch (qs) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Ps.recordingId}; forgetting it.`, qs), as = {
                      ...as,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== as.outcome && await ss.store.deleteRecording(Ps.recordingId)
                } else as = {
                  ...as,
                  outcome: "nothing"
                }
              }))
            } catch (qs) {
              console.warn(`Session replay couldn't forget ${Ps.recordingId}'s journal.`, qs)
            }
            Ms.push(as)
          }
          return Ms
        }({
          store: Ms,
          transportFor: ss => {
            var Ms;
            return new xs.g((null !== (Ms = ss.endpoints) && void 0 !== Ms ? Ms : (0, gs.b)()).segmentUploadUrl, {
              relay: qs.for(ss)
            })
          },
          postManifest: (ss, Ms) => {
            var qs;
            return (0, Xs.c)((null !== (qs = ss.endpoints) && void 0 !== qs ? qs : (0, gs.b)()).manifestUrl, Ms)
          },
          withLock: async (Ms, qs) => {
            await ss.request((0, os.s)(Ms), {
              ifAvailable: !0
            }, (async ss => {
              null !== ss && await qs()
            }))
          },
          mux: Hs,
          packDom: ss => vs.pack(ss).catch((() => (0, bs.c)(ss))),
          releaseJoined: zs,
          nowMs: Date.now,
          lateUploadUntilMs: ss => {
            var Ms;
            return null !== (Ms = ss.lateUploadUntilMs) && void 0 !== Ms ? Ms : ss.expiresAtMs + Ps.e
          },
          mayStartUpload: () => !0
        }).finally((() => {
          vs.close()
        }));
      for (const Ps of Fs) "live" !== Ps.outcome && console.info(`Session replay: ${Ps.outcome} what an earlier page load left of ${Ps.recordingId} (${Ps.videoSegments} video, ${Ps.telemetrySegments} telemetry, ${Ps.domSegments} page recording).`);
      0 === (await Ms.listRecordings()).length && as.h.removeItem(os.k)
    }
  },
  43140: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);