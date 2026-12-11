export const id = 72;
export const ids = [72];
export const modules = {
  41154: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      recoverReplayTails: () => Ix
    });
    var Kx = Hx(41040),
      rx = Hx(42),
      vx = Hx(41028),
      Bx = Hx(41008),
      ox = Hx(41038),
      fx = Hx(1415);
    const cx = 35e3;
    async function Tx(xx, Ex, Hx) {
      const Kx = {
          token: xx.token,
          sequence: Ex
        },
        rx = (0, fx.z)(cx),
        vx = void 0 === Hx ? rx : (0, fx.n)([Hx, rx]);
      let Bx = !1;
      try {
        const Ex = await fetch(xx.releaseUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain"
          },
          body: JSON.stringify(Kx),
          signal: vx
        });
        if (503 === Ex.status) {
          const {
            reason: xx
          } = await Ex.json();
          Bx = "release_retrying" === xx || "shutting_down" === xx
        }
        if (!Ex.ok) throw new Error(`HTTP ${Ex.status}`);
        const Hx = await Ex.json();
        return "stored" === Hx.outcome ? Hx.stored : null
      } catch (ox) {
        if (vx.aborted || Bx) throw ox;
        return console.warn(`Session replay couldn't ask the part joiner about video segment ${Ex}; uploading it from the journal.`, ox), null
      }
    }
    var px = Hx(41061),
      hx = Hx(41123),
      Px = Hx(6683),
      Zx = Hx(41148);
    var jx = Hx(41067);
    async function Yx(xx, Ex, Hx) {
      if (!xx.mayStartUpload()) return "retryLater";
      const {
        kind: Kx,
        sequence: rx,
        contentType: vx
      } = Hx;
      let Bx;
      try {
        Bx = await Hx.bytes()
      } catch (ox) {
        return console.warn(`Session replay couldn't mux late ${Kx} segment ${rx}; skipping it.`, ox), "refused"
      }
      try {
        const Hx = xx.transportFor(Ex),
          ox = await Hx.requestPutUrl({
            uploadToken: Ex.uploadToken,
            kind: Kx,
            sequence: rx,
            contentType: vx,
            byteLength: Bx.byteLength,
            late: !0
          });
        return "rejected" in ox ? (console.warn(`Session replay late ${Kx} segment ${rx} refused: ${ox.reason}`), ox.retryable ? "retryLater" : "refused") : (await Hx.put(ox.uploadUrl, Bx, vx, ox.ifNoneMatch), "uploaded")
      } catch (ox) {
        return console.warn(`Session replay late ${Kx} segment ${rx} upload failed; trying again later.`, ox), "retryLater"
      }
    }
    async function Sx(xx, Ex, Hx) {
      var Kx;
      const rx = xx.nowMs(),
        vx = (null !== (Kx = Hx.domSegments) && void 0 !== Kx ? Kx : []).filter((xx => xx.endMs <= rx));
      for (const Bx of [...Hx.videoSegments, ...Hx.telemetrySegments, ...vx]) Hx.endedAtMs = Math.max(Hx.endedAtMs, Bx.endMs);
      for (const Bx of (0, jx.i)({
          uploadToken: Ex.uploadToken,
          manifest: Hx,
          creatorGrants: [],
          late: !0
        })) {
        const Hx = await xx.postManifest(Ex, Bx);
        if ("uploaded" !== Hx) return Hx
      }
      return "uploaded"
    }
    var dx = Hx(41160),
      Gx = Hx(41179),
      ux = Hx(41213),
      ax = Hx(41244),
      Rx = Hx(41229);
    class tx {
      constructor(xx, Ex, Hx, Kx, rx) {
        this.frameDurationS = Hx, this.onFragment = rx, this.firstTimestampUs = void 0, this.lastTimestampUs = void 0, this.output = void 0, this.source = void 0, this.pending = void 0, this.chunkCount = 0, this.boxes = [], this.addingTimestampUs = null, this.firstTimestampUs = Ex, this.lastTimestampUs = Ex;
        const vx = xx => {
          this.boxes.push(xx)
        };
        this.output = new dx.d({
          format: new Gx.g({
            fastStart: "fragmented",
            minimumFragmentDuration: Kx,
            onFtyp: vx,
            onMoov: vx,
            onMoof: vx,
            onMdat: xx => {
              vx(xx), this.fragmentDone()
            }
          }),
          target: new ux.f
        }), this.source = new ax.m(xx), this.output.addVideoTrack(this.source), this.pending = this.output.start()
      }
      get durationUs() {
        return this.lastTimestampUs - this.firstTimestampUs
      }
      add(xx, Ex) {
        const Hx = new Uint8Array(xx.byteLength);
        xx.copyTo(Hx), this.addData(Hx, xx.type, xx.timestamp, Ex)
      }
      addData(xx, Ex, Hx, Kx) {
        const rx = new Rx.d(xx, Ex, (Hx - this.firstTimestampUs) / 1e6, this.frameDurationS),
          vx = 0 === this.chunkCount++;
        this.lastTimestampUs = Math.max(this.lastTimestampUs, Hx), this.pending = this.pending.then((() => (this.addingTimestampUs = Hx, this.source.add(rx, vx ? {
          decoderConfig: Kx
        } : void 0))))
      }
      async finish() {
        await this.pending, this.addingTimestampUs = null, await this.output.finalize()
      }
      fragmentDone() {
        var xx;
        const Ex = Ax(this.boxes);
        this.boxes = [], this.onFragment({
          bytes: Ex,
          endUs: null !== (xx = this.addingTimestampUs) && void 0 !== xx ? xx : this.lastTimestampUs + 1e6 * this.frameDurationS
        })
      }
    }

    function Ax(xx) {
      const Ex = new Uint8Array(xx.reduce(((xx, Ex) => xx + Ex.byteLength), 0));
      let Hx = 0;
      for (const Kx of xx) Ex.set(Kx, Hx), Hx += Kx.byteLength;
      return Ex
    }
    Hx(41036);

    function bx(xx, Ex, Hx, Kx) {
      const rx = xx / 1e3 + Hx;
      return {
        startMs: rx,
        endMs: rx + Ex / 1e3 + 1e3 / Kx
      }
    }
    const Qx = 2,
      nx = 18e5;

    function wx(xx, Ex) {
      const Hx = Ex[Ex.length - 1].timestampUs - xx.firstTimestampUs,
        {
          startMs: Kx,
          endMs: rx
        } = bx(xx.firstTimestampUs, Hx, xx.epochOffsetMs, xx.fps);
      return {
        startMs: Math.round(Kx),
        endMs: Math.round(rx),
        width: xx.width,
        height: xx.height,
        codec: xx.codec
      }
    }
    async function Dx(xx, Ex) {
      const Hx = [],
        Kx = new tx(xx.containerCodec, xx.firstTimestampUs, 1 / xx.fps, Qx, (xx => {
          let {
            bytes: Ex
          } = xx;
          Hx.push(Ex)
        }));
      for (const rx of Ex) Kx.addData(rx.data, rx.key ? "key" : "delta", rx.timestampUs, xx.decoderConfig);
      return await Kx.finish(), Ax(Hx).buffer
    }

    function Fx(xx, Ex, Hx) {
      var Kx;
      const rx = null === (Kx = xx.videoProgress) || void 0 === Kx ? void 0 : Kx.find((xx => xx.segmentId === Ex));
      return void 0 !== rx && (null === Hx || rx.partsLanded > Hx.partsLanded) ? rx : Hx
    }
    const Xx = 6e5;
    async function qx(xx, Ex) {
      const Hx = {
        recordingId: Ex.recordingId,
        outcome: "nothing",
        videoSegments: 0,
        telemetrySegments: 0,
        domSegments: 0,
        timelineEvents: 0
      };
      if (xx.nowMs() > xx.lateUploadUntilMs(Ex) - Xx) return {
        ...Hx,
        outcome: "expired"
      };
      const Kx = new Set;
      let rx;
      try {
        rx = await async function(xx, Ex, Hx, Kx) {
          const {
            partJoiner: rx
          } = Ex;
          if (void 0 === rx) return Hx;
          const vx = xx.nowMs() > Ex.manifest.endedAtMs + nx,
            Bx = new Map;
          for (const {
              header: fx,
              sequence: cx,
              progress: Tx
            }
            of Hx.video)
            if (null !== cx && null === Fx(Ex, fx.segmentId, Tx)) {
              let Ex;
              try {
                Ex = await xx.releaseJoined(rx, cx)
              } catch (ox) {
                if (!vx) {
                  Kx.add(fx.segmentId);
                  continue
                }
                console.warn(`Session replay's part joiner didn't answer about video segment ${cx} in time; uploading it from the journal.`, ox), Ex = null
              }
              null !== Ex && Bx.set(fx.segmentId, Ex)
            } return {
            ...Hx,
            joined: Bx
          }
        }(xx, Ex, await xx.store.read(Ex), Kx)
      } catch (ax) {
        return console.warn(`Session replay couldn't read what an earlier page load left of ${Ex.recordingId}; trying again later.`, ax), {
          ...Hx,
          outcome: "retryLater"
        }
      }
      const vx = [],
        Bx = {
          ...Ex.manifest,
          videoSegments: [],
          telemetrySegments: [],
          ...rx.dom.length + rx.domTails.length > 0 ? {
            domSegments: vx
          } : {}
        },
        ox = () => Bx.videoSegments.length + Bx.telemetrySegments.length + vx.length > 0,
        fx = function(xx, Ex) {
          let Hx = xx.video.reduce(((xx, Ex) => {
            let {
              sequence: Hx
            } = Ex;
            return null === Hx ? xx : Math.max(xx, Hx + 1)
          }), Ex.nextVideoSequence);
          return {
            segments: [...xx.video].sort(((xx, Ex) => xx.header.segmentId - Ex.header.segmentId)).map((Kx => {
              var rx, vx, Bx;
              let {
                header: ox,
                sequence: fx,
                progress: cx,
                chunks: Tx
              } = Kx;
              const px = Fx(Ex, ox.segmentId, cx),
                hx = null === (rx = xx.joined) || void 0 === rx ? void 0 : rx.get(ox.segmentId),
                Px = null !== fx && void 0 !== hx ? {
                  sequence: fx,
                  ...hx.meta
                } : null !== fx && null !== px ? {
                  sequence: fx,
                  ...px.meta,
                  startMs: Math.round(px.meta.startMs),
                  endMs: Math.round(px.meta.endMs),
                  parts: px.partsLanded
                } : null,
                Zx = null !== (vx = null !== (Bx = null === hx || void 0 === hx ? void 0 : hx.completeUntilUs) && void 0 !== Bx ? Bx : null === px || void 0 === px ? void 0 : px.completeUntilUs) && void 0 !== vx ? vx : null,
                jx = function(xx) {
                  const Ex = [...xx].sort(((xx, Ex) => xx.index - Ex.index)),
                    Hx = [];
                  for (const Kx of Ex) {
                    if (0 === Hx.length ? !Kx.key : Kx.index !== Hx[0].index + Hx.length) break;
                    Hx.push(Kx)
                  }
                  return Hx
                }(null === Zx ? Tx : Tx.filter((xx => xx.timestampUs >= Zx))),
                Yx = 0 === jx.length ? null : {
                  sequence: Hx++,
                  header: {
                    ...ox,
                    firstTimestampUs: jx[0].timestampUs
                  },
                  chunks: jx
                };
              return {
                segmentId: ox.segmentId,
                landed: Px,
                tail: Yx
              }
            })),
            nextSequence: Hx
          }
        }(rx, Ex),
        cx = function(xx, Ex) {
          var Hx;
          let Kx = xx.dom.reduce(((xx, Ex) => {
            let {
              sequence: Hx
            } = Ex;
            return Math.max(xx, Hx + 1)
          }), null !== (Hx = Ex.nextDomSequence) && void 0 !== Hx ? Hx : 0);
          const rx = [...xx.domTails].sort(((xx, Ex) => xx.chunkIndex - Ex.chunkIndex || xx.fromChar - Ex.fromChar)),
            vx = [];
          for (const Bx of rx) {
            const xx = vx[vx.length - 1],
              Ex = (null === xx || void 0 === xx ? void 0 : xx.chunkIndex) === Bx.chunkIndex;
            Bx.fromChar === (Ex ? xx.text.length : 0) && (Ex ? (xx.text += Bx.text, xx.last = Bx) : vx.push({
              chunkIndex: Bx.chunkIndex,
              sequence: Kx++,
              text: Bx.text,
              last: Bx
            }))
          }
          return {
            tails: vx,
            nextSequence: Kx
          }
        }(rx, Ex),
        Tx = {
          videoSegmentIds: [],
          telemetrySequences: [],
          domSequences: [],
          domTailChunks: [],
          timelineUuids: []
        };
      let px = !1;
      const hx = async () => {
        if (0 !== Tx.timelineUuids.length) try {
          await xx.store.forgetSent(Ex, {
            videoSegmentIds: [],
            telemetrySequences: [],
            domSequences: [],
            domTailChunks: [],
            timelineUuids: [],
            timelineUuids: Tx.timelineUuids
          })
        } catch (ax) {
          console.warn(`Session replay couldn't drop the timeline events it sent of ${Ex.recordingId} from its journal.`, ax)
        }
      }, Px = async rx => {
        let vx = !1;
        if (ox()) {
          const ox = await Sx(xx, Ex, Bx);
          if ("retryLater" === rx && "uploaded" === ox) {
            vx = !0;
            try {
              var px;
              const Hx = cx.tails.find((xx => {
                  let {
                    chunkIndex: Ex
                  } = xx;
                  return !Tx.domTailChunks.includes(Ex)
                })),
                Kx = null !== (px = null === Hx || void 0 === Hx ? void 0 : Hx.sequence) && void 0 !== px ? px : cx.nextSequence;
              await xx.store.forgetSent({
                ...Ex,
                nextVideoSequence: fx.nextSequence,
                nextDomSequence: Kx
              }, Tx)
            } catch (ax) {
              console.warn(`Session replay couldn't drop what it sent of ${Ex.recordingId} from its journal.`, ax)
            }
          }
          if ("refused" === ox && Kx.size > 0) return {
            ...Hx,
            outcome: "refused"
          }
        }
        return "retryLater" !== rx || vx || await hx(), {
          ...Hx,
          outcome: rx
        }
      };
      for (const {
          segmentId: Zx,
          landed: Sx,
          tail: Rx
        }
        of fx.segments)
        if (!Kx.has(Zx)) {
          if (null !== Sx && Bx.videoSegments.push(Sx), null !== Rx) {
            const Kx = await Yx(xx, Ex, {
              kind: "video",
              sequence: Rx.sequence,
              contentType: "video/mp4",
              bytes: () => xx.mux(Rx.header, Rx.chunks)
            });
            if ("retryLater" === Kx) return await Px(Kx);
            "refused" === Kx ? px = !0 : (Bx.videoSegments.push({
              sequence: Rx.sequence,
              ...wx(Rx.header, Rx.chunks)
            }), Hx.videoSegments++)
          }
          Tx.videoSegmentIds.push(Zx)
        } const jx = [...rx.telemetry].sort(((xx, Ex) => xx.sequence - Ex.sequence));
      for (const Zx of jx) {
        const Kx = Zx.landed ? "uploaded" : await Yx(xx, Ex, {
          kind: "telemetry",
          sequence: Zx.sequence,
          contentType: "application/octet-stream",
          bytes: async () => Zx.bytes
        });
        if ("retryLater" === Kx) return await Px(Kx);
        Tx.telemetrySequences.push(Zx.sequence), "refused" !== Kx ? (Bx.telemetrySegments.push({
          sequence: Zx.sequence,
          startMs: Math.round(Zx.startMs),
          endMs: Math.round(Zx.endMs)
        }), Hx.telemetrySegments++) : px = !0
      }
      const dx = [...rx.dom].sort(((xx, Ex) => xx.sequence - Ex.sequence));
      for (const {
          sequence: Zx,
          chunk: Sx,
          bytes: Rx
        }
        of dx) {
        const Kx = null === Rx ? "uploaded" : await Yx(xx, Ex, {
          kind: "dom",
          sequence: Zx,
          contentType: "application/octet-stream",
          bytes: async () => Rx
        });
        if ("retryLater" === Kx) return await Px(Kx);
        Tx.domSequences.push(Zx), vx.push({
          sequence: Zx,
          ...Sx
        }), "uploaded" === Kx && Hx.domSegments++
      }
      for (const {
          chunkIndex: Zx,
          sequence: Sx,
          text: Rx,
          last: tx
        }
        of cx.tails) {
        let Kx;
        const rx = await Yx(xx, Ex, {
          kind: "dom",
          sequence: Sx,
          contentType: "application/octet-stream",
          bytes: async () => (Kx = await xx.packDom(Rx), Kx.bytes.buffer)
        });
        if ("retryLater" === rx) return await Px(rx);
        if (Tx.domTailChunks.push(Zx), "refused" === rx) {
          px = !0;
          continue
        }
        const {
          bytes: Bx,
          inflatedBytes: ox
        } = Kx, {
          startMs: fx,
          endMs: cx,
          summary: hx
        } = tx;
        vx.push({
          sequence: Sx,
          startMs: fx,
          endMs: cx,
          byteLength: Bx.byteLength,
          summary: {
            ...hx,
            size: ox
          }
        }), Hx.domSegments++
      }
      const Gx = await async function(xx, Ex, Hx, Kx) {
        var rx;
        const vx = null === (rx = Ex.endpoints) || void 0 === rx ? void 0 : rx.timeline;
        let Bx = 0;
        if (void 0 === vx || 0 === Hx.timeline.length) return {
          outcome: "done",
          sentEvents: Bx
        };
        const ox = [...Hx.timeline].sort(((xx, Ex) => xx.event.timestampMs - Ex.event.timestampMs)).map((xx => {
            let {
              event: Ex
            } = xx;
            return Ex
          })),
          fx = (0, Zx.h)(Ex.uploadToken, ox, vx, xx.nowMs());
        for (const [cx, Tx] of fx.entries()) {
          if (!xx.mayStartUpload()) return {
            outcome: "retryLater",
            sentEvents: Bx
          };
          const Ex = await xx.postTimeline(vx.url, {
            ...Tx,
            sentAtMs: xx.nowMs()
          });
          if ("retryLater" === Ex) return {
            outcome: Ex,
            sentEvents: Bx
          };
          if ("refused" === Ex) {
            for (const {
                uuid: xx
              }
              of fx.slice(cx).flatMap((xx => xx.events))) Kx.timelineUuids.push(xx);
            return {
              outcome: "done",
              sentEvents: Bx
            }
          }
          for (const {
              uuid: xx
            }
            of Tx.events) Kx.timelineUuids.push(xx);
          "uploaded" === Ex && (Bx += Tx.events.length)
        }
        return {
          outcome: "done",
          sentEvents: Bx
        }
      }(xx, Ex, rx, Tx);
      if (Hx.timelineEvents = Gx.sentEvents, Kx.size > 0 || "retryLater" === Gx.outcome) return await Px("retryLater");
      if (!ox()) return px ? {
        ...Hx,
        outcome: "refused"
      } : Gx.sentEvents > 0 ? {
        ...Hx,
        outcome: "uploaded"
      } : Hx;
      const ux = await Sx(xx, Ex, Bx);
      return "retryLater" === ux && await hx(), {
        ...Hx,
        outcome: ux
      }
    }
    var gx = Hx(41075),
      Vx = Hx(41091);
    async function Ix() {
      const xx = "undefined" === typeof navigator ? void 0 : navigator.locks;
      if (!hx.b.supported || void 0 === xx) return;
      const Ex = new hx.b,
        Hx = new gx.c,
        fx = new vx.d,
        cx = await async function(xx) {
          const Ex = [];
          for (const Kx of await xx.store.listRecordings()) {
            let rx = {
              recordingId: Kx.recordingId,
              outcome: "live",
              videoSegments: 0,
              telemetrySegments: 0,
              domSegments: 0,
              timelineEvents: 0
            };
            try {
              await xx.withLock(Kx.recordingId, (async () => {
                const Ex = (await xx.store.listRecordings()).find((xx => {
                  let {
                    recordingId: Ex
                  } = xx;
                  return Ex === Kx.recordingId
                }));
                if (void 0 !== Ex) {
                  try {
                    rx = await qx(xx, Ex)
                  } catch (Hx) {
                    console.warn(`Session replay couldn't recover what an earlier page load left of ${Kx.recordingId}; forgetting it.`, Hx), rx = {
                      ...rx,
                      outcome: "failed"
                    }
                  }
                  "retryLater" !== rx.outcome && await xx.store.deleteRecording(Kx.recordingId)
                } else rx = {
                  ...rx,
                  outcome: "nothing"
                }
              }))
            } catch (Hx) {
              console.warn(`Session replay couldn't forget ${Kx.recordingId}'s journal.`, Hx)
            }
            Ex.push(rx)
          }
          return Ex
        }({
          store: Ex,
          transportFor: xx => {
            var Ex;
            return new Vx.g((null !== (Ex = xx.endpoints) && void 0 !== Ex ? Ex : (0, ox.b)()).segmentUploadUrl, {
              relay: Hx.for(xx)
            })
          },
          postManifest: (xx, Ex) => {
            var Hx;
            return (0, px.b)((null !== (Hx = xx.endpoints) && void 0 !== Hx ? Hx : (0, ox.b)()).manifestUrl, Ex)
          },
          withLock: async (Ex, Hx) => {
            await xx.request((0, Px.w)(Ex), {
              ifAvailable: !0
            }, (async xx => {
              null !== xx && await Hx()
            }))
          },
          postTimeline: Zx.d,
          mux: Dx,
          packDom: xx => fx.pack(xx).catch((() => (0, Bx.c)(xx))),
          releaseJoined: Tx,
          nowMs: Date.now,
          lateUploadUntilMs: xx => {
            var Ex;
            return null !== (Ex = xx.lateUploadUntilMs) && void 0 !== Ex ? Ex : xx.expiresAtMs + Kx.d
          },
          mayStartUpload: () => !0
        }).finally((() => {
          fx.close()
        }));
      for (const Kx of cx) "live" !== Kx.outcome && console.info(`Session replay: ${Kx.outcome} what an earlier page load left of ${Kx.recordingId} (${Kx.videoSegments} video, ${Kx.telemetrySegments} telemetry, ${Kx.domSegments} page recording, ${Kx.timelineEvents} timeline events).`);
      0 === (await Ex.listRecordings()).length && rx.j.removeItem(Px.o)
    }
  },
  41148: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      g: () => ox,
      h: () => Bx
    });
    var Kx = Hx(41054),
      rx = Hx(1415);
    const vx = 3e4;

    function Bx(xx, Ex, Hx, rx) {
      const vx = (0, Kx.l)(JSON.stringify({
          uploadToken: xx,
          sentAtMs: rx,
          events: []
        })),
        Bx = [];
      let ox = [],
        fx = vx;
      for (const cx of Ex) {
        const Ex = (0, Kx.l)(JSON.stringify(cx)) + 1;
        ox.length > 0 && (ox.length >= Hx.maxEvents || fx + Ex > Hx.maxBodyBytes) && (Bx.push({
          uploadToken: xx,
          sentAtMs: rx,
          events: ox
        }), ox = [], fx = vx), ox.push(cx), fx += Ex
      }
      return ox.length > 0 && Bx.push({
        uploadToken: xx,
        sentAtMs: rx,
        events: ox
      }), Bx
    }
    async function ox(xx) {
      if (!xx.ok) return {
        outcome: 408 === xx.status || 429 === xx.status || xx.status >= 500 ? "retryLater" : "dropped"
      };
      const Ex = await xx.json();
      return "rejected" in Ex ? {
        outcome: Ex.retryable ? "retryLater" : "refused",
        reason: Ex.reason
      } : {
        outcome: "sent"
      }
    }
    async function fx(xx, Ex, Hx) {
      const Kx = (0, rx.z)(vx);
      try {
        const vx = await fetch(xx, {
            method: "POST",
            headers: {
              "Content-Type": "text/plain"
            },
            body: JSON.stringify(Ex),
            signal: void 0 === Hx ? Kx : (0, rx.n)([Kx, Hx])
          }),
          {
            outcome: Bx,
            reason: fx
          } = await ox(vx);
        return "refused" === Bx || "dropped" === Bx ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==fx&&void 0!==fx?fx:vx.status}`), Bx) : "sent" === Bx ? "uploaded" : "retryLater"
      } catch (Bx) {
        return console.warn("Session replay: sending an earlier page load's timeline events failed.", Bx), "retryLater"
      }
    }
  },
  41222: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);