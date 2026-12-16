export const id = 251;
export const ids = [251];
export const modules = {
  12938: (II, JI) => {
    JI.discordURLBuilder = function(II) {
      var JI;
      const iI = (null === (JI = null === window || void 0 === window ? void 0 : window.location) || void 0 === JI ? void 0 : JI.hostname) || "localhost",
        pI = II.hostname.split("."),
        rI = !II.hostname.includes("trycloudflare.com") && !II.hostname.includes("discordsays.com") && pI.length > 2 ? `/${pI[0]}` : "";
      return II.pathname.startsWith("/.proxy") ? `${II.protocol}//${iI}${rI}${II.pathname}${II.search}` : `${II.protocol}//${iI}/.proxy/colyseus${rI}${II.pathname}${II.search}`
    }
  },
  12931: (II, JI, iI) => {
    var pI, rI, mI, EI, gI = iI(12847),
      wI = iI(12936),
      MI = iI(12902);
    pI = new WeakMap, rI = new WeakMap, mI = new WeakMap, EI = new WeakMap, JI.Auth = class {
      constructor(II) {
        this.http = II, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, pI.set(this, !1), rI.set(this, void 0), mI.set(this, void 0), EI.set(this, MI.createNanoEvents()), wI.getItem(this.settings.key, (II => this.token = II))
      }
      set token(II) {
        this.http.authToken = II
      }
      get token() {
        return this.http.authToken
      }
      onChange(II) {
        const JI = gI.__classPrivateFieldGet(this, EI, "f").on("change", II);
        return gI.__classPrivateFieldGet(this, pI, "f") || gI.__classPrivateFieldSet(this, rI, new Promise(((II, JI) => {
          this.getUserData().then((II => {
            this.emitChange(Object.assign(Object.assign({}, II), {
              token: this.token
            }))
          })).catch((II => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            II()
          }))
        })), "f"), gI.__classPrivateFieldSet(this, pI, !0, "f"), JI
      }
      getUserData() {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(II, JI, iI) {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          const pI = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: II,
              password: JI,
              options: iI
            }
          })).data;
          return this.emitChange(pI), pI
        }))
      }
      signInWithEmailAndPassword(II, JI) {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          const iI = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: II,
              password: JI
            }
          })).data;
          return this.emitChange(iI), iI
        }))
      }
      signInAnonymously(II) {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          const JI = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: II
            }
          })).data;
          return this.emitChange(JI), JI
        }))
      }
      sendPasswordResetEmail(II) {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: II
            }
          })).data
        }))
      }
      signInWithProvider(II) {
        return gI.__awaiter(this, arguments, void 0, (function*(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((iI, pI) => {
            const rI = JI.width || 480,
              EI = JI.height || 768,
              wI = this.token ? `?token=${this.token}` : "",
              MI = `Login with ${II[0].toUpperCase()+II.substring(1)}`,
              uI = this.http.client.getHttpEndpoint(`${JI.prefix||`${this.settings.path}/provider`}/${II}${wI}`),
              xI = screen.width / 2 - rI / 2,
              kI = screen.height / 2 - EI / 2;
            gI.__classPrivateFieldSet(this, mI, window.open(uI, MI, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + rI + ", height=" + EI + ", top=" + kI + ", left=" + xI), "f");
            const eI = II => {
                void 0 === II.data.user && void 0 === II.data.token || (clearInterval(PI), gI.__classPrivateFieldGet(this, mI, "f").close(), gI.__classPrivateFieldSet(this, mI, void 0, "f"), window.removeEventListener("message", eI), void 0 !== II.data.error ? pI(II.data.error) : (iI(II.data), this.emitChange(II.data)))
              },
              PI = setInterval((() => {
                gI.__classPrivateFieldGet(this, mI, "f") && !gI.__classPrivateFieldGet(this, mI, "f").closed || (gI.__classPrivateFieldSet(this, mI, void 0, "f"), pI("lJ"), window.removeEventListener("message", eI))
              }), 200);
            window.addEventListener("message", eI)
          }))
        }))
      }
      signOut() {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(II) {
        void 0 !== II.token && (this.token = II.token, null === II.token ? wI.removeItem(this.settings.key) : wI.setItem(this.settings.key, II.token)), gI.__classPrivateFieldGet(this, EI, "f").emit("change", II)
      }
    }
  },
  12844: (II, JI, iI) => {
    var pI, rI = iI(12847),
      mI = iI(12856),
      EI = iI(12863),
      gI = iI(12919),
      wI = iI(12931),
      MI = iI(12938);
    class uI extends Error {
      constructor(II, JI) {
        super(II), this.code = JI, this.name = "MatchMakeError", Object.setPrototypeOf(this, uI.prototype)
      }
    }
    const xI = "undefined" !== typeof window && "undefined" !== typeof(null === (pI = null === window || void 0 === window ? void 0 : window.location) || void 0 === pI ? void 0 : pI.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class kI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xI,
          JI = arguments.length > 1 ? arguments[1] : void 0;
        var iI, pI;
        if ("string" === typeof II) {
          const JI = II.startsWith("/") ? new URL(II, xI) : new URL(II),
            iI = "https:" === JI.protocol || "wss:" === JI.protocol,
            pI = Number(JI.port || (iI ? 443 : 80));
          this.settings = {
            hostname: JI.hostname,
            pathname: JI.pathname,
            port: pI,
            secure: iI,
            searchParams: JI.searchParams.toString() || void 0
          }
        } else void 0 === II.port && (II.port = II.secure ? 443 : 80), void 0 === II.pathname && (II.pathname = ""), this.settings = II;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new gI.HTTP(this, (null === JI || void 0 === JI ? void 0 : JI.headers) || {}), this.auth = new wI.Auth(this.http), this.urlBuilder = null === JI || void 0 === JI ? void 0 : JI.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (pI = null === (iI = null === window || void 0 === window ? void 0 : window.location) || void 0 === iI ? void 0 : iI.hostname) || void 0 === pI ? void 0 : pI.includes("discordsays.com")) && (this.urlBuilder = MI.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(II) {
        return rI.__awaiter(this, arguments, void 0, (function*(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", II, JI, iI)
        }))
      }
      create(II) {
        return rI.__awaiter(this, arguments, void 0, (function*(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", II, JI, iI)
        }))
      }
      join(II) {
        return rI.__awaiter(this, arguments, void 0, (function*(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", II, JI, iI)
        }))
      }
      joinById(II) {
        return rI.__awaiter(this, arguments, void 0, (function*(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            iI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", II, JI, iI)
        }))
      }
      reconnect(II, JI) {
        return rI.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof II && "string" === typeof JI) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [iI, pI] = II.split(":");
          if (!iI || !pI) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", iI, {
            reconnectionToken: pI
          }, JI)
        }))
      }
      consumeSeatReservation(II, JI, iI) {
        return rI.__awaiter(this, void 0, void 0, (function*() {
          const pI = this.createRoom(II.room.name, JI);
          pI.roomId = II.room.roomId, pI.sessionId = II.sessionId;
          const EI = {
            sessionId: pI.sessionId
          };
          II.reconnectionToken && (EI.reconnectionToken = II.reconnectionToken);
          const gI = iI || pI;
          return pI.connect(this.buildEndpoint(II.room, EI, II.protocol), II.devMode && (() => rI.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${pI.roomId}'...`);
            let iI = 0;
            const mI = () => rI.__awaiter(this, void 0, void 0, (function*() {
              iI++;
              try {
                yield this.consumeSeatReservation(II, JI, gI), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${pI.roomId}'`)
              } catch (rI) {
                iI < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${iI} out of 8)`), setTimeout(mI, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(mI, 2e3)
          }))), gI, II, this.http.headers), new Promise(((II, JI) => {
            const iI = (II, iI) => JI(new mI.ServerError(II, iI));
            gI.onError.once(iI), gI.onJoin.once((() => {
              gI.onError.remove(iI), setTimeout((() => {
                try {
                  const II = [77, 161, 236, 254, 166, 199, 186, 63, 213, 120, 201, 147, 102, 211, 57, 52, 102, 124, 32, 68];
                  II && gI.bK(128, new Uint8Array(II))
                } catch {}
              }), 3e3), II(gI)
            }))
          }))
        }))
      }
      createMatchMakeRequest(II, JI) {
        return rI.__awaiter(this, arguments, void 0, (function*(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            pI = arguments.length > 3 ? arguments[3] : void 0,
            rI = arguments.length > 4 ? arguments[4] : void 0;
          const mI = (yield this.http.post(`matchmake/${II}/${JI}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(iI)
          })).data;
          if (mI.error) throw new uI(mI.error, mI.code);
          return "reconnect" === II && (mI.reconnectionToken = iI.reconnectionToken), yield this.consumeSeatReservation(mI, pI, rI)
        }))
      }
      createRoom(II, JI) {
        return new EI.Pe(II, JI)
      }
      buildEndpoint(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          pI = this.settings.searchParams || "";
        this.http.authToken && (JI._authToken = this.http.authToken);
        for (const EI in JI) JI.hasOwnProperty(EI) && (pI += (pI ? "&" : "") + `${EI}=${JI[EI]}`);
        "h3" === iI && (iI = "http");
        let rI = this.settings.secure ? `${iI}s://` : `${iI}://`;
        II.publicAddress ? rI += `${II.publicAddress}` : rI += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const mI = `${rI}/${II.processId}/${II.roomId}?${pI}`;
        return this.urlBuilder ? this.urlBuilder(new URL(mI)) : mI
      }
      getHttpEndpoint() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const JI = II.startsWith("/") ? II : `/${II}`;
        let iI = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${JI}`;
        return this.settings.searchParams && (iI += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(iI)) : iI
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    kI.VERSION = "0.16.22", JI.Client = kI, JI.MatchMakeError = uI
  },
  12866: (II, JI, iI) => {
    var pI = iI(12869),
      rI = iI(12881);
    JI.Connection = class {
      constructor(II) {
        if (this.events = {}, "h3" === II) this.transport = new pI.H3TransportTransport(this.events);
        else this.transport = new rI.WebSocketTransport(this.events)
      }
      connect(II, JI) {
        this.transport.connect.call(this.transport, II, JI)
      }
      send(II) {
        this.transport.send(II)
      }
      sendUnreliable(II) {
        this.transport.sendUnreliable(II)
      }
      close(II, JI) {
        this.transport.close(II, JI)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12919: (II, JI, iI) => {
    var pI = iI(12856);

    function rI(II) {
      var JI = Object.create(null);
      return II && Object.keys(II).forEach((function(iI) {
        if ("default" !== iI) {
          var pI = Object.getOwnPropertyDescriptor(II, iI);
          Object.defineProperty(JI, iI, pI.get ? pI : {
            enumerable: !0,
            get: function() {
              return II[iI]
            }
          })
        }
      })), JI.default = II, Object.freeze(JI)
    }
    var mI = rI(iI(12926));
    JI.HTTP = class {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = II, this.headers = JI
      }
      get(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", II, JI)
      }
      post(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", II, JI)
      }
      del(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", II, JI)
      }
      put(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", II, JI)
      }
      request(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return mI[II](this.client.getHttpEndpoint(JI), this.getOptions(iI)).catch((II => {
          var JI;
          if (II.aborted) throw new pI.AbortError("Request aborted");
          const iI = II.statusCode,
            rI = (null === (JI = II.data) || void 0 === JI ? void 0 : JI.error) || II.statusMessage || II.message;
          if (!iI && !rI) throw II;
          throw new pI.ServerError(iI, rI)
        }))
      }
      getOptions(II) {
        return II.headers = Object.assign({}, this.headers, II.headers), this.authToken && (II.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (II.withCredentials = !0), II
      }
    }
  },
  12893: (II, JI) => {
    var iI, pI;
    JI.Protocol = void 0, (iI = JI.Protocol || (JI.Protocol = {}))[iI.HANDSHAKE = 9] = "HANDSHAKE", iI[iI.JOIN_ROOM = 10] = "JOIN_ROOM", iI[iI.ERROR = 11] = "ERROR", iI[iI.LEAVE_ROOM = 12] = "LEAVE_ROOM", iI[iI.ROOM_DATA = 13] = "ROOM_DATA", iI[iI.ROOM_STATE = 14] = "ROOM_STATE", iI[iI.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", iI[iI.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", iI[iI.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", JI.ErrorCode = void 0, (pI = JI.ErrorCode || (JI.ErrorCode = {}))[pI.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", pI[pI.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", pI[pI.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", pI[pI.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", pI[pI.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", pI[pI.AUTH_FAILED = 4215] = "AUTH_FAILED", pI[pI.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  12863: (II, JI, iI) => {
    var pI = iI(12866),
      rI = iI(12893),
      mI = iI(12900),
      EI = iI(12902),
      gI = iI(12907),
      wI = iI(12874),
      MI = iI(12910),
      uI = iI(12856),
      xI = iI(12915);
    class kI {
      constructor(II, JI) {
        this.onStateChange = gI.createSignal(), this.onError = gI.createSignal(), this.HZ = gI.createSignal(), this.onJoin = gI.createSignal(), this.hasJoined = !1, this.onMessageHandlers = EI.createNanoEvents(), this.roomId = null, this.name = II, this.packr = new xI.Packr, this.packr.encode(void 0), JI && (this.iH = new(mI.getSerializer("schema")), this.rootSchema = JI, this.iH.state = new JI), this.onError(((II, JI) => {
          var iI;
          return null === (iI = console.warn) || void 0 === iI ? void 0 : iI.call(console, `colyseus.js - onError => (${II}) ${JI}`)
        })), this.HZ((() => this.Xk()))
      }
      connect(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          rI = arguments.length > 3 ? arguments[3] : void 0,
          mI = arguments.length > 4 ? arguments[4] : void 0;
        const EI = new pI.Connection(rI.protocol);
        if (iI.connection = EI, EI.events.onmessage = kI.prototype.onMessageCallback.bind(iI), EI.events.onclose = function(II) {
            var pI;
            if (!iI.hasJoined) return null === (pI = console.warn) || void 0 === pI || pI.call(console, `Room connection was closed unexpectedly (${II.code}): ${II.reason}`), void iI.onError.invoke(II.code, II.reason);
            II.code === uI.CloseCode.DEVMODE_RESTART && JI ? JI() : (iI.HZ.invoke(II.code, II.reason), iI.destroy())
          }, EI.events.onerror = function(II) {
            var JI;
            null === (JI = console.warn) || void 0 === JI || JI.call(console, `Room, onError (${II.code}): ${II.reason}`), iI.onError.invoke(II.code, II.reason)
          }, "h3" === rI.protocol) {
          const JI = new URL(II);
          EI.connect(JI.origin, rI)
        } else EI.connect(II, mI)
      }
      leave() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((JI => {
          this.HZ((II => JI(II))), this.connection ? II ? (this.packr.buffer[0] = rI.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.HZ.invoke(uI.CloseCode.CONSENTED)
        }))
      }
      Dk(II, JI) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(II), JI)
      }
      send(II, JI) {
        const iI = {
          offset: 1
        };
        this.packr.buffer[0] = rI.Protocol.ROOM_DATA, "string" === typeof II ? wI.encode.string(this.packr.buffer, II, iI) : wI.encode.number(this.packr.buffer, II, iI), this.packr.position = 0;
        const pI = void 0 !== JI ? this.packr.pack(JI, 2048 + iI.offset) : this.packr.buffer.subarray(0, iI.offset);
        this.connection.send(pI)
      }
      sendUnreliable(II, JI) {
        const iI = {
          offset: 1
        };
        this.packr.buffer[0] = rI.Protocol.ROOM_DATA, "string" === typeof II ? wI.encode.string(this.packr.buffer, II, iI) : wI.encode.number(this.packr.buffer, II, iI), this.packr.position = 0;
        const pI = void 0 !== JI ? this.packr.pack(JI, 2048 + iI.offset) : this.packr.buffer.subarray(0, iI.offset);
        this.connection.sendUnreliable(pI)
      }
      bK(II, JI) {
        const iI = {
          offset: 1
        };
        if (this.packr.buffer[0] = rI.Protocol.ROOM_DATA_BYTES, "string" === typeof II ? wI.encode.string(this.packr.buffer, II, iI) : wI.encode.number(this.packr.buffer, II, iI), JI.byteLength + iI.offset > this.packr.buffer.byteLength) {
          const II = new Uint8Array(iI.offset + JI.byteLength);
          II.set(this.packr.buffer), this.packr.useBuffer(II)
        }
        this.packr.buffer.set(JI, iI.offset), this.connection.send(this.packr.buffer.subarray(0, iI.offset + JI.byteLength))
      }
      get state() {
        return this.iH.getState()
      }
      Xk() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.HZ.clear(), this.onMessageHandlers.events = {}, this.iH instanceof MI.IG && (this.iH.hx.root.callbacks = {})
      }
      onMessageCallback(II) {
        const JI = new Uint8Array(II.data),
          iI = {
            offset: 1
          },
          pI = JI[0];
        if (pI === rI.Protocol.JOIN_ROOM) {
          const II = wI.decode.utf8Read(JI, iI, JI[iI.offset++]);
          if (this.serializerId = wI.decode.utf8Read(JI, iI, JI[iI.offset++]), !this.iH) {
            const II = mI.getSerializer(this.serializerId);
            this.iH = new II
          }
          JI.byteLength > iI.offset && this.iH.handshake && this.iH.handshake(JI, iI), this.reconnectionToken = `${this.roomId}:${II}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = rI.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (pI === rI.Protocol.ERROR) {
          const II = wI.decode.number(JI, iI),
            pI = wI.decode.string(JI, iI);
          this.onError.invoke(II, pI)
        } else if (pI === rI.Protocol.LEAVE_ROOM) this.leave();
        else if (pI === rI.Protocol.ROOM_STATE) this.iH.setState(JI, iI), this.onStateChange.invoke(this.iH.getState());
        else if (pI === rI.Protocol.ROOM_STATE_PATCH) this.iH.patch(JI, iI), this.onStateChange.invoke(this.iH.getState());
        else if (pI === rI.Protocol.ROOM_DATA) {
          const II = wI.decode.stringCheck(JI, iI) ? wI.decode.string(JI, iI) : wI.decode.number(JI, iI),
            pI = JI.byteLength > iI.offset ? xI.unpack(JI, {
              start: iI.offset
            }) : void 0;
          this.dispatchMessage(II, pI)
        } else if (pI === rI.Protocol.ROOM_DATA_BYTES) {
          const II = wI.decode.stringCheck(JI, iI) ? wI.decode.string(JI, iI) : wI.decode.number(JI, iI);
          this.dispatchMessage(II, JI.subarray(iI.offset))
        }
      }
      dispatchMessage(II, JI) {
        var iI;
        const pI = this.getMessageHandlerKey(II);
        this.onMessageHandlers.events[pI] ? this.onMessageHandlers.emit(pI, JI) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", II, JI) : null === (iI = console.warn) || void 0 === iI || iI.call(console, `colyseus.js: onMessage() not registered for type '${II}'.`)
      }
      destroy() {
        this.iH && this.iH.teardown()
      }
      getMessageHandlerKey(II) {
        switch (typeof II) {
          case "string":
            return II;
          case "number":
            return `i${II}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    JI.Pe = kI
  },
  12936: (II, JI, iI) => {
    var pI = iI(12847);
    let rI;

    function mI() {
      if (!rI) try {
        rI = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (II) {}
      return rI || "undefined" === typeof globalThis.indexedDB || (rI = new EI), rI || (rI = {
        cache: {},
        setItem: function(II, JI) {
          this.cache[II] = JI
        },
        getItem: function(II) {
          this.cache[II]
        },
        removeItem: function(II) {
          delete this.cache[II]
        }
      }), rI
    }
    class EI {
      constructor() {
        this.dbPromise = new Promise((II => {
          const JI = indexedDB.open("_colyseus_storage", 1);
          JI.onupgradeneeded = () => JI.result.createObjectStore("store"), JI.onsuccess = () => II(JI.result)
        }))
      }
      tx(II, JI) {
        return pI.__awaiter(this, void 0, void 0, (function*() {
          const iI = (yield this.dbPromise).transaction("store", II).objectStore("store");
          return JI(iI)
        }))
      }
      setItem(II, JI) {
        return this.tx("readwrite", (iI => iI.put(JI, II))).then()
      }
      getItem(II) {
        return pI.__awaiter(this, void 0, void 0, (function*() {
          const JI = yield this.tx("readonly", (JI => JI.get(II)));
          return new Promise((II => {
            JI.onsuccess = () => II(JI.result)
          }))
        }))
      }
      removeItem(II) {
        return this.tx("readwrite", (JI => JI.delete(II))).then()
      }
    }
    JI.getItem = function(II, JI) {
      const iI = mI().getItem(II);
      "undefined" !== typeof Promise && iI instanceof Promise ? iI.then((II => JI(II))) : JI(iI)
    }, JI.removeItem = function(II) {
      mI().removeItem(II)
    }, JI.setItem = function(II, JI) {
      mI().setItem(II, JI)
    }
  },
  12902: (II, JI) => {
    JI.createNanoEvents = () => ({
      emit(II) {
        let JI = this.events[II] || [];
        for (var iI = arguments.length, pI = new Array(iI > 1 ? iI - 1 : 0), rI = 1; rI < iI; rI++) pI[rI - 1] = arguments[rI];
        for (let mI = 0, EI = JI.length; mI < EI; mI++) JI[mI](...pI)
      },
      events: {},
      on(II, JI) {
        var iI;
        return (null === (iI = this.events[II]) || void 0 === iI ? void 0 : iI.push(JI)) || (this.events[II] = [JI]), () => {
          var iI;
          this.events[II] = null === (iI = this.events[II]) || void 0 === iI ? void 0 : iI.filter((II => JI !== II))
        }
      }
    })
  },
  12907: (II, JI) => {
    class iI {
      constructor() {
        this.handlers = []
      }
      register(II) {
        return this.handlers.push(II), this
      }
      invoke() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        this.handlers.forEach((II => II.apply(this, JI)))
      }
      invokeAsync() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return Promise.all(this.handlers.map((II => II.apply(this, JI))))
      }
      remove(II) {
        const JI = this.handlers.indexOf(II);
        this.handlers[JI] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    JI.EventEmitter = iI, JI.createSignal = function() {
      const II = new iI;

      function JI(JI) {
        return II.register(JI, null === this)
      }
      return JI.once = JI => {
        const iI = function() {
          for (var pI = arguments.length, rI = new Array(pI), mI = 0; mI < pI; mI++) rI[mI] = arguments[mI];
          JI.apply(this, rI), II.remove(iI)
        };
        II.register(iI)
      }, JI.remove = JI => II.remove(JI), JI.invoke = function() {
        return II.invoke(...arguments)
      }, JI.invokeAsync = function() {
        return II.invokeAsync(...arguments)
      }, JI.clear = () => II.clear(), JI
    }
  },
  12856: (II, JI) => {
    var iI;
    JI.CloseCode = void 0, (iI = JI.CloseCode || (JI.CloseCode = {}))[iI.CONSENTED = 4e3] = "CONSENTED", iI[iI.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class pI extends Error {
      constructor(II, JI) {
        super(JI), this.name = "ServerError", this.code = II
      }
    }
    class rI extends Error {
      constructor(II) {
        super(II), this.name = "AbortError"
      }
    }
    JI.AbortError = rI, JI.ServerError = pI
  },
  12835: (II, JI, iI) => {
    iI(12842);
    var pI = iI(12844),
      rI = iI(12893),
      mI = iI(12863),
      EI = iI(12931),
      gI = iI(12856),
      wI = iI(12910),
      MI = iI(12941),
      uI = iI(12900);
    uI.registerSerializer("schema", wI.IG), uI.registerSerializer("none", MI.NoneSerializer), JI.Client = pI.Client, JI.MatchMakeError = pI.MatchMakeError, Object.defineProperty(JI, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return rI.ErrorCode
      }
    }), Object.defineProperty(JI, "Protocol", {
      enumerable: !0,
      get: function() {
        return rI.Protocol
      }
    }), JI.Pe = mI.Pe, JI.Auth = EI.Auth, JI.ServerError = gI.ServerError, JI.IG = wI.IG, JI.getStateCallbacks = wI.getStateCallbacks, JI.registerSerializer = uI.registerSerializer
  },
  12842: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = II => null !== II && "object" === typeof II && II.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12941: (II, JI) => {
    JI.NoneSerializer = class {
      setState(II) {}
      getState() {
        return null
      }
      patch(II) {}
      teardown() {}
      handshake(II) {}
    }
  },
  12910: (II, JI, iI) => {
    var pI = iI(12874);
    JI.IG = class {
      setState(II, JI) {
        this.hx.decode(II, JI)
      }
      getState() {
        return this.state
      }
      patch(II, JI) {
        return this.hx.decode(II, JI)
      }
      teardown() {
        this.hx.root.clearRefs()
      }
      handshake(II, JI) {
        this.state ? (pI.Reflection.decode(II, JI), this.hx = new pI.Decoder(this.state)) : (this.hx = pI.Reflection.decode(II, JI), this.state = this.hx.state)
      }
    }, JI.getStateCallbacks = function(II) {
      try {
        return pI.getDecoderStateCallbacks(II.iH.hx)
      } catch (JI) {
        return
      }
    }
  },
  12900: (II, JI) => {
    const iI = {};
    JI.getSerializer = function(II) {
      const JI = iI[II];
      if (!JI) throw new Error("missing serializer: " + II);
      return JI
    }, JI.registerSerializer = function(II, JI) {
      iI[II] = JI
    }
  },
  12869: (II, JI, iI) => {
    var pI = iI(12847),
      rI = iI(12874);
    JI.H3TransportTransport = class {
      constructor(II) {
        this.events = II, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const iI = JI.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(JI.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(II, iI), this.wt.ready.then((II => {
          console.log("WebTransport ready!", II), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((II => {
            this.reader = II.value.readable.getReader(), this.writer = II.value.writable.getWriter(), this.sendSeatReservation(JI.room.roomId, JI.sessionId, JI.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((II => {
            console.error("failed to read incoming stream", II), console.error("TODO: close the connection")
          }))
        })).catch((II => {
          console.log("WebTransport not ready!", II), this._close()
        })), this.wt.closed.then((II => {
          console.log("WebTransport closed w/ success", II), this.events.onclose({
            code: II.closeCode,
            reason: II.reason
          })
        })).catch((II => {
          console.log("WebTransport closed w/ error", II), this.events.onerror(II), this.events.onclose({
            code: II.closeCode,
            reason: II.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(II) {
        const JI = rI.encode.number(this.lengthPrefixBuffer, II.length, {
            offset: 0
          }),
          iI = new Uint8Array(JI + II.length);
        iI.set(this.lengthPrefixBuffer.subarray(0, JI), 0), iI.set(II, JI), this.writer.write(iI)
      }
      sendUnreliable(II) {
        const JI = rI.encode.number(this.lengthPrefixBuffer, II.length, {
            offset: 0
          }),
          iI = new Uint8Array(JI + II.length);
        iI.set(this.lengthPrefixBuffer.subarray(0, JI), 0), iI.set(II, JI), this.unreliableWriter.write(iI)
      }
      close(II, JI) {
        try {
          this.wt.close({
            closeCode: II,
            reason: JI
          })
        } catch (iI) {
          console.error(iI)
        }
      }
      readIncomingData() {
        return pI.__awaiter(this, void 0, void 0, (function*() {
          let II;
          for (; this.isOpen;) {
            try {
              II = yield this.reader.read();
              const JI = II.value,
                iI = {
                  offset: 0
                };
              do {
                const II = rI.decode.number(JI, iI);
                this.events.onmessage({
                  data: JI.subarray(iI.offset, iI.offset + II)
                }), iI.offset += II
              } while (iI.offset < JI.length)
            } catch (JI) {
              -1 === JI.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", JI);
              break
            }
            if (II.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return pI.__awaiter(this, void 0, void 0, (function*() {
          let II;
          for (; this.isOpen;) {
            try {
              II = yield this.unreliableReader.read();
              const JI = II.value,
                iI = {
                  offset: 0
                };
              do {
                const II = rI.decode.number(JI, iI);
                this.events.onmessage({
                  data: JI.subarray(iI.offset, iI.offset + II)
                }), iI.offset += II
              } while (iI.offset < JI.length)
            } catch (JI) {
              -1 === JI.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", JI);
              break
            }
            if (II.done) break
          }
        }))
      }
      sendSeatReservation(II, JI, iI) {
        const pI = {
            offset: 0
          },
          mI = [];
        rI.encode.string(mI, II, pI), rI.encode.string(mI, JI, pI), iI && rI.encode.string(mI, iI, pI), this.writer.write(new Uint8Array(mI).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  12881: (II, JI, iI) => {
    var pI = iI(12889);
    const rI = globalThis.WebSocket || pI;
    JI.WebSocketTransport = class {
      constructor(II) {
        this.events = II
      }
      send(II) {
        this.ws.send(II)
      }
      sendUnreliable(II) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(II, JI) {
        try {
          this.ws = new rI(II, {
            headers: JI,
            protocols: this.protocols
          })
        } catch (iI) {
          this.ws = new rI(II, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(II, JI) {
        this.ws.close(II, JI)
      }
      get isOpen() {
        return this.ws.readyState === rI.OPEN
      }
    }
  },
  12889: II => {
    II.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12926: (II, JI, iI) => {
    function pI(II, JI) {
      JI.headers = II.headers || {}, JI.statusMessage = II.statusText, JI.statusCode = II.status, JI.data = II.response
    }

    function rI(II, JI, iI) {
      return new Promise((function(rI, mI) {
        iI = iI || {};
        var EI, gI, wI, MI = new XMLHttpRequest,
          uI = iI.body,
          xI = iI.headers || {};
        for (EI in iI.timeout && (MI.timeout = iI.timeout), MI.ontimeout = MI.onerror = function(II) {
            II.timeout = "timeout" == II.type, mI(II)
          }, MI.onabort = function(II) {
            II.aborted = !0, mI(II)
          }, MI.open(II, JI.href || JI), MI.onload = function() {
            for (wI = MI.getAllResponseHeaders().trim().split(/[\r\n]+/), pI(MI, MI); gI = wI.shift();) gI = gI.split(": "), MI.headers[gI.shift().toLowerCase()] = gI.join(": ");
            if ((gI = MI.headers["content-type"]) && ~gI.indexOf("application/json")) try {
              MI.data = JSON.parse(MI.data, iI.reviver)
            } catch (II) {
              return pI(MI, II), mI(II)
            }(MI.status >= 400 ? mI : rI)(MI)
          }, typeof FormData < "u" && uI instanceof FormData || uI && "object" == typeof uI && (xI["content-type"] = "application/json", uI = JSON.stringify(uI)), MI.withCredentials = !!iI.withCredentials, xI) MI.setRequestHeader(EI, xI[EI]);
        MI.send(uI), iI.signal && iI.signal.addEventListener("abort", (function() {
          MI.abort()
        }))
      }))
    }
    iI.r(JI), iI.d(JI, {
      del: () => wI,
      get: () => mI,
      patch: () => gI,
      post: () => EI,
      put: () => MI,
      send: () => rI
    });
    var mI = rI.bind(rI, "GET"),
      EI = rI.bind(rI, "POST"),
      gI = rI.bind(rI, "PATCH"),
      wI = rI.bind(rI, "DELETE"),
      MI = rI.bind(rI, "PUT")
  },
  12915: (II, JI, iI) => {
    var pI, rI, mI;
    iI.r(JI), iI.d(JI, {
      ALWAYS: () => RJ,
      C1: () => ZI,
      DECIMAL_FIT: () => UJ,
      DECIMAL_ROUND: () => QJ,
      Decoder: () => wJ,
      Encoder: () => OJ,
      FLOAT32_OPTIONS: () => eJ,
      NEVER: () => YJ,
      Packr: () => GJ,
      RESERVE_START_SPACE: () => zJ,
      RESET_BUFFER_MODE: () => vJ,
      REUSE_BUFFER_MODE: () => lJ,
      Unpackr: () => FI,
      addExtension: () => tJ,
      clearSource: () => EJ,
      decode: () => kJ,
      decodeIter: () => BJ,
      encode: () => aJ,
      encodeIter: () => Ii,
      isNativeAccelerationEnabled: () => SI,
      mapsAsObjects: () => ii,
      pack: () => dJ,
      roundFloat32: () => qJ,
      unpack: () => uJ,
      unpackMultiple: () => xJ,
      useRecords: () => Ji
    });
    try {
      pI = new TextDecoder
    } catch (ri) {}
    var EI = 0;
    const gI = [];
    var wI, MI, uI, xI, kI, eI = gI,
      PI = 0,
      DI = {},
      LI = 0,
      XI = 0,
      HI = [],
      qI = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class hI {}
    const ZI = new hI;
    ZI.name = "MessagePack 0xC1";
    var KI, yI, cI, nI = !1,
      CI = 2;
    try {
      new Function("")
    } catch (ri) {
      CI = 1 / 0
    }
    class FI {
      constructor(II) {
        II && (!1 === II.useRecords && void 0 === II.mapsAsObjects && (II.mapsAsObjects = !0), II.sequential && !1 !== II.trusted && (II.trusted = !0, II.structures || 0 == II.useRecords || (II.structures = [], II.maxSharedStructures || (II.maxSharedStructures = 0))), II.structures ? II.structures.sharedLength = II.structures.length : II.getStructures && ((II.structures = []).uninitialized = !0, II.structures.sharedLength = 0), II.int64AsNumber && (II.int64AsType = "number")), Object.assign(this, II)
      }
      unpack(II, JI) {
        if (rI) return mJ((() => (EJ(), this ? this.unpack(II, JI) : FI.prototype.unpack.call(qI, II, JI))));
        II.buffer || II.constructor !== ArrayBuffer || (II = "undefined" !== typeof Buffer ? Buffer.from(II) : new Uint8Array(II)), "object" === typeof JI ? (mI = JI.end || II.length, EI = JI.start || 0) : (EI = 0, mI = JI > -1 ? JI : II.length), PI = 0, XI = 0, MI = null, eI = gI, uI = null, rI = II;
        try {
          kI = II.dataView || (II.dataView = new DataView(II.buffer, II.byteOffset, II.byteLength))
        } catch (ri) {
          if (rI = null, II instanceof Uint8Array) throw ri;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (II && "object" == typeof II ? II.constructor.name : typeof II))
        }
        if (this instanceof FI) {
          if (DI = this, this.structures) return wI = this.structures, NI(JI);
          (!wI || wI.length > 0) && (wI = [])
        } else DI = qI, (!wI || wI.length > 0) && (wI = []);
        return NI(JI)
      }
      unpackMultiple(II, JI) {
        let iI, pI = 0;
        try {
          nI = !0;
          let rI = II.length,
            mI = this ? this.unpack(II, rI) : MJ.unpack(II, rI);
          if (!JI) {
            for (iI = [mI]; EI < rI;) pI = EI, iI.push(NI());
            return iI
          }
          if (!1 === JI(mI, pI, EI)) return;
          for (; EI < rI;)
            if (pI = EI, !1 === JI(NI(), pI, EI)) return
        } catch (ri) {
          throw ri.lastPosition = pI, ri.values = iI, ri
        } finally {
          nI = !1, EJ()
        }
      }
      _mergeStructures(II, JI) {
        yI && (II = yI.call(this, II)), II = II || [], Object.isFrozen(II) && (II = II.map((II => II.slice(0))));
        for (let iI = 0, pI = II.length; iI < pI; iI++) {
          let JI = II[iI];
          JI && (JI.isShared = !0, iI >= 32 && (JI.highByte = iI - 32 >> 5))
        }
        II.sharedLength = II.length;
        for (let iI in JI || [])
          if (iI >= 0) {
            let pI = II[iI],
              rI = JI[iI];
            rI && (pI && ((II.restoreStructures || (II.restoreStructures = []))[iI] = pI), II[iI] = rI)
          } return this.structures = II
      }
      decode(II, JI) {
        return this.unpack(II, JI)
      }
    }

    function NI(II) {
      try {
        if (!DI.trusted && !nI) {
          let II = wI.sharedLength || 0;
          II < wI.length && (wI.length = II)
        }
        let JI;
        if (DI.randomAccessStructure && rI[EI] < 64 && rI[EI] >= 32 && KI ? (JI = KI(rI, EI, mI, DI), rI = null, II && II.lazy || !JI || (JI = JI.toJSON()), EI = mI) : JI = VI(), uI && (EI = uI.postBundlePosition, uI = null), nI && (wI.restoreStructures = null), EI == mI) wI && wI.restoreStructures && AI(), wI = null, rI = null, xI && (xI = null);
        else {
          if (EI > mI) throw new Error("Unexpected end of MessagePack data");
          if (!nI) {
            let II;
            try {
              II = JSON.stringify(JI, ((II, JI) => "bigint" === typeof JI ? `${JI}n` : JI)).slice(0, 100)
            } catch (ri) {
              II = "(JSON view not available " + ri + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + II)
          }
        }
        return JI
      } catch (ri) {
        throw wI && wI.restoreStructures && AI(), EJ(), (ri instanceof RangeError || ri.message.startsWith("Unexpected end of buffer") || EI > mI) && (ri.incomplete = !0), ri
      }
    }

    function AI() {
      for (let II in wI.restoreStructures) wI[II] = wI.restoreStructures[II];
      wI.restoreStructures = null
    }

    function VI() {
      let II = rI[EI++];
      if (II < 160) {
        if (II < 128) {
          if (II < 64) return II;
          {
            let JI = wI[63 & II] || DI.getStructures && jI()[63 & II];
            return JI ? (JI.read || (JI.read = WI(JI, 63 & II)), JI.read()) : II
          }
        }
        if (II < 144) {
          if (II -= 128, DI.mapsAsObjects) {
            let JI = {};
            for (let iI = 0; iI < II; iI++) {
              let II = zI();
              "__proto__" === II && (II = "__proto_"), JI[II] = VI()
            }
            return JI
          } {
            let JI = new Map;
            for (let iI = 0; iI < II; iI++) JI.set(VI(), VI());
            return JI
          }
        } {
          II -= 144;
          let JI = new Array(II);
          for (let iI = 0; iI < II; iI++) JI[iI] = VI();
          return DI.freezeData ? Object.freeze(JI) : JI
        }
      }
      if (II < 192) {
        let JI = II - 160;
        if (XI >= EI) return MI.slice(EI - LI, (EI += JI) - LI);
        if (0 == XI && mI < 140) {
          let II = JI < 16 ? RI(JI) : YI(JI);
          if (null != II) return II
        }
        return oI(JI)
      } {
        let JI;
        switch (II) {
          case 192:
            return null;
          case 193:
            return uI ? (JI = VI(), JI > 0 ? uI[1].slice(uI.position1, uI.position1 += JI) : uI[0].slice(uI.position0, uI.position0 -= JI)) : ZI;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (JI = rI[EI++], void 0 === JI) throw new Error("Unexpected end of buffer");
            return UI(JI);
          case 197:
            return JI = kI.getUint16(EI), EI += 2, UI(JI);
          case 198:
            return JI = kI.getUint32(EI), EI += 4, UI(JI);
          case 199:
            return lI(rI[EI++]);
          case 200:
            return JI = kI.getUint16(EI), EI += 2, lI(JI);
          case 201:
            return JI = kI.getUint32(EI), EI += 4, lI(JI);
          case 202:
            if (JI = kI.getFloat32(EI), DI.useFloat32 > 2) {
              let II = gJ[(127 & rI[EI]) << 1 | rI[EI + 1] >> 7];
              return EI += 4, (II * JI + (JI > 0 ? .5 : -.5) | 0) / II
            }
            return EI += 4, JI;
          case 203:
            return JI = kI.getFloat64(EI), EI += 8, JI;
          case 204:
            return rI[EI++];
          case 205:
            return JI = kI.getUint16(EI), EI += 2, JI;
          case 206:
            return JI = kI.getUint32(EI), EI += 4, JI;
          case 207:
            return "number" === DI.int64AsType ? (JI = 4294967296 * kI.getUint32(EI), JI += kI.getUint32(EI + 4)) : "string" === DI.int64AsType ? JI = kI.getBigUint64(EI).toString() : "auto" === DI.int64AsType ? (JI = kI.getBigUint64(EI), JI <= BigInt(2) << BigInt(52) && (JI = Number(JI))) : JI = kI.getBigUint64(EI), EI += 8, JI;
          case 208:
            return kI.getInt8(EI++);
          case 209:
            return JI = kI.getInt16(EI), EI += 2, JI;
          case 210:
            return JI = kI.getInt32(EI), EI += 4, JI;
          case 211:
            return "number" === DI.int64AsType ? (JI = 4294967296 * kI.getInt32(EI), JI += kI.getUint32(EI + 4)) : "string" === DI.int64AsType ? JI = kI.getBigInt64(EI).toString() : "auto" === DI.int64AsType ? (JI = kI.getBigInt64(EI), JI >= BigInt(-2) << BigInt(52) && JI <= BigInt(2) << BigInt(52) && (JI = Number(JI))) : JI = kI.getBigInt64(EI), EI += 8, JI;
          case 212:
            if (JI = rI[EI++], 114 == JI) return IJ(63 & rI[EI++]);
            {
              let II = HI[JI];
              if (II) return II.read ? (EI++, II.read(VI())) : II.noBuffer ? (EI++, II()) : II(rI.subarray(EI, ++EI));
              throw new Error("Unknown extension " + JI)
            }
          case 213:
            return JI = rI[EI], 114 == JI ? (EI++, IJ(63 & rI[EI++], rI[EI++])) : lI(2);
          case 214:
            return lI(4);
          case 215:
            return lI(8);
          case 216:
            return lI(16);
          case 217:
            return JI = rI[EI++], XI >= EI ? MI.slice(EI - LI, (EI += JI) - LI) : fI(JI);
          case 218:
            return JI = kI.getUint16(EI), XI >= (EI += 2) ? MI.slice(EI - LI, (EI += JI) - LI) : sI(JI);
          case 219:
            return JI = kI.getUint32(EI), XI >= (EI += 4) ? MI.slice(EI - LI, (EI += JI) - LI) : tI(JI);
          case 220:
            return JI = kI.getUint16(EI), EI += 2, dI(JI);
          case 221:
            return JI = kI.getUint32(EI), EI += 4, dI(JI);
          case 222:
            return JI = kI.getUint16(EI), EI += 2, aI(JI);
          case 223:
            return JI = kI.getUint32(EI), EI += 4, aI(JI);
          default:
            if (II >= 224) return II - 256;
            if (void 0 === II) {
              let II = new Error("Unexpected end of MessagePack data");
              throw II.incomplete = !0, II
            }
            throw new Error("Unknown MessagePack token " + II)
        }
      }
    }
    const bI = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function WI(II, JI) {
      function iI() {
        if (iI.count++ > CI) {
          let iI = II.read = new Function("r", "return function(){return " + (DI.freezeData ? "Object.freeze" : "") + "({" + II.map((II => "__proto__" === II ? "__proto_:r()" : bI.test(II) ? II + ":r()" : "[" + JSON.stringify(II) + "]:r()")).join(",") + "})}")(VI);
          return 0 === II.highByte && (II.read = GI(JI, II.read)), iI()
        }
        let pI = {};
        for (let JI = 0, iI = II.length; JI < iI; JI++) {
          let iI = II[JI];
          "__proto__" === iI && (iI = "__proto_"), pI[iI] = VI()
        }
        return DI.freezeData ? Object.freeze(pI) : pI
      }
      return iI.count = 0, 0 === II.highByte ? GI(JI, iI) : iI
    }
    const GI = (II, JI) => function() {
      let iI = rI[EI++];
      if (0 === iI) return JI();
      let pI = II < 32 ? -(II + (iI << 5)) : II + (iI << 5),
        mI = wI[pI] || jI()[pI];
      if (!mI) throw new Error("Record id is not defined for " + pI);
      return mI.read || (mI.read = WI(mI, II)), mI.read()
    };

    function jI() {
      let II = mJ((() => (rI = null, DI.getStructures())));
      return wI = DI._mergeStructures(II, wI)
    }
    var oI = TI,
      fI = TI,
      sI = TI,
      tI = TI;
    let SI = !1;

    function TI(II) {
      let JI;
      if (II < 16 && (JI = RI(II))) return JI;
      if (II > 64 && pI) return pI.decode(rI.subarray(EI, EI += II));
      const iI = EI + II,
        mI = [];
      for (JI = ""; EI < iI;) {
        const II = rI[EI++];
        if (0 === (128 & II)) mI.push(II);
        else if (192 === (224 & II)) {
          const JI = 63 & rI[EI++];
          mI.push((31 & II) << 6 | JI)
        } else if (224 === (240 & II)) {
          const JI = 63 & rI[EI++],
            iI = 63 & rI[EI++];
          mI.push((31 & II) << 12 | JI << 6 | iI)
        } else if (240 === (248 & II)) {
          let JI = (7 & II) << 18 | (63 & rI[EI++]) << 12 | (63 & rI[EI++]) << 6 | 63 & rI[EI++];
          JI > 65535 && (JI -= 65536, mI.push(JI >>> 10 & 1023 | 55296), JI = 56320 | 1023 & JI), mI.push(JI)
        } else mI.push(II);
        mI.length >= 4096 && (JI += OI.apply(String, mI), mI.length = 0)
      }
      return mI.length > 0 && (JI += OI.apply(String, mI)), JI
    }

    function dI(II) {
      let JI = new Array(II);
      for (let iI = 0; iI < II; iI++) JI[iI] = VI();
      return DI.freezeData ? Object.freeze(JI) : JI
    }

    function aI(II) {
      if (DI.mapsAsObjects) {
        let JI = {};
        for (let iI = 0; iI < II; iI++) {
          let II = zI();
          "__proto__" === II && (II = "__proto_"), JI[II] = VI()
        }
        return JI
      } {
        let JI = new Map;
        for (let iI = 0; iI < II; iI++) JI.set(VI(), VI());
        return JI
      }
    }
    var OI = String.fromCharCode;

    function YI(II) {
      let JI = EI,
        iI = new Array(II);
      for (let pI = 0; pI < II; pI++) {
        const II = rI[EI++];
        if ((128 & II) > 0) return void(EI = JI);
        iI[pI] = II
      }
      return OI.apply(String, iI)
    }

    function RI(II) {
      if (II < 4) {
        if (II < 2) {
          if (0 === II) return "";
          {
            let II = rI[EI++];
            return (128 & II) > 1 ? void(EI -= 1) : OI(II)
          }
        } {
          let JI = rI[EI++],
            iI = rI[EI++];
          if ((128 & JI) > 0 || (128 & iI) > 0) return void(EI -= 2);
          if (II < 3) return OI(JI, iI);
          let pI = rI[EI++];
          return (128 & pI) > 0 ? void(EI -= 3) : OI(JI, iI, pI)
        }
      } {
        let JI = rI[EI++],
          iI = rI[EI++],
          pI = rI[EI++],
          mI = rI[EI++];
        if ((128 & JI) > 0 || (128 & iI) > 0 || (128 & pI) > 0 || (128 & mI) > 0) return void(EI -= 4);
        if (II < 6) {
          if (4 === II) return OI(JI, iI, pI, mI);
          {
            let II = rI[EI++];
            return (128 & II) > 0 ? void(EI -= 5) : OI(JI, iI, pI, mI, II)
          }
        }
        if (II < 8) {
          let gI = rI[EI++],
            wI = rI[EI++];
          if ((128 & gI) > 0 || (128 & wI) > 0) return void(EI -= 6);
          if (II < 7) return OI(JI, iI, pI, mI, gI, wI);
          let MI = rI[EI++];
          return (128 & MI) > 0 ? void(EI -= 7) : OI(JI, iI, pI, mI, gI, wI, MI)
        } {
          let gI = rI[EI++],
            wI = rI[EI++],
            MI = rI[EI++],
            uI = rI[EI++];
          if ((128 & gI) > 0 || (128 & wI) > 0 || (128 & MI) > 0 || (128 & uI) > 0) return void(EI -= 8);
          if (II < 10) {
            if (8 === II) return OI(JI, iI, pI, mI, gI, wI, MI, uI);
            {
              let II = rI[EI++];
              return (128 & II) > 0 ? void(EI -= 9) : OI(JI, iI, pI, mI, gI, wI, MI, uI, II)
            }
          }
          if (II < 12) {
            let xI = rI[EI++],
              kI = rI[EI++];
            if ((128 & xI) > 0 || (128 & kI) > 0) return void(EI -= 10);
            if (II < 11) return OI(JI, iI, pI, mI, gI, wI, MI, uI, xI, kI);
            let eI = rI[EI++];
            return (128 & eI) > 0 ? void(EI -= 11) : OI(JI, iI, pI, mI, gI, wI, MI, uI, xI, kI, eI)
          } {
            let xI = rI[EI++],
              kI = rI[EI++],
              eI = rI[EI++],
              PI = rI[EI++];
            if ((128 & xI) > 0 || (128 & kI) > 0 || (128 & eI) > 0 || (128 & PI) > 0) return void(EI -= 12);
            if (II < 14) {
              if (12 === II) return OI(JI, iI, pI, mI, gI, wI, MI, uI, xI, kI, eI, PI);
              {
                let II = rI[EI++];
                return (128 & II) > 0 ? void(EI -= 13) : OI(JI, iI, pI, mI, gI, wI, MI, uI, xI, kI, eI, PI, II)
              }
            } {
              let DI = rI[EI++],
                LI = rI[EI++];
              if ((128 & DI) > 0 || (128 & LI) > 0) return void(EI -= 14);
              if (II < 15) return OI(JI, iI, pI, mI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI);
              let XI = rI[EI++];
              return (128 & XI) > 0 ? void(EI -= 15) : OI(JI, iI, pI, mI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI, XI)
            }
          }
        }
      }
    }

    function QI() {
      let II, JI = rI[EI++];
      if (JI < 192) II = JI - 160;
      else switch (JI) {
        case 217:
          II = rI[EI++];
          break;
        case 218:
          II = kI.getUint16(EI), EI += 2;
          break;
        case 219:
          II = kI.getUint32(EI), EI += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return TI(II)
    }

    function UI(II) {
      return DI.copyBuffers ? Uint8Array.prototype.slice.call(rI, EI, EI += II) : rI.subarray(EI, EI += II)
    }

    function lI(II) {
      let JI = rI[EI++];
      if (HI[JI]) {
        let iI;
        return HI[JI](rI.subarray(EI, iI = EI += II), (II => {
          EI = II;
          try {
            return VI()
          } finally {
            EI = iI
          }
        }))
      }
      throw new Error("Unknown extension type " + JI)
    }
    var vI = new Array(4096);

    function zI() {
      let II = rI[EI++];
      if (!(II >= 160 && II < 192)) return EI--, BI(VI());
      if (II -= 160, XI >= EI) return MI.slice(EI - LI, (EI += II) - LI);
      if (!(0 == XI && mI < 180)) return oI(II);
      let JI, iI = 4095 & (II << 5 ^ (II > 1 ? kI.getUint16(EI) : II > 0 ? rI[EI] : 0)),
        pI = vI[iI],
        gI = EI,
        wI = EI + II - 3,
        uI = 0;
      if (pI && pI.bytes == II) {
        for (; gI < wI;) {
          if (JI = kI.getUint32(gI), JI != pI[uI++]) {
            gI = 1879048192;
            break
          }
          gI += 4
        }
        for (wI += 3; gI < wI;)
          if (JI = rI[gI++], JI != pI[uI++]) {
            gI = 1879048192;
            break
          } if (gI === wI) return EI = gI, pI.string;
        wI -= 3, gI = EI
      }
      for (pI = [], vI[iI] = pI, pI.bytes = II; gI < wI;) JI = kI.getUint32(gI), pI.push(JI), gI += 4;
      for (wI += 3; gI < wI;) JI = rI[gI++], pI.push(JI);
      let xI = II < 16 ? RI(II) : YI(II);
      return pI.string = null != xI ? xI : oI(II)
    }

    function BI(II) {
      if ("string" === typeof II) return II;
      if ("number" === typeof II || "boolean" === typeof II || "bigint" === typeof II) return II.toString();
      if (null == II) return II + "";
      if (DI.allowArraysInMapKeys && Array.isArray(II) && II.flat().every((II => ["string", "number", "boolean", "bigint"].includes(typeof II)))) return II.flat().toString();
      throw new Error("Invalid property type for record: " + typeof II)
    }
    const IJ = (II, JI) => {
      let iI = VI().map(BI),
        pI = II;
      void 0 !== JI && (II = II < 32 ? -((JI << 5) + II) : (JI << 5) + II, iI.highByte = JI);
      let rI = wI[II];
      return rI && (rI.isShared || nI) && ((wI.restoreStructures || (wI.restoreStructures = []))[II] = rI), wI[II] = iI, iI.read = WI(iI, pI), iI.read()
    };
    HI[0] = () => {}, HI[0].noBuffer = !0, HI[66] = II => {
      let JI = II.length,
        iI = BigInt(128 & II[0] ? II[0] - 256 : II[0]);
      for (let pI = 1; pI < JI; pI++) iI <<= BigInt(8), iI += BigInt(II[pI]);
      return iI
    };
    let JJ = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    HI[101] = () => {
      let II = VI();
      return (JJ[II[0]] || Error)(II[1], {
        cause: II[2]
      })
    }, HI[105] = II => {
      if (!1 === DI.structuredClone) throw new Error("Structured clone extension is disabled");
      let JI = kI.getUint32(EI - 4);
      xI || (xI = new Map);
      let iI, pI = rI[EI];
      iI = pI >= 144 && pI < 160 || 220 == pI || 221 == pI ? [] : {};
      let mI = {
        target: iI
      };
      xI.set(JI, mI);
      let gI = VI();
      return mI.used ? Object.assign(iI, gI) : (mI.target = gI, gI)
    }, HI[112] = II => {
      if (!1 === DI.structuredClone) throw new Error("Structured clone extension is disabled");
      let JI = kI.getUint32(EI - 4),
        iI = xI.get(JI);
      return iI.used = !0, iI.target
    }, HI[115] = () => new Set(VI());
    const iJ = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((II => II + "Array"));
    let pJ = "object" === typeof globalThis ? globalThis : window;
    HI[116] = II => {
      let JI = II[0],
        iI = iJ[JI];
      if (!iI) {
        if (16 === JI) {
          let JI = new ArrayBuffer(II.length - 1);
          return new Uint8Array(JI).set(II.subarray(1)), JI
        }
        throw new Error("Could not find typed array for code " + JI)
      }
      return new pJ[iI](Uint8Array.prototype.slice.call(II, 1).buffer)
    }, HI[120] = () => {
      let II = VI();
      return new RegExp(II[0], II[1])
    };
    const rJ = [];

    function mJ(II) {
      cI && cI();
      let JI = mI,
        iI = EI,
        pI = PI,
        gI = LI,
        HI = XI,
        qI = MI,
        hI = eI,
        ZI = xI,
        KI = uI,
        yI = new Uint8Array(rI.slice(0, mI)),
        CI = wI,
        FI = wI.slice(0, wI.length),
        NI = DI,
        AI = nI,
        VI = II();
      return mI = JI, EI = iI, PI = pI, LI = gI, XI = HI, MI = qI, eI = hI, xI = ZI, uI = KI, rI = yI, nI = AI, (wI = CI).splice(0, wI.length, ...FI), DI = NI, kI = new DataView(rI.buffer, rI.byteOffset, rI.byteLength), VI
    }

    function EJ() {
      rI = null, xI = null, wI = null
    }
    HI[98] = II => {
      let JI = (II[0] << 24) + (II[1] << 16) + (II[2] << 8) + II[3],
        iI = EI;
      return EI += JI - II.length, uI = rJ, (uI = [QI(), QI()]).position0 = 0, uI.position1 = 0, uI.postBundlePosition = EI, EI = iI, VI()
    }, HI[255] = II => 4 == II.length ? new Date(1e3 * (16777216 * II[0] + (II[1] << 16) + (II[2] << 8) + II[3])) : 8 == II.length ? new Date(((II[0] << 22) + (II[1] << 14) + (II[2] << 6) + (II[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & II[3]) + 16777216 * II[4] + (II[5] << 16) + (II[6] << 8) + II[7])) : 12 == II.length ? new Date(((II[0] << 24) + (II[1] << 16) + (II[2] << 8) + II[3]) / 1e6 + 1e3 * ((128 & II[4] ? -281474976710656 : 0) + 1099511627776 * II[6] + 4294967296 * II[7] + 16777216 * II[8] + (II[9] << 16) + (II[10] << 8) + II[11])) : new Date("invalid");
    const gJ = new Array(147);
    for (let mi = 0; mi < 256; mi++) gJ[mi] = +("1e" + Math.floor(45.15 - .30103 * mi));
    const wJ = FI;
    var MJ = new FI({
      useRecords: !1
    });
    const uJ = MJ.unpack,
      xJ = MJ.unpackMultiple,
      kJ = MJ.unpack,
      eJ = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let PJ, DJ, LJ, XJ = new Float32Array(1),
      HJ = new Uint8Array(XJ.buffer, 0, 4);

    function qJ(II) {
      XJ[0] = II;
      let JI = gJ[(127 & HJ[3]) << 1 | HJ[2] >> 7];
      return (JI * II + (II > 0 ? .5 : -.5) | 0) / JI
    }
    try {
      PJ = new TextEncoder
    } catch (ri) {}
    const hJ = "undefined" !== typeof Buffer,
      ZJ = hJ ? function(II) {
        return Buffer.allocUnsafeSlow(II)
      } : Uint8Array,
      KJ = hJ ? Buffer : Uint8Array,
      yJ = hJ ? 4294967296 : 2144337920;
    let cJ, nJ, CJ, FJ, NJ, AJ = 0,
      VJ = null;
    const bJ = /[\u0080-\uFFFF]/,
      WJ = Symbol("record-id");
    class GJ extends FI {
      constructor(II) {
        let JI, iI, pI, rI;
        super(II), this.offset = 0;
        let mI = KJ.prototype.utf8Write ? function(II, JI) {
            return cJ.utf8Write(II, JI, cJ.byteLength - JI)
          } : !(!PJ || !PJ.encodeInto) && function(II, JI) {
            return PJ.encodeInto(II, cJ.subarray(JI)).written
          },
          EI = this;
        II || (II = {});
        let gI = II && II.sequential,
          wI = II.structures || II.saveStructures,
          MI = II.maxSharedStructures;
        if (null == MI && (MI = wI ? 32 : 0), MI > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        II.structuredClone && void 0 == II.moreTypes && (this.moreTypes = !0);
        let uI = II.maxOwnStructures;
        null == uI && (uI = wI ? 32 : 64), this.structures || 0 == II.useRecords || (this.structures = []);
        let xI = MI > 32 || uI + MI > 64,
          kI = MI + 64,
          eI = MI + uI + 64;
        if (eI > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let PI = [],
          DI = 0,
          LI = 0;
        this.pack = this.encode = function(II, mI) {
          if (cJ || (cJ = new ZJ(8192), CJ = cJ.dataView || (cJ.dataView = new DataView(cJ.buffer, 0, 8192)), AJ = 0), FJ = cJ.length - 10, FJ - AJ < 2048 ? (cJ = new ZJ(cJ.length), CJ = cJ.dataView || (cJ.dataView = new DataView(cJ.buffer, 0, cJ.length)), FJ = cJ.length - 10, AJ = 0) : AJ = AJ + 7 & 2147483640, JI = AJ, mI & zJ && (AJ += 255 & mI), rI = EI.structuredClone ? new Map : null, EI.bundleStrings && "string" !== typeof II ? (VJ = [], VJ.size = 1 / 0) : VJ = null, pI = EI.structures, pI) {
            pI.uninitialized && (pI = EI._mergeStructures(EI.getStructures()));
            let II = pI.sharedLength || 0;
            if (II > MI) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + pI.sharedLength);
            if (!pI.transitions) {
              pI.transitions = Object.create(null);
              for (let JI = 0; JI < II; JI++) {
                let II = pI[JI];
                if (!II) continue;
                let iI, rI = pI.transitions;
                for (let JI = 0, pI = II.length; JI < pI; JI++) {
                  let pI = II[JI];
                  iI = rI[pI], iI || (iI = rI[pI] = Object.create(null)), rI = iI
                }
                rI[WJ] = JI + 64
              }
              this.lastNamedStructuresLength = II
            }
            gI || (pI.nextId = II + 64)
          }
          let wI;
          iI && (iI = !1);
          try {
            EI.randomAccessStructure && II && II.constructor && II.constructor === Object ? FI(II) : qI(II);
            let iI = VJ;
            if (VJ && sJ(JI, qI, 0), rI && rI.idsToInsert) {
              let II = rI.idsToInsert.sort(((II, JI) => II.offset > JI.offset ? 1 : -1)),
                pI = II.length,
                mI = -1;
              for (; iI && pI > 0;) {
                let rI = II[--pI].offset + JI;
                rI < iI.stringsPosition + JI && -1 === mI && (mI = 0), rI > iI.position + JI ? mI >= 0 && (mI += 6) : (mI >= 0 && (CJ.setUint32(iI.position + JI, CJ.getUint32(iI.position + JI) + mI), mI = -1), iI = iI.previous, pI++)
              }
              mI >= 0 && iI && CJ.setUint32(iI.position + JI, CJ.getUint32(iI.position + JI) + mI), AJ += 6 * II.length, AJ > FJ && cI(AJ), EI.offset = AJ;
              let gI = function(II, JI) {
                let iI, pI = 6 * JI.length,
                  rI = II.length - pI;
                for (; iI = JI.pop();) {
                  let JI = iI.offset,
                    mI = iI.id;
                  II.copyWithin(JI + pI, JI, rI), pI -= 6;
                  let EI = JI + pI;
                  II[EI++] = 214, II[EI++] = 105, II[EI++] = mI >> 24, II[EI++] = mI >> 16 & 255, II[EI++] = mI >> 8 & 255, II[EI++] = 255 & mI, rI = JI
                }
                return II
              }(cJ.subarray(JI, AJ), II);
              return rI = null, gI
            }
            return EI.offset = AJ, mI & lJ ? (cJ.start = JI, cJ.end = AJ, cJ) : cJ.subarray(JI, AJ)
          } catch (ri) {
            throw wI = ri, ri
          } finally {
            if (pI && (XI(), iI && EI.saveStructures)) {
              let iI = pI.sharedLength || 0,
                rI = cJ.subarray(JI, AJ),
                gI = SJ(pI, EI);
              if (!wI) return !1 === EI.saveStructures(gI, gI.isCompatible) ? EI.pack(II, mI) : (EI.lastNamedStructuresLength = iI, cJ.length > 1073741824 && (cJ = null), rI)
            }
            cJ.length > 1073741824 && (cJ = null), mI & vJ && (AJ = JI)
          }
        };
        const XI = () => {
            LI < 10 && LI++;
            let II = pI.sharedLength || 0;
            if (pI.length > II && !gI && (pI.length = II), DI > 1e4) pI.transitions = null, LI = 0, DI = 0, PI.length > 0 && (PI = []);
            else if (PI.length > 0 && !gI) {
              for (let II = 0, JI = PI.length; II < JI; II++) PI[II][WJ] = 0;
              PI = []
            }
          },
          HI = II => {
            var JI = II.length;
            JI < 16 ? cJ[AJ++] = 144 | JI : JI < 65536 ? (cJ[AJ++] = 220, cJ[AJ++] = JI >> 8, cJ[AJ++] = 255 & JI) : (cJ[AJ++] = 221, CJ.setUint32(AJ, JI), AJ += 4);
            for (let iI = 0; iI < JI; iI++) qI(II[iI])
          },
          qI = II => {
            AJ > FJ && (cJ = cI(AJ));
            var iI, pI = typeof II;
            if ("string" === pI) {
              let pI, rI = II.length;
              if (VJ && rI >= 4 && rI < 4096) {
                if ((VJ.size += rI) > 21760) {
                  let II, iI, pI = (VJ[0] ? 3 * VJ[0].length + VJ[1].length : 0) + 10;
                  AJ + pI > FJ && (cJ = cI(AJ + pI)), VJ.position ? (iI = VJ, cJ[AJ] = 200, AJ += 3, cJ[AJ++] = 98, II = AJ - JI, AJ += 4, sJ(JI, qI, 0), CJ.setUint16(II + JI - 3, AJ - JI - II)) : (cJ[AJ++] = 214, cJ[AJ++] = 98, II = AJ - JI, AJ += 4), VJ = ["", ""], VJ.previous = iI, VJ.size = 0, VJ.position = II
                }
                let iI = bJ.test(II);
                return VJ[iI ? 0 : 1] += II, cJ[AJ++] = 193, void qI(iI ? -rI : rI)
              }
              pI = rI < 32 ? 1 : rI < 256 ? 2 : rI < 65536 ? 3 : 5;
              let EI = 3 * rI;
              if (AJ + EI > FJ && (cJ = cI(AJ + EI)), rI < 64 || !mI) {
                let JI, mI, EI, gI = AJ + pI;
                for (JI = 0; JI < rI; JI++) mI = II.charCodeAt(JI), mI < 128 ? cJ[gI++] = mI : mI < 2048 ? (cJ[gI++] = mI >> 6 | 192, cJ[gI++] = 63 & mI | 128) : 55296 === (64512 & mI) && 56320 === (64512 & (EI = II.charCodeAt(JI + 1))) ? (mI = 65536 + ((1023 & mI) << 10) + (1023 & EI), JI++, cJ[gI++] = mI >> 18 | 240, cJ[gI++] = mI >> 12 & 63 | 128, cJ[gI++] = mI >> 6 & 63 | 128, cJ[gI++] = 63 & mI | 128) : (cJ[gI++] = mI >> 12 | 224, cJ[gI++] = mI >> 6 & 63 | 128, cJ[gI++] = 63 & mI | 128);
                iI = gI - AJ - pI
              } else iI = mI(II, AJ + pI);
              iI < 32 ? cJ[AJ++] = 160 | iI : iI < 256 ? (pI < 2 && cJ.copyWithin(AJ + 2, AJ + 1, AJ + 1 + iI), cJ[AJ++] = 217, cJ[AJ++] = iI) : iI < 65536 ? (pI < 3 && cJ.copyWithin(AJ + 3, AJ + 2, AJ + 2 + iI), cJ[AJ++] = 218, cJ[AJ++] = iI >> 8, cJ[AJ++] = 255 & iI) : (pI < 5 && cJ.copyWithin(AJ + 5, AJ + 3, AJ + 3 + iI), cJ[AJ++] = 219, CJ.setUint32(AJ, iI), AJ += 4), AJ += iI
            } else if ("number" === pI)
              if (II >>> 0 === II) II < 32 || II < 128 && !1 === this.useRecords || II < 64 && !this.randomAccessStructure ? cJ[AJ++] = II : II < 256 ? (cJ[AJ++] = 204, cJ[AJ++] = II) : II < 65536 ? (cJ[AJ++] = 205, cJ[AJ++] = II >> 8, cJ[AJ++] = 255 & II) : (cJ[AJ++] = 206, CJ.setUint32(AJ, II), AJ += 4);
              else if ((II | 0) === II) II >= -32 ? cJ[AJ++] = 256 + II : II >= -128 ? (cJ[AJ++] = 208, cJ[AJ++] = II + 256) : II >= -32768 ? (cJ[AJ++] = 209, CJ.setInt16(AJ, II), AJ += 2) : (cJ[AJ++] = 210, CJ.setInt32(AJ, II), AJ += 4);
            else {
              let JI;
              if ((JI = this.useFloat32) > 0 && II < 4294967296 && II >= -2147483648) {
                let iI;
                if (cJ[AJ++] = 202, CJ.setFloat32(AJ, II), JI < 4 || ((iI = II * gJ[(127 & cJ[AJ]) << 1 | cJ[AJ + 1] >> 7]) | 0) === iI) return void(AJ += 4);
                AJ--
              }
              cJ[AJ++] = 203, CJ.setFloat64(AJ, II), AJ += 8
            } else if ("object" === pI || "function" === pI)
              if (II) {
                if (rI) {
                  let iI = rI.get(II);
                  if (iI) {
                    if (!iI.id) {
                      let II = rI.idsToInsert || (rI.idsToInsert = []);
                      iI.id = II.push(iI)
                    }
                    return cJ[AJ++] = 214, cJ[AJ++] = 112, CJ.setUint32(AJ, iI.id), void(AJ += 4)
                  }
                  rI.set(II, {
                    offset: AJ - JI
                  })
                }
                let mI = II.constructor;
                if (mI === Object) yI(II);
                else if (mI === Array) HI(II);
                else if (mI === Map)
                  if (this.mapAsEmptyObject) cJ[AJ++] = 128;
                  else {
                    (iI = II.size) < 16 ? cJ[AJ++] = 128 | iI : iI < 65536 ? (cJ[AJ++] = 222, cJ[AJ++] = iI >> 8, cJ[AJ++] = 255 & iI) : (cJ[AJ++] = 223, CJ.setUint32(AJ, iI), AJ += 4);
                    for (let [JI, iI] of II) qI(JI), qI(iI)
                  }
                else {
                  for (let JI = 0, iI = DJ.length; JI < iI; JI++) {
                    if (II instanceof LJ[JI]) {
                      let iI = DJ[JI];
                      if (iI.write) {
                        iI.type && (cJ[AJ++] = 212, cJ[AJ++] = iI.type, cJ[AJ++] = 0);
                        let JI = iI.write.call(this, II);
                        return void(JI === II ? Array.isArray(II) ? HI(II) : yI(II) : qI(JI))
                      }
                      let pI, rI = cJ,
                        mI = CJ,
                        EI = AJ;
                      cJ = null;
                      try {
                        pI = iI.pack.call(this, II, (II => (cJ = rI, rI = null, AJ += II, AJ > FJ && cI(AJ), {
                          target: cJ,
                          targetView: CJ,
                          position: AJ - II
                        })), qI)
                      } finally {
                        rI && (cJ = rI, CJ = mI, AJ = EI, FJ = cJ.length - 10)
                      }
                      return void(pI && (pI.length + AJ > FJ && cI(pI.length + AJ), AJ = fJ(pI, cJ, AJ, iI.type)))
                    }
                  }
                  if (Array.isArray(II)) HI(II);
                  else {
                    if (II.toJSON) {
                      const JI = II.toJSON();
                      if (JI !== II) return qI(JI)
                    }
                    if ("function" === pI) return qI(this.writeFunction && this.writeFunction(II));
                    yI(II)
                  }
                }
              } else cJ[AJ++] = 192;
            else if ("boolean" === pI) cJ[AJ++] = II ? 195 : 194;
            else if ("bigint" === pI) {
              if (II < BigInt(1) << BigInt(63) && II >= -(BigInt(1) << BigInt(63))) cJ[AJ++] = 211, CJ.setBigInt64(AJ, II);
              else if (II < BigInt(1) << BigInt(64) && II > 0) cJ[AJ++] = 207, CJ.setBigUint64(AJ, II);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return qI(II.toString());
                  if (this.useBigIntExtension && II < BigInt(2) ** BigInt(1023) && II > -(BigInt(2) ** BigInt(1023))) {
                    cJ[AJ++] = 199, AJ++, cJ[AJ++] = 66;
                    let JI, iI = [];
                    do {
                      let pI = II & BigInt(255);
                      JI = (pI & BigInt(128)) === (II < BigInt(0) ? BigInt(128) : BigInt(0)), iI.push(pI), II >>= BigInt(8)
                    } while (II !== BigInt(0) && II !== BigInt(-1) || !JI);
                    cJ[AJ - 2] = iI.length;
                    for (let II = iI.length; II > 0;) cJ[AJ++] = Number(iI[--II]);
                    return
                  }
                  throw new RangeError(II + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                cJ[AJ++] = 203, CJ.setFloat64(AJ, Number(II))
              }
              AJ += 8
            } else {
              if ("undefined" !== pI) throw new Error("Unknown type: " + pI);
              this.encodeUndefinedAsNil ? cJ[AJ++] = 192 : (cJ[AJ++] = 212, cJ[AJ++] = 0, cJ[AJ++] = 0)
            }
          },
          hI = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? II => {
            let JI;
            if (this.skipValues) {
              JI = [];
              for (let iI in II) "function" === typeof II.hasOwnProperty && !II.hasOwnProperty(iI) || this.skipValues.includes(II[iI]) || JI.push(iI)
            } else JI = Object.keys(II);
            let iI, pI = JI.length;
            if (pI < 16 ? cJ[AJ++] = 128 | pI : pI < 65536 ? (cJ[AJ++] = 222, cJ[AJ++] = pI >> 8, cJ[AJ++] = 255 & pI) : (cJ[AJ++] = 223, CJ.setUint32(AJ, pI), AJ += 4), this.coercibleKeyAsNumber)
              for (let rI = 0; rI < pI; rI++) {
                iI = JI[rI];
                let pI = Number(iI);
                qI(isNaN(pI) ? iI : pI), qI(II[iI])
              } else
                for (let rI = 0; rI < pI; rI++) qI(iI = JI[rI]), qI(II[iI])
          } : II => {
            cJ[AJ++] = 222;
            let iI = AJ - JI;
            AJ += 2;
            let pI = 0;
            for (let JI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(JI)) && (qI(JI), qI(II[JI]), pI++);
            if (pI > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            cJ[iI++ + JI] = pI >> 8, cJ[iI + JI] = 255 & pI
          },
          ZI = !1 === this.useRecords ? hI : II.progressiveRecords && !xI ? II => {
            let iI, rI, mI = pI.transitions || (pI.transitions = Object.create(null)),
              EI = AJ++ - JI;
            for (let gI in II)
              if ("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(gI)) {
                if (iI = mI[gI], iI) mI = iI;
                else {
                  let wI = Object.keys(II),
                    MI = mI;
                  mI = pI.transitions;
                  let uI = 0;
                  for (let II = 0, JI = wI.length; II < JI; II++) {
                    let JI = wI[II];
                    iI = mI[JI], iI || (iI = mI[JI] = Object.create(null), uI++), mI = iI
                  }
                  EI + JI + 1 == AJ ? (AJ--, nI(mI, wI, uI)) : CI(mI, wI, EI, uI), rI = !0, mI = MI[gI]
                }
                qI(II[gI])
              } if (!rI) {
              let iI = mI[WJ];
              iI ? cJ[EI + JI] = iI : CI(mI, Object.keys(II), EI, 0)
            }
          } : II => {
            let JI, iI = pI.transitions || (pI.transitions = Object.create(null)),
              rI = 0;
            for (let pI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(pI)) && (JI = iI[pI], JI || (JI = iI[pI] = Object.create(null), rI++), iI = JI);
            let mI = iI[WJ];
            mI ? mI >= 96 && xI ? (cJ[AJ++] = 96 + (31 & (mI -= 96)), cJ[AJ++] = mI >> 5) : cJ[AJ++] = mI : nI(iI, iI.__keys__ || Object.keys(II), rI);
            for (let pI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(pI)) && qI(II[pI])
          },
          KI = "function" == typeof this.useRecords && this.useRecords,
          yI = KI ? II => {
            KI(II) ? ZI(II) : hI(II)
          } : ZI,
          cI = II => {
            let iI;
            if (II > 16777216) {
              if (II - JI > yJ) throw new Error("Packed buffer would be larger than maximum buffer size");
              iI = Math.min(yJ, 4096 * Math.round(Math.max((II - JI) * (II > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else iI = 1 + (Math.max(II - JI << 2, cJ.length - 1) >> 12) << 12;
            let pI = new ZJ(iI);
            return CJ = pI.dataView || (pI.dataView = new DataView(pI.buffer, 0, iI)), II = Math.min(II, cJ.length), cJ.copy ? cJ.copy(pI, 0, JI, II) : pI.set(cJ.slice(JI, II)), AJ -= JI, JI = 0, FJ = pI.length - 10, cJ = pI
          },
          nI = (II, JI, rI) => {
            let mI = pI.nextId;
            mI || (mI = 64), mI < kI && this.shouldShareStructure && !this.shouldShareStructure(JI) ? (mI = pI.nextOwnId, mI < eI || (mI = kI), pI.nextOwnId = mI + 1) : (mI >= eI && (mI = kI), pI.nextId = mI + 1);
            let EI = JI.highByte = mI >= 96 && xI ? mI - 96 >> 5 : -1;
            II[WJ] = mI, II.__keys__ = JI, pI[mI - 64] = JI, mI < kI ? (JI.isShared = !0, pI.sharedLength = mI - 63, iI = !0, EI >= 0 ? (cJ[AJ++] = 96 + (31 & mI), cJ[AJ++] = EI) : cJ[AJ++] = mI) : (EI >= 0 ? (cJ[AJ++] = 213, cJ[AJ++] = 114, cJ[AJ++] = 96 + (31 & mI), cJ[AJ++] = EI) : (cJ[AJ++] = 212, cJ[AJ++] = 114, cJ[AJ++] = mI), rI && (DI += LI * rI), PI.length >= uI && (PI.shift()[WJ] = 0), PI.push(II), qI(JI))
          },
          CI = (II, iI, pI, rI) => {
            let mI = cJ,
              EI = AJ,
              gI = FJ,
              wI = JI;
            cJ = nJ, AJ = 0, JI = 0, cJ || (nJ = cJ = new ZJ(8192)), FJ = cJ.length - 10, nI(II, iI, rI), nJ = cJ;
            let MI = AJ;
            if (cJ = mI, AJ = EI, FJ = gI, JI = wI, MI > 1) {
              let II = AJ + MI - 1;
              II > FJ && cI(II);
              let iI = pI + JI;
              cJ.copyWithin(iI + MI, iI + 1, AJ), cJ.set(nJ.slice(0, MI), iI), AJ = II
            } else cJ[pI + JI] = nJ[0]
          },
          FI = II => {
            let rI = NJ(II, cJ, JI, AJ, pI, cI, ((II, JI, pI) => {
              if (pI) return iI = !0;
              AJ = JI;
              let rI = cJ;
              return qI(II), XI(), rI !== cJ ? {
                position: AJ,
                targetView: CJ,
                target: cJ
              } : AJ
            }), this);
            if (0 === rI) return yI(II);
            AJ = rI
          }
      }
      useBuffer(II) {
        cJ = II, CJ = cJ.dataView || (cJ.dataView = new DataView(cJ.buffer, cJ.byteOffset, cJ.byteLength)), AJ = 0
      }
      set position(II) {
        AJ = II
      }
      get position() {
        return AJ
      }
      set buffer(II) {
        cJ = II
      }
      get buffer() {
        return cJ
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function jJ(II, JI, iI, pI) {
      let rI = II.byteLength;
      if (rI + 1 < 256) {
        var {
          target: mI,
          position: EI
        } = iI(4 + rI);
        mI[EI++] = 199, mI[EI++] = rI + 1
      } else if (rI + 1 < 65536) {
        var {
          target: mI,
          position: EI
        } = iI(5 + rI);
        mI[EI++] = 200, mI[EI++] = rI + 1 >> 8, mI[EI++] = rI + 1 & 255
      } else {
        var {
          target: mI,
          position: EI,
          targetView: gI
        } = iI(7 + rI);
        mI[EI++] = 201, gI.setUint32(EI, rI + 1), EI += 4
      }
      mI[EI++] = 116, mI[EI++] = JI, II.buffer || (II = new Uint8Array(II)), mI.set(new Uint8Array(II.buffer, II.byteOffset, II.byteLength), EI)
    }

    function oJ(II, JI) {
      let iI = II.byteLength;
      var pI, rI;
      if (iI < 256) {
        var {
          target: pI,
          position: rI
        } = JI(iI + 2);
        pI[rI++] = 196, pI[rI++] = iI
      } else if (iI < 65536) {
        var {
          target: pI,
          position: rI
        } = JI(iI + 3);
        pI[rI++] = 197, pI[rI++] = iI >> 8, pI[rI++] = 255 & iI
      } else {
        var {
          target: pI,
          position: rI,
          targetView: mI
        } = JI(iI + 5);
        pI[rI++] = 198, mI.setUint32(rI, iI), rI += 4
      }
      pI.set(II, rI)
    }

    function fJ(II, JI, iI, pI) {
      let rI = II.length;
      switch (rI) {
        case 1:
          JI[iI++] = 212;
          break;
        case 2:
          JI[iI++] = 213;
          break;
        case 4:
          JI[iI++] = 214;
          break;
        case 8:
          JI[iI++] = 215;
          break;
        case 16:
          JI[iI++] = 216;
          break;
        default:
          rI < 256 ? (JI[iI++] = 199, JI[iI++] = rI) : rI < 65536 ? (JI[iI++] = 200, JI[iI++] = rI >> 8, JI[iI++] = 255 & rI) : (JI[iI++] = 201, JI[iI++] = rI >> 24, JI[iI++] = rI >> 16 & 255, JI[iI++] = rI >> 8 & 255, JI[iI++] = 255 & rI)
      }
      return JI[iI++] = pI, JI.set(II, iI), iI += rI
    }

    function sJ(II, JI, iI) {
      if (VJ.length > 0) {
        CJ.setUint32(VJ.position + II, AJ + iI - VJ.position - II), VJ.stringsPosition = AJ - II;
        let pI = VJ;
        VJ = null, JI(pI[0]), JI(pI[1])
      }
    }

    function tJ(II) {
      if (II.Class) {
        if (!II.pack && !II.write) throw new Error("Extension has no pack or write function");
        if (II.pack && !II.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        LJ.unshift(II.Class), DJ.unshift(II)
      }! function(II) {
        II.unpack ? HI[II.type] = II.unpack : HI[II.type] = II
      }(II)
    }

    function SJ(II, JI) {
      return II.isCompatible = II => {
        let iI = !II || (JI.lastNamedStructuresLength || 0) === II.length;
        return iI || JI._mergeStructures(II), iI
      }, II
    }
    LJ = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, hI], DJ = [{
      pack(II, JI, iI) {
        let pI = II.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === II.getMilliseconds()) && pI >= 0 && pI < 4294967296) {
          let {
            target: II,
            targetView: iI,
            position: rI
          } = JI(6);
          II[rI++] = 214, II[rI++] = 255, iI.setUint32(rI, pI)
        } else if (pI > 0 && pI < 4294967296) {
          let {
            target: iI,
            targetView: rI,
            position: mI
          } = JI(10);
          iI[mI++] = 215, iI[mI++] = 255, rI.setUint32(mI, 4e6 * II.getMilliseconds() + (pI / 1e3 / 4294967296 | 0)), rI.setUint32(mI + 4, pI)
        } else if (isNaN(pI)) {
          if (this.onInvalidDate) return JI(0), iI(this.onInvalidDate());
          let {
            target: II,
            targetView: pI,
            position: rI
          } = JI(3);
          II[rI++] = 212, II[rI++] = 255, II[rI++] = 255
        } else {
          let {
            target: iI,
            targetView: rI,
            position: mI
          } = JI(15);
          iI[mI++] = 199, iI[mI++] = 12, iI[mI++] = 255, rI.setUint32(mI, 1e6 * II.getMilliseconds()), rI.setBigInt64(mI + 4, BigInt(Math.floor(pI)))
        }
      }
    }, {
      pack(II, JI, iI) {
        if (this.setAsEmptyObject) return JI(0), iI({});
        let pI = Array.from(II),
          {
            target: rI,
            position: mI
          } = JI(this.moreTypes ? 3 : 0);
        this.moreTypes && (rI[mI++] = 212, rI[mI++] = 115, rI[mI++] = 0), iI(pI)
      }
    }, {
      pack(II, JI, iI) {
        let {
          target: pI,
          position: rI
        } = JI(this.moreTypes ? 3 : 0);
        this.moreTypes && (pI[rI++] = 212, pI[rI++] = 101, pI[rI++] = 0), iI([II.name, II.message, II.cause])
      }
    }, {
      pack(II, JI, iI) {
        let {
          target: pI,
          position: rI
        } = JI(this.moreTypes ? 3 : 0);
        this.moreTypes && (pI[rI++] = 212, pI[rI++] = 120, pI[rI++] = 0), iI([II.source, II.flags])
      }
    }, {
      pack(II, JI) {
        this.moreTypes ? jJ(II, 16, JI) : oJ(hJ ? Buffer.from(II) : new Uint8Array(II), JI)
      }
    }, {
      pack(II, JI) {
        let iI = II.constructor;
        iI !== KJ && this.moreTypes ? jJ(II, iJ.indexOf(iI.name), JI) : oJ(II, JI)
      }
    }, {
      pack(II, JI) {
        let {
          target: iI,
          position: pI
        } = JI(1);
        iI[pI] = 193
      }
    }];
    let TJ = new GJ({
      useRecords: !1
    });
    const dJ = TJ.pack,
      aJ = TJ.pack,
      OJ = GJ,
      {
        NEVER: YJ,
        ALWAYS: RJ,
        DECIMAL_ROUND: QJ,
        DECIMAL_FIT: UJ
      } = eJ,
      lJ = 512,
      vJ = 1024,
      zJ = 2048;
    const BJ = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!II || "object" !== typeof II) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const iI = new FI(JI);
        let pI;
        const rI = II => {
          let JI;
          pI && (II = Buffer.concat([pI, II]), pI = void 0);
          try {
            JI = iI.unpackMultiple(II)
          } catch (rI) {
            if (!rI.incomplete) throw rI;
            pI = II.slice(rI.lastPosition), JI = rI.values
          }
          return JI
        };
        return "function" === typeof II[Symbol.iterator] ? function*() {
          for (const JI of II) yield* rI(JI)
        }() : "function" === typeof II[Symbol.asyncIterator] ? async function*() {
          for await (const JI of II) yield* rI(JI)
        }(): void 0
      },
      Ii = function(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (II && "object" === typeof II) {
          if ("function" === typeof II[Symbol.iterator]) return function*(II, JI) {
            const iI = new GJ(JI);
            for (const pI of II) yield iI.pack(pI)
          }(II, JI);
          if ("function" === typeof II.then || "function" === typeof II[Symbol.asyncIterator]) return async function*(II, JI) {
            const iI = new GJ(JI);
            for await (const pI of II) yield iI.pack(pI)
          }(II, JI);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Ji = !1,
      ii = !0
  },
  12874: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      $changes: () => DI,
      $childType: () => LI,
      $decoder: () => uI,
      $deleteByIndex: () => eI,
      $encoder: () => MI,
      $filter: () => xI,
      $getByIndex: () => kI,
      $numFields: () => CI,
      $refId: () => gI,
      $track: () => wI,
      $values: () => ZI,
      ArraySchema: () => rp,
      Callbacks: () => mr,
      ChangeTree: () => bi,
      CollectionSchema: () => gp,
      Decoder: () => vp,
      Encoder: () => Rp,
      FieldBuilder: () => xp,
      MapSchema: () => Ep,
      Metadata: () => QJ,
      OPERATION: () => rI,
      Reflection: () => Jr,
      ReflectionField: () => Bp,
      ReflectionType: () => Ir,
      Root: () => Gp,
      Schema: () => bp,
      SetSchema: () => wp,
      StateCallbackStrategy: () => rr,
      StateView: () => tp,
      StreamSchema: () => Mp,
      TypeContext: () => SJ,
      createPool: () => gr,
      decode: () => qJ,
      decodeKeyValueOperation: () => zi,
      decodeSchemaOperation: () => vi,
      defineCustomTypes: () => yJ,
      defineTypes: () => Np,
      deprecated: () => Cp,
      dumpChanges: () => Vp,
      encode: () => JJ,
      encodeArray: () => Si,
      encodeIndexedEntry: () => si,
      encodeKeyValueOperation: () => ti,
      encodeMapEntry: () => fi,
      encodeSchemaOperation: () => oi,
      Hk: () => Hp,
      fullStateOnly: () => Kp,
      getDecoderStateCallbacks: () => ir,
      getEncodeDescriptor: () => Ii,
      getRawChangesCallback: () => pr,
      isBuilder: () => kp,
      patchOnly: () => Zp,
      registerType: () => KJ,
      schema: () => Ap,
      t: () => Lp,
      type: () => yp,
      unreliable: () => hp,
      view: () => qp
    });
    const pI = 255;
    var rI;

    function mI(II) {
      Object.defineProperty(II, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(II) {
      II[II.ADD = 128] = "ADD", II[II.REPLACE = 0] = "REPLACE", II[II.DELETE = 64] = "DELETE", II[II.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", II[II.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", II[II.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", II[II.CLEAR = 10] = "CLEAR", II[II.REVERSE = 15] = "REVERSE", II[II.MOVE = 32] = "MOVE", II[II.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", II[II.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(rI || (rI = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const EI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const II = "colyseus.symbolRegistry",
        JI = EI[II] || (EI[II] = Object.create(null));
      Symbol.for = function(II) {
        return JI[II] || (JI[II] = Symbol(II))
      }, Symbol.keyFor = function(II) {
        for (const iI in JI)
          if (JI[iI] === II) return iI
      }
    }
    const gI = Symbol.for("$refId"),
      wI = "~track",
      MI = "~encoder",
      uI = "~decoder",
      xI = "~filter",
      kI = "~getByIndex",
      eI = "~deleteByIndex",
      PI = "~resyncPrune",
      DI = Symbol.for("$changes"),
      LI = Symbol.for("$childType"),
      XI = Symbol.for("$proxyTarget"),
      HI = "~onEncodeEnd",
      qI = "~reset",
      hI = "~onDecodeEnd",
      ZI = Symbol.for("$values"),
      KI = "~builder",
      yI = "~descriptors",
      cI = "~__encodeDescriptor",
      nI = "~encoders",
      CI = "~__numFields",
      FI = "~__refTypeFieldIndexes",
      NI = "~__viewFieldIndexes",
      AI = "$__fieldIndexesByViewTag",
      VI = "~__unreliableFieldIndexes",
      bI = "~__patchOnlyFieldIndexes",
      WI = "~__fullSyncSkipIndexes",
      GI = "~__fullStateOnlyFieldIndexes",
      jI = "~__streamFieldIndexes",
      oI = "~__streamPriorities";
    let fI;
    try {
      fI = new TextEncoder
    } catch (wr) {}
    const sI = new ArrayBuffer(8),
      tI = new Int32Array(sI),
      SI = new Float32Array(sI),
      TI = new Float64Array(sI),
      dI = new BigInt64Array(sI),
      aI = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(II, JI) {
        for (var iI = 0, pI = 0, rI = 0, mI = II.length; rI < mI; rI++)(iI = II.charCodeAt(rI)) < 128 ? pI += 1 : iI < 2048 ? pI += 2 : iI < 55296 || iI >= 57344 ? pI += 3 : (rI++, pI += 4);
        return pI
      };

    function OI(II, JI, iI) {
      for (var pI = 0, rI = 0, mI = JI.length; rI < mI; rI++)(pI = JI.charCodeAt(rI)) < 128 ? II[iI.offset++] = pI : pI < 2048 ? (II[iI.offset] = 192 | pI >> 6, II[iI.offset + 1] = 128 | 63 & pI, iI.offset += 2) : pI < 55296 || pI >= 57344 ? (II[iI.offset] = 224 | pI >> 12, II[iI.offset + 1] = 128 | pI >> 6 & 63, II[iI.offset + 2] = 128 | 63 & pI, iI.offset += 3) : (rI++, pI = 65536 + ((1023 & pI) << 10 | 1023 & JI.charCodeAt(rI)), II[iI.offset] = 240 | pI >> 18, II[iI.offset + 1] = 128 | pI >> 12 & 63, II[iI.offset + 2] = 128 | pI >> 6 & 63, II[iI.offset + 3] = 128 | 63 & pI, iI.offset += 4)
    }

    function YI(II, JI, iI) {
      II[iI.offset++] = 255 & JI
    }

    function RI(II, JI, iI) {
      II[iI.offset++] = 255 & JI, II[iI.offset++] = JI >> 8 & 255
    }

    function QI(II, JI, iI) {
      II[iI.offset++] = 255 & JI, II[iI.offset++] = JI >> 8 & 255
    }

    function UI(II, JI, iI) {
      II[iI.offset++] = 255 & JI, II[iI.offset++] = JI >> 8 & 255, II[iI.offset++] = JI >> 16 & 255, II[iI.offset++] = JI >> 24 & 255
    }

    function lI(II, JI, iI) {
      const pI = JI >> 24,
        rI = JI >> 16,
        mI = JI >> 8,
        EI = JI;
      II[iI.offset++] = 255 & EI, II[iI.offset++] = 255 & mI, II[iI.offset++] = 255 & rI, II[iI.offset++] = 255 & pI
    }

    function vI(II, JI, iI) {
      const pI = Math.floor(JI / Math.pow(2, 32));
      lI(II, JI >>> 0, iI), lI(II, pI, iI)
    }

    function zI(II, JI, iI) {
      const pI = JI / Math.pow(2, 32) | 0;
      lI(II, JI >>> 0, iI), lI(II, pI, iI)
    }

    function BI(II, JI, iI) {
      SI[0] = JI, UI(II, tI[0], iI)
    }

    function IJ(II, JI, iI) {
      TI[0] = JI, UI(II, tI[0], iI), UI(II, tI[1], iI)
    }
    const JJ = {
        int8: YI,
        uint8: function(II, JI, iI) {
          II[iI.offset++] = 255 & JI
        },
        int16: RI,
        uint16: QI,
        int32: UI,
        uint32: lI,
        int64: vI,
        uint64: zI,
        bigint64: function(II, JI, iI) {
          dI[0] = BigInt.asIntN(64, JI), UI(II, tI[0], iI), UI(II, tI[1], iI)
        },
        biguint64: function(II, JI, iI) {
          dI[0] = BigInt.asIntN(64, JI), UI(II, tI[0], iI), UI(II, tI[1], iI)
        },
        float32: BI,
        float64: IJ,
        boolean: function(II, JI, iI) {
          II[iI.offset++] = JI ? 1 : 0
        },
        string: function(II, JI, iI) {
          JI || (JI = "");
          let pI = aI(JI, "utf8"),
            rI = 0;
          if (pI < 32) II[iI.offset++] = 160 | pI, rI = 1;
          else if (pI < 256) II[iI.offset++] = 217, II[iI.offset++] = pI, rI = 2;
          else if (pI < 65536) II[iI.offset++] = 218, QI(II, pI, iI), rI = 3;
          else {
            if (!(pI < 4294967296)) throw new Error("String too long");
            II[iI.offset++] = 219, lI(II, pI, iI), rI = 5
          }
          return OI(II, JI, iI), rI + pI
        },
        number: function II(JI, iI, pI) {
          return isNaN(iI) ? II(JI, 0, pI) : isFinite(iI) ? iI !== (0 | iI) ? Math.abs(iI) <= 34028235e31 && (SI[0] = iI, Math.abs(Math.abs(SI[0]) - Math.abs(iI)) < 1e-4) ? (JI[pI.offset++] = 202, BI(JI, iI, pI), 5) : (JI[pI.offset++] = 203, IJ(JI, iI, pI), 9) : iI >= 0 ? iI < 128 ? (JI[pI.offset++] = 255 & iI, 1) : iI < 256 ? (JI[pI.offset++] = 204, JI[pI.offset++] = 255 & iI, 2) : iI < 65536 ? (JI[pI.offset++] = 205, QI(JI, iI, pI), 3) : iI < 4294967296 ? (JI[pI.offset++] = 206, lI(JI, iI, pI), 5) : (JI[pI.offset++] = 207, zI(JI, iI, pI), 9) : iI >= -32 ? (JI[pI.offset++] = 224 | iI + 32, 1) : iI >= -128 ? (JI[pI.offset++] = 208, YI(JI, iI, pI), 2) : iI >= -32768 ? (JI[pI.offset++] = 209, RI(JI, iI, pI), 3) : iI >= -2147483648 ? (JI[pI.offset++] = 210, UI(JI, iI, pI), 5) : (JI[pI.offset++] = 211, vI(JI, iI, pI), 9) : II(JI, iI > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, pI)
        },
        utf8Write: OI,
        utf8Length: aI
      },
      iJ = new ArrayBuffer(8),
      pJ = new Int32Array(iJ),
      rJ = new Float32Array(iJ),
      mJ = new Float64Array(iJ),
      EJ = new BigUint64Array(iJ),
      gJ = new BigInt64Array(iJ);

    function wJ(II, JI, iI) {
      iI > II.length - JI.offset && (iI = II.length - JI.offset);
      for (var pI = "", rI = 0, mI = JI.offset, EI = JI.offset + iI; mI < EI; mI++) {
        var gI = II[mI];
        if (0 !== (128 & gI))
          if (192 !== (224 & gI))
            if (224 !== (240 & gI)) {
              if (240 !== (248 & gI)) {
                console.error("decode.utf8Read(): Invalid byte " + gI + " at offset " + mI + ". Skip to end of string: " + (JI.offset + iI));
                break
              }(rI = (7 & gI) << 18 | (63 & II[++mI]) << 12 | (63 & II[++mI]) << 6 | 63 & II[++mI]) >= 65536 ? (rI -= 65536, pI += String.fromCharCode(55296 + (rI >>> 10), 56320 + (1023 & rI))) : pI += String.fromCharCode(rI)
            } else pI += String.fromCharCode((15 & gI) << 12 | (63 & II[++mI]) << 6 | 63 & II[++mI]);
        else pI += String.fromCharCode((31 & gI) << 6 | 63 & II[++mI]);
        else pI += String.fromCharCode(gI)
      }
      return JI.offset += iI, pI
    }

    function MJ(II, JI) {
      return uJ(II, JI) << 24 >> 24
    }

    function uJ(II, JI) {
      return II[JI.offset++]
    }

    function xJ(II, JI) {
      return kJ(II, JI) << 16 >> 16
    }

    function kJ(II, JI) {
      return II[JI.offset++] | II[JI.offset++] << 8
    }

    function eJ(II, JI) {
      return II[JI.offset++] | II[JI.offset++] << 8 | II[JI.offset++] << 16 | II[JI.offset++] << 24
    }

    function PJ(II, JI) {
      return eJ(II, JI) >>> 0
    }

    function DJ(II, JI) {
      return pJ[0] = eJ(II, JI), rJ[0]
    }

    function LJ(II, JI) {
      return pJ[0] = eJ(II, JI), pJ[1] = eJ(II, JI), mJ[0]
    }

    function XJ(II, JI) {
      const iI = PJ(II, JI);
      return eJ(II, JI) * Math.pow(2, 32) + iI
    }

    function HJ(II, JI) {
      const iI = PJ(II, JI);
      return PJ(II, JI) * Math.pow(2, 32) + iI
    }
    const qJ = {
        utf8Read: wJ,
        int8: MJ,
        uint8: uJ,
        int16: xJ,
        uint16: kJ,
        int32: eJ,
        uint32: PJ,
        float32: DJ,
        float64: LJ,
        int64: XJ,
        uint64: HJ,
        bigint64: function(II, JI) {
          return pJ[0] = eJ(II, JI), pJ[1] = eJ(II, JI), gJ[0]
        },
        biguint64: function(II, JI) {
          return pJ[0] = eJ(II, JI), pJ[1] = eJ(II, JI), EJ[0]
        },
        boolean: function(II, JI) {
          return uJ(II, JI) > 0
        },
        string: function(II, JI) {
          const iI = II[JI.offset++];
          let pI;
          return iI < 192 ? pI = 31 & iI : 217 === iI ? pI = uJ(II, JI) : 218 === iI ? pI = kJ(II, JI) : 219 === iI && (pI = PJ(II, JI)), wJ(II, JI, pI)
        },
        number: function(II, JI) {
          const iI = II[JI.offset++];
          return iI < 128 ? iI : 202 === iI ? DJ(II, JI) : 203 === iI ? LJ(II, JI) : 204 === iI ? uJ(II, JI) : 205 === iI ? kJ(II, JI) : 206 === iI ? PJ(II, JI) : 207 === iI ? HJ(II, JI) : 208 === iI ? MJ(II, JI) : 209 === iI ? xJ(II, JI) : 210 === iI ? eJ(II, JI) : 211 === iI ? XJ(II, JI) : iI > 223 ? -1 * (255 - iI + 1) : void 0
        },
        stringCheck: function(II, JI) {
          const iI = II[JI.offset];
          return iI < 192 && iI > 160 || 217 === iI || 218 === iI || 219 === iI
        }
      },
      hJ = {},
      ZJ = new Map;

    function KJ(II, JI) {
      JI.constructor && (Object.prototype.hasOwnProperty.call(JI, "constructor") && null == JI.constructor[Symbol.metadata] && mI(JI.constructor), ZJ.set(JI.constructor, II), hJ[II] = JI), JI.encode && (JJ[II] = JI.encode), JI.decode && (qJ[II] = JI.decode)
    }

    function yJ(II) {
      for (const JI in II) KJ(JI, II[JI]);
      return II => yp(II)
    }
    const cJ = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function nJ() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function CJ(II) {
      return II._stream ??= nJ()
    }

    function FJ(II, JI, iI) {
      0 === JI.activeViews.size && CJ(II).broadcastPending.add(iI)
    }

    function NJ(II, JI, iI, pI) {
      const mI = II._stream;
      if (void 0 === mI) return !0;
      let EI = !1;
      return mI.broadcastPending.delete(pI) ? EI = !0 : mI.sentBroadcast.delete(pI) && mI.broadcastDeletes.add(pI), JI.forEachActiveView((II => {
        const JI = mI.pendingByView.get(II.id);
        if (JI?.has(pI)) return JI.delete(pI), void(EI = !0);
        const gI = mI.sentByView.get(II.id);
        if (gI?.has(pI)) {
          gI.delete(pI);
          let JI = II.changes.get(iI);
          void 0 === JI && (JI = new Map, II.changes.set(iI, JI)), JI.set(pI, rI.DELETE)
        }
      })), EI
    }

    function AJ(II, JI) {
      const iI = II._stream?.pendingByView;
      if (void 0 === iI) return !1;
      for (const [pI, rI] of iI)
        if (rI.size > 0 && void 0 !== JI.activeViews.get(pI)?.deref()) return !0;
      return !1
    }

    function VJ(II) {
      const JI = II._stream;
      return void 0 !== JI && (JI.broadcastPending.size > 0 || JI.broadcastDeletes.size > 0)
    }

    function bJ(II, JI, iI) {
      const pI = CJ(II);
      let rI = pI.pendingByView.get(JI);
      void 0 === rI && (rI = new Set, pI.pendingByView.set(JI, rI)), rI.add(iI)
    }

    function WJ(II, JI) {
      const iI = II._stream;
      void 0 !== iI && (iI.pendingByView.delete(JI), iI.sentByView.delete(JI), iI.priorityByView?.delete(JI))
    }
    const GJ = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function jJ(II) {
      if (null == II || "object" !== typeof II) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: JI,
        max: iI
      } = II;
      if ("number" !== typeof JI || "number" !== typeof iI || !(iI > JI) || !Number.isFinite(JI) || !Number.isFinite(iI)) throw new Error(`t.quantized(): require finite min < max (got min=${JI}, max=${iI}).`);
      const pI = II.bits ?? 16;
      if (8 !== pI && 16 !== pI && 32 !== pI) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${pI}).`);
      const rI = II.mode ?? "clamp";
      if ("clamp" !== rI && "wrap" !== rI) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(rI)}).`);
      const mI = "wrap" === rI,
        EI = Math.pow(2, pI);
      return {
        min: JI,
        max: iI,
        bits: pI,
        wrap: mI,
        wire: GJ[pI],
        range: iI - JI,
        span: mI ? EI : JI === -iI ? EI - 2 : EI - 1
      }
    }

    function oJ(II) {
      return null !== II && "object" === typeof II && void 0 !== II.quantized
    }

    function fJ(II, JI) {
      if (II.wrap) {
        if (!Number.isFinite(JI)) return 0;
        const iI = II.range;
        let pI = (JI - II.min) % iI;
        pI < 0 && (pI += iI);
        const rI = II.span;
        return Math.floor(pI / iI * rI + .5) % rI
      }
      if (JI !== JI) return 0;
      const iI = JI < II.min ? II.min : JI > II.max ? II.max : JI;
      return Math.floor((iI - II.min) / II.range * II.span + .5)
    }

    function sJ(II, JI) {
      return II.min + JI / II.span * II.range
    }

    function tJ(II) {
      const JI = JJ[II.wire];
      return (iI, pI, rI) => JI(iI, fJ(II, pI), rI)
    }
    class SJ {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(II) {
        const JI = Object.getPrototypeOf(II);
        if (JI !== bp) {
          let iI = SJ.inheritedTypes.get(JI);
          iI || (iI = new Set, SJ.inheritedTypes.set(JI, iI)), iI.add(II)
        }
      }
      static cache(II) {
        let JI = SJ.cachedContexts.get(II);
        return JI || (JI = new SJ(II), SJ.cachedContexts.set(II, JI)), JI
      }
      constructor(II) {
        II && this.discoverTypes(II)
      }
      has(II) {
        return this.schemas.has(II)
      }
      get(II) {
        return this.types[II]
      }
      add(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(II) && (this.types[JI] = II, null == II[Symbol.metadata] && QJ.initialize(II), this.schemas.set(II, JI), !0)
      }
      getTypeId(II) {
        return this.schemas.get(II)
      }
      discoverTypes(II) {
        if (!this.add(II)) return;
        SJ.inheritedTypes.get(II)?.forEach((II => {
          this.discoverTypes(II)
        }));
        let JI = II;
        for (;
          (JI = Object.getPrototypeOf(JI)) && JI !== bp && JI !== Function.prototype;) this.discoverTypes(JI);
        const iI = II[Symbol.metadata];
        (iI[NI] || iI[jI]) && (this.hasFilters = !0);
        for (const pI in iI) {
          const II = iI[pI].type;
          if ("string" !== typeof II && !oJ(II))
            if ("function" === typeof II) this.discoverTypes(II);
            else {
              const JI = Object.values(II)[0];
              if ("string" === typeof JI) continue;
              this.discoverTypes(JI)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function TJ(II) {
      const JI = aJ(II);
      return JI ? {
        complexTypeKlass: hJ[JI],
        childType: II[JI]
      } : {
        complexTypeKlass: !1,
        childType: II
      }
    }

    function dJ(II, JI) {
      const iI = OJ(II),
        pI = aJ(iI),
        rI = pI && aJ(iI[pI]);
      if (rI) throw new Error(`${JI?`${JI}: `:""}@colyseus/schema: nested collections are not supported ("${pI}" of "${rI}"). Collections can only hold primitive types or Schema classes, wrap the inner ${rI} in a Schema class.`);
      return iI
    }

    function aJ(II) {
      return "object" === typeof II && null !== II ? Object.keys(II).find((II => void 0 !== hJ[II])) : void 0
    }

    function OJ(II) {
      if ("object" !== typeof II || null === II) return II;
      if (Array.isArray(II)) return {
        array: OJ(II[0])
      };
      const JI = function(II) {
        const JI = Object.keys(II),
          iI = JI.filter((II => /\d+/.test(II)));
        if (iI.length > 0 && iI.length === JI.length / 2 && II[II[iI[0]]] == iI[0]) return "number";
        if (JI.length > 0 && JI.every((JI => II[JI] === JI))) return "string"
      }(II);
      if (JI) return JI;
      if (oJ(II)) return "string" === typeof II.quantized.wire ? II : {
        quantized: jJ(II.quantized)
      };
      if (void 0 !== II.type) return OJ(II.type);
      const iI = aJ(II);
      return iI && (II[iI] = OJ(II[iI])), II
    }
    const YJ = [FI, VI, bI, WI, GI, jI, nI];

    function RJ(II, JI, iI) {
      II[JI] || Object.defineProperty(II, JI, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), II[JI].push(iI)
    }
    const QJ = {
        addField(II, JI, iI, pI, rI) {
          if (JI >= 63) throw new Error(`Can't define field '${iI}'.\nSchema instances may only have up to 63 fields.`);
          II[JI] = Object.assign(II[JI] || {}, {
            type: pI,
            index: JI,
            name: iI
          }), Object.defineProperty(II, yI, {
            value: II[yI] || {},
            enumerable: !1,
            configurable: !0
          }), II[yI][iI] = rI || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(II, CI, {
            value: JI,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(II, iI, {
            value: JI,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof II[JI].type || oJ(II[JI].type) || (void 0 === II[FI] && Object.defineProperty(II, FI, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), II[FI].push(JI));
          const mI = II[JI].type;
          if (mI && "object" === typeof mI && void 0 !== mI.stream) {
            if (void 0 !== mI.array) throw new Error(cJ);
            II[JI].stream = !0, II[jI] || Object.defineProperty(II, jI, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), II[jI].includes(JI) || II[jI].push(JI);
            const rI = pI?.priority;
            "function" === typeof rI && QJ.setStreamPriority(II, iI, rI)
          }
        },
        setTag(II, JI, iI) {
          const pI = II[JI];
          if (II[pI].tag = iI, II[NI] || (Object.defineProperty(II, NI, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(II, AI, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), II[NI].push(pI), iI < 0) II[AI][iI] || (II[AI][iI] = []), II[AI][iI].push(pI);
          else
            for (let rI = iI; rI > 0; rI &= rI - 1) {
              const JI = rI & -rI;
              II[AI][JI] || (II[AI][JI] = []), II[AI][JI].push(pI)
            }
        },
        setUnreliable(II, JI) {
          const iI = II[JI];
          if ("string" !== typeof II[iI].type) throw new Error(`@unreliable cannot be applied to ref-type field "${JI}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          II[iI].unreliable = !0, II[VI] || Object.defineProperty(II, VI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[VI].push(iI)
        },
        setPatchOnly(II, JI) {
          const iI = II[JI];
          if (II[iI].fullStateOnly) throw new Error(`field "${JI}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          II[iI].patchOnly = !0, RJ(II, bI, iI), RJ(II, WI, iI)
        },
        setDeprecated(II, JI) {
          const iI = II[JI];
          II[iI].deprecated = !0, RJ(II, WI, iI), Object.defineProperty(II, iI, {
            value: II[iI],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(II, JI) {
          const iI = II[JI];
          if (II[iI].patchOnly) throw new Error(`field "${JI}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          II[iI].fullStateOnly = !0, RJ(II, GI, iI)
        },
        setStream(II, JI) {
          const iI = II[JI];
          II[iI].stream = !0, II[jI] || Object.defineProperty(II, jI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[jI].push(iI)
        },
        setStreamPriority(II, JI, iI) {
          const pI = II[JI];
          II[oI] || Object.defineProperty(II, oI, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[oI][pI] = iI
        },
        getStreamPriority: (II, JI) => II?.[oI]?.[JI],
        defineField(II, JI, iI, pI, rI) {
          const mI = dJ(rI, `${II.name}.${pI}`),
            {
              complexTypeKlass: EI,
              childType: gI
            } = TJ(mI);
          QJ.addField(JI, iI, pI, mI, np(pI, iI, gI, EI)), JI[yI][pI] && Object.defineProperty(II.prototype, pI, JI[yI][pI]), ("string" === typeof mI || oJ(mI)) && (JI[nI] || Object.defineProperty(JI, nI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), JI[nI][iI] = "string" === typeof mI ? JJ[mI] : tJ(mI.quantized))
        },
        setFields(II, JI) {
          const iI = II.prototype.constructor;
          SJ.register(iI);
          const pI = Object.getPrototypeOf(iI),
            rI = pI && pI[Symbol.metadata],
            mI = QJ.initialize(iI);
          iI[wI] || (iI[wI] = bp[wI]), iI[MI] || (iI[MI] = bp[MI]), iI[uI] || (iI[uI] = bp[uI]), iI.prototype.toJSON || (iI.prototype.toJSON = bp.prototype.toJSON);
          let EI = mI[CI] ?? (rI && rI[CI]) ?? -1;
          EI++, mI[nI] || Object.defineProperty(mI, nI, {
            value: rI?.[nI] ? [...rI[nI]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const gI in JI) {
            if (void 0 !== mI[gI]) throw new Error(`@colyseus/schema: Duplicate '${gI}' definition on '${iI.name||"(anonymous)"}'.`);
            QJ.defineField(iI, mI, EI, gI, JI[gI]), EI++
          }
          return II
        },
        isDeprecated: (II, JI) => !0 === II[JI].deprecated,
        initialize(II) {
          const JI = Object.getPrototypeOf(II),
            iI = JI[Symbol.metadata];
          let pI = II[Symbol.metadata] ?? Object.create(null);
          if (JI !== bp && pI === iI && (pI = Object.create(null), iI)) {
            Object.setPrototypeOf(pI, iI), Object.defineProperty(pI, CI, {
              value: iI[CI],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== iI[NI] && (Object.defineProperty(pI, NI, {
              value: [...iI[NI]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(pI, AI, {
              value: {
                ...iI[AI]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const II of YJ) {
              const JI = iI[II];
              void 0 !== JI && Object.defineProperty(pI, II, {
                value: [...JI],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(pI, yI, {
              value: {
                ...iI[yI]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(II, Symbol.metadata, {
            value: pI,
            writable: !1,
            configurable: !0
          }), pI
        },
        isValidInstance: II => II.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(II.constructor[Symbol.metadata], CI),
        getFields(II) {
          const JI = II[Symbol.metadata],
            iI = {};
          for (let pI = 0; pI <= JI[CI]; pI++) iI[JI[pI].name] = JI[pI].type;
          return iI
        },
        hasViewTagAtIndex: (II, JI) => II?.[NI]?.includes(JI),
        hasUnreliableAtIndex: (II, JI) => II?.[VI]?.includes(JI),
        hasPatchOnlyAtIndex: (II, JI) => II?.[bI]?.includes(JI),
        hasFullStateOnlyAtIndex: (II, JI) => II?.[GI]?.includes(JI),
        hasStreamAtIndex: (II, JI) => II?.[jI]?.includes(JI)
      },
      UJ = (II, JI, iI) => II(JI, iI);
    class lJ {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(II) {
        this.ops = new Uint8Array(Math.max(II + 1, 1))
      }
      record(II, JI) {
        const iI = this.ops[II];
        0 === iI ? this.ops[II] = JI : (iI === rI.DELETE || iI === rI.ADD && JI === rI.DELETE_AND_ADD) && (this.ops[II] = rI.DELETE_AND_ADD), II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      recordDelete(II, JI) {
        this.ops[II] = JI, II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      recordRaw(II, JI) {
        this.record(II, JI)
      }
      operationAt(II) {
        const JI = this.ops[II];
        return 0 === JI ? void 0 : JI
      }
      setOperationAt(II, JI) {
        this.ops[II] = JI
      }
      forEach(II) {
        this.forEachWithCtx(II, UJ)
      }
      forEachWithCtx(II, JI) {
        let iI = this.dirtyLow,
          pI = this.dirtyHigh;
        const rI = this.ops;
        for (; 0 !== iI;) {
          const pI = iI & -iI,
            mI = 31 - Math.clz32(pI);
          iI ^= pI, JI(II, mI, rI[mI])
        }
        for (; 0 !== pI;) {
          const iI = pI & -pI,
            mI = 31 - Math.clz32(iI) + 32;
          pI ^= iI, JI(II, mI, rI[mI])
        }
      }
      size() {
        return zJ(this.dirtyLow) + zJ(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class vJ {
      GV = new Map;
      pureOps = [];
      record(II, JI) {
        const iI = this.GV.get(II);
        void 0 === iI ? this.GV.set(II, JI) : (iI === rI.DELETE || iI === rI.ADD && JI === rI.DELETE_AND_ADD) && this.GV.set(II, rI.DELETE_AND_ADD)
      }
      recordDelete(II, JI) {
        this.GV.set(II, JI)
      }
      recordRaw(II, JI) {
        this.GV.set(II, JI)
      }
      recordPure(II) {
        this.pureOps.push([this.GV.size, II])
      }
      operationAt(II) {
        return this.GV.get(II)
      }
      setOperationAt(II, JI) {
        this.GV.has(II) && this.GV.set(II, JI)
      }
      forEach(II) {
        this.forEachWithCtx(II, UJ)
      }
      forEachWithCtx(II, JI) {
        const iI = this.pureOps;
        if (iI.length > 0) {
          let pI = 0,
            rI = 0;
          for (const [mI, EI] of this.GV) {
            for (; pI < iI.length && iI[pI][0] <= rI;) {
              const rI = iI[pI++][1];
              JI(II, -rI, rI)
            }
            JI(II, mI, EI), rI++
          }
          for (; pI < iI.length;) {
            const rI = iI[pI++][1];
            JI(II, -rI, rI)
          }
        } else
          for (const [pI, rI] of this.GV) JI(II, pI, rI)
      }
      size() {
        return this.GV.size + this.pureOps.length
      }
      has() {
        return this.GV.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.GV.clear(), this.pureOps.length = 0
      }
      shift(II) {
        const JI = new Map;
        for (const [iI, pI] of this.GV) JI.set(iI + II, pI);
        this.GV = JI
      }
    }

    function zJ(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }

    function BJ(II) {
      if (void 0 === II) return 0;
      let JI = 0;
      for (let iI = 0, pI = II.length; iI < pI; iI++) {
        const pI = II[iI];
        pI < 32 && (JI |= 1 << pI)
      }
      return JI
    }

    function Ii(II) {
      const JI = II.constructor;
      if (Object.prototype.hasOwnProperty.call(JI, cI)) return JI[cI];
      const iI = JI[Symbol.metadata],
        pI = QJ.isValidInstance(II),
        rI = (iI?.[NI]?.length ?? 0) > 0,
        mI = function(II) {
          const JI = [],
            iI = [],
            pI = [],
            rI = [],
            mI = II?.[CI];
          if (void 0 === mI) return {
            names: JI,
            types: iI,
            tags: pI,
            encoders: rI
          };
          const EI = II[nI];
          for (let gI = 0; gI <= mI; gI++) {
            const mI = II[gI];
            void 0 !== mI ? (JI[gI] = mI.name, iI[gI] = mI.type, pI[gI] = mI.tag, rI[gI] = EI?.[gI]) : (JI[gI] = void 0, iI[gI] = void 0, pI[gI] = void 0, rI[gI] = void 0)
          }
          return {
            names: JI,
            types: iI,
            tags: pI,
            encoders: rI
          }
        }(iI),
        EI = pI && !rI ? void 0 : JI[xI],
        gI = {
          encoder: JI[MI],
          filter: EI,
          metadata: iI,
          isSchema: pI,
          filterBitmask: pI ? BJ(iI?.[NI]) : 0,
          hasAnyFullStateOnly: (iI?.[GI]?.length ?? 0) > 0,
          hasAnyUnreliable: (iI?.[VI]?.length ?? 0) > 0,
          hasAnyStream: (iI?.[jI]?.length ?? 0) > 0,
          hasAnyView: rI,
          fullStateOnlyBitmask: BJ(iI?.[GI]),
          unreliableBitmask: BJ(iI?.[VI]),
          streamBitmask: BJ(iI?.[jI]),
          names: mI.names,
          types: mI.types,
          tags: mI.tags,
          encoders: mI.encoders
        };
      return Object.defineProperty(JI, cI, {
        value: gI,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), gI
    }

    function Ji(II, JI) {
      if (void 0 !== II.parentRef && JI(II.parentRef, II._parentIndex)) return !0;
      for (let iI = II.extraParents; void 0 !== iI; iI = iI.next)
        if (JI(iI.ref, iI.index)) return !0;
      return !1
    }
    const ii = (II, JI) => {
        II.isFieldUnreliable(JI) ? II.ensureUnreliableRecorder().record(JI, rI.ADD) : II.record(JI, rI.ADD)
      },
      ri = (II, JI) => II(JI);

    function mi(II, JI, iI) {
      const pI = II.refTarget;
      if (void 0 !== pI[LI]) {
        if (II.isPatchOnly) return;
        if (Array.isArray(pI.items)) {
          const II = pI.items;
          for (let pI = 0, rI = II.length; pI < rI; pI++) void 0 !== II[pI] && iI(JI, pI)
        } else if (void 0 !== pI.journal)
          for (const [II, rI] of pI.journal.keyByIndex) pI.$items.has(rI) && iI(JI, II);
        else if (void 0 !== pI.$items)
          for (const II of pI.$items.keys()) iI(JI, II)
      } else {
        const rI = II.metadata;
        if (!rI) return;
        const mI = rI[CI] ?? -1,
          EI = rI[WI],
          gI = II.encDescriptor.names;
        for (let II = 0; II <= mI; II++) {
          const rI = gI[II];
          if (void 0 === rI) continue;
          if (EI && EI.includes(II)) continue;
          const mI = pI[rI];
          void 0 !== mI && null !== mI && iI(JI, II)
        }
      }
    }

    function Ei(II, JI, iI, pI) {
      ! function(II, JI, iI) {
        if (!JI) return;
        const pI = JI[DI],
          rI = !pI._isSchema;
        let mI;
        rI ? (JI = pI.parent, iI = pI.parentIndex, mI = JI?.[DI].metadata) : mI = pI.metadata;
        const EI = (mI?.[bI]?.includes(iI) ? Ci : 0) | (mI?.[GI]?.includes(iI) ? Fi : 0),
          gI = pI.flags & Vi | EI,
          wI = II.flags;
        II.flags = wI | gI;
        gI & ~wI & Fi && (II.reset(), II.unreliableRecorder?.reset());
        const MI = II.root?.types;
        if (!MI?.hasFilters) return;
        const uI = mI?.[NI]?.includes(iI) ?? !1,
          xI = mI?.[jI]?.includes(iI) ?? !1,
          kI = pI.isFiltered || uI || xI;
        if (II.isFiltered = kI, xI && !rI) {
          II.isStreamCollection = !0;
          const JI = CJ(II.ref);
          if (void 0 === JI.priority) {
            const II = QJ.getStreamPriority(mI, iI);
            void 0 !== II && (JI.priority = II)
          }
          II.root?.registerStream(II.ref)
        }
        if (kI) {
          const JI = wi(II);
          II.isVisibilitySharedWithParent = pI.isFiltered && JI && !xI && (!uI || rI && mI[iI].tag !== Xp)
        }
      }(II, JI, iI), II.isFullStateOnly || (II.has() && II.root?.enqueueChangeTree(II), II.unreliableRecorder?.has() && II.root?.enqueueUnreliable(II), II.has() || II.unreliableRecorder?.has() || II.root?.enqueueChangeTree(II))
    }

    function gi(II) {
      const JI = II.pendingFilterRefresh;
      for (let iI = 0; iI < JI.length; iI++) {
        const II = JI[iI];
        0 !== (II.flags & Ai) && Mi(II)
      }
      JI.length = 0
    }

    function wi(II) {
      return II._isSchema || "string" !== typeof II.refTarget[LI]
    }

    function Mi(II) {
      II.flags &= ~Ai;
      const JI = II.root;
      if (void 0 === JI || void 0 === II.parentRef) return;
      const iI = wi(II);
      let pI = Pi(II, II.parentRef, II._parentIndex, iI);
      for (let mI = II.extraParents; void 0 !== mI && pI !== ei; mI = mI.next) pI |= Pi(II, mI.ref, mI.index, iI);
      if (0 === pI) return;
      II.isVisibilitySharedWithParent = 0 !== (pI & ki);
      const rI = 0 === (pI & xi);
      rI !== II.isFiltered && (II.isFiltered = rI, rI || II.isFullStateOnly || (II.forEachLiveWithCtx(II, ii), II.has() && JI.enqueueChangeTree(II), II.unreliableRecorder?.has() && JI.enqueueUnreliable(II)), II.forEachChildWithCtx(II, Di))
    }
    const ui = 1,
      xi = 2,
      ki = 4,
      ei = ui | xi | ki;

    function Pi(II, JI, iI, pI) {
      const rI = JI[DI];
      if (rI.root !== II.root || ! function(II, JI, iI) {
          const pI = JI.refTarget;
          if (JI.isArray) {
            const JI = pI.items,
              rI = JI[iI];
            if (void 0 !== rI && rI[DI] === II) return !0;
            for (let iI = 0, pI = JI.length; iI < pI; iI++) {
              const pI = JI[iI];
              if (void 0 !== pI && pI[DI] === II) return !0
            }
            return !1
          }
          const rI = JI.getValue(iI);
          return void 0 !== rI && rI[DI] === II
        }(II, rI, iI)) return 0;
      rI.flags & Ai && Mi(rI);
      let mI = ui;
      if (rI._isSchema) {
        void 0 !== rI.encDescriptor.tags[iI] || rI.isFieldStream(iI) || (rI.isFiltered ? pI && (mI |= ki) : mI |= xi)
      } else if (rI.isFiltered) {
        if (pI && !rI.isStreamCollection) {
          const II = rI.parent?.[DI];
          (II?._isSchema ? II.encDescriptor.tags[rI.parentIndex] : void 0) !== Xp && (mI |= ki)
        }
      } else mI |= xi;
      return mI
    }
    const Di = (II, JI, iI) => {
      Mi(JI)
    };

    function Li(II, JI, iI, pI) {
      if (II.addParent(JI, pI), !iI) return;
      const rI = iI.add(II);
      iI !== II.root && (II.root = iI, Ei(II, JI, pI));
      const mI = JI?.[DI];
      if (void 0 !== mI && void 0 !== mI.subscribedViews && void 0 !== JI[LI] && function(II, JI, iI, pI) {
          const rI = II.subscribedViews;
          if (void 0 === rI) return;
          const mI = II.isStreamCollection,
            EI = mI ? II.ref : void 0,
            gI = mI ? void 0 : iI[DI];
          for (let wI = 0, MI = rI.length; wI < MI; wI++) {
            let II = rI[wI];
            for (; 0 !== II;) {
              const iI = II & -II;
              II ^= iI;
              const MI = 32 * wI + (31 - Math.clz32(iI)),
                uI = pI.activeViews.get(MI),
                xI = uI?.deref();
              void 0 !== xI ? mI ? bJ(EI, MI, JI) : void 0 !== gI && xI.markVisible(gI) : rI[wI] &= ~iI
            }
          }
        }(mI, pI, II.ref, iI), rI) {
        let JI = Zi[Ki];
        void 0 === JI && (JI = {
          parentRef: void 0,
          root: void 0
        }, Zi[Ki] = JI), JI.parentRef = II.ref, JI.root = iI, Ki++, Hi(II, JI, yi), Ki--
      }
    }

    function Xi(II, JI, iI) {
      II(JI, iI)
    }

    function Hi(II, JI, iI) {
      const pI = II.refTarget;
      if (pI[LI]) {
        if ("string" !== typeof pI[LI]) {
          const II = pI.items;
          if (void 0 !== II)
            for (let pI = 0, rI = II.length; pI < rI; pI++) {
              const rI = II[pI];
              rI && iI(JI, rI[DI], pI)
            } else {
              const II = pI.$items,
                rI = pI._collectionIndexes;
              for (const pI of II.keys()) {
                const mI = II.get(pI);
                mI && iI(JI, mI[DI], rI?.[pI] ?? pI)
              }
            }
        }
      } else {
        const rI = II.metadata,
          mI = rI?.[FI];
        if (!mI) return;
        const EI = II.encDescriptor.names;
        for (let II = 0, gI = mI.length; II < gI; II++) {
          const rI = mI[II],
            gI = pI[EI[rI]];
          gI && iI(JI, gI[DI], rI)
        }
      }
    }

    function qi(II, JI, iI) {
      JI.root !== II ? JI.setRoot(II) : II.add(JI)
    }
    const Zi = [];
    let Ki = 0;

    function yi(II, JI, iI) {
      if (JI.root === II.root) return II.root.add(JI), void II.root.moveNextToParent(JI);
      JI.setParent(II.parentRef, II.root, iI)
    }

    function ci(II, JI, iI) {
      const pI = (3 & iI) << 3;
      return iI < 4 ? II >>> pI & 255 : JI >>> pI & 255
    }
    const ni = (II, JI, iI) => II(JI, iI);
    const Ci = 16,
      Fi = 32,
      Ni = 128,
      Ai = 256,
      Vi = Ci | Fi;
    class bi {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(II) {
        this.flags = II ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(II) {
        this.flags = II ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(II) {
        this.flags = II ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(II) {
        this.flags = II ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Ci)
      }
      set isPatchOnly(II) {
        this.flags = II ? this.flags | Ci : this.flags & ~Ci
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Fi)
      }
      set isFullStateOnly(II) {
        this.flags = II ? this.flags | Fi : this.flags & ~Fi
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(II) {
        this.flags = II ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Ni)
      }
      set needsRestage(II) {
        this.flags = II ? this.flags | Ni : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new lJ(this.metadata?.[CI] ?? 0) : new vJ), this.unreliableRecorder
      }
      isFieldUnreliable(II) {
        const JI = this.encDescriptor;
        return !!JI.hasAnyUnreliable && (II < 32 ? 0 !== (JI.unreliableBitmask & 1 << II) : QJ.hasUnreliableAtIndex(this.metadata, II))
      }
      isFieldFullStateOnly(II) {
        if (this.isFullStateOnly) return !0;
        const JI = this.encDescriptor;
        return !!JI.hasAnyFullStateOnly && (II < 32 ? 0 !== (JI.fullStateOnlyBitmask & 1 << II) : QJ.hasFullStateOnlyAtIndex(this.metadata, II))
      }
      isFieldStream(II) {
        const JI = this.encDescriptor;
        return !!JI.hasAnyStream && (II < 32 ? 0 !== (JI.streamBitmask & 1 << II) : QJ.hasStreamAtIndex(this.metadata, II))
      }
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        this.ref = II, this.refTarget = JI;
        const iI = Ii(II);
        this.encDescriptor = iI, this.metadata = iI.metadata;
        const pI = iI.isSchema;
        if (this._isSchema = pI, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, pI) {
          const II = this.metadata?.[CI] ?? 0;
          II > 7 && (this.ops = new Uint8Array(II + 1))
        } else this.collDirty = new Map
      }
      _opAt(II) {
        const JI = this.ops;
        if (void 0 !== JI) return JI[II];
        const iI = (3 & II) << 3;
        return II < 4 ? this.opsLow >>> iI & 255 : this.opsHigh >>> iI & 255
      }
      _opPut(II, JI) {
        const iI = this.ops;
        if (void 0 !== iI) return void(iI[II] = JI);
        const pI = (3 & II) << 3,
          rI = ~(255 << pI);
        II < 4 ? this.opsLow = this.opsLow & rI | JI << pI : this.opsHigh = this.opsHigh & rI | JI << pI
      }
      _markDirty(II) {
        II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      record(II, JI) {
        if (this._isSchema) {
          const iI = this._opAt(II);
          0 === iI ? this._opPut(II, JI) : (iI === rI.DELETE || iI === rI.ADD && JI === rI.DELETE_AND_ADD) && this._opPut(II, rI.DELETE_AND_ADD), this._markDirty(II)
        } else {
          const iI = this.collDirty,
            pI = iI.get(II);
          let mI;
          mI = void 0 === pI ? JI : pI === rI.DELETE || pI === rI.ADD && JI === rI.DELETE_AND_ADD ? rI.DELETE_AND_ADD : pI, iI.set(II, mI)
        }
      }
      recordDelete(II, JI) {
        this._isSchema ? (this._opPut(II, JI), this._markDirty(II)) : this.collDirty.set(II, JI)
      }
      recordRaw(II, JI) {
        this._isSchema ? (this._opPut(II, JI), this._markDirty(II)) : this.collDirty.set(II, JI)
      }
      recordPure(II) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, II])
      }
      operationAt(II) {
        if (this._isSchema) {
          const JI = this._opAt(II);
          return 0 === JI ? void 0 : JI
        }
        return this.collDirty.get(II)
      }
      setOperationAt(II, JI) {
        if (this._isSchema) this._opPut(II, JI);
        else {
          const iI = this.collDirty;
          iI.has(II) && iI.set(II, JI)
        }
      }
      forEach(II) {
        this.forEachWithCtx(II, ni)
      }
      forEachWithCtx(II, JI) {
        if (this._isSchema) {
          let iI = this.dirtyLow,
            pI = this.dirtyHigh;
          const rI = this.ops;
          if (void 0 !== rI) {
            for (; 0 !== iI;) {
              const pI = iI & -iI,
                mI = 31 - Math.clz32(pI);
              iI ^= pI, JI(II, mI, rI[mI])
            }
            for (; 0 !== pI;) {
              const iI = pI & -pI,
                mI = 31 - Math.clz32(iI) + 32;
              pI ^= iI, JI(II, mI, rI[mI])
            }
          } else {
            const pI = this.opsLow,
              rI = this.opsHigh;
            for (; 0 !== iI;) {
              const mI = iI & -iI,
                EI = 31 - Math.clz32(mI);
              iI ^= mI, JI(II, EI, ci(pI, rI, EI))
            }
          }
          return
        }
        const iI = this.collDirty,
          pI = this.collPureOps;
        if (void 0 !== pI && pI.length > 0) {
          let rI = 0,
            mI = 0;
          for (const [EI, gI] of iI) {
            for (; rI < pI.length && pI[rI][0] <= mI;) {
              const iI = pI[rI++][1];
              JI(II, -iI, iI)
            }
            JI(II, EI, gI), mI++
          }
          for (; rI < pI.length;) {
            const iI = pI[rI++][1];
            JI(II, -iI, iI)
          }
        } else
          for (const [rI, mI] of iI) JI(II, rI, mI)
      }
      size() {
        return this._isSchema ? zJ(this.dirtyLow) + zJ(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(II, JI) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const iI = this.collDirty,
          pI = new Map,
          mI = !this.paused && !this.isFullStateOnly;
        if (II > 0)
          for (const [rI, EI] of iI) rI < II && pI.set(rI, EI);
        if (mI)
          for (let EI = 0; EI < JI; EI++) pI.set(II + EI, rI.ADD);
        for (const [rI, EI] of iI) rI >= II && pI.set(rI + JI, EI);
        this.collDirty = pI, mI && this.root?.enqueueChangeTree(this)
      }
      removeAt(II, JI) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const iI = this.collDirty,
          pI = II + JI;
        let rI = !1;
        for (const EI of iI.keys())
          if (EI >= pI) {
            rI = !0;
            break
          } if (!rI) {
          for (let JI = II; JI < pI; JI++) iI.delete(JI);
          return
        }
        const mI = new Map;
        for (const [EI, gI] of iI) EI < II ? mI.set(EI, gI) : EI >= pI && mI.set(EI - JI, gI);
        this.collDirty = mI
      }
      unshift(II) {
        this.insertAt(0, II)
      }
      setRoot(II) {
        ! function(II, JI) {
          II.root = JI;
          const iI = JI.add(II);
          Ei(II, II.parent, II.parentIndex), iI && Hi(II, JI, qi)
        }(this, II)
      }
      setParent(II, JI, iI) {
        Li(this, II, JI, iI)
      }
      forEachChild(II) {
        Hi(this, II, Xi)
      }
      forEachChildWithCtx(II, JI) {
        Hi(this, II, JI)
      }
      forEachLive(II) {
        mi(this, II, ri)
      }
      forEachLiveWithCtx(II, JI) {
        mi(this, II, JI)
      }
      operation(II) {
        this.paused || this.isFullStateOnly || (this.recordPure(II), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(II, JI, iI) {
        if (!this.paused && !this.isFieldFullStateOnly(II)) {
          if (this.isFieldUnreliable(II) && !this.isNew) {
            const pI = this.ensureUnreliableRecorder();
            return iI ? pI.recordRaw(II, JI) : pI.record(II, JI), void this.root?.enqueueUnreliable(this)
          }
          iI ? this.recordRaw(II, JI) : this.record(II, JI), this.root?.enqueueChangeTree(this)
        }
      }
      change(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI.ADD;
        this._routeAndRecord(II, JI, !1)
      }
      indexedOperation(II, JI) {
        this._routeAndRecord(II, JI, !0)
      }
      getChange(II) {
        return this.operationAt(II)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(II) {
        const JI = this.paused;
        this.paused = !0;
        try {
          return II()
        } finally {
          this.paused = JI
        }
      }
      markDirty(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rI.ADD;
        const iI = this.paused;
        this.paused = !1;
        try {
          this.change(II, JI)
        } finally {
          this.paused = iI
        }
      }
      getValue(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[kI](II, JI)
      }
      delete(II, JI) {
        if (void 0 === II) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${II}'`)
          } catch (wr) {
            console.warn(wr)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(II)) return this.getValue(II);
        const iI = this.isFieldUnreliable(II) && !this.isNew;
        iI ? this.ensureUnreliableRecorder().recordDelete(II, JI ?? rI.DELETE) : this.recordDelete(II, JI ?? rI.DELETE);
        const pI = this.getValue(II);
        return pI && pI[DI] && this.root?.remove(pI[DI]), iI ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), pI
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[HI]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[HI]?.()
      }
      discard() {
        this._isSchema || this.refTarget[HI]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const II = II => {
          if (II < 0) return;
          const JI = this.getValue(II);
          JI && JI[DI] && JI[DI].discardAll()
        };
        this.forEach(II), this.unreliableRecorder?.forEach(II), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(II, JI) {
        ! function(II, JI, iI) {
          if (II.parentRef) {
            if (II.parentRef[DI] === JI[DI]) return void(II._parentIndex = iI);
            if (Ji(II, ((II, iI) => II[DI] === JI[DI]))) return void(II._parentIndex = iI)
          }
          void 0 === II.parentRef ? (II.parentRef = JI, II._parentIndex = iI) : (II.extraParents = {
            ref: II.parentRef,
            index: II._parentIndex,
            next: II.extraParents
          }, II.parentRef = JI, II._parentIndex = iI)
        }(this, II, JI)
      }
      setParentIndex(II, JI) {
        ! function(II, JI, iI) {
          if (void 0 !== II.extraParents)
            if (II.parentRef[DI] !== JI[DI]) {
              for (let pI = II.extraParents; void 0 !== pI; pI = pI.next)
                if (pI.ref[DI] === JI[DI]) return void(pI.index = iI)
            } else II._parentIndex = iI;
          else II._parentIndex = iI
        }(this, II, JI)
      }
      removeParent() {
        return function(II, JI) {
          if (II.parentRef && II.parentRef[DI] === JI[DI]) return II.extraParents ? (II.parentRef = II.extraParents.ref, II._parentIndex = II.extraParents.index, II.extraParents = II.extraParents.next) : (II.parentRef = void 0, II._parentIndex = void 0), !0;
          let iI = II.extraParents,
            pI = null;
          for (; iI;) {
            if (iI.ref[DI] === JI[DI]) return pI ? pI.next = iI.next : II.extraParents = iI.next, !0;
            pI = iI, iI = iI.next
          }
          return void 0 === II.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(II) {
        return function(II, JI) {
          if (void 0 !== II.parentRef && JI(II.parentRef, II._parentIndex)) return {
            ref: II.parentRef,
            index: II._parentIndex
          };
          for (let iI = II.extraParents; void 0 !== iI; iI = iI.next)
            if (JI(iI.ref, iI.index)) return {
              ref: iI.ref,
              index: iI.index
            }
        }(this, II)
      }
      hasParent(II) {
        return Ji(this, II)
      }
      indexInParent(II) {
        return function(II, JI) {
          if (II.parentRef && II.parentRef[DI] === JI[DI]) return II._parentIndex;
          for (let iI = II.extraParents; void 0 !== iI; iI = iI.next)
            if (iI.ref[DI] === JI[DI]) return iI.index
        }(this, II)
      }
      getAllParents() {
        return function(II) {
          const JI = [];
          II.parentRef && JI.push({
            ref: II.parentRef,
            index: II._parentIndex
          });
          let iI = II.extraParents;
          for (; iI;) JI.push({
            ref: iI.ref,
            index: iI.index
          }), iI = iI.next;
          return JI
        }(this)
      }
    }
    class Wi {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(II) {
        this.ref = II
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(II) {
        return II()
      }
      markDirty() {}
      forEachChild(II) {
        const JI = this.ref;
        if (JI[LI]) {
          if ("string" !== typeof JI[LI])
            for (const [iI, pI] of JI.entries()) pI && II(pI[DI], JI._collectionIndexes?.[iI] ?? iI);
          return
        }
        const iI = JI.constructor,
          pI = iI?.[Symbol.metadata];
        if (!pI) return;
        const rI = pI[FI] ?? [];
        for (let mI = 0; mI < rI.length; mI++) {
          const iI = rI[mI],
            EI = JI[pI[iI].name];
          EI && II(EI[DI], iI)
        }
      }
      forEachChildWithCtx(II, JI) {
        this.forEachChild(((iI, pI) => JI(II, iI, pI)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Gi(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      var iI;
      Object.defineProperty(II, DI, {
        value: (iI = JI, new Wi(iI)),
        enumerable: !1,
        writable: !0
      })
    }

    function ji(II, JI, iI, pI, mI, EI, wI) {
      void 0 !== wI ? wI(JI, pI, EI) : "string" === typeof iI ? JJ[iI]?.(JI, pI, EI) : null != iI[Symbol.metadata] ? (JJ.number(JI, pI[gI], EI), (mI & rI.ADD) === rI.ADD && II.tryEncodeTypeId(JI, iI, pI.constructor, EI)) : JJ.number(JI, pI[gI], EI)
    }
    const oi = function(II, JI, iI, pI, mI, EI, gI, wI) {
        if (JI[EI.offset++] = 255 & (pI | mI), mI === rI.DELETE) return;
        const MI = iI.encDescriptor,
          uI = iI.ref,
          xI = uI[ZI][pI] ?? uI[MI.names[pI]];
        ji(II, JI, MI.types[pI], xI, mI, EI, MI.encoders[pI])
      },
      fi = function(II, JI, iI, pI, mI, EI) {
        if (JI[EI.offset++] = 255 & mI, JJ.number(JI, pI, EI), mI === rI.DELETE) return;
        const gI = iI.ref;
        if ((mI & rI.ADD) === rI.ADD) {
          const II = gI.$indexes.get(pI);
          JJ.string(JI, II, EI)
        }
        ji(II, JI, gI[LI], gI[kI](pI), mI, EI)
      },
      si = function(II, JI, iI, pI, mI, EI) {
        if (JI[EI.offset++] = 255 & mI, JJ.number(JI, pI, EI), mI === rI.DELETE) return;
        const gI = iI.ref;
        ji(II, JI, gI[LI], gI[kI](pI), mI, EI)
      },
      ti = function(II, JI, iI, pI, mI, EI) {
        const gI = iI.ref;
        (mI & rI.ADD) === rI.ADD && "function" === typeof gI.set ? fi(II, JI, iI, pI, mI, EI) : si(II, JI, iI, pI, mI, EI)
      },
      Si = function(II, JI, iI, pI, mI, EI, wI, MI) {
        const uI = iI.refTarget,
          xI = uI[LI],
          eI = "string" !== typeof xI;
        let PI;
        if (MI && iI.isFiltered && eI) {
          const II = uI.tmpItems[pI];
          if (!II) return;
          if (PI = II[gI], mI === rI.DELETE) mI = rI.DELETE_BY_REFID;
          else if ((mI & rI.ADD) === rI.ADD) mI = rI.ADD_BY_REFID;
          else if ((mI & rI.MOVE) === rI.MOVE) return
        } else if (mI === rI.DELETE && eI) {
          const II = uI.tmpItems[pI];
          if (!II) return;
          PI = II[gI], mI = rI.DELETE_BY_REFID
        } else PI = pI;
        if (JI[EI.offset++] = 255 & mI, JJ.number(JI, PI, EI), mI === rI.DELETE || mI === rI.DELETE_BY_REFID) return;
        ji(II, JI, xI, uI[kI](pI, wI), mI, EI)
      };

    function Ti(II, JI, iI, pI, mI, EI, wI) {
      const MI = II.resyncVisited;
      let uI = MI.get(II.currentRefId);
      if (void 0 === uI && MI.set(II.currentRefId, uI = new Set), uI.add(pI), void 0 !== mI && iI === rI.ADD && mI !== EI) {
        const iI = mI[gI];
        void 0 !== iI && (II.root.removeRef(iI), wI?.push({
          ref: JI,
          refId: II.currentRefId,
          op: rI.DELETE,
          dynamicIndex: pI,
          value: void 0,
          previousValue: mI
        }))
      }
    }

    function di(II, JI, iI, pI) {
      const rI = JI[gI];
      if (void 0 === rI || iI.has(rI)) return;
      iI.add(rI);
      const mI = JI.constructor[Symbol.metadata],
        EI = mI?.[FI];
      if (void 0 === EI) return;
      const wI = mI[bI];
      for (let gI = 0; gI < EI.length; gI++) {
        const rI = EI[gI];
        if (void 0 !== wI && wI.includes(rI)) continue;
        const MI = mI[rI],
          uI = JI[MI.name];
        uI && (bp.is(MI.type) ? di(II, uI, iI, pI) : ai(II, uI, iI, pI))
      }
    }

    function ai(II, JI, iI, pI) {
      const mI = JI[XI] ?? JI,
        EI = mI[gI];
      if (void 0 === EI || iI.has(EI)) return;
      iI.add(EI);
      const wI = II.resyncVisited.get(EI);
      if (void 0 === wI) return;
      const MI = II.root;
      mI[PI](wI, ((II, iI) => {
        pI?.push({
          ref: JI,
          refId: EI,
          op: rI.DELETE,
          dynamicIndex: iI,
          value: void 0,
          previousValue: II
        });
        const mI = II?.[gI];
        void 0 !== mI && MI.removeRef(mI)
      }), (JI => {
        bp.isSchema(JI) && di(II, JI, iI, pI)
      }))
    }
    const Oi = 1,
      Yi = 2,
      Ri = 3,
      Qi = 4,
      Ui = 5;

    function li(II, JI, iI, pI, mI, EI, wI, MI, uI) {
      const xI = II.root;
      let kI;
      if ((JI & rI.DELETE) === rI.DELETE) {
        const II = mI?.[gI];
        void 0 !== II && xI.removeRef(II), JI !== rI.DELETE_AND_ADD && iI[eI](pI), kI = void 0
      }
      if (JI === rI.DELETE);
      else if ("string" === typeof EI) kI = qJ[EI](wI, MI);
      else if (oJ(EI)) kI = function(II, JI, iI) {
        return sJ(II, (0, qJ[II.wire])(JI, iI))
      }(EI.quantized, wI, MI);
      else if (bp.is(EI)) {
        const iI = qJ.number(wI, MI);
        if (kI = xI.refs.get(iI), (JI & rI.ADD) === rI.ADD) {
          const pI = II.getInstanceType(wI, MI, EI);
          kI || (kI = II.createInstanceOfType(pI)), xI.addRef(iI, kI, kI !== mI || JI === rI.DELETE_AND_ADD && kI === mI)
        }
      } else {
        const iI = (PI = Object.keys(EI)[0], hJ[PI]),
          pI = qJ.number(wI, MI);
        null !== II.resyncVisited && function(II, JI) {
          const iI = II.resyncVisited;
          iI.has(JI) || iI.set(JI, new Set)
        }(II, pI);
        const eI = xI.refs.has(pI) ? mI || xI.refs.get(pI) : iI.constructor.initializeForDecoder();
        if (kI = eI.clone(!0), kI[LI] = Object.values(EI)[0], mI) {
          let II = mI[gI];
          if (void 0 !== II && pI !== II) {
            (JI & rI.DELETE) !== rI.DELETE && xI.removeRef(II);
            const iI = mI.entries();
            let pI;
            for (;
              (pI = iI.next()) && !pI.done;) {
              const [JI, iI] = pI.value;
              "object" === typeof iI && (II = iI[gI]), uI?.push({
                ref: mI,
                refId: II,
                op: rI.DELETE,
                field: JI,
                value: void 0,
                previousValue: iI
              })
            }
          }
        }
        xI.addRef(pI, kI, eI !== mI || JI === rI.DELETE_AND_ADD && eI === mI)
      }
      var PI;
      return kI
    }
    const vi = function(II, JI, iI, pI, rI) {
        const mI = JI[iI.offset++],
          EI = pI.constructor[Symbol.metadata],
          gI = mI >> 6 << 6,
          wI = mI % (gI || 255),
          MI = EI[wI];
        if (void 0 === MI) return console.warn("@colyseus/schema: field not defined at", {
          index: wI,
          ref: pI.constructor.name,
          metadata: EI
        }), -1;
        const uI = !0 === MI.deprecated,
          xI = uI ? void 0 : pI[kI](wI),
          eI = li(II, gI, pI, wI, xI, MI.type, JI, iI, rI);
        uI || (null !== eI && void 0 !== eI && (pI[MI.name] = eI), xI !== eI && rI?.push({
          ref: pI,
          refId: II.currentRefId,
          op: gI,
          field: MI.name,
          value: eI,
          previousValue: xI
        }))
      },
      zi = function(II, JI, iI, pI, mI) {
        const EI = pI[XI] ?? pI,
          gI = JI[iI.offset++];
        if (gI === rI.CLEAR) return II.removeChildRefs(EI, mI), void EI.clear();
        const wI = qJ.number(JI, iI),
          MI = EI[LI],
          uI = EI.constructor.COLLECTION_KIND;
        let xI;
        (gI & rI.ADD) === rI.ADD ? uI === Oi ? (xI = qJ.string(JI, iI), EI.setIndex(wI, xI)) : xI = wI : xI = EI.getIndex(wI);
        const eI = EI[kI](wI),
          PI = li(II, gI, pI, wI, eI, MI, JI, iI, mI);
        if (null !== II.resyncVisited && Ti(II, pI, gI, xI, eI, PI, mI), null !== PI && void 0 !== PI) switch (uI) {
          case Oi:
            EI.$items.set(xI, PI);
            break;
          case Yi:
            EI.$setAt(wI, PI, null !== II.resyncVisited && gI === rI.ADD ? rI.REPLACE : gI);
            break;
          case Ri:
          case Qi:
          case Ui:
            EI.$items.has(wI) || (EI.$items.set(wI, PI), "number" === typeof EI.$refId && wI >= EI.$refId && (EI.$refId = wI + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${EI.constructor?.name} \u2014 item at index ${wI} was not stored.`)
        }
        eI !== PI && mI?.push({
          ref: pI,
          refId: II.currentRefId,
          op: gI,
          dynamicIndex: xI,
          value: PI,
          previousValue: eI
        })
      },
      Bi = function(II, JI, iI, pI, mI) {
        const EI = pI[XI] ?? pI;
        let gI, wI = JI[iI.offset++];
        if (wI === rI.CLEAR) return II.removeChildRefs(EI, mI), void EI.clear();
        if (wI === rI.REVERSE) return void EI.items.reverse();
        if (wI === rI.DELETE_BY_REFID) {
          const wI = qJ.number(JI, iI),
            MI = II.root.refs.get(wI);
          if (void 0 === MI) return;
          if (II.root.removeRef(wI), gI = EI.findIndex((II => II === MI)), -1 === gI) return;
          return EI[eI](gI), void mI?.push({
            ref: pI,
            refId: II.currentRefId,
            op: rI.DELETE,
            dynamicIndex: gI,
            value: void 0,
            previousValue: MI
          })
        }
        if (wI === rI.ADD_BY_REFID) {
          const pI = qJ.number(JI, iI),
            rI = II.root.refs.get(pI);
          rI && (gI = EI.findIndex((II => II === rI))), -1 !== gI && void 0 !== gI || (gI = EI.length)
        } else gI = qJ.number(JI, iI);
        const MI = EI[LI];
        let uI = gI;
        const xI = EI.items[gI],
          kI = li(II, wI, pI, gI, xI, MI, JI, iI, mI);
        null !== II.resyncVisited && Ti(II, pI, wI, gI, xI, kI, mI), null !== kI && void 0 !== kI && kI !== xI && EI.$setAt(gI, kI, null !== II.resyncVisited && wI === rI.ADD ? rI.REPLACE : wI), xI !== kI && mI?.push({
          ref: pI,
          refId: II.currentRefId,
          op: wI,
          dynamicIndex: uI,
          value: kI,
          previousValue: xI
        })
      };
    class Ip extends Error {}

    function Jp(II, JI, iI, pI) {
      if (!(II instanceof JI)) throw new Ip(`a '${JI.name}' was expected, but '${II&&II.constructor.name}' was provided in ${iI.constructor.name}#${pI}`)
    }
    const ip = (II, JI) => {
        const iI = II.toString(),
          pI = JI.toString();
        return iI < pI ? -1 : iI > pI ? 1 : 0
      },
      pp = {
        get: (II, JI) => "symbol" === typeof JI || isNaN(JI) ? Reflect.get(II, JI) : II.items[JI],
        set: (II, JI, iI) => {
          if ("symbol" !== typeof JI && !isNaN(JI)) {
            if (void 0 === iI || null === iI) II.$deleteAt(JI);
            else {
              let pI;
              if (iI[DI]) {
                Jp(iI, II[LI], II, JI);
                const mI = II.items[JI];
                II.isMovingItems ? (pI = II.$wireIndex(Number(JI)), void 0 !== mI ? iI[DI].isNew ? II[DI].indexedOperation(pI, rI.MOVE_AND_ADD) : (II[DI].getChange(pI) & rI.DELETE) === rI.DELETE ? II[DI].indexedOperation(pI, rI.DELETE_AND_MOVE) : II[DI].indexedOperation(pI, rI.MOVE) : iI[DI].isNew && II[DI].indexedOperation(pI, rI.ADD), iI[DI].setParent(II, II[DI].root, pI)) : pI = II.$changeAt(Number(JI), iI), void 0 !== mI && mI[DI].root?.remove(mI[DI])
              } else pI = II.$changeAt(Number(JI), iI);
              II.items[JI] = iI, void 0 !== pI && (II.tmpItems[pI] = iI)
            }
            return !0
          }
          return Reflect.set(II, JI, iI)
        },
        deleteProperty: (II, JI) => ("number" === typeof JI ? II.$deleteAt(JI) : delete II[JI], !0),
        has: (II, JI) => "symbol" === typeof JI || isNaN(Number(JI)) ? Reflect.has(II, JI) : Reflect.has(II.items, JI)
      };
    class rp {
      [DI];
      [gI];
      [XI];
      [LI];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[MI] = Si;
      static[uI] = Bi;
      static COLLECTION_KIND = Yi;
      static[xI](II, JI, iI) {
        if (!iI) return !0;
        const pI = II[XI] ?? II;
        return "string" === typeof pI[LI] || iI.isChangeTreeVisible(pI.tmpItems[JI]?.[DI])
      }
      static is(II) {
        return Array.isArray(II) || void 0 !== II.array
      }
      static from(II) {
        return new rp(...Array.from(II))
      }
      constructor() {
        this[LI] = void 0, this[XI] = this;
        const II = new Proxy(this, pp);
        return Object.defineProperty(this, DI, {
          value: new bi(II, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), II
      }
      static initializeForDecoder() {
        const II = Object.create(rp.prototype);
        II.items = [], II.isMovingItems = !1, II._needsCompaction = !1, II[LI] = void 0, II[XI] = II;
        const JI = new Proxy(II, pp);
        return Gi(II, JI), JI
      }
      set length(II) {
        0 === II ? this.clear() : II < this.items.length ? this.splice(II, this.length - II) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[DI].pause()
      }
      resumeTracking() {
        this[DI].resume()
      }
      untracked(II) {
        return this[DI].untracked(II)
      }
      get isTrackingPaused() {
        return this[DI].paused
      }
      push() {
        const II = this[XI],
          JI = II.items,
          iI = II.tmpItems,
          pI = II[DI],
          mI = II[LI];
        let EI = iI.length;
        for (let gI = 0, wI = arguments.length; gI < wI; gI++, EI++) {
          const wI = gI < 0 || arguments.length <= gI ? void 0 : arguments[gI];
          if (void 0 === wI || null === wI) return;
          "object" === typeof wI && mI && Jp(wI, mI, II, gI), pI.indexedOperation(EI, rI.ADD), JI.push(wI), iI.push(wI), wI[DI]?.setParent(this, pI.root, EI)
        }
        return EI
      }
      pop() {
        const II = this[XI],
          JI = II.tmpItems,
          iI = II.deletedIndexes;
        let pI = -1;
        for (let mI = JI.length - 1; mI >= 0; mI--)
          if (!0 !== iI[mI]) {
            pI = mI;
            break
          } if (pI < 0) return;
        const rI = II.$isUnsentAdd(pI);
        return II[DI].delete(pI), rI ? II.$cancelAdd(pI) : iI[pI] = !0, II.items.pop()
      }
      at(II) {
        return II < 0 && (II += this.length), this.items[II]
      }
      $wireIndex(II) {
        const JI = this.deletedIndexes;
        if (0 === JI.length) return II;
        const iI = this.tmpItems;
        let pI = 0;
        for (let rI = 0; rI < iI.length; rI++)
          if (!0 !== JI[rI]) {
            if (pI === II) return rI;
            pI++
          } return iI.length + (II - pI)
      }
      $isUnsentAdd(II) {
        const JI = this[DI];
        return 0 === (576 & JI.flags) && !JI.paused && "string" !== typeof this[LI] && JI.operationAt(II) === rI.ADD
      }
      $cancelAdd(II) {
        let JI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const iI = this[DI],
          pI = this.tmpItems[II];
        this.tmpItems.splice(II, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(II, 1), iI.removeAt(II, 1);
        const rI = pI?.[DI];
        void 0 !== rI && void 0 === rI.root && rI.removeParent(this), JI && this.$reindexChildren(II)
      }
      $reindexChildren(II, JI) {
        if (!this[DI].hasFilteredFields) return;
        if ("string" === typeof this[LI]) return;
        const iI = this.tmpItems,
          pI = iI.length;
        if (void 0 !== JI)
          for (; II < pI && iI[II] === JI[II];) II++;
        for (let rI = II; rI < pI; rI++) iI[rI]?.[DI]?.setParentIndex(this, rI)
      }
      $changeAt(II, JI) {
        if (void 0 === JI || null === JI) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[II] === JI) return;
        const iI = void 0 !== this.items[II] ? "object" === typeof JI ? rI.DELETE_AND_ADD : rI.REPLACE : rI.ADD,
          pI = this.$wireIndex(II),
          mI = this[DI];
        return mI.change(pI, iI), JI[DI]?.setParent(this, mI.root, pI), pI
      }
      $deleteAt(II, JI) {
        this[DI].delete(this.$wireIndex(II), JI)
      }
      $setAt(II, JI, iI) {
        iI === rI.ADD && void 0 !== this.items[II] ? this.items.splice(II, 0, JI) : iI === rI.DELETE_AND_MOVE ? (this.items.splice(II, 1), this.items[II] = JI) : (II > this.items.length && (this._needsCompaction = !0), this.items[II] = JI)
      }
      clear() {
        const II = this[XI];
        if (0 === II.items.length) return;
        const JI = II[DI];
        JI.forEachChild(((II, iI) => {
          JI.root?.remove(II)
        })), JI.discard(), JI.operation(rI.CLEAR), II.items.length = 0, II.tmpItems.length = 0
      } [qI]() {
        const II = this[XI] ?? this,
          JI = II[DI];
        if (JI.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const iI = II.items;
        for (let pI = 0; pI < iI.length; pI++) iI[pI]?.[qI]?.();
        II.items.length = 0, II.tmpItems.length = 0, II.deletedIndexes.length = 0, JI.recycle(), II[gI] = void 0
      }
      concat() {
        return new rp(...this.items.concat(...arguments))
      }
      join(II) {
        return this.items.join(II)
      }
      reverse() {
        const II = this[XI],
          JI = II[DI];
        if (JI.has() || II.deletedIndexes.length > 0) {
          const JI = II.items.slice().reverse();
          return this.clear(), this.push(...JI), this
        }
        return JI.operation(rI.REVERSE), II.items.reverse(), II.tmpItems.reverse(), II.$reindexChildren(0), this
      }
      shift() {
        const II = this[XI],
          JI = II.items;
        if (0 === JI.length) return;
        const iI = II[DI],
          pI = II.deletedIndexes;
        let mI = 0;
        for (; !0 === pI[mI];) mI++;
        const EI = II.$isUnsentAdd(mI);
        return iI.delete(mI, rI.DELETE), EI ? II.$cancelAdd(mI) : pI[mI] = !0, JI.shift()
      }
      slice(II, JI) {
        const iI = new rp;
        return iI.push(...this.items.slice(II, JI)), iI
      }
      sort() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ip;
        const JI = this[XI];
        JI.isMovingItems = !0;
        const iI = JI[DI];
        return JI.items.sort(II).forEach(((II, JI) => iI.change(JI, rI.REPLACE))), JI.tmpItems.sort(II), JI.$reindexChildren(0), JI.isMovingItems = !1, this
      }
      splice(II, JI) {
        const iI = this[XI],
          pI = iI[DI],
          mI = iI.items,
          EI = iI.tmpItems,
          gI = iI.deletedIndexes,
          wI = mI.length,
          MI = EI.length;
        for (var uI = arguments.length, xI = new Array(uI > 2 ? uI - 2 : 0), kI = 2; kI < uI; kI++) xI[kI - 2] = arguments[kI];
        const eI = xI.length,
          PI = [];
        for (let rI = 0; rI < MI; rI++) !0 !== gI[rI] && PI.push(rI);
        let LI;
        if (wI > II) {
          void 0 === JI && (JI = wI - II);
          for (let mI = II; mI < II + JI; mI++) {
            const II = PI[mI],
              JI = iI.$isUnsentAdd(II);
            pI.delete(II, rI.DELETE), JI ? (LI ??= []).push(II) : gI[II] = !0
          }
        } else JI = 0;
        if (eI > 0) {
          const mI = PI[II] ?? wI,
            MI = Math.min(eI, JI);
          for (let II = 0; II < MI; II++) {
            const JI = mI + II;
            let iI;
            const wI = void 0 !== LI ? LI.indexOf(JI) : -1; - 1 !== wI ? (LI.splice(wI, 1), iI = rI.ADD) : iI = gI[JI] ? rI.DELETE_AND_ADD : rI.ADD, pI.indexedOperation(JI, iI), EI[JI] = xI[II], gI[JI] = !1, xI[II][DI]?.setParent(this, pI.root, JI)
          }
          const uI = eI - MI;
          if (uI > 0) {
            const II = mI + MI;
            pI.insertAt(II, uI);
            for (let JI = 0; JI < uI; JI++) xI[MI + JI][DI]?.setParent(this, pI.root, II + JI);
            gI.length > 0 && gI.splice(II, 0, ...new Array(uI).fill(!1)), EI.splice(II, 0, ...xI.slice(MI)), iI.$reindexChildren(II + uI)
          }
        }
        if (void 0 !== LI && LI.length > 0) {
          for (let II = LI.length - 1; II >= 0; II--) iI.$cancelAdd(LI[II], !1);
          iI.$reindexChildren(LI[0])
        }
        return pI.root?.enqueueChangeTree(pI), mI.splice(II, JI, ...xI)
      }
      unshift() {
        const II = this[XI],
          JI = II[DI];
        JI.unshift(arguments.length);
        for (let pI = 0; pI < arguments.length; pI++)(pI < 0 || arguments.length <= pI ? void 0 : arguments[pI])?.[DI]?.setParent(this, JI.root, pI);
        const iI = II.deletedIndexes;
        return iI.length > 0 && iI.unshift(...new Array(arguments.length).fill(!1)), II.tmpItems.unshift(...arguments), II.$reindexChildren(arguments.length), II.items.unshift(...arguments)
      }
      indexOf(II, JI) {
        return this.items.indexOf(II, JI)
      }
      lastIndexOf(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(II, JI)
      }
      every(II, JI) {
        return this.items.every(II, JI)
      }
      some(II, JI) {
        return this.items.some(II, JI)
      }
      forEach(II, JI) {
        return this.items.forEach(II, JI)
      }
      map(II, JI) {
        return this.items.map(II, JI)
      }
      filter(II, JI) {
        return this.items.filter(II, JI)
      }
      reduce(II, JI) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(II, JI) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(II, JI) {
        return this.items.find(II, JI)
      }
      findIndex(II, JI) {
        return this.items.findIndex(II, JI)
      }
      fill(II, JI, iI) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(II, JI, iI) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return rp
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(II, JI) {
        return this.items.includes(II, JI)
      }
      flatMap(II, JI) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(II) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(II, JI) {
        const iI = this.items.slice();
        return II < 0 && (II += this.length), iI[II] = JI, new rp(...iI)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(II) {
        return this.items.slice().sort(II)
      }
      toSpliced(II, JI) {
        for (var iI = arguments.length, pI = new Array(iI > 2 ? iI - 2 : 0), rI = 2; rI < iI; rI++) pI[rI - 2] = arguments[rI];
        const mI = this.items.slice();
        return mI.splice.apply(mI, arguments), mI
      }
      shuffle() {
        return this.move((II => {
          let JI = this.items.length;
          for (; 0 != JI;) {
            let II = Math.floor(Math.random() * JI);
            JI--, [this[JI], this[II]] = [this[II], this[JI]]
          }
        }))
      }
      move(II) {
        return this.isMovingItems = !0, II(this), this.isMovingItems = !1, this
      } [kI](II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = this[XI] ?? this;
        return JI || iI.deletedIndexes[II] ? iI.items[II] : iI.tmpItems[II] || iI.items[II]
      } [eI](II) {
        const JI = this[XI] ?? this;
        JI.items[II] = void 0, JI._needsCompaction = !0
      } [HI]() {
        const II = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, II), this.deletedIndexes.length = 0)
      } [hI]() {
        const II = this[XI] ?? this;
        II._needsCompaction && (II._needsCompaction = !1, II.items = II.items.filter((II => void 0 !== II)))
      } [PI](II, JI, iI) {
        const pI = this[XI] ?? this,
          rI = pI.items;
        let mI = !1;
        for (let EI = 0; EI < rI.length; EI++) {
          const gI = rI[EI];
          II.has(EI) ? iI(gI) : (mI = !0, JI(gI, EI), pI[eI](EI))
        }
        mI && pI[hI]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((II => "function" === typeof II.toJSON ? II.toJSON() : II))
      }
      clone(II) {
        let JI;
        return II ? (JI = new rp, JI.push(...this.items)) : JI = new rp(...this.map((II => II[DI] ? II.clone() : II))), JI
      }
    }
    KJ("array", {
      constructor: rp
    });
    class mp {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(II) {
        const JI = this.indexByKey[II];
        return void 0 === JI ? void 0 : JI
      }
      assign(II) {
        const JI = this.nextIndex++;
        return this.indexByKey[II] = JI, this.keyByIndex.set(JI, II), JI
      }
      snapshot(II, JI) {
        (this.snapshots ??= new Map).set(II, JI)
      }
      forgetSnapshot(II) {
        this.snapshots?.delete(II)
      }
      snapshotAt(II) {
        return this.snapshots?.get(II)
      }
      setIndex(II, JI) {
        this.keyByIndex.set(II, JI), this.indexByKey[JI] = II
      }
      keyOf(II) {
        return this.keyByIndex.get(II)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [II] of this.snapshots) {
            const JI = this.keyByIndex.get(II);
            void 0 !== JI && (delete this.indexByKey[JI], this.keyByIndex.delete(II))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Ep {
      [DI];
      [gI];
      childType;
      [LI];
      $items = new Map;
      journal = new mp;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= nJ()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= nJ()).priority = II
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[MI] = fi;
      static[uI] = zi;
      static COLLECTION_KIND = Oi;
      static[xI](II, JI, iI) {
        if (!iI || "string" === typeof II[LI]) return !0;
        const pI = II[kI](JI) ?? II.journal.snapshotAt(JI);
        return iI.isChangeTreeVisible(pI[DI])
      }
      static is(II) {
        return void 0 !== II.map
      }
      constructor(II) {
        if (Object.defineProperty(this, DI, {
            value: new bi(this),
            enumerable: !1,
            writable: !0
          }), this[LI] = void 0, II)
          if (II instanceof Map || II instanceof Ep) II.forEach(((II, JI) => this.set(JI, II)));
          else
            for (const JI in II) this.set(JI, II[JI])
      }
      static initializeForDecoder() {
        const II = Object.create(Ep.prototype);
        return II.$items = new Map, II.journal = new mp, II[LI] = void 0, Gi(II), II
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Ep
      }
      set(II, JI) {
        if (void 0 === JI || null === JI) throw new Error(`MapSchema#set('${II}', ${JI}): trying to set ${JI} value on '${II}'.`);
        "object" === typeof JI && this[LI] && Jp(JI, this[LI], this, II), II = II.toString();
        const iI = this[DI],
          pI = void 0 !== JI[DI],
          mI = this.journal;
        let EI, gI = mI.indexOf(II);
        if (void 0 !== gI) {
          EI = rI.REPLACE;
          const iI = this.$items.get(II);
          if (iI === JI) return;
          pI && (EI = rI.DELETE_AND_ADD, void 0 !== iI && iI[DI].root?.remove(iI[DI])), void 0 !== mI.snapshotAt(gI) && mI.forgetSnapshot(gI)
        } else gI = mI.assign(II), EI = rI.ADD;
        return this.$items.set(II, JI), EI === rI.ADD && iI.isStreamCollection ? void 0 !== iI.root && FJ(this, iI.root, gI) : iI.change(gI, EI), pI && JI[DI].setParent(this, iI.root, gI), this
      }
      get(II) {
        return this.$items.get(II)
      }
      getOrInsert(II, JI) {
        return this.$items.has(II) ? this.$items.get(II) : (this.set(II, JI), JI)
      }
      getOrInsertComputed(II, JI) {
        if (this.$items.has(II)) return this.$items.get(II);
        const iI = JI(II);
        return this.set(II, iI), iI
      }
      delete(II) {
        if (!this.$items.has(II)) return !1;
        const JI = this.journal.indexOf(II),
          iI = this.$items.get(II),
          pI = this[DI];
        if (pI.isStreamCollection) {
          const rI = pI.root;
          let mI = !1;
          return void 0 !== rI && (mI = NJ(this, rI, this[gI], JI)), void 0 !== iI?.[DI] && rI?.remove(iI[DI]), this.$items.delete(II), mI || this.journal.snapshot(JI, iI), !0
        }
        return this.journal.snapshot(JI, iI), pI.delete(JI), this.$items.delete(II)
      }
      clear() {
        const II = this[DI];
        II.discard(), II.forEachChild(((JI, iI) => {
          II.root?.remove(JI)
        })), this.journal.reset(), this.$items.clear(), II.operation(rI.CLEAR)
      } [qI]() {
        const II = this[DI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((II => II?.[qI]?.())), this.$items.clear(), this.journal.reset(), II.recycle(), this[gI] = void 0
      }
      has(II) {
        return this.$items.has(II)
      }
      forEach(II) {
        this.$items.forEach(II)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[DI].pause()
      }
      resumeTracking() {
        this[DI].resume()
      }
      untracked(II) {
        return this[DI].untracked(II)
      }
      get isTrackingPaused() {
        return this[DI].paused
      }
      setIndex(II, JI) {
        this.journal.setIndex(II, JI)
      }
      getIndex(II) {
        return this.journal.keyOf(II)
      } [kI](II) {
        const JI = this.journal.keyOf(II);
        return void 0 !== JI ? this.$items.get(JI) : void 0
      } [eI](II) {
        const JI = this.journal.keyOf(II);
        void 0 !== JI && (this.$items.delete(JI), this.journal.keyByIndex.delete(II))
      } [PI](II, JI, iI) {
        let pI = null;
        if (this.$items.forEach(((rI, mI) => {
            II.has(mI) ? iI(rI) : ((pI ??= new Set).add(mI), JI(rI, mI))
          })), null !== pI) {
          pI.forEach((II => {
            this.$items.delete(II), delete this.journal.indexByKey[II]
          }));
          const II = [];
          this.journal.keyByIndex.forEach(((JI, iI) => {
            pI.has(JI) && II.push(iI)
          }));
          for (let JI = 0; JI < II.length; JI++) this.journal.keyByIndex.delete(II[JI])
        }
      } [HI]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(II) {
        WJ(this, II)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (II => {
          let [JI, iI] = II;
          return [JI, "function" === typeof iI.toJSON ? iI.toJSON() : iI]
        })))
      }
      clone(II) {
        let JI;
        return II ? JI = Object.assign(new Ep, this) : (JI = new Ep, this.forEach(((II, iI) => {
          II[DI] ? JI.set(iI, II.clone()) : JI.set(iI, II)
        }))), JI
      }
    }
    KJ("map", {
      constructor: Ep
    });
    class gp {
      [DI];
      [gI];
      [LI];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= nJ()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= nJ()).priority = II
      }
      static[MI] = si;
      static[uI] = zi;
      static COLLECTION_KIND = Qi;
      static[xI](II, JI, iI) {
        return !iI || "string" === typeof II[LI] || iI.isChangeTreeVisible((II[kI](JI) ?? II.deletedItems[JI])[DI])
      }
      static is(II) {
        return void 0 !== II.collection
      }
      constructor(II) {
        Object.defineProperty(this, DI, {
          value: new bi(this),
          enumerable: !1,
          writable: !0
        }), this[LI] = void 0, II && II.forEach((II => this.add(II)))
      }
      static initializeForDecoder() {
        const II = Object.create(gp.prototype);
        return II.$items = new Map, II.deletedItems = {}, II.$refId = 0, II[LI] = void 0, Gi(II), II
      }
      add(II) {
        const JI = this.$refId++,
          iI = this[DI];
        return this.$items.set(JI, II), iI.isStreamCollection ? void 0 !== iI.root && FJ(this, iI.root, JI) : iI.change(JI), void 0 !== II[DI] && II[DI].setParent(this, iI.root, JI), JI
      }
      at(II) {
        const JI = Array.from(this.$items.keys())[II];
        return this.$items.get(JI)
      }
      entries() {
        return this.$items.entries()
      }
      delete(II) {
        const JI = this.$items.entries();
        let iI, pI;
        for (;
          (pI = JI.next()) && !pI.done;)
          if (II === pI.value[1]) {
            iI = pI.value[0];
            break
          } if (void 0 === iI) return !1;
        const rI = this[DI];
        if (rI.isStreamCollection) {
          const II = rI.root,
            JI = this.$items.get(iI);
          return void 0 !== II && NJ(this, II, this[gI], iI), void 0 !== JI?.[DI] && II?.remove(JI[DI]), this.deletedItems[iI] = JI, this.$items.delete(iI)
        }
        return this.deletedItems[iI] = rI.delete(iI), this.$items.delete(iI)
      }
      clear() {
        const II = this[DI];
        II.discard(), II.forEachChild(((JI, iI) => {
          II.root?.remove(JI)
        })), this.$items.clear(), II.operation(rI.CLEAR)
      } [qI]() {
        const II = this[DI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((II => II?.[qI]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, II.recycle(), this[gI] = void 0
      }
      has(II) {
        return Array.from(this.$items.values()).some((JI => JI === II))
      }
      forEach(II) {
        this.$items.forEach(((JI, iI, pI) => II(JI, iI, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[DI].pause()
      }
      resumeTracking() {
        this[DI].resume()
      }
      untracked(II) {
        return this[DI].untracked(II)
      }
      get isTrackingPaused() {
        return this[DI].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(II, JI) {}
      getIndex(II) {
        return II
      } [kI](II) {
        return this.$items.get(II)
      } [eI](II) {
        this.$items.delete(II)
      } [PI](II, JI, iI) {
        let pI = null;
        if (this.$items.forEach(((rI, mI) => {
            II.has(mI) ? iI(rI) : ((pI ??= []).push(mI), JI(rI, mI))
          })), null !== pI)
          for (let rI = 0; rI < pI.length; rI++) this[eI](pI[rI])
      } [HI]() {
        for (const II in this.deletedItems) delete this.deletedItems[II]
      }
      _dropView(II) {
        WJ(this, II)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach(((JI, iI) => {
          II.push("function" === typeof JI.toJSON ? JI.toJSON() : JI)
        })), II
      }
      clone(II) {
        let JI;
        return II ? JI = Object.assign(new gp, this) : (JI = new gp, this.forEach((II => {
          II[DI] ? JI.add(II.clone()) : JI.add(II)
        }))), JI
      }
    }
    KJ("collection", {
      constructor: gp
    });
    class wp {
      [DI];
      [gI];
      [LI];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= nJ()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= nJ()).priority = II
      }
      static[MI] = si;
      static[uI] = zi;
      static COLLECTION_KIND = Ri;
      static[xI](II, JI, iI) {
        return !iI || "string" === typeof II[LI] || iI.isVisible((II[kI](JI) ?? II.deletedItems[JI])[DI])
      }
      static is(II) {
        return void 0 !== II.set
      }
      constructor(II) {
        Object.defineProperty(this, DI, {
          value: new bi(this),
          enumerable: !1,
          writable: !0
        }), this[LI] = void 0, II && II.forEach((II => this.add(II)))
      }
      static initializeForDecoder() {
        const II = Object.create(wp.prototype);
        return II.$items = new Map, II.deletedItems = {}, II.$refId = 0, II[LI] = void 0, Gi(II), II
      }
      add(II) {
        if (this.has(II)) return !1;
        const JI = this.$refId++,
          iI = this[DI];
        return this.$items.set(JI, II), iI.isStreamCollection ? void 0 !== iI.root && FJ(this, iI.root, JI) : iI.change(JI, rI.ADD), void 0 !== II[DI] && II[DI].setParent(this, iI.root, JI), JI
      }
      entries() {
        return this.$items.entries()
      }
      delete(II) {
        const JI = this.$items.entries();
        let iI, pI;
        for (;
          (pI = JI.next()) && !pI.done;)
          if (II === pI.value[1]) {
            iI = pI.value[0];
            break
          } if (void 0 === iI) return !1;
        const rI = this[DI];
        if (rI.isStreamCollection) {
          const II = rI.root,
            JI = this.$items.get(iI);
          return void 0 !== II && NJ(this, II, this[gI], iI), void 0 !== JI?.[DI] && II?.remove(JI[DI]), this.deletedItems[iI] = JI, this.$items.delete(iI)
        }
        return this.deletedItems[iI] = rI.delete(iI), this.$items.delete(iI)
      }
      clear() {
        const II = this[DI];
        II.discard(), this.$items.clear(), II.operation(rI.CLEAR)
      } [qI]() {
        const II = this[DI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((II => II?.[qI]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, II.recycle(), this[gI] = void 0
      }
      has(II) {
        const JI = this.$items.values();
        let iI, pI = !1;
        for (;
          (iI = JI.next()) && !iI.done;)
          if (II === iI.value) {
            pI = !0;
            break
          } return pI
      }
      forEach(II) {
        this.$items.forEach(((JI, iI, pI) => II(JI, iI, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[DI].pause()
      }
      resumeTracking() {
        this[DI].resume()
      }
      untracked(II) {
        return this[DI].untracked(II)
      }
      get isTrackingPaused() {
        return this[DI].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(II, JI) {}
      getIndex(II) {
        return II
      } [kI](II) {
        return this.$items.get(II)
      } [eI](II) {
        this.$items.delete(II)
      } [PI](II, JI, iI) {
        let pI = null;
        if (this.$items.forEach(((rI, mI) => {
            II.has(mI) ? iI(rI) : ((pI ??= []).push(mI), JI(rI, mI))
          })), null !== pI)
          for (let rI = 0; rI < pI.length; rI++) this[eI](pI[rI])
      } [HI]() {
        for (const II in this.deletedItems) delete this.deletedItems[II]
      }
      _dropView(II) {
        WJ(this, II)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach(((JI, iI) => {
          II.push("function" === typeof JI.toJSON ? JI.toJSON() : JI)
        })), II
      }
      clone(II) {
        let JI;
        return II ? JI = Object.assign(new wp, this) : (JI = new wp, this.forEach((II => {
          II[DI] ? JI.add(II.clone()) : JI.add(II)
        }))), JI
      }
    }
    KJ("set", {
      constructor: wp
    });
    class Mp {
      [DI];
      [gI];
      [LI];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= nJ()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= nJ()).priority = II
      }
      static $isStream = !0;
      static[MI] = si;
      static[uI] = zi;
      static COLLECTION_KIND = Ui;
      static[xI](II, JI, iI) {
        if (!iI) return !0;
        const pI = II[kI](JI);
        return void 0 !== pI && iI.isVisible(pI[DI])
      }
      static is(II) {
        return II && void 0 !== II.stream
      }
      constructor() {
        Object.defineProperty(this, DI, {
          value: new bi(this),
          enumerable: !1,
          writable: !0
        }), this[LI] = void 0
      }
      static initializeForDecoder() {
        const II = Object.create(Mp.prototype);
        return II.$items = new Map, II.$nextPosition = 0, II._itemIndex = new Map, II[LI] = void 0, Gi(II), II
      }
      add(II) {
        if (this._itemIndex.has(II)) return -1;
        const JI = this.$nextPosition++;
        this.$items.set(JI, II), this._itemIndex.set(II, JI);
        const iI = this[DI].root;
        return void 0 !== II[DI] && II[DI].setParent(this, iI, JI), void 0 !== iI && FJ(this, iI, JI), JI
      }
      remove(II) {
        const JI = this._itemIndex.get(II);
        if (void 0 === JI) return !1;
        this._itemIndex.delete(II), this.$items.delete(JI);
        const iI = this[DI].root;
        return void 0 !== iI && (NJ(this, iI, this[gI], JI), void 0 !== II[DI] && iI.remove(II[DI])), !0
      }
      has(II) {
        return this._itemIndex.has(II)
      }
      clear() {
        const II = this[DI].root;
        if (void 0 !== II) {
          ! function(II, JI, iI) {
            const pI = II._stream;
            if (void 0 !== pI) {
              pI.broadcastPending.clear();
              for (const II of pI.sentBroadcast) pI.broadcastDeletes.add(II);
              pI.sentBroadcast.clear(), JI.forEachActiveView((II => {
                pI.pendingByView.get(II.id)?.clear();
                const JI = pI.sentByView.get(II.id);
                if (void 0 !== JI && JI.size > 0) {
                  let pI = II.changes.get(iI);
                  void 0 === pI && (pI = new Map, II.changes.set(iI, pI));
                  for (const II of JI) pI.set(II, rI.DELETE);
                  JI.clear()
                }
              }))
            }
          }(this, II, this[gI]);
          for (const JI of this.$items.values()) void 0 !== JI[DI] && II.remove(JI[DI])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(II) {
        for (const [JI, iI] of this.$items) II(iI, JI, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(II, JI) {}
      getIndex(II) {
        return II
      } [kI](II) {
        return this.$items.get(II)
      } [eI](II) {
        const JI = this.$items.get(II);
        void 0 !== JI && (this._itemIndex.delete(JI), this.$items.delete(II))
      } [PI]() {} [HI]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach((JI => {
          II.push("function" === typeof JI?.toJSON ? JI.toJSON() : JI)
        })), II
      }
      clone(II) {
        if (II) {
          return Object.assign(new Mp, this)
        }
        const JI = new Mp;
        return JI.maxPerTick = this.maxPerTick, this.forEach((II => {
          JI.add("function" === typeof II?.clone ? II.clone() : II)
        })), JI
      }
      _dropView(II) {
        WJ(this, II)
      }
      _unregister() {}
    }
    KJ("stream", {
      constructor: Mp
    });
    class xp {
      [KI] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(II) {
        this._type = II
      }
      default (II) {
        return this._default = II, this._hasDefault = !0, this
      }
      view(II) {
        return this._view = II ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const II = this._type;
        if (II && "object" === typeof II && void 0 !== II.array) throw new Error(cJ);
        return this._stream = !0, this
      }
      priority(II) {
        return this._streamPriority = II, this
      }
      deprecated() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = II, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function kp(II) {
      return null != II && !0 === II[KI]
    }

    function ep(II) {
      return () => new xp(II)
    }

    function Pp(II) {
      if (kp(II)) {
        const JI = II._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof JI?`use the type name instead: t.array("${JI}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return II
    }

    function Dp(II) {
      return new xp({
        quantized: jJ(II)
      })
    }
    const Lp = Object.freeze({
        string: ep("string"),
        number: ep("number"),
        boolean: ep("boolean"),
        int8: ep("int8"),
        uint8: ep("uint8"),
        int16: ep("int16"),
        uint16: ep("uint16"),
        int32: ep("int32"),
        uint32: ep("uint32"),
        int64: ep("int64"),
        uint64: ep("uint64"),
        float32: ep("float32"),
        float64: ep("float64"),
        bigint64: ep("bigint64"),
        biguint64: ep("biguint64"),
        ref: II => new xp(II),
        array: II => new xp({
          array: Pp(II)
        }),
        map: II => new xp({
          map: Pp(II)
        }),
        set: II => new xp({
          set: Pp(II)
        }),
        collection: II => new xp({
          collection: Pp(II)
        }),
        stream: II => {
          const JI = new xp({
            stream: Pp(II)
          });
          return JI._stream = !0, JI
        },
        quantized: Dp,
        angle: II => Dp({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: II?.bits ?? 16
        })
      }),
      Xp = -1;

    function Hp(II) {
      return SJ.register(II), II
    }

    function qp() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xp;
      return function(JI, iI) {
        const pI = QJ.initialize(JI.constructor);
        QJ.setTag(pI, iI, II)
      }
    }

    function hp(II, JI) {
      const iI = QJ.initialize(II.constructor);
      QJ.setUnreliable(iI, JI)
    }

    function Zp(II, JI) {
      const iI = QJ.initialize(II.constructor);
      QJ.setPatchOnly(iI, JI)
    }

    function Kp(II, JI) {
      const iI = QJ.initialize(II.constructor);
      QJ.setFullStateOnly(iI, JI)
    }

    function yp(II, JI) {
      return function(iI, pI) {
        const rI = iI.constructor;
        if (!II) throw new Error(`${rI.name}: @type() reference provided for "${pI}" is undefined. Make sure you don't have any circular dependencies.`);
        II = dJ(II, `${rI.name}.${pI}`), SJ.register(rI);
        const mI = Object.getPrototypeOf(rI)[Symbol.metadata],
          EI = QJ.initialize(rI);
        let gI = EI[pI];
        if (void 0 !== EI[gI]) {
          if (EI[gI].deprecated) return;
          if (void 0 !== EI[gI].type) {
            const II = new Error(`@colyseus/schema: Duplicate '${pI}' definition on '${rI.name}'.\nCheck @type() annotation`);
            throw new Error(`${II.message} ${II.stack.split("\n")[4].trim()}`)
          }
        } else gI = EI[CI] ?? (mI && mI[CI]) ?? -1, gI++;
        if (JI && JI.manual) QJ.addField(EI, gI, pI, II, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: JI,
            childType: iI
          } = TJ(II);
          QJ.addField(EI, gI, pI, II, np(pI, gI, iI, JI))
        }
        EI[yI][pI] && Object.defineProperty(iI, pI, EI[yI][pI]), ("string" === typeof II || oJ(II)) && (EI[nI] || Object.defineProperty(EI, nI, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), EI[nI][gI] = "string" === typeof II ? JJ[II] : tJ(II.quantized))
      }
    }
    const cp = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function np(II, JI, iI, pI) {
      let mI;
      return mI = pI ? function(II, JI, iI, pI) {
        const mI = pI.constructor === rp,
          EI = pI.constructor === Ep;
        return function(II) {
          const pI = this[ZI],
            gI = pI[JI];
          if (II !== gI) {
            if (void 0 !== II && null !== II) {
              if (!mI || II instanceof rp)
                if (!EI || II instanceof Ep) II[LI] = iI;
                else {
                  const JI = new Ep;
                  if (JI[LI] = iI, II instanceof Map) II.forEach(((II, iI) => JI.set(iI, II)));
                  else
                    for (const iI in II) JI.set(iI, II[iI]);
                  II = JI
                }
              else {
                const JI = new rp;
                JI[LI] = iI, JI.push(...II), II = JI
              }
              const pI = this[DI],
                MI = this.constructor;
              void 0 !== gI && null !== gI && gI[DI] ? (pI.root?.remove(gI[DI]), MI[wI](pI, JI, rI.DELETE_AND_ADD)) : MI[wI](pI, JI, rI.ADD), II[DI]?.setParent(this, pI.root, JI)
            } else void 0 !== gI && null !== gI && this[DI].delete(JI);
            pI[JI] = II
          }
        }
      }(0, JI, iI, pI) : "string" === typeof iI ? function(II, JI, iI) {
        const pI = cp[iI],
          mI = "string" === iI,
          EI = "boolean" === iI;
        return function(iI) {
          const gI = this[ZI],
            MI = gI[JI];
          if (iI !== MI) {
            if (void 0 !== iI && null !== iI) {
              if (!EI && void 0 !== pI && typeof iI !== pI && (!mI || null !== iI)) {
                const JI = iI && iI.constructor ? ` (${iI.constructor.name})` : "";
                throw new Ip(`a '${pI}' was expected, but '${JSON.stringify(iI)}'${JI} was provided in ${this.constructor.name}#${II}`)
              }
              this.constructor[wI](this[DI], JI, rI.ADD)
            } else void 0 !== MI && null !== MI && this[DI].delete(JI);
            gI[JI] = iI
          }
        }
      }(II, JI, iI) : oJ(iI) ? function(II, JI, iI) {
        return function(pI) {
          const mI = this[ZI],
            EI = mI[JI];
          if (void 0 !== pI && null !== pI) {
            if ("number" !== typeof pI) throw new Ip(`a 'number' was expected, but '${JSON.stringify(pI)}' was provided in ${this.constructor.name}#${II}`);
            if ((pI = sJ(iI, fJ(iI, pI))) === EI) return;
            this.constructor[wI](this[DI], JI, rI.ADD)
          } else {
            if (pI === EI) return;
            void 0 !== EI && null !== EI && this[DI].delete(JI)
          }
          mI[JI] = pI
        }
      }(II, JI, iI.quantized) : function(II, JI, iI) {
        return function(pI) {
          const mI = this[ZI],
            EI = mI[JI];
          if (pI !== EI) {
            if (void 0 !== pI && null !== pI) {
              Jp(pI, iI, this, II);
              const mI = this[DI],
                gI = this.constructor;
              void 0 !== EI && null !== EI && EI[DI] ? (mI.root?.remove(EI[DI]), gI[wI](mI, JI, rI.DELETE_AND_ADD)) : gI[wI](mI, JI, rI.ADD), pI[DI]?.setParent(this, mI.root, JI)
            } else void 0 !== EI && null !== EI && this[DI].delete(JI);
            mI[JI] = pI
          }
        }
      }(II, JI, iI), {
        get: function() {
          return this[ZI][JI]
        },
        set: mI,
        enumerable: !0,
        configurable: !0
      }
    }

    function Cp() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(JI, iI) {
        const pI = QJ.initialize(JI.constructor);
        QJ.setDeprecated(pI, iI), II && (pI[yI] ??= {}, pI[yI][iI] = {
          get: function() {
            throw new Error(`${iI} is deprecated.`)
          },
          set: function(II) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(JI, iI, pI[yI][iI]))
      }
    }
    let Fp = !1;

    function Np(II, JI, iI) {
      Fp || (Fp = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let pI in JI) yp(JI[pI], iI)(II.prototype, pI);
      return II
    }

    function Ap(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bp;
      if (null == II || "object" !== typeof II) throw new Error(`schema(): first argument must be a fields object (got ${typeof II}).`);
      const pI = {},
        rI = {},
        mI = {},
        EI = {},
        gI = (II, JI) => {
          if (JI.hasDefault)((II, JI) => {
            "function" === typeof JI ? EI[II] = JI : JI && "function" === typeof JI.clone ? EI[II] = () => JI.clone() : mI[II] = JI
          })(II, JI.default);
          else if (!JI.optional) {
            const iI = function(II) {
              if (II && "object" === typeof II) {
                if (void 0 !== II.array) return () => new rp;
                if (void 0 !== II.map) return () => new Ep;
                if (void 0 !== II.set) return () => new wp;
                if (void 0 !== II.collection) return () => new gp;
                if (void 0 !== II.stream) return () => new Mp
              } else if ("function" === typeof II && bp.is(II) && (!II.prototype.initialize || 0 === II.prototype.initialize.length)) return () => new II
            }(JI.type);
            iI && (EI[II] = iI)
          }
        },
        wI = {},
        MI = [],
        uI = [],
        xI = {},
        kI = [],
        eI = [],
        PI = {},
        DI = [];
      for (const ZI in II) {
        const iI = II[ZI],
          mI = `schema(${JI?`'${JI}'`:""}): field '${ZI}'`;
        if (kp(iI)) {
          const II = iI.toDefinition();
          if (II.noSync) {
            if (void 0 !== II.view || II.unreliable || II.patchOnly || II.fullStateOnly || II.stream) throw new Error(`${mI} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            gI(ZI, II);
            continue
          }
          if (II.patchOnly && II.fullStateOnly) throw new Error(`${mI} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const JI = dJ(II.type, mI);
          if ("function" === typeof JI && !bp.is(JI)) throw new Error(`${mI} is a synced ref to non-Schema class '${JI.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          pI[ZI] = JI, void 0 !== II.view && (wI[ZI] = II.view), II.unreliable && MI.push(ZI), II.patchOnly && uI.push(ZI), II.deprecated && (xI[ZI] = II.deprecatedThrows), II.fullStateOnly && kI.push(ZI), II.stream && eI.push(ZI), void 0 !== II.streamPriority && (PI[ZI] = II.streamPriority), II.optional && DI.push(ZI), gI(ZI, II)
        } else {
          if ("function" !== typeof iI) throw new Error(`${mI} must be a t.* builder, Schema subclass, or method (got ${typeof iI}).`);
          bp.is(iI) ? (pI[ZI] = iI, iI.prototype.initialize && 0 !== iI.prototype.initialize.length || (EI[ZI] = () => new iI)) : rI[ZI] = iI
        }
      }
      const LI = II => {
          for (const JI in mI) II[JI] = mI[JI];
          for (const JI in EI) II[JI] = EI[JI]()
        },
        XI = () => {
          const II = {};
          return LI(II), II
        },
        HI = "function" === typeof rI.initialize,
        qI = rI.initialize ?? iI._initialize,
        hI = class extends iI {
          constructor() {
            for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
            const rI = JI[0];
            void 0 === rI ? (super(), LI(this)) : super(Object.assign(XI(), HI ? (II => {
              const JI = Object.keys(pI),
                iI = {};
              for (const pI in II) JI.includes(pI) || (iI[pI] = II[pI]);
              return iI
            })(rI) : rI)), qI && new.target === hI && qI.apply(this, JI)
          }
        };
      JI && Object.defineProperty(hI, "name", {
        value: JI
      }), QJ.setFields(hI, pI), hI._getDefaultValues = XI, hI._initialize = qI, Object.assign(hI.prototype, rI);
      for (const ZI in wI) qp(wI[ZI])(hI.prototype, ZI);
      for (const ZI of MI) hp(hI.prototype, ZI);
      for (const ZI of uI) Zp(hI.prototype, ZI);
      for (const ZI in xI) Cp(xI[ZI])(hI.prototype, ZI);
      if (kI.length > 0 || eI.length > 0) {
        const II = hI[Symbol.metadata];
        for (const JI of kI) QJ.setFullStateOnly(II, JI);
        for (const JI of eI) QJ.setStream(II, JI);
        for (const JI in PI) QJ.setStreamPriority(II, JI, PI[JI])
      }
      if (DI.length > 0) {
        const II = hI[Symbol.metadata];
        for (const JI of DI) II[II[JI]].optional = !0
      }
      return hI.extend = (II, JI) => Ap(II, JI, hI), hI
    }

    function Vp(II) {
      const JI = II[DI].root,
        iI = {
          ops: {},
          refs: []
        };
      let pI = JI.changes.next;
      for (; pI;) {
        const II = pI.changeTree;
        void 0 !== II ? (iI.refs.push(`refId#${II.ref[gI]}`), II.forEach(((II, JI) => {
          if (II < 0 || !JI) return;
          const pI = rI[JI];
          iI.ops[pI] || (iI.ops[pI] = 0), iI.ops[pI]++
        })), pI = pI.next) : pI = pI.next
      }
      return iI
    }
    class bp {
      static[MI] = oi;
      static[uI] = vi;
      [gI];
      [ZI];
      static initialize(II) {
        Object.defineProperty(II, DI, {
          value: new bi(II),
          enumerable: !1,
          writable: !0
        }), II[ZI] = []
      }
      static initializeForDecoder() {
        const II = Object.create(this.prototype);
        return Gi(II), II[ZI] = [], II
      }
      static reset(II) {
        const JI = II?.[DI];
        if (void 0 === JI || "function" !== typeof JI.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== JI.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${II.constructor.name}) with multiple parents.`);
        II[qI]()
      } [qI]() {
        const II = this.constructor[Symbol.metadata],
          JI = II?.[FI] ?? [],
          iI = this[ZI];
        for (let pI = 0; pI < JI.length; pI++) {
          const II = iI[JI[pI]];
          II?.[qI]?.()
        }
        this[DI].recycle(), this[gI] = void 0
      }
      static is(II) {
        const JI = II[Symbol.metadata];
        return "object" === typeof JI && null !== JI
      }
      static isSchema(II) {
        return "function" === typeof II?.assign
      }
      static[wI](II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rI.ADD;
        II.change(JI, iI)
      }
      static[xI](II, JI, iI) {
        const pI = II.constructor[Symbol.metadata],
          rI = pI[JI]?.tag;
        return void 0 === iI ? void 0 === rI : void 0 === rI || (rI === Xp ? iI.isChangeTreeVisible(II[DI]) : iI.hasTagOnTree(II[DI], rI))
      }
      constructor(II) {
        bp.initialize(this), II && bp.assignProps(this, II)
      }
      assign(II) {
        return bp.assignProps(this, II), this
      }
      static assignProps(II, JI) {
        const iI = II.constructor[Symbol.metadata];
        if (iI && void 0 !== iI[CI])
          for (let rI = 0; rI <= iI[CI]; rI++) {
            const pI = iI[rI];
            if (!pI) continue;
            const mI = JI[pI.name];
            void 0 !== mI && (II[pI.name] = mI)
          }
        const pI = Object.keys(JI);
        for (let rI = 0; rI < pI.length; rI++) {
          const mI = pI[rI];
          iI && void 0 !== iI[mI] || (II[mI] = JI[mI])
        }
      }
      restore(II) {
        const JI = this.constructor[Symbol.metadata];
        for (const iI in JI) {
          const pI = JI[iI],
            rI = pI.name,
            mI = pI.type,
            EI = II[rI];
          if (void 0 !== EI && null !== EI)
            if ("string" === typeof mI) this[rI] = EI;
            else if (bp.is(mI)) {
            const II = new mI;
            II.restore(EI), this[rI] = II
          } else if ("object" === typeof mI) {
            const II = Object.keys(mI)[0],
              JI = mI[II];
            if ("map" === II) {
              const II = this[rI];
              for (const iI in EI)
                if (bp.is(JI)) {
                  const pI = new JI;
                  pI.restore(EI[iI]), II.set(iI, pI)
                } else II.set(iI, EI[iI])
            } else if ("array" === II) {
              const II = this[rI];
              for (let iI = 0; iI < EI.length; iI++)
                if (bp.is(JI)) {
                  const pI = new JI;
                  pI.restore(EI[iI]), II.push(pI)
                } else II.push(EI[iI])
            }
          }
        }
        return this
      }
      setDirty(II, JI) {
        const iI = this.constructor[Symbol.metadata];
        this[DI].change(iI[iI[II]].index, JI)
      }
      pauseTracking() {
        this[DI].pause()
      }
      resumeTracking() {
        this[DI].resume()
      }
      untracked(II) {
        return this[DI].untracked(II)
      }
      get isTrackingPaused() {
        return this[DI].paused
      }
      clone() {
        const II = Object.create(this.constructor.prototype);
        bp.initialize(II);
        const JI = this.constructor[Symbol.metadata];
        for (const iI in JI) {
          const pI = JI[iI].name;
          "object" === typeof this[pI] && "function" === typeof this[pI]?.clone ? II[pI] = this[pI].clone() : II[pI] = this[pI]
        }
        return II
      }
      toJSON() {
        const II = {},
          JI = this.constructor[Symbol.metadata];
        for (const iI in JI) {
          const pI = JI[iI],
            rI = pI.name;
          pI.deprecated || null === this[rI] || "undefined" === typeof this[rI] || (II[rI] = "function" === typeof this[rI].toJSON ? this[rI].toJSON() : this[rI])
        }
        return II
      }
      discardAllChanges() {
        this[DI].discardAll()
      } [kI](II) {
        return this[this.constructor[Symbol.metadata][II].name]
      } [eI](II) {
        this[this.constructor[Symbol.metadata][II].name] = void 0
      }
      static debugRefIds(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pI = arguments.length > 3 ? arguments[3] : void 0,
          rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const mI = JI ? ` - ${JSON.stringify(II.toJSON())}` : "",
          EI = II[DI],
          wI = II[gI],
          MI = pI ? pI.root.refCount[wI] : EI.refCount,
          uI = MI > 1 ? ` [\xd7${MI}]` : "";
        let xI = `${function(II){return new Array(II).fill(0).map(((JI,iI)=>iI===II-1?"\u2514\u2500 ":"   ")).join("")}(iI)}${rI}${II.constructor.name} (refId: ${wI})${uI}${mI}\n`;
        return EI.forEachChild(((rI, mI) => {
          let EI = mI;
          "number" === typeof mI && II.$indexes && (EI = II.$indexes.get(mI) ?? mI);
          const gI = void 0 !== II.forEach && void 0 !== EI ? `["${EI}"]: ` : "";
          xI += this.debugRefIds(rI.ref, JI, iI + 1, pI, gI)
        })), xI
      }
      static debugRefIdEncodingOrder(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const iI = [],
          pI = II[DI];
        if ("changes" === JI) {
          let II = pI.root.changes?.next;
          for (; II;) II.changeTree && iI.push(II.changeTree.ref[gI]), II = II.next;
          return iI
        }
        const rI = "allFilteredChanges" === JI,
          mI = new Set,
          EI = II => {
            mI.has(II) || (mI.add(II), II.isFiltered === rI && iI.push(II.ref[gI]), II.forEachChild(((II, JI) => EI(II))))
          };
        return EI(pI), iI
      }
      static debugRefIdsFromDecoder(II) {
        return this.debugRefIds(II.state, !1, 0, II)
      }
      static debugChanges(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const iI = II[DI],
          pI = JI ? "allChanges" : "changes";
        let mI = `${II.constructor.name} (${II[gI]}) -> .${pI}:\n`;
        return JI ? iI.forEachLive((II => {
          mI += `- [${II}]: ADD (${JSON.stringify(iI.getValue(Number(II),!0))})\n`
        })) : iI.forEach(((II, JI) => {
          II < 0 || !JI || (mI += `- [${II}]: ${rI[JI]} (${JSON.stringify(iI.getValue(Number(II),!1))})\n`)
        })), mI
      }
    }
    mI(bp);
    const Wp = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Gp {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const II = {};
        for (const JI in this.changeTrees) II[JI] = this.changeTrees[JI].refCount;
        return II
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(II) {
        this.types.hasFilters && (II.flags & Ai || (II.flags |= Ai, this.pendingFilterRefresh.push(II)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(II) {
        this._freeViewIds.push(II)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(II) {
        this.activeViews.set(II.id, new WeakRef(II))
      }
      unregisterView(II) {
        this.activeViews.delete(II.id);
        const JI = II.id;
        for (const iI of this.streamTrees) iI._dropView(JI)
      }
      forEachActiveView(II) {
        for (const [JI, iI] of this.activeViews) {
          const pI = iI.deref();
          if (void 0 !== pI) II(pI);
          else {
            this.activeViews.delete(JI);
            for (const II of this.streamTrees) II._dropView(JI)
          }
        }
      }
      registerStream(II) {
        this.streamTrees.add(II)
      }
      unregisterStream(II) {
        this.streamTrees.delete(II)
      }
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = II, this.nextUniqueId = JI
      }
      add(II) {
        const JI = II.ref;
        void 0 === JI[gI] && (Wp.value = this.nextUniqueId++, Object.defineProperty(JI, gI, Wp));
        const iI = JI[gI],
          pI = void 0 === this.changeTrees[iI];
        pI && (this.changeTrees[iI] = II), II.needsRestage && (II.needsRestage = !1, II.forEachLiveWithCtx(II, ii));
        const rI = pI ? 0 : II.refCount;
        return II.refCount = rI + 1, rI > 0 && this.enqueueFilterRefresh(II), pI
      }
      remove(II) {
        const JI = II.refCount - 1;
        if (JI <= 0) {
          if (II.root = void 0, delete this.changeTrees[II.ref[gI]], II.isStreamCollection) {
            const JI = II.ref;
            JI._unregister?.(), this.unregisterStream(JI)
          }
          this.removeFromQueue(II), this.removeFromUnreliableQueue(II), II.refCount = 0, II.needsRestage = !0, II.forEachChild(((JI, iI) => {
            JI.removeParent(II.ref) && (void 0 === JI.parentRef || JI.refCount > 0 ? this.remove(JI) : this.moveNextToParent(JI))
          }))
        } else II.refCount = JI, this.enqueueFilterRefresh(II), this.recursivelyMoveNextToParent(II);
        return JI
      }
      recursivelyMoveNextToParent(II) {
        this.moveNextToParent(II), II.forEachChild(((II, JI) => this.recursivelyMoveNextToParent(II)))
      }
      moveNextToParent(II) {
        II.changesNode && this._moveNextToParentInList(this.changes, II, II.changesNode, "changesNode"), II.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, II, II.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(II, JI, iI, pI) {
        const rI = JI.parent;
        if (!rI || !rI[DI]) return;
        const mI = rI[DI][pI];
        mI && mI !== iI && (iI.position > mI.position || (iI.prev ? iI.prev.next = iI.next : II.next = iI.next, iI.next ? iI.next.prev = iI.prev : II.tail = iI.prev, iI.prev = II.tail, iI.next = void 0, II.tail.next = iI, II.tail = iI, iI.position = II.nextPosition++))
      }
      enqueueChangeTree(II) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.changesNode) || (II.changesNode = this._appendToList(this.changes, II))
      }
      enqueueUnreliable(II) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.unreliableChangesNode) || (II.unreliableChangesNode = this._appendToList(this.unreliableChanges, II))
      }
      _appendToList(II, JI) {
        const iI = this._nodePool;
        let pI;
        return iI.length > 0 ? (pI = iI.pop(), pI.changeTree = JI, pI.next = void 0, pI.prev = void 0) : pI = {
          changeTree: JI,
          next: void 0,
          prev: void 0,
          position: 0
        }, II.next ? (pI.prev = II.tail, II.tail.next = pI, II.tail = pI) : (II.nextPosition = 0, II.next = pI, II.tail = pI), pI.position = II.nextPosition++, pI
      }
      releaseNode(II) {
        II.changeTree = void 0, II.prev = void 0, II.next = void 0, this._nodePool.push(II)
      }
      removeFromQueue(II) {
        return this._removeNode(this.changes, II, II.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(II) {
        return this._removeNode(this.unreliableChanges, II, II.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(II, JI, iI, pI) {
        return !(!iI || iI.changeTree !== JI) && (iI.prev ? iI.prev.next = iI.next : II.next = iI.next, iI.next ? iI.next.prev = iI.prev : II.tail = iI.prev, JI[pI] = void 0, this.releaseNode(iI), !0)
      }
    }

    function jp(II, JI) {
      if (-1 === JI || JI >= II.length) return !1;
      const iI = II.length - 1;
      for (let pI = JI; pI < iI; pI++) II[pI] = II[pI + 1];
      return II.length = iI, !0
    }

    function op(II, JI, iI) {
      const pI = ~iI,
        rI = II.changeTrees;
      for (const mI in rI) {
        const II = rI[mI],
          iI = II.visibleViews;
        void 0 !== iI && JI < iI.length && (iI[JI] &= pI);
        const EI = II.subscribedViews;
        void 0 !== EI && JI < EI.length && (EI[JI] &= pI);
        const gI = II.tagViews;
        void 0 !== gI && gI.forEach((II => {
          JI < II.length && (II[JI] &= pI)
        }))
      }
    }
    const fp = new FinalizationRegistry((II => {
      let {
        root: JI,
        id: iI,
        slot: pI,
        bit: rI
      } = II;
      op(JI, pI, rI), JI.activeViews.delete(iI);
      for (const mI of JI.streamTrees) mI._dropView(iI);
      JI.releaseViewId(iI)
    }));

    function sp(II) {
      if (void 0 === II) return "undefined";
      if (null === II) return "null";
      const JI = typeof II;
      return "string" === JI ? JSON.stringify(II.length > 30 ? `${II.slice(0,30)}\u2026` : II) : "object" !== JI && "function" !== JI ? `${JI} ${String(II)}` : Array.isArray(II) ? `Array(${II.length})` : II.constructor?.name ?? "Object"
    }
    class tp {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = II, II && (this.items = [])
      }
      _bindRoot(II) {
        void 0 === this._root && (this._root = II, this.id = II.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), II.registerView(this), fp.register(this, {
          root: II,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), op(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), fp.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(II) {
        const JI = II.visibleViews,
          iI = this._slot;
        return void 0 !== JI && iI < JI.length && 0 !== (JI[iI] & this._bit)
      }
      markVisible(II) {
        const JI = this._slot;
        let iI = II.visibleViews;
        for (void 0 === iI && (iI = II.visibleViews = []); iI.length <= JI;) iI.push(0);
        iI[JI] |= this._bit
      }
      unmarkVisible(II) {
        const JI = II.visibleViews;
        if (void 0 === JI) return;
        const iI = this._slot;
        iI < JI.length && (JI[iI] &= ~this._bit)
      }
      isSubscribed(II) {
        const JI = II.subscribedViews,
          iI = this._slot;
        return void 0 !== JI && iI < JI.length && 0 !== (JI[iI] & this._bit)
      }
      _setSubscribed(II) {
        const JI = this._slot;
        let iI = II.subscribedViews;
        for (void 0 === iI && (iI = II.subscribedViews = []); iI.length <= JI;) iI.push(0);
        iI[JI] |= this._bit
      }
      _clearSubscribed(II) {
        const JI = II.subscribedViews;
        if (void 0 === JI) return;
        const iI = this._slot;
        iI < JI.length && (JI[iI] &= ~this._bit)
      }
      hasTagOnTree(II, JI) {
        const iI = II.tagViews;
        if (void 0 === iI) return !1;
        const pI = this._slot,
          rI = this._bit;
        for (let mI = JI; 0 !== mI; mI &= mI - 1) {
          const II = iI.get(mI & -mI);
          if (void 0 !== II && pI < II.length && 0 !== (II[pI] & rI)) return !0
        }
        return !1
      }
      addTag(II, JI) {
        if (JI === Xp) return;
        let iI = II.tagViews;
        void 0 === iI && (iI = II.tagViews = new Map);
        const pI = this._slot,
          rI = this._bit;
        for (let mI = JI; mI > 0; mI &= mI - 1) {
          const II = mI & -mI;
          let JI = iI.get(II);
          for (void 0 === JI && (JI = [], iI.set(II, JI)); JI.length <= pI;) JI.push(0);
          JI[pI] |= rI
        }
      }
      removeTag(II, JI) {
        if (JI === Xp) return;
        const iI = II.tagViews;
        if (void 0 === iI) return;
        const pI = this._slot,
          rI = ~this._bit;
        for (let mI = JI; mI > 0; mI &= mI - 1) {
          const II = iI.get(mI & -mI);
          void 0 !== II && pI < II.length && (II[pI] &= rI)
        }
      }
      removeAllTagsOnTree(II) {
        const JI = II.tagViews;
        if (void 0 === JI) return;
        const iI = this._slot,
          pI = ~this._bit;
        JI.forEach((II => {
          iI < II.length && (II[iI] &= pI)
        }))
      }
      add(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xp,
          iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(II, JI, iI, !1)
      }
      _addImmediate(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xp;
        this._add(II, JI, !0, !0)
      }
      _add(II, JI, iI, pI) {
        const mI = II?.[DI];
        if (!mI) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${sp(II)}`), !1;
        const EI = mI.parent;
        if (!EI && 0 !== II[gI]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${mI.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== mI.root && this._bindRoot(mI.root);
        const wI = EI?.[DI];
        if (!pI && wI?.isStreamCollection) return bJ(EI, this.id, mI.parentIndex), !0;
        const MI = II.constructor[Symbol.metadata],
          uI = this.isVisible(mI);
        if (!this.iterable || !iI || uI && -1 !== this.items.indexOf(II) || this.items.push(II), this.markVisible(mI), iI && EI && this.addParentOf(mI, JI), !pI && mI.isStreamCollection) return !0;
        if (JI === Xp && mI.isNew) return this._markSubtreeVisible(mI, JI), !1;
        let xI = this.changes.get(II[gI]);
        void 0 === xI && (xI = new Map, this.changes.set(II[gI], xI));
        let kI = !1;
        const eI = mI.encDescriptor.tags;
        if (mI.forEachChild(((II, iI) => {
            const pI = eI[iI];
            if (void 0 !== pI) {
              if (!(pI === Xp || JI !== Xp && 0 !== (pI & JI))) return
            }
            this.add(II.ref, JI, !1) && (kI = !0)
          })), JI !== Xp) {
          this.addTag(mI, JI);
          const II = MI?.[AI];
          if (void 0 !== II)
            for (let iI = JI; iI > 0; iI &= iI - 1) II[iI & -iI]?.forEach((II => {
              mI.getChange(II) !== rI.DELETE && xI.set(II, rI.ADD)
            }))
        }
        if ((JI === Xp || !uI) && (!mI.isNew || kI))
          if (mI.isArray && "string" !== typeof mI.refTarget[LI]) mI.refTarget.items.length > 0 && (xI.set(-1, rI.ADD), kI = !0);
          else {
            const II = mI.encDescriptor.tags;
            mI.forEachLive((iI => {
              const pI = II[iI];
              (void 0 === pI || pI === Xp || JI !== Xp && 0 !== (pI & JI)) && (xI.set(iI, rI.ADD), kI = !0)
            }))
          } return kI
      }
      _markSubtreeVisible(II, JI) {
        const iI = II.encDescriptor.tags;
        II.forEachChild(((II, pI) => {
          const rI = iI[pI];
          if (void 0 !== rI) {
            if (!(rI === Xp || JI !== Xp && 0 !== (rI & JI))) return
          }
          II.isNew ? (this.markVisible(II), this._markSubtreeVisible(II, JI)) : this._add(II.ref, JI, !1, !1)
        }))
      }
      addParentOf(II, JI) {
        const iI = II.parent[DI],
          pI = II.parentIndex;
        this.isVisible(iI) || this.markVisible(iI);
        const mI = iI.parent?.[DI];
        if (mI && this.addParentOf(iI, JI), iI.hasFilteredFields && iI.getChange(pI) !== rI.DELETE) {
          let mI = this.changes.get(iI.ref[gI]);
          void 0 === mI && (mI = new Map, this.changes.set(iI.ref[gI], mI));
          const EI = iI.encDescriptor.tags[pI];
          void 0 !== EI && EI !== Xp && 0 !== (EI & JI) && this.addTag(iI, JI), mI.set(iI.isArray ? II : pI, rI.ADD)
        }
      }
      _touchAncestorsOf(II) {
        let JI = II.parent?.[DI];
        if (void 0 === JI) return;
        const iI = [];
        for (; void 0 !== JI;) {
          if (JI.hasFilteredFields) {
            const II = JI.ref[gI];
            if (this.changes.has(II)) break;
            iI.push(JI)
          }
          JI = JI.parent?.[DI]
        }
        for (let pI = iI.length - 1; pI >= 0; pI--) this.changes.set(iI[pI].ref[gI], new Map)
      }
      remove(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xp,
          iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = II?.[DI];
        if (!pI) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${sp(II)}`), this;
        const mI = pI.parent?.[DI];
        if (mI?.isStreamCollection) return this.unmarkVisible(pI), this.iterable && !iI && jp(this.items, this.items.indexOf(II)),
          function(II, JI, iI, pI, mI) {
            const EI = II._stream;
            if (void 0 === EI) return !1;
            const gI = EI.pendingByView.get(JI);
            if (gI?.has(pI)) return gI.delete(pI), !1;
            const wI = EI.sentByView.get(JI);
            if (wI?.has(pI)) {
              wI.delete(pI);
              let II = mI.get(iI);
              return void 0 === II && (II = new Map, mI.set(iI, II)), II.set(pI, rI.DELETE), !0
            }
          }(pI.parent, this.id, pI.parent[gI], pI.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(pI), this;
        if (pI.isStreamCollection) {
          this.unmarkVisible(pI), this.iterable && !iI && jp(this.items, this.items.indexOf(II));
          const JI = pI.ref,
            mI = JI._stream;
          if (void 0 !== mI) {
            mI.pendingByView.get(this.id)?.clear();
            const II = mI.sentByView.get(this.id);
            if (void 0 !== II && II.size > 0) {
              const iI = JI[gI];
              let pI = this.changes.get(iI);
              void 0 === pI && (pI = new Map, this.changes.set(iI, pI));
              for (const JI of II) pI.set(JI, rI.DELETE);
              II.clear()
            }
          }
          return this
        }
        this.unmarkVisible(pI), this.iterable && !iI && jp(this.items, this.items.indexOf(II));
        const EI = pI.ref,
          wI = EI.constructor[Symbol.metadata],
          MI = EI[gI];
        this._touchAncestorsOf(pI);
        let uI = this.changes.get(MI);
        if (void 0 === uI && (uI = new Map, this.changes.set(MI, uI)), JI === Xp) {
          const II = pI.parent;
          if (II && !QJ.isValidInstance(II) && pI.isFiltered) {
            const JI = mI.isArray ? pI : pI.parentIndex,
              iI = II[gI];
            let EI = this.changes.get(iI);
            void 0 === EI ? (EI = new Map, this.changes.set(iI, EI)) : EI.get(JI) === rI.ADD && this._dropPendingEntries(pI), EI.set(JI, rI.DELETE), this._recursiveDeleteVisibleChangeTree(pI)
          } else wI?.[NI]?.forEach((II => this._removeViewField(pI, uI, II)))
        } else {
          const II = wI?.[AI];
          if (void 0 !== II)
            for (let iI = JI; iI > 0; iI &= iI - 1) II[iI & -iI]?.forEach((II => this._removeViewField(pI, uI, II)))
        }
        return void 0 === JI ? this.removeAllTagsOnTree(pI) : this.removeTag(pI, JI), this
      }
      has(II) {
        return this.isVisible(II[DI])
      }
      hasTag(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xp;
        return this.hasTagOnTree(II[DI], JI)
      }
      subscribe(II, JI) {
        const iI = II?.[DI];
        if (!iI) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${sp(II)}`), this;
        if (void 0 === this._root && void 0 !== iI.root && this._bindRoot(iI.root), void 0 !== JI)
          if (iI.isStreamCollection) {
            const iI = CJ(II);
            null === JI ? iI.priorityByView?.delete(this.id) : (iI.priorityByView ??= new Map).set(this.id, JI)
          } else {
            const JI = II?.constructor?.name ?? "collection",
              pI = iI.parent;
            if (void 0 === pI) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${JI} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const II = pI?.constructor?.[Symbol.metadata]?.[iI.parentIndex]?.name,
                rI = II ? `${pI.constructor.name}#${II}` : JI;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${rI} is a ${JI}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(iI)) return this;
        const pI = void 0 !== iI.parent && !this.isVisible(iI);
        if (pI ? (this.addParentOf(iI, Xp), this._add(II, Xp, !1, !1)) : this.markVisible(iI), this._setSubscribed(iI), iI.isStreamCollection) {
          const JI = II;
          iI.forEachChild(((II, iI) => {
            bJ(JI, this.id, iI)
          }))
        } else pI || iI.forEachChild((II => {
          this.markVisible(II)
        }));
        return this
      }
      unsubscribe(II) {
        const JI = II?.[DI];
        if (!JI) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${sp(II)}`), this;
        if (!this.isSubscribed(JI)) return this;
        this._clearSubscribed(JI);
        const iI = JI.ref[gI];
        if (JI.isStreamCollection) {
          const JI = II._stream;
          if (void 0 !== JI) {
            JI.pendingByView.get(this.id)?.clear();
            const II = JI.sentByView.get(this.id);
            if (void 0 !== II && II.size > 0) {
              let JI = this.changes.get(iI);
              void 0 === JI && (JI = new Map, this.changes.set(iI, JI));
              for (const iI of II) JI.set(iI, rI.DELETE);
              II.clear()
            }
          }
        } else {
          const II = JI.isArray;
          let pI = this.changes.get(iI);
          JI.forEachChild(((JI, mI) => {
            void 0 === pI && (pI = new Map, this.changes.set(iI, pI)), pI.set(II ? JI : mI, rI.DELETE), this.unmarkVisible(JI)
          }))
        }
        return this.unmarkVisible(JI), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let II = 0, JI = this.items.length; II < JI; II++) this.remove(this.items[II], Xp, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(II) {
        let JI = this.isVisible(II);
        if (!JI && II.isVisibilitySharedWithParent)
          if (this.isVisible(II.parent[DI])) this.markVisible(II), JI = !0;
          else
            for (let iI = II.extraParents; void 0 !== iI; iI = iI.next) {
              const pI = iI.ref[DI];
              if (pI.isFiltered && this.isVisible(pI)) {
                this.markVisible(II), JI = !0;
                break
              }
            }
        return JI
      }
      _recursiveDeleteVisibleChangeTree(II) {
        II.forEachChild((II => {
          this.unmarkVisible(II), this._recursiveDeleteVisibleChangeTree(II)
        }))
      }
      _dropPendingEntries(II) {
        this.changes.delete(II.ref[gI]), II.forEachChild((II => this._dropPendingEntries(II)))
      }
      _removeViewField(II, JI, iI) {
        const pI = JI.get(iI) === rI.ADD;
        JI.set(iI, rI.DELETE);
        const mI = II.ref[II.encDescriptor.names[iI]],
          EI = mI?.[DI];
        EI && (this.unmarkVisible(EI), this._recursiveDeleteVisibleChangeTree(EI), pI && this._dropPendingEntries(EI))
      }
    }

    function Sp(II) {
      II.structSwitchEmitted || (II.shouldEmitSwitch && (II.buffer[II.it.offset++] = 255, JJ.number(II.buffer, II.ref[gI], II.it)), II.structSwitchEmitted = !0)
    }

    function Tp(II, JI) {
      Op(II, JI, rI.ADD)
    }

    function dp(II, JI) {
      if (JI._fullSyncGen === II.gen) return;
      JI._fullSyncGen = II.gen;
      if (!II.hasView || II.view.isChangeTreeVisible(JI)) {
        const iI = JI.encDescriptor;
        II.changeTree = JI, II.ref = JI.ref, II.encoder = iI.encoder, II.filter = iI.filter, II.metadata = iI.metadata, II.treeIsFiltered = JI.isFiltered, II.isSchema = iI.isSchema, II.filterBitmask = iI.filterBitmask, II.tags = iI.tags, II.structSwitchEmitted = !1, II.shouldEmitSwitch = II.hasView || II.it.offset > II.initialOffset || JI !== II.rootChangeTree, JI.isArray && JI.collDirty.size > 0 && (JI.flags |= 512), mi(JI, II, Tp)
      }
      Hi(JI, II, ap)
    }

    function ap(II, JI, iI) {
      dp(II, JI)
    }

    function Op(II, JI, iI) {
      if (JI < 0) {
        if (II.treeIsFiltered !== II.emitFiltered) return;
        return Sp(II), void(II.buffer[II.it.offset++] = 255 & Math.abs(JI))
      }
      if ((II.isSchema ? II.treeIsFiltered || (JI < 32 ? 0 !== (II.filterBitmask & 1 << JI) : void 0 !== II.tags[JI]) : II.treeIsFiltered) !== II.emitFiltered) return;
      const pI = II.isEncodeAll ? rI.ADD : iI;
      void 0 !== pI && (void 0 === II.filter || II.filter(II.ref, JI, II.view)) && (Sp(II), II.encoder(II.self, II.buffer, II.changeTree, JI, pI, II.it, II.isEncodeAll, II.hasView, II.metadata))
    }

    function Yp(II, JI) {
      const iI = new Uint8Array(II.length + JI.length);
      return iI.set(II, 0), iI.set(JI, II.length), iI
    }
    class Rp {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Rp.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(II, JI) {
        this.context = SJ.cache(II.constructor), this.root = JI ?? new Gp(this.context), this.setState(II)
      }
      setState(II) {
        this.state = II, this.state[DI].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JI = arguments.length > 1 ? arguments[1] : void 0,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.offset;
        return this._encodeChannel(II, JI, iI, pI, !1)
      }
      encodeUnreliable() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JI = arguments.length > 1 ? arguments[1] : void 0,
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.offset;
        return this._encodeChannel(II, JI, iI, pI, !0)
      }
      _encodeChannel(II, JI, iI, pI, rI) {
        this.root.pendingFilterRefresh.length > 0 && gi(this.root);
        const mI = void 0 !== JI,
          EI = this.state[DI],
          gI = this._encodeCtx;
        gI.self = this, gI.buffer = iI, gI.it = II, gI.view = JI, gI.isEncodeAll = !1, gI.hasView = mI, gI.emitFiltered = mI;
        let wI = rI ? this.root.unreliableChanges : this.root.changes;
        for (; wI = wI.next;) {
          const iI = wI.changeTree;
          if (mI && !JI.isChangeTreeVisible(iI)) continue;
          const MI = rI ? iI.unreliableRecorder : iI;
          if (!MI || !MI.has()) continue;
          const uI = iI.encDescriptor;
          gI.changeTree = iI, gI.ref = iI.ref, gI.encoder = uI.encoder, gI.filter = uI.filter, gI.metadata = uI.metadata, gI.treeIsFiltered = iI.isFiltered, gI.isSchema = uI.isSchema, gI.filterBitmask = uI.filterBitmask, gI.tags = uI.tags, gI.structSwitchEmitted = !1, gI.isRootTree = iI === EI, gI.shouldEmitSwitch = mI || II.offset > pI || !gI.isRootTree, MI.forEachWithCtx(gI, Op)
        }
        return rI || mI || !this._isStreamBroadcastMode || this._emitStreamBroadcast(iI, II), II.offset > iI.byteLength ? (iI = this._resizeBuffer(iI, II.offset), II.offset = pI, this._encodeChannel(II, JI, iI, pI, rI)) : iI.subarray(0, II.offset)
      }
      encodeFullSync(II, JI, iI, pI) {
        let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.offset;
        this.root.pendingFilterRefresh.length > 0 && gi(this.root);
        const mI = void 0 !== pI,
          EI = this.state[DI],
          gI = this._encodeCtx;
        return gI.self = this, gI.buffer = JI, gI.it = II, gI.view = pI, gI.isEncodeAll = !0, gI.hasView = mI, gI.emitFiltered = iI, gI.gen = ++this._fullSyncGen, gI.initialOffset = rI, gI.rootChangeTree = EI, dp(gI, EI), II.offset > JI.byteLength ? (JI = this._resizeBuffer(JI, II.offset), II.offset = rI, this.encodeFullSync(II, JI, iI, pI, rI)) : JI.subarray(0, II.offset)
      }
      _resizeBuffer(II, JI) {
        const iI = Math.ceil(JI / Rp.BUFFER_SIZE) * Rp.BUFFER_SIZE,
          pI = new Uint8Array(iI);
        return pI.set(II), II === this.sharedBuffer && (this.sharedBuffer = pI), pI
      }
      encodeAll() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(II, JI, !1)
      }
      encodeAllView(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const rI = iI.offset;
        return pI = this.encodeFullSync(iI, pI, !0, II, rI), Yp(pI.subarray(0, JI), pI.subarray(rI, iI.offset))
      }
      ensureCapacity(II, JI) {
        if (JI + Rp.BUFFER_SIZE <= II.byteLength) return II;
        const iI = Math.ceil((JI + Rp.BUFFER_SIZE) / Rp.BUFFER_SIZE) * Rp.BUFFER_SIZE,
          pI = new Uint8Array(iI);
        return pI.set(II.subarray(0, JI)), II === this.sharedBuffer && (this.sharedBuffer = pI), pI
      }
      encodeView(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          mI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const EI = iI.offset;
        this._emitStreamPriority(II);
        for (const wI of II.changes.keys()) {
          const JI = II.changes.get(wI),
            mI = this.root.changeTrees[wI];
          if (void 0 === mI) {
            II.changes.delete(wI);
            continue
          }
          if (0 === JI.size) continue;
          const EI = mI.encDescriptor,
            MI = EI.encoder,
            uI = EI.metadata,
            xI = mI.ref,
            eI = mI.refTarget;
          pI = this.ensureCapacity(pI, iI.offset), pI[iI.offset++] = 255, JJ.number(pI, xI[gI], iI);
          for (const [wI, PI] of JI) {
            let JI;
            if (-1 === wI) {
              const II = eI.tmpItems,
                JI = eI.deletedIndexes;
              for (let EI = 0; EI < II.length; EI++) void 0 !== II[EI] && !0 !== JI[EI] && MI(this, pI, mI, EI, rI.ADD, iI, !1, !0, uI);
              continue
            }
            if ("number" === typeof wI) JI = wI;
            else {
              const iI = wI.indexInParent(xI);
              if (void 0 === iI) continue;
              if (JI = iI, PI === rI.ADD && mI.getChange(JI) === rI.DELETE) {
                II.changes.delete(wI.ref[gI]);
                continue
              }
            }
            MI(this, pI, mI, JI, void 0 !== eI[kI](JI) && PI || rI.DELETE, iI, !1, !0, uI)
          }
        }
        return II.changes.clear(), pI = this.encode(iI, II, pI), mI ? Yp(pI.subarray(0, JI), pI.subarray(EI, iI.offset)) : pI.subarray(EI, iI.offset)
      }
      encodeUnreliableView(II, JI, iI) {
        let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const rI = iI.offset;
        return pI = this.encodeUnreliable(iI, II, pI, rI), Yp(pI.subarray(0, JI), pI.subarray(rI, iI.offset))
      }
      _emitStreamBroadcast(II, JI) {
        const iI = this.root.streamTrees;
        for (const pI of iI) {
          const iI = pI,
            mI = iI[DI],
            EI = iI[gI];
          if (void 0 === EI) continue;
          const wI = iI._stream,
            MI = wI.broadcastDeletes,
            uI = wI.broadcastPending,
            xI = wI.sentBroadcast,
            eI = MI.size > 0,
            PI = uI.size > 0,
            LI = mI.encDescriptor,
            XI = LI.encoder,
            HI = LI.metadata;
          if (eI || PI) {
            if (II[JI.offset++] = 255, JJ.number(II, EI, JI), eI) {
              for (const iI of MI) XI(this, II, mI, iI, rI.DELETE, JI, !1, !1, HI);
              MI.clear()
            }
            const pI = wI.maxPerTick,
              PI = [];
            let LI = 0;
            const qI = [];
            for (const EI of uI) {
              if (LI >= pI) break;
              const gI = iI[kI](EI);
              void 0 !== gI ? (XI(this, II, mI, EI, rI.ADD, JI, !1, !1, HI), xI.add(EI), PI.push(gI), qI.push(EI), LI++) : qI.push(EI)
            }
            for (const II of qI) uI.delete(II);
            for (const iI of PI) {
              const pI = iI[DI];
              if (void 0 === pI) continue;
              const mI = iI[gI];
              if (void 0 === mI) continue;
              II[JI.offset++] = 255, JJ.number(II, mI, JI);
              const EI = pI.encDescriptor,
                wI = EI.encoder,
                MI = EI.metadata;
              pI.forEachLive((iI => {
                QJ.hasUnreliableAtIndex(MI, iI) || wI(this, II, pI, iI, rI.ADD, JI, !1, !1, MI)
              }))
            }
          }
          for (const pI of xI) {
            const rI = iI[kI](pI);
            if (void 0 === rI) continue;
            const mI = rI[DI];
            if (void 0 === mI || !mI.has()) continue;
            const EI = rI[gI];
            if (void 0 === EI) continue;
            II[JI.offset++] = 255, JJ.number(II, EI, JI);
            const wI = mI.encDescriptor,
              MI = wI.encoder,
              uI = wI.metadata;
            mI.forEach(((iI, pI) => {
              iI < 0 || QJ.hasUnreliableAtIndex(uI, iI) || MI(this, II, mI, iI, pI, JI, !1, !1, uI)
            }))
          }
        }
      }
      _emitStreamPriority(II) {
        const JI = this.root.streamTrees;
        if (0 === JI.size) return;
        const iI = II.id;
        for (const pI of JI) {
          const JI = pI,
            mI = JI._stream,
            EI = mI.pendingByView.get(iI);
          if (void 0 === EI || 0 === EI.size) continue;
          const wI = mI.priorityByView?.get(iI),
            MI = void 0 !== wI,
            uI = mI.priority,
            xI = mI.maxPerTick,
            eI = [],
            PI = [];
          if (MI || void 0 !== uI) {
            const iI = [],
              pI = [];
            let rI = 0;
            for (const mI of EI) {
              const EI = JI[kI](mI);
              if (void 0 === EI) {
                PI.push(mI);
                continue
              }
              const gI = MI ? wI(EI) : uI(II, EI);
              if (rI < xI) {
                let II = rI++;
                for (; II > 0 && pI[II - 1] < gI;) pI[II] = pI[II - 1], iI[II] = iI[II - 1], II--;
                pI[II] = gI, iI[II] = mI
              } else if (gI > pI[xI - 1]) {
                let II = xI - 1;
                for (; II > 0 && pI[II - 1] < gI;) pI[II] = pI[II - 1], iI[II] = iI[II - 1], II--;
                pI[II] = gI, iI[II] = mI
              }
            }
            for (let II = 0; II < rI; II++) eI.push(iI[II])
          } else
            for (const II of EI) {
              if (eI.length >= xI) break;
              eI.push(II)
            }
          for (const II of PI) EI.delete(II);
          const LI = eI.length;
          let XI = mI.sentByView.get(iI);
          void 0 === XI && (XI = new Set, mI.sentByView.set(iI, XI));
          for (let iI = 0; iI < LI; iI++) {
            const pI = eI[iI],
              mI = JI[kI](pI);
            if (void 0 === mI) {
              EI.delete(pI);
              continue
            }
            II._addImmediate(mI);
            const wI = mI[DI];
            if (void 0 !== wI) {
              const JI = mI[gI];
              let iI = II.changes.get(JI);
              void 0 === iI && (iI = new Map, II.changes.set(JI, iI));
              const pI = wI.metadata;
              wI.forEachLive((II => {
                QJ.hasUnreliableAtIndex(pI, II) || iI.set(II, rI.ADD)
              }))
            }
            EI.delete(pI), XI.add(pI)
          }
        }
      }
      discardChanges() {
        const II = this.root.changes;
        let JI = II.next;
        const iI = this.root;
        for (; JI;) {
          const II = JI.next;
          JI.changeTree.endEncode(), iI.releaseNode(JI), JI = II
        }
        II.next = void 0, II.tail = void 0
      }
      discardUnreliableChanges() {
        const II = this.root.unreliableChanges;
        let JI = II.next;
        const iI = this.root;
        for (; JI;) {
          const II = JI.next;
          JI.changeTree.endEncodeUnreliable(), iI.releaseNode(JI), JI = II
        }
        II.next = void 0, II.tail = void 0
      }
      tryEncodeTypeId(II, JI, iI, pI) {
        const rI = this.context.getTypeId(JI),
          mI = this.context.getTypeId(iI);
        void 0 !== mI ? rI !== mI && (II[pI.offset++] = 213, JJ.number(II, mI, pI)) : console.warn(`@colyseus/schema WARNING: Class "${iI.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const II = this.root;
        if (0 === II.streamTrees.size) return !1;
        const JI = 0 === II.activeViews.size;
        for (const iI of II.streamTrees)
          if (JI ? VJ(iI) : AJ(iI, II)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Qp extends Error {
      constructor(II) {
        super(II), this.name = "DecodingWarning"
      }
    }
    const Up = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class lp {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(II, JI) {
        let iI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(II, JI), void 0 === JI[gI] ? (Up.value = II, Object.defineProperty(JI, gI, Up)) : JI[gI] !== II && (JI[gI] = II), iI && (this.refCount[II] = (this.refCount[II] || 0) + 1), this.deletedRefs.has(II) && this.deletedRefs.delete(II)
      }
      removeRef(II) {
        const JI = this.refCount[II];
        if (void 0 !== JI)
          if (0 !== JI)(this.refCount[II] = JI - 1) <= 0 && this.deletedRefs.add(II);
          else try {
            const JI = this.refs.get(II);
            throw new Qp(`trying to remove refId '${II}' with 0 refCount (${JI.constructor.name}: ${JSON.stringify(JI)})`)
          } catch (wr) {
            console.warn(wr)
          } else try {
            throw new Qp("trying to remove refId that doesn't exist: " + II)
          } catch (wr) {
            console.warn(wr)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((II => {
          if (this.refCount[II] > 0) return;
          const JI = this.refs.get(II),
            iI = JI.constructor[Symbol.metadata];
          if (null != iI)
            for (const pI in iI) {
              const II = JI[iI[pI].name];
              if ("object" === typeof II && II) {
                const JI = II[gI];
                void 0 === JI || this.deletedRefs.has(JI) || this.removeRef(JI)
              }
            } else "function" === typeof JI[LI] && Array.from(JI.values()).forEach((II => {
              const JI = II[gI];
              void 0 === JI || this.deletedRefs.has(JI) || this.removeRef(JI)
            }));
          this.refs.delete(II), delete this.refCount[II], delete this.callbacks[II]
        })), this.deletedRefs.clear()
      }
      addCallback(II, JI, iI) {
        if (void 0 === II) {
          const II = "number" === typeof JI ? rI[JI] : JI;
          throw new Error(`Can't addCallback on '${II}' (refId is undefined)`)
        }
        return this.callbacks[II] || (this.callbacks[II] = {}), this.callbacks[II][JI] || (this.callbacks[II][JI] = []), this.callbacks[II][JI].push(iI), () => this.removeCallback(II, JI, iI)
      }
      removeCallback(II, JI, iI) {
        const pI = this.callbacks?.[II]?.[JI]?.indexOf(iI);
        void 0 !== pI && -1 !== pI && jp(this.callbacks[II][JI], pI)
      }
    }
    class vp {
      context;
      state;
      root;
      currentRefId = 0;
      JG;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(II, JI) {
        this.setState(II), this.context = JI || new SJ(II.constructor)
      }
      setState(II) {
        this.state = II, this.root = new lp, this.root.addRef(0, II)
      }
      decode(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const rI = void 0 !== this.JG ? [] : null,
          mI = this.root,
          EI = II.byteLength;
        let gI = iI.constructor[uI];
        for (this.currentRefId = 0; JI.offset < EI;) {
          if (II[JI.offset] == pI) {
            JI.offset++, iI[hI]?.();
            const pI = qJ.number(II, JI),
              rI = mI.refs.get(pI);
            rI ? (iI = rI, gI = iI.constructor[uI], this.currentRefId = pI) : (console.error(`"refId" not found: ${pI}`, {
              previousRef: iI,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(II, JI, EI));
            continue
          } - 1 !== gI(this, II, JI, iI, rI) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(II, JI, EI))
        }
        return iI[hI]?.(), null !== this.resyncVisited && function(II, JI) {
          II.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : di(II, II.state, new Set, JI)
        }(this, rI), null !== rI && this.JG?.(rI), mI.garbageCollectDeletedRefs(), rI
      }
      decodeResync(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(II, JI)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(II, JI, iI) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const rI = {
          offset: JI.offset
        };
        for (; JI.offset < iI && (II[JI.offset] !== pI || (rI.offset = JI.offset + 1, !this.root.refs.has(qJ.number(II, rI))));) JI.offset++
      }
      getInstanceType(II, JI, iI) {
        let pI;
        if (213 === II[JI.offset]) {
          JI.offset++;
          const iI = qJ.number(II, JI);
          pI = this.context.get(iI)
        }
        return pI || iI
      }
      createInstanceOfType(II) {
        return II.initializeForDecoder()
      }
      removeChildRefs(II, JI) {
        const iI = "string" !== typeof II[LI],
          pI = II[gI];
        II.forEach(((mI, EI) => {
          JI?.push({
            ref: II,
            refId: pI,
            op: rI.DELETE,
            field: EI,
            value: void 0,
            previousValue: mI
          }), iI && this.root.removeRef(mI[gI])
        }))
      }
    }
    const zp = Ap({
        min: Lp.float64(),
        max: Lp.float64(),
        bits: Lp.uint8(),
        mode: Lp.uint8()
      }, "QuantizedDescriptor"),
      Bp = Ap({
        name: Lp.string(),
        type: Lp.string(),
        referencedType: Lp.number(),
        childPrimitive: Lp.string(),
        quantized: Lp.ref(zp).optional()
      }, "ReflectionField"),
      Ir = Ap({
        id: Lp.number(),
        extendsId: Lp.number(),
        fields: Lp.array(Bp)
      }, "ReflectionType"),
      Jr = Ap({
        types: Lp.array(Ir),
        rootType: Lp.number()
      }, "Reflection");

    function ir(II) {
      const JI = II.root,
        iI = JI.callbacks,
        pI = new WeakMap;
      let mI;

      function EI(II, iI) {
        let MI = iI.instance?.constructor[Symbol.metadata] || II,
          uI = iI.instance && "function" === typeof iI.instance.forEach || II && !bp.is(II);
        if (MI && !uI) {
          const II = function(II, rI, EI, wI) {
            return wI && void 0 !== iI.instance[rI] && !pI.has(mI) && EI(iI.instance[rI], void 0), JI.addCallback(II[gI], rI, EI)
          };
          return new Proxy({
            listen: function(JI, rI) {
              let EI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (iI.instance) return II(iI.instance, JI, rI, EI);
              {
                let gI = () => {};
                return iI.onInstanceAvailable(((iI, wI) => {
                  gI = II(iI, JI, rI, EI && wI && !pI.has(mI))
                })), () => gI()
              }
            },
            onChange: function(II) {
              return JI.addCallback(iI.instance[gI], rI.REPLACE, II)
            },
            bindTo: function(II, pI) {
              return pI || (pI = Object.keys(MI).map((II => MI[II].name))), JI.addCallback(iI.instance[gI], rI.REPLACE, (() => {
                pI.forEach((JI => II[JI] = iI.instance[JI]))
              }))
            }
          }, {
            get(II, JI) {
              const pI = MI[MI[JI]];
              if (pI) {
                const II = iI.instance?.[JI],
                  rI = pI => {
                    const rI = wI(iI.instance).listen(JI, ((II, JI) => {
                      pI(II, !1), rI?.()
                    }), !1);
                    void 0 !== II?.[gI] && pI(II, !0)
                  };
                return EI(pI.type, {
                  instance: void 0 !== II?.[gI] && II,
                  parentInstance: iI.instance,
                  onInstanceAvailable: rI
                })
              }
              return II[JI]
            },
            has: (II, JI) => void 0 !== MI[JI],
            set(II, JI, iI) {
              throw new Error("not allowed")
            },
            deleteProperty(II, JI) {
              throw new Error("not allowed")
            }
          })
        } {
          const II = function(II, iI, EI) {
              return EI && II.forEach(((II, JI) => iI(II, JI))), JI.addCallback(II[gI], rI.ADD, ((II, JI) => {
                pI.set(iI, !0), mI = iI, iI(II, JI), pI.delete(iI), mI = void 0
              }))
            },
            EI = function(II, iI) {
              return JI.addCallback(II[gI], rI.DELETE, iI)
            },
            wI = function(II, iI) {
              return JI.addCallback(II[gI], rI.REPLACE, iI)
            };
          return new Proxy({
            mC: function(JI) {
              let rI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (iI.instance) return II(iI.instance, JI, rI && !pI.has(mI));
              if (iI.onInstanceAvailable) {
                let EI = () => {};
                return iI.onInstanceAvailable(((iI, gI) => {
                  EI = II(iI, JI, rI && gI && !pI.has(mI))
                })), () => EI()
              }
            },
            QV: function(II) {
              if (iI.instance) return EI(iI.instance, II);
              if (iI.onInstanceAvailable) {
                let JI = () => {};
                return iI.onInstanceAvailable((iI => {
                  JI = EI(iI, II)
                })), () => JI()
              }
            },
            onChange: function(II) {
              if (iI.instance) return wI(iI.instance, II);
              if (iI.onInstanceAvailable) {
                let JI = () => {};
                return iI.onInstanceAvailable((iI => {
                  JI = wI(iI, II)
                })), () => JI()
              }
            }
          }, {
            get(II, JI) {
              if (!II[JI]) throw new Error(`Can't access '${JI}' through callback proxy. access the instance directly.`);
              return II[JI]
            },
            has: (II, JI) => void 0 !== II[JI],
            set(II, JI, iI) {
              throw new Error("not allowed")
            },
            deleteProperty(II, JI) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function wI(II) {
        return EI(void 0, {
          instance: II
        })
      }
      return II.JG = function(II) {
        const JI = new Set;
        for (let pI = 0, mI = II.length; pI < mI; pI++) {
          const mI = II[pI],
            EI = mI.refId,
            wI = mI.ref,
            MI = iI[EI];
          if (MI) {
            if ((mI.op & rI.DELETE) === rI.DELETE && bp.isSchema(mI.previousValue)) {
              const II = iI[mI.previousValue[gI]]?.[rI.DELETE];
              for (let JI = II?.length - 1; JI >= 0; JI--) II[JI]()
            }
            if (bp.isSchema(wI)) {
              if (!JI.has(EI)) {
                const II = MI?.[rI.REPLACE];
                for (let JI = II?.length - 1; JI >= 0; JI--) II[JI]()
              }
              if (MI.hasOwnProperty(mI.field)) {
                const II = MI[mI.field];
                for (let JI = II?.length - 1; JI >= 0; JI--) II[JI](mI.value, mI.previousValue)
              }
            } else {
              if ((mI.op & rI.DELETE) === rI.DELETE) {
                if (void 0 !== mI.previousValue) {
                  const II = MI[rI.DELETE];
                  for (let JI = II?.length - 1; JI >= 0; JI--) II[JI](mI.previousValue, mI.dynamicIndex ?? mI.field)
                }
                if ((mI.op & rI.ADD) === rI.ADD) {
                  const II = MI[rI.ADD];
                  for (let JI = II?.length - 1; JI >= 0; JI--) II[JI](mI.value, mI.dynamicIndex ?? mI.field)
                }
              } else if ((mI.op & rI.ADD) === rI.ADD && mI.previousValue !== mI.value) {
                const II = MI[rI.ADD];
                for (let JI = II?.length - 1; JI >= 0; JI--) II[JI](mI.value, mI.dynamicIndex ?? mI.field)
              }
              if (mI.value !== mI.previousValue && (void 0 !== mI.value || void 0 !== mI.previousValue)) {
                const II = MI[rI.REPLACE];
                for (let JI = II?.length - 1; JI >= 0; JI--) II[JI](mI.value, mI.dynamicIndex ?? mI.field)
              }
            }
            JI.add(EI)
          }
        }
      }, wI
    }

    function pr(II, JI) {
      II.JG = JI
    }
    Jr.encode = function(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const iI = II.context,
        pI = new Jr,
        rI = new Rp(pI),
        mI = iI.schemas.get(II.state.constructor);
      mI > 0 && (pI.rootType = mI);
      const EI = new Set,
        gI = {},
        wI = II => {
          if (void 0 === II.extendsId || EI.has(II.extendsId)) {
            EI.add(II.id), pI.types.push(II);
            const JI = gI[II.id];
            void 0 !== JI && (delete gI[II.id], JI.forEach((II => wI(II))))
          } else void 0 === gI[II.extendsId] && (gI[II.extendsId] = []), gI[II.extendsId].push(II)
        };
      iI.schemas.forEach(((II, JI) => {
        const pI = new Ir;
        pI.id = Number(II);
        const rI = Object.getPrototypeOf(JI);
        rI !== bp && (pI.extendsId = iI.schemas.get(rI));
        const mI = JI[Symbol.metadata];
        if (mI !== rI[Symbol.metadata]) {
          const II = mI[CI] ?? -1;
          for (let JI = 0; JI <= II; JI++) {
            const II = mI[JI];
            if (void 0 === II) continue;
            const rI = II.name;
            if (!Object.prototype.hasOwnProperty.call(mI, rI)) continue;
            const EI = new Bp;
            let gI;
            if (EI.name = rI, "string" === typeof II.type) gI = II.type;
            else if (oJ(II.type)) {
              const JI = II.type.quantized;
              gI = "quantized";
              const iI = new zp;
              iI.min = JI.min, iI.max = JI.max, iI.bits = JI.bits, iI.mode = JI.wrap ? 1 : 0, EI.quantized = iI
            } else {
              let JI;
              bp.is(II.type) ? (gI = "ref", JI = II.type) : (gI = Object.keys(II.type)[0], "string" === typeof II.type[gI] ? EI.childPrimitive = II.type[gI] : JI = II.type[gI]), EI.referencedType = JI ? iI.getTypeId(JI) : -1
            }
            EI.type = gI, pI.fields.push(EI)
          }
        }
        wI(pI)
      }));
      for (const MI in gI) gI[MI].forEach((II => pI.types.push(II)));
      return rI.encodeAll(JI).slice(0, JI.offset)
    }, Jr.decode = function(II, JI) {
      const iI = new Jr;
      new vp(iI).decode(II, JI);
      const pI = new SJ;
      iI.types.forEach((II => {
        const JI = pI.get(II.extendsId) ?? bp,
          iI = class extends JI {};
        SJ.register(iI), pI.add(iI, II.id)
      }), {});
      iI.types.forEach((II => {
        const JI = pI.get(II.id),
          rI = QJ.initialize(JI),
          mI = [];
        let EI = II;
        do {
          mI.push(EI), EI = iI.types.find((II => II.id === EI.extendsId))
        } while (EI);
        let gI = 0;
        mI.reverse().forEach((II => {
          ((II, JI, iI) => {
            JI.fields.forEach(((JI, rI) => {
              const mI = iI + rI;
              if (void 0 !== JI.quantized) {
                const iI = JI.quantized;
                QJ.addField(II, mI, JI.name, {
                  quantized: jJ({
                    min: iI.min,
                    max: iI.max,
                    bits: iI.bits,
                    mode: 1 === iI.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== JI.referencedType) {
                const iI = JI.type,
                  rI = pI.get(JI.referencedType) ?? JI.childPrimitive;
                "ref" === iI ? QJ.addField(II, mI, JI.name, rI) : QJ.addField(II, mI, JI.name, {
                  [iI]: rI
                })
              } else QJ.addField(II, mI, JI.name, JI.type)
            }))
          })(rI, II, gI), gI += II.fields.length
        }))
      }));
      const rI = new(pI.get(iI.rootType || 0));
      return new vp(rI, pI)
    }, Jr.makeEncodable = function(II) {
      const JI = II[Symbol.metadata];
      if (!JI) return II;
      const iI = JI[CI];
      if (void 0 === iI) return II;
      for (let pI = 0; pI <= iI; pI++) {
        const iI = JI[pI];
        iI && QJ.defineField(II, JI, pI, iI.name, iI.type)
      }
      return Object.prototype.hasOwnProperty.call(II, cI) && delete II[cI], II
    };
    class rr {
      hx;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(II) {
        this.hx = II, this.hx.JG = this.JG.bind(this)
      }
      get callbacks() {
        return this.hx.root.callbacks
      }
      get state() {
        return this.hx.state
      }
      addCallback(II, JI, iI) {
        return this.hx.root.addCallback(II, JI, iI)
      }
      addCallbackOrWaitCollectionAvailable(II, JI, iI, pI) {
        let mI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          EI = () => {};
        const wI = () => EI(),
          MI = II[JI];
        if (MI && void 0 !== MI[gI]) return mI = mI && !1 === this.isTriggering, iI === rI.ADD && mI && MI.forEach(((II, JI) => {
          pI(II, JI)
        })), this.addCallback(MI[gI], iI, pI);
        {
          let rI;
          return rI = this.addCallback(II[gI], JI, ((II, JI) => {
            null !== II && void 0 !== II && (rI(), EI = this.addCallback(II[gI], iI, pI))
          })), EI = rI, wI
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(II, JI, iI) {
        let pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        pI = pI && !1 === this.isTriggering;
        const rI = II[JI];
        return pI && null !== rI && void 0 !== rI && iI(rI, void 0), this.addCallback(II[gI], JI, iI)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const II = arguments.length <= 0 ? void 0 : arguments[0],
            JI = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(II[gI], rI.REPLACE, JI)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], rI.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], rI.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      mC() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], rI.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], rI.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      QV() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], rI.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], rI.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(II, JI, iI) {
        let pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const mI = II.constructor[Symbol.metadata];
        iI || (iI = Object.keys(mI).filter((II => !isNaN(Number(II)))).map((II => mI[II].name)));
        const EI = () => {
          for (const pI of iI) {
            const iI = II[pI];
            void 0 !== iI && (JI[pI] = iI)
          }
        };
        return pI && EI(), this.addCallback(II[gI], rI.REPLACE, EI)
      }
      JG(II) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let JI = 0, iI = II.length; JI < iI; JI++) {
          const iI = II[JI],
            pI = iI.refId,
            mI = iI.ref,
            EI = this.callbacks[pI];
          if (EI) {
            if ((iI.op & rI.DELETE) === rI.DELETE && bp.isSchema(iI.previousValue)) {
              const II = iI.previousValue[gI],
                JI = this.callbacks[II]?.[rI.DELETE];
              if (JI)
                for (let iI = JI.length - 1; iI >= 0; iI--) try {
                  JI[iI]()
                } catch (wr) {
                  console.error(wr)
                }
            }
            if (bp.isSchema(mI)) {
              if (!this.uniqueRefIds.has(pI)) {
                const II = EI[rI.REPLACE];
                if (II)
                  for (let JI = II.length - 1; JI >= 0; JI--) try {
                    II[JI]()
                  } catch (wr) {
                    console.error(wr)
                  }
              }
              const II = EI[iI.field];
              if (II)
                for (let JI = II.length - 1; JI >= 0; JI--) try {
                  II[JI](iI.value, iI.previousValue)
                } catch (wr) {
                  console.error(wr)
                }
            } else {
              const II = iI.dynamicIndex ?? iI.field;
              if ((iI.op & rI.DELETE) === rI.DELETE) {
                if (void 0 !== iI.previousValue) {
                  const JI = EI[rI.DELETE];
                  if (JI)
                    for (let pI = JI.length - 1; pI >= 0; pI--) try {
                      JI[pI](iI.previousValue, II)
                    } catch (wr) {
                      console.error(wr)
                    }
                }
                if ((iI.op & rI.ADD) === rI.ADD) {
                  const JI = EI[rI.ADD];
                  if (JI)
                    for (let pI = JI.length - 1; pI >= 0; pI--) try {
                      JI[pI](iI.value, II)
                    } catch (wr) {
                      console.error(wr)
                    }
                }
              } else if ((iI.op & rI.ADD) === rI.ADD && iI.previousValue !== iI.value) {
                const JI = EI[rI.ADD];
                if (JI)
                  for (let pI = JI.length - 1; pI >= 0; pI--) try {
                    JI[pI](iI.value, II)
                  } catch (wr) {
                    console.error(wr)
                  }
              }
              if (iI.value !== iI.previousValue) {
                const JI = EI[rI.REPLACE];
                if (JI)
                  for (let pI = JI.length - 1; pI >= 0; pI--) try {
                    JI[pI](II, iI.value)
                  } catch (wr) {
                    console.error(wr)
                  }
              }
            }
            this.uniqueRefIds.add(pI)
          }
        }
        this.isTriggering = !1
      }
    }
    const mr = {
      get(II) {
        if (II instanceof vp) return new rr(II);
        if ("hx" in II.iH) return new rr(II.iH.hx);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(II) {
        if (II instanceof vp) return ir(II);
        if ("hx" in II.iH) return ir(II.iH.hx);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (II, JI) => pr(II, JI)
    };
    class Er {
      _free = [];
      _factory;
      _maxSize;
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = II, this._maxSize = JI.maxSize ?? 1 / 0;
        const iI = JI.preallocate ?? 0;
        for (let pI = 0; pI < iI; pI++) this._free.push(II())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(II) {
        bp.reset(II), this._free.length < this._maxSize && this._free.push(II)
      }
      get size() {
        return this._free.length
      }
    }

    function gr(II) {
      return new Er((() => new II), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    KJ("map", {
      constructor: Ep
    }), KJ("array", {
      constructor: rp
    }), KJ("set", {
      constructor: wp
    }), KJ("collection", {
      constructor: gp
    })
  },
  12847: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      __addDisposableResource: () => oI,
      __assign: () => mI,
      __asyncDelegator: () => nI,
      __asyncGenerator: () => cI,
      __asyncValues: () => CI,
      __await: () => yI,
      __awaiter: () => PI,
      __classPrivateFieldGet: () => WI,
      __classPrivateFieldIn: () => jI,
      __classPrivateFieldSet: () => GI,
      __createBinding: () => LI,
      __decorate: () => gI,
      __disposeResources: () => sI,
      __esDecorate: () => MI,
      __exportStar: () => XI,
      __extends: () => rI,
      __generator: () => DI,
      __importDefault: () => bI,
      __importStar: () => VI,
      __makeTemplateObject: () => FI,
      __metadata: () => eI,
      __param: () => wI,
      __propKey: () => xI,
      __read: () => qI,
      __rest: () => EI,
      __rewriteRelativeImportExtension: () => tI,
      __runInitializers: () => uI,
      __setFunctionName: () => kI,
      __spread: () => hI,
      __spreadArray: () => KI,
      __spreadArrays: () => ZI,
      __values: () => HI,
      default: () => SI
    });
    var pI = function(II, JI) {
      return pI = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(II, JI) {
        II.__proto__ = JI
      } || function(II, JI) {
        for (var iI in JI) Object.prototype.hasOwnProperty.call(JI, iI) && (II[iI] = JI[iI])
      }, pI(II, JI)
    };

    function rI(II, JI) {
      if ("function" !== typeof JI && null !== JI) throw new TypeError("Class extends value " + String(JI) + " is not a constructor or null");

      function iI() {
        this.constructor = II
      }
      pI(II, JI), II.prototype = null === JI ? Object.create(JI) : (iI.prototype = JI.prototype, new iI)
    }
    var mI = function() {
      return mI = Object.assign || function(II) {
        for (var JI, iI = 1, pI = arguments.length; iI < pI; iI++)
          for (var rI in JI = arguments[iI]) Object.prototype.hasOwnProperty.call(JI, rI) && (II[rI] = JI[rI]);
        return II
      }, mI.apply(this, arguments)
    };

    function EI(II, JI) {
      var iI = {};
      for (var pI in II) Object.prototype.hasOwnProperty.call(II, pI) && JI.indexOf(pI) < 0 && (iI[pI] = II[pI]);
      if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
        var rI = 0;
        for (pI = Object.getOwnPropertySymbols(II); rI < pI.length; rI++) JI.indexOf(pI[rI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, pI[rI]) && (iI[pI[rI]] = II[pI[rI]])
      }
      return iI
    }

    function gI(II, JI, iI, pI) {
      var rI, mI = arguments.length,
        EI = mI < 3 ? JI : null === pI ? pI = Object.getOwnPropertyDescriptor(JI, iI) : pI;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) EI = Reflect.decorate(II, JI, iI, pI);
      else
        for (var gI = II.length - 1; gI >= 0; gI--)(rI = II[gI]) && (EI = (mI < 3 ? rI(EI) : mI > 3 ? rI(JI, iI, EI) : rI(JI, iI)) || EI);
      return mI > 3 && EI && Object.defineProperty(JI, iI, EI), EI
    }

    function wI(II, JI) {
      return function(iI, pI) {
        JI(iI, pI, II)
      }
    }

    function MI(II, JI, iI, pI, rI, mI) {
      function EI(II) {
        if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
        return II
      }
      for (var gI, wI = pI.kind, MI = "getter" === wI ? "get" : "setter" === wI ? "set" : "value", uI = !JI && II ? pI.static ? II : II.prototype : null, xI = JI || (uI ? Object.getOwnPropertyDescriptor(uI, pI.name) : {}), kI = !1, eI = iI.length - 1; eI >= 0; eI--) {
        var PI = {};
        for (var DI in pI) PI[DI] = "access" === DI ? {} : pI[DI];
        for (var DI in pI.access) PI.access[DI] = pI.access[DI];
        PI.addInitializer = function(II) {
          if (kI) throw new TypeError("Cannot add initializers after decoration has completed");
          mI.push(EI(II || null))
        };
        var LI = (0, iI[eI])("accessor" === wI ? {
          get: xI.get,
          set: xI.set
        } : xI[MI], PI);
        if ("accessor" === wI) {
          if (void 0 === LI) continue;
          if (null === LI || "object" !== typeof LI) throw new TypeError("Object expected");
          (gI = EI(LI.get)) && (xI.get = gI), (gI = EI(LI.set)) && (xI.set = gI), (gI = EI(LI.init)) && rI.unshift(gI)
        } else(gI = EI(LI)) && ("field" === wI ? rI.unshift(gI) : xI[MI] = gI)
      }
      uI && Object.defineProperty(uI, pI.name, xI), kI = !0
    }

    function uI(II, JI, iI) {
      for (var pI = arguments.length > 2, rI = 0; rI < JI.length; rI++) iI = pI ? JI[rI].call(II, iI) : JI[rI].call(II);
      return pI ? iI : void 0
    }

    function xI(II) {
      return "symbol" === typeof II ? II : "".concat(II)
    }

    function kI(II, JI, iI) {
      return "symbol" === typeof JI && (JI = JI.description ? "[".concat(JI.description, "]") : ""), Object.defineProperty(II, "name", {
        configurable: !0,
        value: iI ? "".concat(iI, " ", JI) : JI
      })
    }

    function eI(II, JI) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(II, JI)
    }

    function PI(II, JI, iI, pI) {
      return new(iI || (iI = Promise))((function(rI, mI) {
        function EI(II) {
          try {
            wI(pI.next(II))
          } catch (JI) {
            mI(JI)
          }
        }

        function gI(II) {
          try {
            wI(pI.throw(II))
          } catch (JI) {
            mI(JI)
          }
        }

        function wI(II) {
          var JI;
          II.done ? rI(II.value) : (JI = II.value, JI instanceof iI ? JI : new iI((function(II) {
            II(JI)
          }))).then(EI, gI)
        }
        wI((pI = pI.apply(II, JI || [])).next())
      }))
    }

    function DI(II, JI) {
      var iI, pI, rI, mI = {
          label: 0,
          sent: function() {
            if (1 & rI[0]) throw rI[1];
            return rI[1]
          },
          trys: [],
          ops: []
        },
        EI = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return EI.next = gI(0), EI.throw = gI(1), EI.return = gI(2), "function" === typeof Symbol && (EI[Symbol.iterator] = function() {
        return this
      }), EI;

      function gI(gI) {
        return function(wI) {
          return function(gI) {
            if (iI) throw new TypeError("Generator is already executing.");
            for (; EI && (EI = 0, gI[0] && (mI = 0)), mI;) try {
              if (iI = 1, pI && (rI = 2 & gI[0] ? pI.return : gI[0] ? pI.throw || ((rI = pI.return) && rI.call(pI), 0) : pI.next) && !(rI = rI.call(pI, gI[1])).done) return rI;
              switch (pI = 0, rI && (gI = [2 & gI[0], rI.value]), gI[0]) {
                case 0:
                case 1:
                  rI = gI;
                  break;
                case 4:
                  return mI.label++, {
                    value: gI[1],
                    done: !1
                  };
                case 5:
                  mI.label++, pI = gI[1], gI = [0];
                  continue;
                case 7:
                  gI = mI.ops.pop(), mI.trys.pop();
                  continue;
                default:
                  if (!(rI = (rI = mI.trys).length > 0 && rI[rI.length - 1]) && (6 === gI[0] || 2 === gI[0])) {
                    mI = 0;
                    continue
                  }
                  if (3 === gI[0] && (!rI || gI[1] > rI[0] && gI[1] < rI[3])) {
                    mI.label = gI[1];
                    break
                  }
                  if (6 === gI[0] && mI.label < rI[1]) {
                    mI.label = rI[1], rI = gI;
                    break
                  }
                  if (rI && mI.label < rI[2]) {
                    mI.label = rI[2], mI.ops.push(gI);
                    break
                  }
                  rI[2] && mI.ops.pop(), mI.trys.pop();
                  continue
              }
              gI = JI.call(II, mI)
            } catch (wI) {
              gI = [6, wI], pI = 0
            } finally {
              iI = rI = 0
            }
            if (5 & gI[0]) throw gI[1];
            return {
              value: gI[0] ? gI[1] : void 0,
              done: !0
            }
          }([gI, wI])
        }
      }
    }
    var LI = Object.create ? function(II, JI, iI, pI) {
      void 0 === pI && (pI = iI);
      var rI = Object.getOwnPropertyDescriptor(JI, iI);
      rI && !("get" in rI ? !JI.__esModule : rI.writable || rI.configurable) || (rI = {
        enumerable: !0,
        get: function() {
          return JI[iI]
        }
      }), Object.defineProperty(II, pI, rI)
    } : function(II, JI, iI, pI) {
      void 0 === pI && (pI = iI), II[pI] = JI[iI]
    };

    function XI(II, JI) {
      for (var iI in II) "default" === iI || Object.prototype.hasOwnProperty.call(JI, iI) || LI(JI, II, iI)
    }

    function HI(II) {
      var JI = "function" === typeof Symbol && Symbol.iterator,
        iI = JI && II[JI],
        pI = 0;
      if (iI) return iI.call(II);
      if (II && "number" === typeof II.length) return {
        next: function() {
          return II && pI >= II.length && (II = void 0), {
            value: II && II[pI++],
            done: !II
          }
        }
      };
      throw new TypeError(JI ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function qI(II, JI) {
      var iI = "function" === typeof Symbol && II[Symbol.iterator];
      if (!iI) return II;
      var pI, rI, mI = iI.call(II),
        EI = [];
      try {
        for (;
          (void 0 === JI || JI-- > 0) && !(pI = mI.next()).done;) EI.push(pI.value)
      } catch (gI) {
        rI = {
          error: gI
        }
      } finally {
        try {
          pI && !pI.done && (iI = mI.return) && iI.call(mI)
        } finally {
          if (rI) throw rI.error
        }
      }
      return EI
    }

    function hI() {
      for (var II = [], JI = 0; JI < arguments.length; JI++) II = II.concat(qI(arguments[JI]));
      return II
    }

    function ZI() {
      for (var II = 0, JI = 0, iI = arguments.length; JI < iI; JI++) II += arguments[JI].length;
      var pI = Array(II),
        rI = 0;
      for (JI = 0; JI < iI; JI++)
        for (var mI = arguments[JI], EI = 0, gI = mI.length; EI < gI; EI++, rI++) pI[rI] = mI[EI];
      return pI
    }

    function KI(II, JI, iI) {
      if (iI || 2 === arguments.length)
        for (var pI, rI = 0, mI = JI.length; rI < mI; rI++) !pI && rI in JI || (pI || (pI = Array.prototype.slice.call(JI, 0, rI)), pI[rI] = JI[rI]);
      return II.concat(pI || Array.prototype.slice.call(JI))
    }

    function yI(II) {
      return this instanceof yI ? (this.v = II, this) : new yI(II)
    }

    function cI(II, JI, iI) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var pI, rI = iI.apply(II, JI || []),
        mI = [];
      return pI = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), EI("next"), EI("throw"), EI("return", (function(II) {
        return function(JI) {
          return Promise.resolve(JI).then(II, MI)
        }
      })), pI[Symbol.asyncIterator] = function() {
        return this
      }, pI;

      function EI(II, JI) {
        rI[II] && (pI[II] = function(JI) {
          return new Promise((function(iI, pI) {
            mI.push([II, JI, iI, pI]) > 1 || gI(II, JI)
          }))
        }, JI && (pI[II] = JI(pI[II])))
      }

      function gI(II, JI) {
        try {
          (iI = rI[II](JI)).value instanceof yI ? Promise.resolve(iI.value.v).then(wI, MI) : uI(mI[0][2], iI)
        } catch (pI) {
          uI(mI[0][3], pI)
        }
        var iI
      }

      function wI(II) {
        gI("next", II)
      }

      function MI(II) {
        gI("throw", II)
      }

      function uI(II, JI) {
        II(JI), mI.shift(), mI.length && gI(mI[0][0], mI[0][1])
      }
    }

    function nI(II) {
      var JI, iI;
      return JI = {}, pI("next"), pI("throw", (function(II) {
        throw II
      })), pI("return"), JI[Symbol.iterator] = function() {
        return this
      }, JI;

      function pI(pI, rI) {
        JI[pI] = II[pI] ? function(JI) {
          return (iI = !iI) ? {
            value: yI(II[pI](JI)),
            done: !1
          } : rI ? rI(JI) : JI
        } : rI
      }
    }

    function CI(II) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var JI, iI = II[Symbol.asyncIterator];
      return iI ? iI.call(II) : (II = HI(II), JI = {}, pI("next"), pI("throw"), pI("return"), JI[Symbol.asyncIterator] = function() {
        return this
      }, JI);

      function pI(iI) {
        JI[iI] = II[iI] && function(JI) {
          return new Promise((function(pI, rI) {
            (function(II, JI, iI, pI) {
              Promise.resolve(pI).then((function(JI) {
                II({
                  value: JI,
                  done: iI
                })
              }), JI)
            })(pI, rI, (JI = II[iI](JI)).done, JI.value)
          }))
        }
      }
    }

    function FI(II, JI) {
      return Object.defineProperty ? Object.defineProperty(II, "raw", {
        value: JI
      }) : II.raw = JI, II
    }
    var NI = Object.create ? function(II, JI) {
        Object.defineProperty(II, "default", {
          enumerable: !0,
          value: JI
        })
      } : function(II, JI) {
        II.default = JI
      },
      AI = function(II) {
        return AI = Object.getOwnPropertyNames || function(II) {
          var JI = [];
          for (var iI in II) Object.prototype.hasOwnProperty.call(II, iI) && (JI[JI.length] = iI);
          return JI
        }, AI(II)
      };

    function VI(II) {
      if (II && II.__esModule) return II;
      var JI = {};
      if (null != II)
        for (var iI = AI(II), pI = 0; pI < iI.length; pI++) "default" !== iI[pI] && LI(JI, II, iI[pI]);
      return NI(JI, II), JI
    }

    function bI(II) {
      return II && II.__esModule ? II : {
        default: II
      }
    }

    function WI(II, JI, iI, pI) {
      if ("a" === iI && !pI) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof JI ? II !== JI || !pI : !JI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === iI ? pI : "a" === iI ? pI.call(II) : pI ? pI.value : JI.get(II)
    }

    function GI(II, JI, iI, pI, rI) {
      if ("m" === pI) throw new TypeError("Private method is not writable");
      if ("a" === pI && !rI) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof JI ? II !== JI || !rI : !JI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === pI ? rI.call(II, iI) : rI ? rI.value = iI : JI.set(II, iI), iI
    }

    function jI(II, JI) {
      if (null === JI || "object" !== typeof JI && "function" !== typeof JI) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof II ? JI === II : II.has(JI)
    }

    function oI(II, JI, iI) {
      if (null !== JI && void 0 !== JI) {
        if ("object" !== typeof JI && "function" !== typeof JI) throw new TypeError("Object expected.");
        var pI, rI;
        if (iI) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          pI = JI[Symbol.asyncDispose]
        }
        if (void 0 === pI) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          pI = JI[Symbol.dispose], iI && (rI = pI)
        }
        if ("function" !== typeof pI) throw new TypeError("Object not disposable.");
        rI && (pI = function() {
          try {
            rI.call(this)
          } catch (II) {
            return Promise.reject(II)
          }
        }), II.stack.push({
          value: JI,
          dispose: pI,
          async: iI
        })
      } else iI && II.stack.push({
        async: !0
      });
      return JI
    }
    var fI = "function" === typeof SuppressedError ? SuppressedError : function(II, JI, iI) {
      var pI = new Error(iI);
      return pI.name = "SuppressedError", pI.error = II, pI.suppressed = JI, pI
    };

    function sI(II) {
      function JI(JI) {
        II.error = II.hasError ? new fI(JI, II.error, "An error was suppressed during disposal.") : JI, II.hasError = !0
      }
      var iI, pI = 0;
      return function rI() {
        for (; iI = II.stack.pop();) try {
          if (!iI.async && 1 === pI) return pI = 0, II.stack.push(iI), Promise.resolve().then(rI);
          if (iI.dispose) {
            var mI = iI.dispose.call(iI.value);
            if (iI.async) return pI |= 2, Promise.resolve(mI).then(rI, (function(II) {
              return JI(II), rI()
            }))
          } else pI |= 1
        } catch (EI) {
          JI(EI)
        }
        if (1 === pI) return II.hasError ? Promise.reject(II.error) : Promise.resolve();
        if (II.hasError) throw II.error
      }()
    }

    function tI(II, JI) {
      return "string" === typeof II && /^\.\.?\//.test(II) ? II.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(II, iI, pI, rI, mI) {
        return iI ? JI ? ".jsx" : ".js" : !pI || rI && mI ? pI + rI + "." + mI.toLowerCase() + "js" : II
      })) : II
    }
    const SI = {
      __extends: rI,
      __assign: mI,
      __rest: EI,
      __decorate: gI,
      __param: wI,
      __esDecorate: MI,
      __runInitializers: uI,
      __propKey: xI,
      __setFunctionName: kI,
      __metadata: eI,
      __awaiter: PI,
      __generator: DI,
      __createBinding: LI,
      __exportStar: XI,
      __values: HI,
      __read: qI,
      __spread: hI,
      __spreadArrays: ZI,
      __spreadArray: KI,
      __await: yI,
      __asyncGenerator: cI,
      __asyncDelegator: nI,
      __asyncValues: CI,
      __makeTemplateObject: FI,
      __importStar: VI,
      __importDefault: bI,
      __classPrivateFieldGet: WI,
      __classPrivateFieldSet: GI,
      __classPrivateFieldIn: jI,
      __addDisposableResource: oI,
      __disposeResources: sI,
      __rewriteRelativeImportExtension: tI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);