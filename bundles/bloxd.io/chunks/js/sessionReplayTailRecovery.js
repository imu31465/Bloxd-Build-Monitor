export const id = 71;
export const ids = [71];
export const modules = {
  43699: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      recoverReplayTails: () => Qx
    });
    var Zx = gx(43619),
      Px = gx(47),
      Ux = gx(43608),
      bx = gx(43588),
      Fx = gx(43617),
      fx = gx(1455);
    const zx = 35e3;
    async function kx(xx, px, gx) {
      const Zx = {
          token: xx.token,
          sequence: px
        },
        Px = (0, fx.r)(zx),
        Ux = void 0 === gx ? Px : (0, fx.j)([gx, Px]);
      let bx = !1;
      try {
        const px = await fetch(xx.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Zx),
          signal: Ux
        });
        if (503 === px.status) {
          const {
            reason: xx
          } = await px.json();
          bx = "release_retrying" === xx || "shutting_down" === xx
        }
        if (!px.ok) throw new Error(`HTTP ${px.status}`);
        const gx = await px.json();
        return "stored" === gx.outcome ? gx.stored : null
      } catch (Fx) {
        if (Ux.aborted || bx) throw Fx;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${px}; uploading it from the journal.`, Fx), null
      }
    }
    var sx = gx(43633),
      ax = gx(43673),
      wx = gx(6329),
      Nx = gx(43696);
    var lx = gx(43637);
    async function Ix(xx, px, gx) {
      if (!xx.mayStartUpload()) return "retryLater";
      const {
        kind: Zx,
        sequence: Px,
        contentType: Ux
      } = gx;
      let bx;
      try {
        bx = await gx.bytes()
      } catch (Fx) {
        return console.warn(`Session replay couldn't mux late ${Zx} segment ${Px}; skipping it.`, Fx), "refused"
      }
      try {
        const gx = xx.transportFor(px),
          Fx = await gx.requestPutUrl({
            uploadToken: px.uploadToken,
            kind: Zx,
            sequence: Px,
            contentType: Ux,
            byteLength: bx.byteLength,
            late: !0
          });
        return "rejected" in Fx ? (console.warn(`Session replay late ${Zx} segment ${Px} refused: ${Fx.reason}`), Fx.retryable ? "retryLater" : "refused") : (await gx.put(Fx.uploadUrl, bx, Ux, Fx.ifNoneMatch), "uploaded")
      } catch (Fx) {
        return console.warn(`Session replay late ${Zx} segment ${Px} upload failed; trying again later.`, Fx), "retryLater"
      }
    }
    async function cx(xx, px, gx) {
      var Zx;
      const Px = xx.nowMs(),
        Ux = (null !== (Zx = gx.domSegments) && void 0 !== Zx ? Zx : []).filter((xx => xx.endMs <= Px));
      for (const bx of [...gx.videoSegments, ...gx.telemetrySegments, ...Ux]) gx.endedAtMs = Math.max(gx.endedAtMs, bx.endMs);
      for (const bx of (0, lx.i)({
          uploadToken: px.uploadToken,
          manifest: gx,
          creatorGrants: [],
          late: !0
        })) {
        const gx = await xx.postManifest(px, bx);
        if ("uploaded" !== gx) return gx
      }
      return "uploaded"
    }
    var vx = gx(43704),
      dx = gx(43725),
      Yx = gx(43762),
      qx = gx(43795),
      hx = gx(43778);
    class nx {
      constructor(xx, px, gx, Zx, Px) {
        this.frameDurationS = gx, this.onFragment = Px, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = px, this.lastTimestampUs = px;
        const Ux = xx => {
          this.boxes.push(xx)
        };
        this.output = new vx.c({
          format: new dx.g({
            fastStart: "fragmented",
            minimumFragmentDuration: Zx,
            onFtyp: Ux,
            onMoov: Ux,
            onMoof: Ux,
            onMdat: xx => {
              Ux(xx), this.fragmentDone()
            }
          }),
          target: new Yx.d
        }), this.source = new qx.i(xx), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(xx, px) {
        const gx = new Uint8Array(xx.byteLength);
        xx.copyTo(gx), this.addData(gx, xx.type, xx.timestamp, px)
      }
      addData(xx, px, gx, Zx) {
        const Px = new hx.e(xx, px, (gx - this.firstTimestampUs) / 1e6, this.frameDurationS),
          Ux = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, gx), this.pending = this.pending.then((() => (this.addingTimestampUs = gx, this.source.add(Px, Ux ? {
          decoderConfig: Zx
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var xx;
        const px = ox(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: px,
          endUs: null !== (xx = this.addingTimestampUs) && void 0 !== xx ? xx : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function ox(xx) {
      const px = new Uint8Array(xx.reduce(((xx, px) => xx + px.byteLength), 0));
      let gx = 0;
      for (const Zx of xx) px.set(Zx, gx), gx += Zx.byteLength;
      return px
    }
    gx(43614);

    function Lx(xx, px, gx, Zx) {
      const Px = xx / 1e3 + gx;
      return {
        startMs: Px,
        endMs: Px + px / 1e3 + 1e3 / Zx
      }
    }
    const Tx = 2,
      Cx = 18e5;

    function Hx(xx, px) {
      const gx = px[px.length - 1].timestampUs - xx.firstTimestampUs,
        {
          startMs: Zx,
          endMs: Px
        } = Lx(xx.firstTimestampUs, gx, xx.epochOffsetMs, xx.fps);
      return {
        startMs: Math.round(Zx),
        endMs: Math.round(Px),
        width: xx.width,
        height: xx.height,
        codec: xx.codec
      }
    }
    async function Bx(xx, px) {
      const gx = [],
        Zx = new nx(xx.containerCodec, xx.firstTimestampUs, 1 / xx.fps, Tx, (xx => {
          let {
            bytes: px
          } = xx;
          gx.push(px)
        }));
      for (const Px of px) Zx.addData(Px.data, Px.key ? "key" : "delta", Px.timestampUs, xx.decoderConfig);
      return await Zx.finish(), ox(gx).buffer
    }

    function ex(xx, px, gx) {
      var Zx;
      const Px = null === (Zx = xx.videoProgress) || void 0 === Zx ? void 0 : Zx.find((xx => xx.segmentId === px));
      return void 0 !== Px && (null === gx || Px.partsLanded > gx.partsLanded) ? Px : gx
    }
    const Xx = 6e5;
    async function yx(xx, px) {
      const gx = {
        recordingId: px.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (xx.nowMs() > xx.lateUploadUntilMs(px) - Xx) return {
        ...gx,
        outcome: "expired"
      };
      const Zx = new Set;
      let Px;
      try {
        Px = await async function(xx, px, gx, Zx) {
          const {
            partJoiner: Px
          } = px;
          if (void 0 === Px) return gx;
          const Ux = xx.nowMs() > px.manifest.endedAtMs + Cx,
            bx = new Map;
          for (const {
              header: fx,
              sequence: zx,
              progress: kx
            }
            of gx.video)
            if (null !== zx && null === ex(px, fx.segmentId, kx)) {
              let px;
              try {
                px = await xx.releaseJoined(Px, zx)
              } catch (Fx) {
                if (!Ux) {
                  Zx.add(fx.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${zx} in time; uploading it from the journal.`, Fx), px = null
              }
              null !== px && bx.set(fx.segmentId, px)
            } return {
            ...gx,
            joined: bx
          }
        }(xx, px, await xx.store.read(px), Zx)
      } catch (qx) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${px.recordingId}; trying again later.`, qx), {
          ...gx,
          outcome: "retryLater"
        }
      }
      const Ux = [],
        bx = {
          ...px.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...Px.dom.length + Px.domTails.length > 0 ? {
            domSegments: Ux
          } : {}
        },
        Fx = () => bx.videoSegments.length + bx.telemetrySegments.length + Ux.length > 0,
        fx = function(xx, px) {
          let gx = xx.video.reduce(((xx, px) => {
            let {
              sequence: gx
            } = px;
            return null === gx ? xx : Math.max(xx, gx + 1)
          }), px.nextVideoSequence);
          return {
            segments: [...xx.video].sort(((xx, px) => xx.header.segmentId - px.header.segmentId)).map((Zx => {
              var Px, Ux, bx;
              let {
                header: Fx,
                sequence: fx,
                progress: zx,
                chunks: kx
              } = Zx;
              const sx = ex(px, Fx.segmentId, zx),
                ax = null === (Px = xx.joined) || void 0 === Px ? void 0 : Px.get(Fx.segmentId),
                wx = null !== fx && void 0 !== ax ? {
                  sequence: fx,
                  ...ax.meta
                } : null !== fx && null !== sx ? {
                  sequence: fx,
                  ...sx.meta,
                  startMs: Math.round(sx.meta.startMs),
                  endMs: Math.round(sx.meta.endMs),
                  parts: sx.partsLanded
                } : null,
                Nx = null !== (Ux = null !== (bx = null === ax || void 0 === ax ? void 0 : ax.completeUntilUs) && void 0 !== bx ? bx : null === sx || void 0 === sx ? void 0 : sx.completeUntilUs) && void 0 !== Ux ? Ux : null,
                lx = function(xx) {
                  const px = [...xx].sort(((xx, px) => xx.index - px.index)),
                    gx = [];
                  for (const Zx of px) {
                    if (0 === gx.length ? !Zx.key : Zx.index !== gx[0].index + gx.length) break;
                    gx.push(Zx)
                  }
                  return gx
                }(null === Nx ? kx : kx.filter((xx => xx.timestampUs >= Nx))),
                Ix = 0 === lx.length ? null : {
                  sequence: gx++,
                  header: {
                    ...Fx,
                    firstTimestampUs: lx[0].timestampUs
                  },
                  chunks: lx
                };
              return {
                segmentId: Fx.segmentId,
                landed: wx,
                tail: Ix
              }
            })),
            nextSequence: gx
          }
        }(Px, px),
        zx = function(xx, px) {
          var gx;
          let Zx = xx.dom.reduce(((xx, px) => {
            let {
              sequence: gx
            } = px;
            return Math.max(xx, gx + 1)
          }), null !== (gx = px.nextDomSequence) && void 0 !== gx ? gx : 0);
          const Px = [...xx.domTails].sort(((xx, px) => xx.chunkIndex - px.chunkIndex || xx.fromChar - px.fromChar)),
            Ux = [];
          for (const bx of Px) {
            const xx = Ux[Ux.length - 1],
              px = (null === xx || void 0 === xx ? void 0 : xx.chunkIndex) === bx.chunkIndex;
            bx.fromChar === (px ? xx.text.length : 0) && (px ? (xx.text += bx.text, xx.last = bx) : Ux.push({
              chunkIndex: bx.chunkIndex,
              sequence: Zx++,
              text: bx.text,
              last: bx
            }))
          }
          return {
            tails: Ux,
            nextSequence: Zx
          }
        }(Px, px),
        kx = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let sx = !1;
      const ax = async () => {
        if (0 !== kx.timelineUuids.length) try {
          await xx.store.forgetSent(px, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: kx.timelineUuids
          })
        } catch (qx) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${px.recordingId} from its journal.`, qx)
        }
      }, wx = async Px => {
        let Ux = !1;
        if (Fx()) {
          const Fx = await cx(xx, px, bx);
          if ("retryLater" === Px && "uploaded" === Fx) {
            Ux = !0;
            try {
              var sx;
              const gx = zx.tails.find((xx => {
                  let {
                    chunkIndex: px
                  } = xx;
                  return !kx.domTailChunks.includes(px)
                })),
                Zx = null !== (sx = null === gx || void 0 === gx ? void 0 : gx.sequence) && void 0 !== sx ? sx : zx.nextSequence;
              await xx.store.forgetSent({
                ...px,
                nextVideoSequence: fx.nextSequence,
                nextDomSequence: Zx
              }, kx)
            } catch (qx) {
              console.warn(`Session replay couldn't drop what it sent of ${px.recordingId} from its journal.`, qx)
            }
          }
          if ("refused" === Fx && Zx.size > 0) return {
            ...gx,
            outcome: "refused"
          }
        }
        return "retryLater" !== Px || Ux || await ax(), {
          ...gx,
          outcome: Px
        }
      };
      for (const {
          segmentId: Nx,
          landed: cx,
          tail: hx
        }
        of fx.segments)
        if (!Zx.has(Nx)) {
          if (null !== cx && bx.videoSegments.push(cx), null !== hx) {
            const Zx = await Ix(xx, px, {
              kind: "video",
              sequence: hx.sequence,
              contentType: "video/mp4",
              bytes: () => xx.mux(hx.header, hx.chunks)
            });
            if ("retryLater" === Zx) return await wx(Zx);
            "refused" === Zx ? sx = !0 : (bx.videoSegments.push({
              sequence: hx.sequence,
              ...Hx(hx.header, hx.chunks)
            }), gx.videoSegments++)
          }
          kx.videoSegmentIds.push(Nx)
        } const lx = [...Px.telemetry].sort(((xx, px) => xx.sequence - px.sequence));
      for (const Nx of lx) {
        const Zx = Nx.landed ? "uploaded" : await Ix(xx, px, {
          kind: "telemetry",
          sequence: Nx.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Nx.bytes
        });
        if ("retryLater" === Zx) return await wx(Zx);
        kx.telemetrySequences.push(Nx.sequence), "refused" !== Zx ? (bx.telemetrySegments.push({
          sequence: Nx.sequence,
          startMs: Math.round(Nx.startMs),
          endMs: Math.round(Nx.endMs)
        }), gx.telemetrySegments++) : sx = !0
      }
      const vx = [...Px.dom].sort(((xx, px) => xx.sequence - px.sequence));
      for (const {
          sequence: Nx,
          chunk: cx,
          bytes: hx
        }
        of vx) {
        const Zx = null === hx ? "uploaded" : await Ix(xx, px, {
          kind: "dom",
          sequence: Nx,
          contentType: "application/octet-stream",
          bytes: async () => hx
        });
        if ("retryLater" === Zx) return await wx(Zx);
        kx.domSequences.push(Nx), Ux.push({
          sequence: Nx,
          ...cx
        }), "uploaded" === Zx && gx.domSegments++
      }
      for (const {
          chunkIndex: Nx,
          sequence: cx,
          text: hx,
          last: nx
        }
        of zx.tails) {
        let Zx;
        const Px = await Ix(xx, px, {
          kind: "dom",
          sequence: cx,
          contentType: "application/octet-stream",
          bytes: async () => (Zx = await xx.packDom(hx), Zx.bytes.buffer)
        });
        if ("retryLater" === Px) return await wx(Px);
        if (kx.domTailChunks.push(Nx), "refused" === Px) {
          sx = !0;
          continue
        }
        const {
          bytes: bx,
          inflatedBytes: Fx
        } = Zx, {
          startMs: fx,
          endMs: zx,
          summary: ax
        } = nx;
        Ux.push({
          sequence: cx,
          startMs: fx,
          endMs: zx,
          byteLength: bx.byteLength,
          summary: {
            ...ax,
            size: Fx
          }
        }), gx.domSegments++
      }
      const dx = await async function(xx, px, gx, Zx) {
        var Px;
        const Ux = null === (Px = px.endpoints) || void 0 === Px ? void 0 : Px.timeline;
        let bx = 0;
        if (void 0 === Ux || 0 === gx.timeline.length) return {
          outcome: "done",
          sentEvents: bx
        };
        const Fx = [...gx.timeline].sort(((xx, px) => xx.event.timestampMs - px.event.timestampMs)).map((xx => {
            let {
              event: px
            } = xx;
            return px
          })),
          fx = (0, Nx.g)(px.uploadToken, Fx, Ux, xx.nowMs());
        for (const [zx, kx] of fx.entries()) {
          if (!xx.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: bx
          };
          const px = await xx.postTimeline(Ux.url, {
            ...kx,
            sentAtMs: xx.nowMs()
          });
          if ("retryLater" === px) return {
            outcome: px,
            sentEvents: bx
          };
          if ("refused" === px) {
            for (const {
                uuid: xx
              }
              of fx.slice(zx).flatMap((xx => xx.events))) Zx.timelineUuids.push(xx);
            return {
              outcome: "done",
              sentEvents: bx
            }
          }
          for (const {
              uuid: xx
            }
            of kx.events) Zx.timelineUuids.push(xx);
          "uploaded" === px && (bx += kx.events.length)
        }
        return {
          outcome: "done",
          sentEvents: bx
        }
      }(xx, px, Px, kx);
      if (gx.timelineEvents = dx.sentEvents, Zx.size > 0 || "retryLater" === dx.outcome) return await wx("retryLater");
      if (!Fx()) return sx ? {
        ...gx,
        outcome: "refused"
      } : dx.sentEvents > 0 ? {
        ...gx,
        outcome: "uploaded"
      } : gx;
      const Yx = await cx(xx, px, bx);
      return "retryLater" === Yx && await ax(), {
        ...gx,
        outcome: Yx
      }
    }
    var Dx = gx(43646),
      Jx = gx(43657);
    async function Qx() {
      const xx = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!ax.b.supported || void 0 === xx) return;
      const px = new ax.b,
        gx = new Dx.b,
        fx = new Ux.b,
        zx = await async function(xx) {
          const px = [];
          for (const Zx of await xx.store.listRecordings()) {
            let Px = {
              recordingId: Zx.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await xx.withLock(Zx.recordingId, (async () => {
                const px = (await xx.store.listRecordings()).find((xx => {
                  let {
                    recordingId: px
                  } = xx;
                  return px === Zx.recordingId
                }));
                if (void 0 !== px) {
                  try {
                    Px = await yx(xx, px)
                  } catch (gx) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Zx.recordingId}; forgetting it.`, gx), Px = {
                      ...Px,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== Px.outcome && await xx.store.deleteRecording(Zx.recordingId)
                } else Px = {
                  ...Px,
                  outcome: "nothing"
                }
              }))
            } catch (gx) {
              console.warn(`Session replay couldn't forget ${Zx.recordingId}'s journal.`, gx)
            }
            px.push(Px)
          }
          return px
        }({
          store: px,
          transportFor: xx => {
            var px;
            return new Jx.e((null !== (px = xx.endpoints) && void 0 !== px ? px : (0, Fx.c)()).segmentUploadUrl, {
              relay: gx.for(xx)
            })
          },
          postManifest: (xx, px) => {
            var gx;
            return (0, sx.c)((null !== (gx = xx.endpoints) && void 0 !== gx ? gx : (0, Fx.c)()).manifestUrl, px)
          },
          withLock: async (px, gx) => {
            await xx.request((0, wx.t)(px), {
              ifAvailable: !0
            }, (async xx => {
              null !== xx && await gx()
            }))
          },
          postTimeline: Nx.b,
          mux: Bx,
          packDom: xx => fx.pack(xx).catch((() => (0, bx.b)(xx))),
          releaseJoined: kx,
          nowMs: Date.now,
          lateUploadUntilMs: xx => {
            var px;
            return null !== (px = xx.lateUploadUntilMs) && void 0 !== px ? px : xx.expiresAtMs + Zx.f
          },
          mayStartUpload: () => !0
        }).finally((() => {
          fx.close()
        }));
      for (const Zx of zx) "live" !== Zx.outcome && console.info(`Session replay: ${Zx.outcome} what an earlier page load left of ${Zx.recordingId} (${Zx.videoSegments} video, ${Zx.telemetrySegments} telemetry, ${Zx.domSegments} page recording, ${Zx.timelineEvents} timeline events).`);
      0 === (await px.listRecordings()).length && Px.e.removeItem(wx.k)
    }
  },
  43696: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      e: () => Fx,
      g: () => bx
    });
    var Zx = gx(43627),
      Px = gx(1455);
    const Ux = 3e4;

    function bx(xx, px, gx, Px) {
      const Ux = (0, Zx.f)(JSON.stringify({
          uploadToken: xx,
          sentAtMs: Px,
          events: []
        })),
        bx = [];
      let Fx = [],
        fx = Ux;
      for (const zx of px) {
        const px = (0, Zx.f)(JSON.stringify(zx)) + 1;
        Fx.length > 0 && (Fx.length >= gx.maxEvents || fx + px > gx.maxBodyBytes) && (bx.push({
          uploadToken: xx,
          sentAtMs: Px,
          events: Fx
        }), Fx = [], fx = Ux), Fx.push(zx), fx += px
      }
      return Fx.length > 0 && bx.push({
        uploadToken: xx,
        sentAtMs: Px,
        events: Fx
      }), bx
    }
    async function Fx(xx) {
      if (!xx.ok) return {
        outcome: 408 === xx.status || 429 === xx.status || xx.status >= 500 ? "retryLater" : "dropped"
      };
      const px = await xx.json();
      return "rejected" in px ? {
        outcome: px.retryable ? "retryLater" : "refused",
        reason: px.reason
      } : {
        outcome: "sent"
      }
    }
    async function fx(xx, px, gx) {
      const Zx = (0, Px.r)(Ux);
      try {
        const Ux = await fetch(xx, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(px),
            signal: void 0 === gx ? Zx : (0, Px.j)([Zx, gx])
          }),
          {
            outcome: bx,
            reason: fx
          } = await Fx(Ux);
        return "refused" === bx || "dropped" === bx ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fx&&void 0!==fx?fx:Ux.status}`), bx) : "sent" === bx ? "uploaded" : "retryLater"
      } catch (bx) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", bx), "retryLater"
      }
    }
  },
  43770: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);