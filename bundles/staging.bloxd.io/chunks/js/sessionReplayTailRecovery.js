export const id = 66;
export const ids = [66];
export const modules = {
  42255: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      recoverReplayTails: () => nx
    });
    var rx = Ox(42186),
      Kx = Ox(29),
      hx = Ox(42175),
      cx = Ox(42158),
      Jx = Ox(42177),
      tx = Ox(1379);
    const Sx = 35e3;
    async function Dx(xx, Hx, Ox) {
      const rx = {
          token: xx.token,
          sequence: Hx
        },
        Kx = (0, tx.s)(Sx),
        hx = void 0 === Ox ? Kx : (0, tx.k)([Ox, Kx]);
      let cx = !1;
      try {
        const Hx = await fetch(xx.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(rx),
          signal: hx
        });
        if (503 === Hx.status) {
          const {
            reason: xx
          } = await Hx.json();
          cx = "release_retrying" === xx || "shutting_down" === xx
        }
        if (!Hx.ok) throw new Error(`HTTP ${Hx.status}`);
        const Ox = await Hx.json();
        return "stored" === Ox.outcome ? Ox.stored : null
      } catch (Jx) {
        if (hx.aborted || cx) throw Jx;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Hx}; uploading it from the journal.`, Jx), null
      }
    }
    var ox = Ox(42202),
      ix = Ox(42232),
      Xx = Ox(5801),
      Ix = Ox(42208);
    async function jx(xx, Hx, Ox) {
      if (!xx.mayStartUpload()) return "retryLater";
      const {
        kind: rx,
        sequence: Kx,
        contentType: hx
      } = Ox;
      let cx;
      try {
        cx = await Ox.bytes()
      } catch (Jx) {
        return console.warn(`Session replay couldn't mux late ${rx} segment ${Kx}; skipping it.`, Jx), "refused"
      }
      try {
        const Ox = xx.transportFor(Hx),
          Jx = await Ox.requestPutUrl({
            uploadToken: Hx.uploadToken,
            kind: rx,
            sequence: Kx,
            contentType: hx,
            byteLength: cx.byteLength,
            late: !0
          });
        return "rejected" in Jx ? (console.warn(`Session replay late ${rx} segment ${Kx} refused: ${Jx.reason}`), Jx.retryable ? "retryLater" : "refused") : (await Ox.put(Jx.uploadUrl, cx, hx, Jx.ifNoneMatch), "uploaded")
      } catch (Jx) {
        return console.warn(`Session replay late ${rx} segment ${Kx} upload failed; trying again later.`, Jx), "retryLater"
      }
    }
    async function Nx(xx, Hx, Ox) {
      var rx;
      const Kx = xx.nowMs(),
        hx = (null !== (rx = Ox.domSegments) && void 0 !== rx ? rx : []).filter((xx => xx.endMs <= Kx));
      for (const cx of [...Ox.videoSegments, ...Ox.telemetrySegments, ...hx]) Ox.endedAtMs = Math.max(Ox.endedAtMs, cx.endMs);
      for (const cx of (0, Ix.e)({
          uploadToken: Hx.uploadToken,
          manifest: Ox,
          creatorGrants: [],
          late: !0
        })) {
        const Ox = await xx.postManifest(Hx, cx);
        if ("uploaded" !== Ox) return Ox
      }
      return "uploaded"
    }
    var Ax = Ox(42257),
      fx = Ox(42272),
      Tx = Ox(42321),
      ax = Ox(42350),
      Px = Ox(42329);
    class zx {
      constructor(xx, Hx, Ox, rx, Kx) {
        this.frameDurationS = Ox, this.onFragment = Kx, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Hx, this.lastTimestampUs = Hx;
        const hx = xx => {
          this.boxes.push(xx)
        };
        this.output = new Ax.c({
          format: new fx.j({
            fastStart: "fragmented",
            minimumFragmentDuration: rx,
            onFtyp: hx,
            onMoov: hx,
            onMoof: hx,
            onMdat: xx => {
              hx(xx), this.fragmentDone()
            }
          }),
          target: new Tx.e
        }), this.source = new ax.k(xx), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(xx, Hx) {
        const Ox = new Uint8Array(xx.byteLength);
        xx.copyTo(Ox), this.addData(Ox, xx.type, xx.timestamp, Hx)
      }
      addData(xx, Hx, Ox, rx) {
        const Kx = new Px.c(xx, Hx, (Ox - this.firstTimestampUs) / 1e6, this.frameDurationS),
          hx = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Ox), this.pending = this.pending.then((() => (this.addingTimestampUs = Ox, this.source.add(Kx, hx ? {
          decoderConfig: rx
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var xx;
        const Hx = Wx(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Hx,
          endUs: null !== (xx = this.addingTimestampUs) && void 0 !== xx ? xx : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Wx(xx) {
      const Hx = new Uint8Array(xx.reduce(((xx, Hx) => xx + Hx.byteLength), 0));
      let Ox = 0;
      for (const rx of xx) Hx.set(rx, Ox), Ox += rx.byteLength;
      return Hx
    }
    Ox(42198);

    function Yx(xx, Hx, Ox, rx) {
      const Kx = xx / 1e3 + Ox;
      return {
        startMs: Kx,
        endMs: Kx + Hx / 1e3 + 1e3 / rx
      }
    }
    const Fx = 2,
      ux = 18e5;

    function dx(xx, Hx) {
      const Ox = Hx[Hx.length - 1].timestampUs - xx.firstTimestampUs,
        {
          startMs: rx,
          endMs: Kx
        } = Yx(xx.firstTimestampUs, Ox, xx.epochOffsetMs, xx.fps);
      return {
        startMs: Math.round(rx),
        endMs: Math.round(Kx),
        width: xx.width,
        height: xx.height,
        codec: xx.codec
      }
    }
    async function Gx(xx, Hx) {
      const Ox = [],
        rx = new zx(xx.containerCodec, xx.firstTimestampUs, 1 / xx.fps, Fx, (xx => {
          let {
            bytes: Hx
          } = xx;
          Ox.push(Hx)
        }));
      for (const Kx of Hx) rx.addData(Kx.data, Kx.key ? "key" : "delta", Kx.timestampUs, xx.decoderConfig);
      return await rx.finish(), Wx(Ox).buffer
    }

    function bx(xx, Hx, Ox) {
      var rx;
      const Kx = null === (rx = xx.videoProgress) || void 0 === rx ? void 0 : rx.find((xx => xx.segmentId === Hx));
      return void 0 !== Kx && (null === Ox || Kx.partsLanded > Ox.partsLanded) ? Kx : Ox
    }
    const Mx = 6e5;
    async function Qx(xx, Hx) {
      const Ox = {
        recordingId: Hx.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0
      };
      if (xx.nowMs() > xx.lateUploadUntilMs(Hx) - Mx) return {
        ...Ox,
        outcome: "expired"
      };
      const rx = new Set;
      let Kx;
      try {
        Kx = await async function(xx, Hx, Ox, rx) {
          const {
            partJoiner: Kx
          } = Hx;
          if (void 0 === Kx) return Ox;
          const hx = xx.nowMs() > Hx.manifest.endedAtMs + ux,
            cx = new Map;
          for (const {
              header: tx,
              sequence: Sx,
              progress: Dx
            }
            of Ox.video)
            if (null !== Sx && null === bx(Hx, tx.segmentId, Dx)) {
              let Hx;
              try {
                Hx = await xx.releaseJoined(Kx, Sx)
              } catch (Jx) {
                if (!hx) {
                  rx.add(tx.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${Sx} in time; uploading it from the journal.`, Jx), Hx = null
              }
              null !== Hx && cx.set(tx.segmentId, Hx)
            } return {
            ...Ox,
            joined: cx
          }
        }(xx, Hx, await xx.store.read(Hx), rx)
      } catch (Ax) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Hx.recordingId}; trying again later.`, Ax), {
          ...Ox,
          outcome: "retryLater"
        }
      }
      const hx = [],
        cx = {
          ...Hx.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Kx.dom.length + Kx.domTails.length > 0 ? {
            domSegments: hx
          } : {}
        },
        Jx = () => cx.videoSegments.length + cx.telemetrySegments.length + hx.length > 0,
        tx = function(xx, Hx) {
          let Ox = xx.video.reduce(((xx, Hx) => {
            let {
              sequence: Ox
            } = Hx;
            return null === Ox ? xx : Math.max(xx, Ox + 1)
          }), Hx.nextVideoSequence);
          return {
            segments: [...xx.video].sort(((xx, Hx) => xx.header.segmentId - Hx.header.segmentId)).map((rx => {
              var Kx, hx, cx;
              let {
                header: Jx,
                sequence: tx,
                progress: Sx,
                chunks: Dx
              } = rx;
              const ox = bx(Hx, Jx.segmentId, Sx),
                ix = null === (Kx = xx.joined) || void 0 === Kx ? void 0 : Kx.get(Jx.segmentId),
                Xx = null !== tx && void 0 !== ix ? {
                  sequence: tx,
                  ...ix.meta
                } : null !== tx && null !== ox ? {
                  sequence: tx,
                  ...ox.meta,
                  startMs: Math.round(ox.meta.startMs),
                  endMs: Math.round(ox.meta.endMs),
                  parts: ox.partsLanded
                } : null,
                Ix = null !== (hx = null !== (cx = null === ix || void 0 === ix ? void 0 : ix.completeUntilUs) && void 0 !== cx ? cx : null === ox || void 0 === ox ? void 0 : ox.completeUntilUs) && void 0 !== hx ? hx : null,
                jx = function(xx) {
                  const Hx = [...xx].sort(((xx, Hx) => xx.index - Hx.index)),
                    Ox = [];
                  for (const rx of Hx) {
                    if (0 === Ox.length ? !rx.key : rx.index !== Ox[0].index + Ox.length) break;
                    Ox.push(rx)
                  }
                  return Ox
                }(null === Ix ? Dx : Dx.filter((xx => xx.timestampUs >= Ix))),
                Nx = 0 === jx.length ? null : {
                  sequence: Ox++,
                  header: {
                    ...Jx,
                    firstTimestampUs: jx[0].timestampUs
                  },
                  chunks: jx
                };
              return {
                segmentId: Jx.segmentId,
                landed: Xx,
                tail: Nx
              }
            })),
            nextSequence: Ox
          }
        }(Kx, Hx),
        Sx = function(xx, Hx) {
          var Ox;
          let rx = xx.dom.reduce(((xx, Hx) => {
            let {
              sequence: Ox
            } = Hx;
            return Math.max(xx, Ox + 1)
          }), null !== (Ox = Hx.nextDomSequence) && void 0 !== Ox ? Ox : 0);
          const Kx = [...xx.domTails].sort(((xx, Hx) => xx.chunkIndex - Hx.chunkIndex || xx.fromChar - Hx.fromChar)),
            hx = [];
          for (const cx of Kx) {
            const xx = hx[hx.length - 1],
              Hx = (null === xx || void 0 === xx ? void 0 : xx.chunkIndex) === cx.chunkIndex;
            cx.fromChar === (Hx ? xx.text.length : 0) && (Hx ? (xx.text += cx.text, xx.last = cx) : hx.push({
              chunkIndex: cx.chunkIndex,
              sequence: rx++,
              text: cx.text,
              last: cx
            }))
          }
          return {
            tails: hx,
            nextSequence: rx
          }
        }(Kx, Hx),
        Dx = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: []
        };
      let ox = !1;
      const ix = async Kx => {
        if (Jx()) {
          const Jx = await Nx(xx, Hx, cx);
          if ("retryLater" === Kx && "uploaded" === Jx) try {
            var hx;
            const Ox = Sx.tails.find((xx => {
                let {
                  chunkIndex: Hx
                } = xx;
                return !Dx.domTailChunks.includes(Hx)
              })),
              rx = null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.sequence) && void 0 !== hx ? hx : Sx.nextSequence;
            await xx.store.forgetSent({
              ...Hx,
              nextVideoSequence: tx.nextSequence,
              nextDomSequence: rx
            }, Dx)
          } catch (Ax) {
            console.warn(`Session replay couldn't drop what it sent of ${Hx.recordingId} from its journal.`, Ax)
          }
          if ("refused" === Jx && rx.size > 0) return {
            ...Ox,
            outcome: "refused"
          }
        }
        return {
          ...Ox,
          outcome: Kx
        }
      };
      for (const {
          segmentId: Nx,
          landed: fx,
          tail: Tx
        }
        of tx.segments)
        if (!rx.has(Nx)) {
          if (null !== fx && cx.videoSegments.push(fx), null !== Tx) {
            const rx = await jx(xx, Hx, {
              kind: "video",
              sequence: Tx.sequence,
              contentType: "video/mp4",
              bytes: () => xx.mux(Tx.header, Tx.chunks)
            });
            if ("retryLater" === rx) return await ix(rx);
            "refused" === rx ? ox = !0 : (cx.videoSegments.push({
              sequence: Tx.sequence,
              ...dx(Tx.header, Tx.chunks)
            }), Ox.videoSegments++)
          }
          Dx.videoSegmentIds.push(Nx)
        } const Xx = [...Kx.telemetry].sort(((xx, Hx) => xx.sequence - Hx.sequence));
      for (const Nx of Xx) {
        const rx = Nx.landed ? "uploaded" : await jx(xx, Hx, {
          kind: "telemetry",
          sequence: Nx.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Nx.bytes
        });
        if ("retryLater" === rx) return await ix(rx);
        Dx.telemetrySequences.push(Nx.sequence), "refused" !== rx ? (cx.telemetrySegments.push({
          sequence: Nx.sequence,
          startMs: Math.round(Nx.startMs),
          endMs: Math.round(Nx.endMs)
        }), Ox.telemetrySegments++) : ox = !0
      }
      const Ix = [...Kx.dom].sort(((xx, Hx) => xx.sequence - Hx.sequence));
      for (const {
          sequence: Nx,
          chunk: fx,
          bytes: Tx
        }
        of Ix) {
        const rx = null === Tx ? "uploaded" : await jx(xx, Hx, {
          kind: "dom",
          sequence: Nx,
          contentType: "application/octet-stream",
          bytes: async () => Tx
        });
        if ("retryLater" === rx) return await ix(rx);
        Dx.domSequences.push(Nx), hx.push({
          sequence: Nx,
          ...fx
        }), "uploaded" === rx && Ox.domSegments++
      }
      for (const {
          chunkIndex: Nx,
          sequence: fx,
          text: Tx,
          last: ax
        }
        of Sx.tails) {
        let rx;
        const Kx = await jx(xx, Hx, {
          kind: "dom",
          sequence: fx,
          contentType: "application/octet-stream",
          bytes: async () => (rx = await xx.packDom(Tx), rx.bytes.buffer)
        });
        if ("retryLater" === Kx) return await ix(Kx);
        if (Dx.domTailChunks.push(Nx), "refused" === Kx) {
          ox = !0;
          continue
        }
        const {
          bytes: cx,
          inflatedBytes: Jx
        } = rx, {
          startMs: tx,
          endMs: Sx,
          summary: Xx
        } = ax;
        hx.push({
          sequence: fx,
          startMs: tx,
          endMs: Sx,
          byteLength: cx.byteLength,
          summary: {
            ...Xx,
            size: Jx
          }
        }), Ox.domSegments++
      }
      return rx.size > 0 ? await ix("retryLater") : Jx() ? {
        ...Ox,
        outcome: await Nx(xx, Hx, cx)
      } : ox ? {
        ...Ox,
        outcome: "refused"
      } : Ox
    }
    var mx = Ox(42192),
      sx = Ox(42215);
    async function nx() {
      const xx = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!ix.b.supported || void 0 === xx) return;
      const Hx = new ix.b,
        Ox = new mx.e,
        tx = new hx.d,
        Sx = await async function(xx) {
          const Hx = [];
          for (const rx of await xx.store.listRecordings()) {
            let Kx = {
              recordingId: rx.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0
            };
            try {
              await xx.withLock(rx.recordingId, (async () => {
                const Hx = (await xx.store.listRecordings()).find((xx => {
                  let {
                    recordingId: Hx
                  } = xx;
                  return Hx === rx.recordingId
                }));
                if (void 0 !== Hx) {
                  try {
                    Kx = await Qx(xx, Hx)
                  } catch (Ox) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${rx.recordingId}; forgetting it.`, Ox), Kx = {
                      ...Kx,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Kx.outcome && await xx.store.deleteRecording(rx.recordingId)
                } else Kx = {
                  ...Kx,
                  outcome: "nothing"
                }
              }))
            } catch (Ox) {
              console.warn(`Session replay couldn't forget ${rx.recordingId}'s journal.`, Ox)
            }
            Hx.push(Kx)
          }
          return Hx
        }({
          store: Hx,
          transportFor: xx => {
            var Hx;
            return new sx.f((null !== (Hx = xx.endpoints) && void 0 !== Hx ? Hx : (0, Jx.b)()).segmentUploadUrl, {
              relay: Ox.for(xx)
            })
          },
          postManifest: (xx, Hx) => {
            var Ox;
            return (0, ox.d)((null !== (Ox = xx.endpoints) && void 0 !== Ox ? Ox : (0, Jx.b)()).manifestUrl, Hx)
          },
          withLock: async (Hx, Ox) => {
            await xx.request((0, Xx.t)(Hx), {
              ifAvailable: !0
            }, (async xx => {
              null !== xx && await Ox()
            }))
          },
          mux: Gx,
          packDom: xx => tx.pack(xx).catch((() => (0, cx.b)(xx))),
          releaseJoined: Dx,
          nowMs: Date.now,
          lateUploadUntilMs: xx => {
            var Hx;
            return null !== (Hx = xx.lateUploadUntilMs) && void 0 !== Hx ? Hx : xx.expiresAtMs + rx.b
          },
          mayStartUpload: () => !0
        }).finally((() => {
          tx.close()
        }));
      for (const rx of Sx) "live" !== rx.outcome && console.info(`Session replay: ${rx.outcome} what an earlier page load left of ${rx.recordingId} (${rx.videoSegments} video, ${rx.telemetrySegments} telemetry, ${rx.domSegments} page recording).`);
      0 === (await Hx.listRecordings()).length && Kx.g.removeItem(Xx.o)
    }
  },
  42327: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);