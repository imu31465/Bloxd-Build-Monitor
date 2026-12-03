export const id = 219;
export const ids = [219];
export const modules = {
  11259: (II, RI) => {
    RI.discordURLBuilder = function(II) {
      var RI;
      const sI = (null === (RI = null === window || void 0 === window ? void 0 : window.location) || void 0 === RI ? void 0 : RI.hostname) || "localhost",
        WI = II.hostname.split("."),
        QI = !II.hostname.includes("trycloudflare.com") && !II.hostname.includes("discordsays.com") && WI.length > 2 ? `/${WI[0]}` : "";
      return II.pathname.startsWith("/.proxy") ? `${II.protocol}//${sI}${QI}${II.pathname}${II.search}` : `${II.protocol}//${sI}/.proxy/colyseus${QI}${II.pathname}${II.search}`
    }
  },
  11250: (II, RI, sI) => {
    var WI, QI, TI, eI, gI = sI(11158),
      MI = sI(11253),
      OI = sI(11215);
    WI = new WeakMap, QI = new WeakMap, TI = new WeakMap, eI = new WeakMap, RI.Auth = class {
      constructor(II) {
        this.http = II, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, WI.set(this, !1), QI.set(this, void 0), TI.set(this, void 0), eI.set(this, OI.createNanoEvents()), MI.getItem(this.settings.key, (II => this.token = II))
      }
      set token(II) {
        this.http.authToken = II
      }
      get token() {
        return this.http.authToken
      }
      onChange(II) {
        const RI = gI.__classPrivateFieldGet(this, eI, "f").on("change", II);
        return gI.__classPrivateFieldGet(this, WI, "f") || gI.__classPrivateFieldSet(this, QI, new Promise(((II, RI) => {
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
        })), "f"), gI.__classPrivateFieldSet(this, WI, !0, "f"), RI
      }
      getUserData() {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(II, RI, sI) {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          const WI = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: II,
              password: RI,
              options: sI
            }
          })).data;
          return this.emitChange(WI), WI
        }))
      }
      signInWithEmailAndPassword(II, RI) {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          const sI = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: II,
              password: RI
            }
          })).data;
          return this.emitChange(sI), sI
        }))
      }
      signInAnonymously(II) {
        return gI.__awaiter(this, void 0, void 0, (function*() {
          const RI = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: II
            }
          })).data;
          return this.emitChange(RI), RI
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
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((sI, WI) => {
            const QI = RI.width || 480,
              eI = RI.height || 768,
              MI = this.token ? `?token=${this.token}` : "",
              OI = `Login with ${II[0].toUpperCase()+II.substring(1)}`,
              lI = this.http.client.getHttpEndpoint(`${RI.prefix||`${this.settings.path}/provider`}/${II}${MI}`),
              AI = screen.width / 2 - QI / 2,
              cI = screen.height / 2 - eI / 2;
            gI.__classPrivateFieldSet(this, TI, window.open(lI, OI, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + QI + ", height=" + eI + ", top=" + cI + ", left=" + AI), "f");
            const zI = II => {
                void 0 === II.data.user && void 0 === II.data.token || (clearInterval(JI), gI.__classPrivateFieldGet(this, TI, "f").close(), gI.__classPrivateFieldSet(this, TI, void 0, "f"), window.removeEventListener("message", zI), void 0 !== II.data.error ? WI(II.data.error) : (sI(II.data), this.emitChange(II.data)))
              },
              JI = setInterval((() => {
                gI.__classPrivateFieldGet(this, TI, "f") && !gI.__classPrivateFieldGet(this, TI, "f").closed || (gI.__classPrivateFieldSet(this, TI, void 0, "f"), WI("AI"), window.removeEventListener("message", zI))
              }), 200);
            window.addEventListener("message", zI)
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
        void 0 !== II.token && (this.token = II.token, null === II.token ? MI.removeItem(this.settings.key) : MI.setItem(this.settings.key, II.token)), gI.__classPrivateFieldGet(this, eI, "f").emit("change", II)
      }
    }
  },
  11156: (II, RI, sI) => {
    var WI, QI = sI(11158),
      TI = sI(11167),
      eI = sI(11170),
      gI = sI(11234),
      MI = sI(11250),
      OI = sI(11259);
    class lI extends Error {
      constructor(II, RI) {
        super(II), this.code = RI, this.name = "MatchMakeError", Object.setPrototypeOf(this, lI.prototype)
      }
    }
    const AI = "undefined" !== typeof window && "undefined" !== typeof(null === (WI = null === window || void 0 === window ? void 0 : window.location) || void 0 === WI ? void 0 : WI.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class cI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : AI,
          RI = arguments.length > 1 ? arguments[1] : void 0;
        var sI, WI;
        if ("string" === typeof II) {
          const RI = II.startsWith("/") ? new URL(II, AI) : new URL(II),
            sI = "https:" === RI.protocol || "wss:" === RI.protocol,
            WI = Number(RI.port || (sI ? 443 : 80));
          this.settings = {
            hostname: RI.hostname,
            pathname: RI.pathname,
            port: WI,
            secure: sI,
            searchParams: RI.searchParams.toString() || void 0
          }
        } else void 0 === II.port && (II.port = II.secure ? 443 : 80), void 0 === II.pathname && (II.pathname = ""), this.settings = II;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new gI.HTTP(this, (null === RI || void 0 === RI ? void 0 : RI.headers) || {}), this.auth = new MI.Auth(this.http), this.urlBuilder = null === RI || void 0 === RI ? void 0 : RI.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (WI = null === (sI = null === window || void 0 === window ? void 0 : window.location) || void 0 === sI ? void 0 : sI.hostname) || void 0 === WI ? void 0 : WI.includes("discordsays.com")) && (this.urlBuilder = OI.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(II) {
        return QI.__awaiter(this, arguments, void 0, (function*(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            sI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", II, RI, sI)
        }))
      }
      create(II) {
        return QI.__awaiter(this, arguments, void 0, (function*(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            sI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", II, RI, sI)
        }))
      }
      join(II) {
        return QI.__awaiter(this, arguments, void 0, (function*(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            sI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", II, RI, sI)
        }))
      }
      joinById(II) {
        return QI.__awaiter(this, arguments, void 0, (function*(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            sI = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", II, RI, sI)
        }))
      }
      reconnect(II, RI) {
        return QI.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof II && "string" === typeof RI) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [sI, WI] = II.split(":");
          if (!sI || !WI) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", sI, {
            reconnectionToken: WI
          }, RI)
        }))
      }
      consumeSeatReservation(II, RI, sI) {
        return QI.__awaiter(this, void 0, void 0, (function*() {
          const WI = this.createRoom(II.room.name, RI);
          WI.roomId = II.room.roomId, WI.sessionId = II.sessionId;
          const eI = {
            sessionId: WI.sessionId
          };
          II.reconnectionToken && (eI.reconnectionToken = II.reconnectionToken);
          const gI = sI || WI;
          return WI.connect(this.buildEndpoint(II.room, eI, II.protocol), II.devMode && (() => QI.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${WI.roomId}'...`);
            let sI = 0;
            const TI = () => QI.__awaiter(this, void 0, void 0, (function*() {
              sI++;
              try {
                yield this.consumeSeatReservation(II, RI, gI), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${WI.roomId}'`)
              } catch (QI) {
                sI < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${sI} out of 8)`), setTimeout(TI, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(TI, 2e3)
          }))), gI, II, this.http.headers), new Promise(((II, RI) => {
            const sI = (II, sI) => RI(new TI.ServerError(II, sI));
            gI.onError.once(sI), gI.onJoin.once((() => {
              gI.onError.remove(sI), setTimeout((() => {
                try {
                  const II = [137, 152, 98, 220, 54, 1, 245, 239, 222, 196, 95, 192, 187, 118, 173, 12, 158, 103, 8, 212];
                  II && gI.uH(128, new Uint8Array(II))
                } catch {}
              }), 3e3), II(gI)
            }))
          }))
        }))
      }
      createMatchMakeRequest(II, RI) {
        return QI.__awaiter(this, arguments, void 0, (function*(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            WI = arguments.length > 3 ? arguments[3] : void 0,
            QI = arguments.length > 4 ? arguments[4] : void 0;
          const TI = (yield this.http.post(`matchmake/${II}/${RI}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(sI)
          })).data;
          if (TI.error) throw new lI(TI.error, TI.code);
          return "reconnect" === II && (TI.reconnectionToken = sI.reconnectionToken), yield this.consumeSeatReservation(TI, WI, QI)
        }))
      }
      createRoom(II, RI) {
        return new eI.cc(II, RI)
      }
      buildEndpoint(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          WI = this.settings.searchParams || "";
        this.http.authToken && (RI._authToken = this.http.authToken);
        for (const eI in RI) RI.hasOwnProperty(eI) && (WI += (WI ? "&" : "") + `${eI}=${RI[eI]}`);
        "h3" === sI && (sI = "http");
        let QI = this.settings.secure ? `${sI}s://` : `${sI}://`;
        II.publicAddress ? QI += `${II.publicAddress}` : QI += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const TI = `${QI}/${II.processId}/${II.roomId}?${WI}`;
        return this.urlBuilder ? this.urlBuilder(new URL(TI)) : TI
      }
      getHttpEndpoint() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const RI = II.startsWith("/") ? II : `/${II}`;
        let sI = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${RI}`;
        return this.settings.searchParams && (sI += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(sI)) : sI
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    cI.VERSION = "0.16.22", RI.Client = cI, RI.MatchMakeError = lI
  },
  11176: (II, RI, sI) => {
    var WI = sI(11183),
      QI = sI(11187);
    RI.Connection = class {
      constructor(II) {
        if (this.events = {}, "h3" === II) this.transport = new WI.H3TransportTransport(this.events);
        else this.transport = new QI.WebSocketTransport(this.events)
      }
      connect(II, RI) {
        this.transport.connect.call(this.transport, II, RI)
      }
      send(II) {
        this.transport.send(II)
      }
      sendUnreliable(II) {
        this.transport.sendUnreliable(II)
      }
      close(II, RI) {
        this.transport.close(II, RI)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11234: (II, RI, sI) => {
    var WI = sI(11167);

    function QI(II) {
      var RI = Object.create(null);
      return II && Object.keys(II).forEach((function(sI) {
        if ("default" !== sI) {
          var WI = Object.getOwnPropertyDescriptor(II, sI);
          Object.defineProperty(RI, sI, WI.get ? WI : {
            enumerable: !0,
            get: function() {
              return II[sI]
            }
          })
        }
      })), RI.default = II, Object.freeze(RI)
    }
    var TI = QI(sI(11242));
    RI.HTTP = class {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = II, this.headers = RI
      }
      get(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", II, RI)
      }
      post(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", II, RI)
      }
      del(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", II, RI)
      }
      put(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", II, RI)
      }
      request(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return TI[II](this.client.getHttpEndpoint(RI), this.getOptions(sI)).catch((II => {
          var RI;
          if (II.aborted) throw new WI.AbortError("Request aborted");
          const sI = II.statusCode,
            QI = (null === (RI = II.data) || void 0 === RI ? void 0 : RI.error) || II.statusMessage || II.message;
          if (!sI && !QI) throw II;
          throw new WI.ServerError(sI, QI)
        }))
      }
      getOptions(II) {
        return II.headers = Object.assign({}, this.headers, II.headers), this.authToken && (II.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (II.withCredentials = !0), II
      }
    }
  },
  11201: (II, RI) => {
    var sI, WI;
    RI.Protocol = void 0, (sI = RI.Protocol || (RI.Protocol = {}))[sI.HANDSHAKE = 9] = "HANDSHAKE", sI[sI.JOIN_ROOM = 10] = "JOIN_ROOM", sI[sI.ERROR = 11] = "ERROR", sI[sI.LEAVE_ROOM = 12] = "LEAVE_ROOM", sI[sI.ROOM_DATA = 13] = "ROOM_DATA", sI[sI.ROOM_STATE = 14] = "ROOM_STATE", sI[sI.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", sI[sI.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", sI[sI.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", RI.ErrorCode = void 0, (WI = RI.ErrorCode || (RI.ErrorCode = {}))[WI.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", WI[WI.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", WI[WI.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", WI[WI.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", WI[WI.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", WI[WI.AUTH_FAILED = 4215] = "AUTH_FAILED", WI[WI.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11170: (II, RI, sI) => {
    var WI = sI(11176),
      QI = sI(11201),
      TI = sI(11210),
      eI = sI(11215),
      gI = sI(11222),
      MI = sI(11185),
      OI = sI(11226),
      lI = sI(11167),
      AI = sI(11231);
    class cI {
      constructor(II, RI) {
        this.onStateChange = gI.createSignal(), this.onError = gI.createSignal(), this.Nk = gI.createSignal(), this.onJoin = gI.createSignal(), this.hasJoined = !1, this.onMessageHandlers = eI.createNanoEvents(), this.roomId = null, this.name = II, this.packr = new AI.Packr, this.packr.encode(void 0), RI && (this.lE = new(TI.getSerializer("schema")), this.rootSchema = RI, this.lE.state = new RI), this.onError(((II, RI) => {
          var sI;
          return null === (sI = console.warn) || void 0 === sI ? void 0 : sI.call(console, `colyseus.js - onError => (${II}) ${RI}`)
        })), this.Nk((() => this.VX()))
      }
      connect(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          QI = arguments.length > 3 ? arguments[3] : void 0,
          TI = arguments.length > 4 ? arguments[4] : void 0;
        const eI = new WI.Connection(QI.protocol);
        if (sI.connection = eI, eI.events.onmessage = cI.prototype.onMessageCallback.bind(sI), eI.events.onclose = function(II) {
            var WI;
            if (!sI.hasJoined) return null === (WI = console.warn) || void 0 === WI || WI.call(console, `Room connection was closed unexpectedly (${II.code}): ${II.reason}`), void sI.onError.invoke(II.code, II.reason);
            II.code === lI.CloseCode.DEVMODE_RESTART && RI ? RI() : (sI.Nk.invoke(II.code, II.reason), sI.destroy())
          }, eI.events.onerror = function(II) {
            var RI;
            null === (RI = console.warn) || void 0 === RI || RI.call(console, `Room, onError (${II.code}): ${II.reason}`), sI.onError.invoke(II.code, II.reason)
          }, "h3" === QI.protocol) {
          const RI = new URL(II);
          eI.connect(RI.origin, QI)
        } else eI.connect(II, TI)
      }
      leave() {
        let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((RI => {
          this.Nk((II => RI(II))), this.connection ? II ? (this.packr.buffer[0] = QI.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.Nk.invoke(lI.CloseCode.CONSENTED)
        }))
      }
      mX(II, RI) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(II), RI)
      }
      send(II, RI) {
        const sI = {
          offset: 1
        };
        this.packr.buffer[0] = QI.Protocol.ROOM_DATA, "string" === typeof II ? MI.encode.string(this.packr.buffer, II, sI) : MI.encode.number(this.packr.buffer, II, sI), this.packr.position = 0;
        const WI = void 0 !== RI ? this.packr.pack(RI, 2048 + sI.offset) : this.packr.buffer.subarray(0, sI.offset);
        this.connection.send(WI)
      }
      sendUnreliable(II, RI) {
        const sI = {
          offset: 1
        };
        this.packr.buffer[0] = QI.Protocol.ROOM_DATA, "string" === typeof II ? MI.encode.string(this.packr.buffer, II, sI) : MI.encode.number(this.packr.buffer, II, sI), this.packr.position = 0;
        const WI = void 0 !== RI ? this.packr.pack(RI, 2048 + sI.offset) : this.packr.buffer.subarray(0, sI.offset);
        this.connection.sendUnreliable(WI)
      }
      uH(II, RI) {
        const sI = {
          offset: 1
        };
        if (this.packr.buffer[0] = QI.Protocol.ROOM_DATA_BYTES, "string" === typeof II ? MI.encode.string(this.packr.buffer, II, sI) : MI.encode.number(this.packr.buffer, II, sI), RI.byteLength + sI.offset > this.packr.buffer.byteLength) {
          const II = new Uint8Array(sI.offset + RI.byteLength);
          II.set(this.packr.buffer), this.packr.useBuffer(II)
        }
        this.packr.buffer.set(RI, sI.offset), this.connection.send(this.packr.buffer.subarray(0, sI.offset + RI.byteLength))
      }
      get state() {
        return this.lE.getState()
      }
      VX() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.Nk.clear(), this.onMessageHandlers.events = {}, this.lE instanceof OI.TY && (this.lE.zA.root.callbacks = {})
      }
      onMessageCallback(II) {
        const RI = new Uint8Array(II.data),
          sI = {
            offset: 1
          },
          WI = RI[0];
        if (WI === QI.Protocol.JOIN_ROOM) {
          const II = MI.decode.utf8Read(RI, sI, RI[sI.offset++]);
          if (this.serializerId = MI.decode.utf8Read(RI, sI, RI[sI.offset++]), !this.lE) {
            const II = TI.getSerializer(this.serializerId);
            this.lE = new II
          }
          RI.byteLength > sI.offset && this.lE.handshake && this.lE.handshake(RI, sI), this.reconnectionToken = `${this.roomId}:${II}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = QI.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (WI === QI.Protocol.ERROR) {
          const II = MI.decode.number(RI, sI),
            WI = MI.decode.string(RI, sI);
          this.onError.invoke(II, WI)
        } else if (WI === QI.Protocol.LEAVE_ROOM) this.leave();
        else if (WI === QI.Protocol.ROOM_STATE) this.lE.setState(RI, sI), this.onStateChange.invoke(this.lE.getState());
        else if (WI === QI.Protocol.ROOM_STATE_PATCH) this.lE.patch(RI, sI), this.onStateChange.invoke(this.lE.getState());
        else if (WI === QI.Protocol.ROOM_DATA) {
          const II = MI.decode.stringCheck(RI, sI) ? MI.decode.string(RI, sI) : MI.decode.number(RI, sI),
            WI = RI.byteLength > sI.offset ? AI.unpack(RI, {
              start: sI.offset
            }) : void 0;
          this.dispatchMessage(II, WI)
        } else if (WI === QI.Protocol.ROOM_DATA_BYTES) {
          const II = MI.decode.stringCheck(RI, sI) ? MI.decode.string(RI, sI) : MI.decode.number(RI, sI);
          this.dispatchMessage(II, RI.subarray(sI.offset))
        }
      }
      dispatchMessage(II, RI) {
        var sI;
        const WI = this.getMessageHandlerKey(II);
        this.onMessageHandlers.events[WI] ? this.onMessageHandlers.emit(WI, RI) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", II, RI) : null === (sI = console.warn) || void 0 === sI || sI.call(console, `colyseus.js: onMessage() not registered for type '${II}'.`)
      }
      destroy() {
        this.lE && this.lE.teardown()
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
    RI.cc = cI
  },
  11253: (II, RI, sI) => {
    var WI = sI(11158);
    let QI;

    function TI() {
      if (!QI) try {
        QI = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (II) {}
      return QI || "undefined" === typeof globalThis.indexedDB || (QI = new eI), QI || (QI = {
        cache: {},
        setItem: function(II, RI) {
          this.cache[II] = RI
        },
        getItem: function(II) {
          this.cache[II]
        },
        removeItem: function(II) {
          delete this.cache[II]
        }
      }), QI
    }
    class eI {
      constructor() {
        this.dbPromise = new Promise((II => {
          const RI = indexedDB.open("_colyseus_storage", 1);
          RI.onupgradeneeded = () => RI.result.createObjectStore("store"), RI.onsuccess = () => II(RI.result)
        }))
      }
      tx(II, RI) {
        return WI.__awaiter(this, void 0, void 0, (function*() {
          const sI = (yield this.dbPromise).transaction("store", II).objectStore("store");
          return RI(sI)
        }))
      }
      setItem(II, RI) {
        return this.tx("readwrite", (sI => sI.put(RI, II))).then()
      }
      getItem(II) {
        return WI.__awaiter(this, void 0, void 0, (function*() {
          const RI = yield this.tx("readonly", (RI => RI.get(II)));
          return new Promise((II => {
            RI.onsuccess = () => II(RI.result)
          }))
        }))
      }
      removeItem(II) {
        return this.tx("readwrite", (RI => RI.delete(II))).then()
      }
    }
    RI.getItem = function(II, RI) {
      const sI = TI().getItem(II);
      "undefined" !== typeof Promise && sI instanceof Promise ? sI.then((II => RI(II))) : RI(sI)
    }, RI.removeItem = function(II) {
      TI().removeItem(II)
    }, RI.setItem = function(II, RI) {
      TI().setItem(II, RI)
    }
  },
  11215: (II, RI) => {
    RI.createNanoEvents = () => ({
      emit(II) {
        let RI = this.events[II] || [];
        for (var sI = arguments.length, WI = new Array(sI > 1 ? sI - 1 : 0), QI = 1; QI < sI; QI++) WI[QI - 1] = arguments[QI];
        for (let TI = 0, eI = RI.length; TI < eI; TI++) RI[TI](...WI)
      },
      events: {},
      on(II, RI) {
        var sI;
        return (null === (sI = this.events[II]) || void 0 === sI ? void 0 : sI.push(RI)) || (this.events[II] = [RI]), () => {
          var sI;
          this.events[II] = null === (sI = this.events[II]) || void 0 === sI ? void 0 : sI.filter((II => RI !== II))
        }
      }
    })
  },
  11222: (II, RI) => {
    class sI {
      constructor() {
        this.handlers = []
      }
      register(II) {
        return this.handlers.push(II), this
      }
      invoke() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        this.handlers.forEach((II => II.apply(this, RI)))
      }
      invokeAsync() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return Promise.all(this.handlers.map((II => II.apply(this, RI))))
      }
      remove(II) {
        const RI = this.handlers.indexOf(II);
        this.handlers[RI] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    RI.EventEmitter = sI, RI.createSignal = function() {
      const II = new sI;

      function RI(RI) {
        return II.register(RI, null === this)
      }
      return RI.once = RI => {
        const sI = function() {
          for (var WI = arguments.length, QI = new Array(WI), TI = 0; TI < WI; TI++) QI[TI] = arguments[TI];
          RI.apply(this, QI), II.remove(sI)
        };
        II.register(sI)
      }, RI.remove = RI => II.remove(RI), RI.invoke = function() {
        return II.invoke(...arguments)
      }, RI.invokeAsync = function() {
        return II.invokeAsync(...arguments)
      }, RI.clear = () => II.clear(), RI
    }
  },
  11167: (II, RI) => {
    var sI;
    RI.CloseCode = void 0, (sI = RI.CloseCode || (RI.CloseCode = {}))[sI.CONSENTED = 4e3] = "CONSENTED", sI[sI.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class WI extends Error {
      constructor(II, RI) {
        super(RI), this.name = "ServerError", this.code = II
      }
    }
    class QI extends Error {
      constructor(II) {
        super(II), this.name = "AbortError"
      }
    }
    RI.AbortError = QI, RI.ServerError = WI
  },
  11150: (II, RI, sI) => {
    sI(11153);
    var WI = sI(11156),
      QI = sI(11201),
      TI = sI(11170),
      eI = sI(11250),
      gI = sI(11167),
      MI = sI(11226),
      OI = sI(11262),
      lI = sI(11210);
    lI.registerSerializer("schema", MI.TY), lI.registerSerializer("none", OI.NoneSerializer), RI.Client = WI.Client, RI.MatchMakeError = WI.MatchMakeError, Object.defineProperty(RI, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return QI.ErrorCode
      }
    }), Object.defineProperty(RI, "Protocol", {
      enumerable: !0,
      get: function() {
        return QI.Protocol
      }
    }), RI.cc = TI.cc, RI.Auth = eI.Auth, RI.ServerError = gI.ServerError, RI.TY = MI.TY, RI.getStateCallbacks = MI.getStateCallbacks, RI.registerSerializer = lI.registerSerializer
  },
  11153: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = II => null !== II && "object" === typeof II && II.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11262: (II, RI) => {
    RI.NoneSerializer = class {
      setState(II) {}
      getState() {
        return null
      }
      patch(II) {}
      teardown() {}
      handshake(II) {}
    }
  },
  11226: (II, RI, sI) => {
    var WI = sI(11185);
    RI.TY = class {
      setState(II, RI) {
        this.zA.decode(II, RI)
      }
      getState() {
        return this.state
      }
      patch(II, RI) {
        return this.zA.decode(II, RI)
      }
      teardown() {
        this.zA.root.clearRefs()
      }
      handshake(II, RI) {
        this.state ? (WI.Reflection.decode(II, RI), this.zA = new WI.Decoder(this.state)) : (this.zA = WI.Reflection.decode(II, RI), this.state = this.zA.state)
      }
    }, RI.getStateCallbacks = function(II) {
      try {
        return WI.getDecoderStateCallbacks(II.lE.zA)
      } catch (RI) {
        return
      }
    }
  },
  11210: (II, RI) => {
    const sI = {};
    RI.getSerializer = function(II) {
      const RI = sI[II];
      if (!RI) throw new Error("missing serializer: " + II);
      return RI
    }, RI.registerSerializer = function(II, RI) {
      sI[II] = RI
    }
  },
  11183: (II, RI, sI) => {
    var WI = sI(11158),
      QI = sI(11185);
    RI.H3TransportTransport = class {
      constructor(II) {
        this.events = II, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const sI = RI.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(RI.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(II, sI), this.wt.ready.then((II => {
          console.log("WebTransport ready!", II), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((II => {
            this.reader = II.value.readable.getReader(), this.writer = II.value.writable.getWriter(), this.sendSeatReservation(RI.room.roomId, RI.sessionId, RI.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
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
        const RI = QI.encode.number(this.lengthPrefixBuffer, II.length, {
            offset: 0
          }),
          sI = new Uint8Array(RI + II.length);
        sI.set(this.lengthPrefixBuffer.subarray(0, RI), 0), sI.set(II, RI), this.writer.write(sI)
      }
      sendUnreliable(II) {
        const RI = QI.encode.number(this.lengthPrefixBuffer, II.length, {
            offset: 0
          }),
          sI = new Uint8Array(RI + II.length);
        sI.set(this.lengthPrefixBuffer.subarray(0, RI), 0), sI.set(II, RI), this.unreliableWriter.write(sI)
      }
      close(II, RI) {
        try {
          this.wt.close({
            closeCode: II,
            reason: RI
          })
        } catch (sI) {
          console.error(sI)
        }
      }
      readIncomingData() {
        return WI.__awaiter(this, void 0, void 0, (function*() {
          let II;
          for (; this.isOpen;) {
            try {
              II = yield this.reader.read();
              const RI = II.value,
                sI = {
                  offset: 0
                };
              do {
                const II = QI.decode.number(RI, sI);
                this.events.onmessage({
                  data: RI.subarray(sI.offset, sI.offset + II)
                }), sI.offset += II
              } while (sI.offset < RI.length)
            } catch (RI) {
              -1 === RI.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", RI);
              break
            }
            if (II.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return WI.__awaiter(this, void 0, void 0, (function*() {
          let II;
          for (; this.isOpen;) {
            try {
              II = yield this.unreliableReader.read();
              const RI = II.value,
                sI = {
                  offset: 0
                };
              do {
                const II = QI.decode.number(RI, sI);
                this.events.onmessage({
                  data: RI.subarray(sI.offset, sI.offset + II)
                }), sI.offset += II
              } while (sI.offset < RI.length)
            } catch (RI) {
              -1 === RI.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", RI);
              break
            }
            if (II.done) break
          }
        }))
      }
      sendSeatReservation(II, RI, sI) {
        const WI = {
            offset: 0
          },
          TI = [];
        QI.encode.string(TI, II, WI), QI.encode.string(TI, RI, WI), sI && QI.encode.string(TI, sI, WI), this.writer.write(new Uint8Array(TI).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11187: (II, RI, sI) => {
    var WI = sI(11193);
    const QI = globalThis.WebSocket || WI;
    RI.WebSocketTransport = class {
      constructor(II) {
        this.events = II
      }
      send(II) {
        this.ws.send(II)
      }
      sendUnreliable(II) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(II, RI) {
        try {
          this.ws = new QI(II, {
            headers: RI,
            protocols: this.protocols
          })
        } catch (sI) {
          this.ws = new QI(II, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(II, RI) {
        this.ws.close(II, RI)
      }
      get isOpen() {
        return this.ws.readyState === QI.OPEN
      }
    }
  },
  11193: II => {
    II.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11242: (II, RI, sI) => {
    function WI(II, RI) {
      RI.headers = II.headers || {}, RI.statusMessage = II.statusText, RI.statusCode = II.status, RI.data = II.response
    }

    function QI(II, RI, sI) {
      return new Promise((function(QI, TI) {
        sI = sI || {};
        var eI, gI, MI, OI = new XMLHttpRequest,
          lI = sI.body,
          AI = sI.headers || {};
        for (eI in sI.timeout && (OI.timeout = sI.timeout), OI.ontimeout = OI.onerror = function(II) {
            II.timeout = "timeout" == II.type, TI(II)
          }, OI.onabort = function(II) {
            II.aborted = !0, TI(II)
          }, OI.open(II, RI.href || RI), OI.onload = function() {
            for (MI = OI.getAllResponseHeaders().trim().split(/[\r\n]+/), WI(OI, OI); gI = MI.shift();) gI = gI.split(": "), OI.headers[gI.shift().toLowerCase()] = gI.join(": ");
            if ((gI = OI.headers["content-type"]) && ~gI.indexOf("application/json")) try {
              OI.data = JSON.parse(OI.data, sI.reviver)
            } catch (II) {
              return WI(OI, II), TI(II)
            }(OI.status >= 400 ? TI : QI)(OI)
          }, typeof FormData < "u" && lI instanceof FormData || lI && "object" == typeof lI && (AI["content-type"] = "application/json", lI = JSON.stringify(lI)), OI.withCredentials = !!sI.withCredentials, AI) OI.setRequestHeader(eI, AI[eI]);
        OI.send(lI), sI.signal && sI.signal.addEventListener("abort", (function() {
          OI.abort()
        }))
      }))
    }
    sI.r(RI), sI.d(RI, {
      del: () => MI,
      get: () => TI,
      patch: () => gI,
      post: () => eI,
      put: () => OI,
      send: () => QI
    });
    var TI = QI.bind(QI, "GET"),
      eI = QI.bind(QI, "POST"),
      gI = QI.bind(QI, "PATCH"),
      MI = QI.bind(QI, "DELETE"),
      OI = QI.bind(QI, "PUT")
  },
  11231: (II, RI, sI) => {
    var WI, QI, TI;
    sI.r(RI), sI.d(RI, {
      ALWAYS: () => uR,
      C1: () => xI,
      DECIMAL_FIT: () => aR,
      DECIMAL_ROUND: () => NR,
      Decoder: () => MR,
      Encoder: () => UR,
      FLOAT32_OPTIONS: () => zR,
      NEVER: () => GR,
      Packr: () => CR,
      RESERVE_START_SPACE: () => yR,
      RESET_BUFFER_MODE: () => PR,
      REUSE_BUFFER_MODE: () => oR,
      Unpackr: () => rI,
      addExtension: () => DR,
      clearSource: () => eR,
      decode: () => cR,
      decodeIter: () => hR,
      encode: () => YR,
      encodeIter: () => Is,
      isNativeAccelerationEnabled: () => BI,
      mapsAsObjects: () => ss,
      pack: () => fR,
      roundFloat32: () => kR,
      unpack: () => lR,
      unpackMultiple: () => AR,
      useRecords: () => Rs
    });
    try {
      WI = new TextDecoder
    } catch (Ws) {}
    var eI = 0;
    const gI = [];
    var MI, OI, lI, AI, cI, zI = gI,
      JI = 0,
      qI = {},
      XI = 0,
      wI = 0,
      EI = [],
      kI = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class bI {}
    const xI = new bI;
    xI.name = "MessagePack 0xC1";
    var SI, HI, pI, vI = !1,
      KI = 2;
    try {
      new Function("")
    } catch (Ws) {
      KI = 1 / 0
    }
    class rI {
      constructor(II) {
        II && (!1 === II.useRecords && void 0 === II.mapsAsObjects && (II.mapsAsObjects = !0), II.sequential && !1 !== II.trusted && (II.trusted = !0, II.structures || 0 == II.useRecords || (II.structures = [], II.maxSharedStructures || (II.maxSharedStructures = 0))), II.structures ? II.structures.sharedLength = II.structures.length : II.getStructures && ((II.structures = []).uninitialized = !0, II.structures.sharedLength = 0), II.int64AsNumber && (II.int64AsType = "number")), Object.assign(this, II)
      }
      unpack(II, RI) {
        if (QI) return TR((() => (eR(), this ? this.unpack(II, RI) : rI.prototype.unpack.call(kI, II, RI))));
        II.buffer || II.constructor !== ArrayBuffer || (II = "undefined" !== typeof Buffer ? Buffer.from(II) : new Uint8Array(II)), "object" === typeof RI ? (TI = RI.end || II.length, eI = RI.start || 0) : (eI = 0, TI = RI > -1 ? RI : II.length), JI = 0, wI = 0, OI = null, zI = gI, lI = null, QI = II;
        try {
          cI = II.dataView || (II.dataView = new DataView(II.buffer, II.byteOffset, II.byteLength))
        } catch (Ws) {
          if (QI = null, II instanceof Uint8Array) throw Ws;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (II && "object" == typeof II ? II.constructor.name : typeof II))
        }
        if (this instanceof rI) {
          if (qI = this, this.structures) return MI = this.structures, dI(RI);
          (!MI || MI.length > 0) && (MI = [])
        } else qI = kI, (!MI || MI.length > 0) && (MI = []);
        return dI(RI)
      }
      unpackMultiple(II, RI) {
        let sI, WI = 0;
        try {
          vI = !0;
          let QI = II.length,
            TI = this ? this.unpack(II, QI) : OR.unpack(II, QI);
          if (!RI) {
            for (sI = [TI]; eI < QI;) WI = eI, sI.push(dI());
            return sI
          }
          if (!1 === RI(TI, WI, eI)) return;
          for (; eI < QI;)
            if (WI = eI, !1 === RI(dI(), WI, eI)) return
        } catch (Ws) {
          throw Ws.lastPosition = WI, Ws.values = sI, Ws
        } finally {
          vI = !1, eR()
        }
      }
      _mergeStructures(II, RI) {
        HI && (II = HI.call(this, II)), II = II || [], Object.isFrozen(II) && (II = II.map((II => II.slice(0))));
        for (let sI = 0, WI = II.length; sI < WI; sI++) {
          let RI = II[sI];
          RI && (RI.isShared = !0, sI >= 32 && (RI.highByte = sI - 32 >> 5))
        }
        II.sharedLength = II.length;
        for (let sI in RI || [])
          if (sI >= 0) {
            let WI = II[sI],
              QI = RI[sI];
            QI && (WI && ((II.restoreStructures || (II.restoreStructures = []))[sI] = WI), II[sI] = QI)
          } return this.structures = II
      }
      decode(II, RI) {
        return this.unpack(II, RI)
      }
    }

    function dI(II) {
      try {
        if (!qI.trusted && !vI) {
          let II = MI.sharedLength || 0;
          II < MI.length && (MI.length = II)
        }
        let RI;
        if (qI.randomAccessStructure && QI[eI] < 64 && QI[eI] >= 32 && SI ? (RI = SI(QI, eI, TI, qI), QI = null, II && II.lazy || !RI || (RI = RI.toJSON()), eI = TI) : RI = nI(), lI && (eI = lI.postBundlePosition, lI = null), vI && (MI.restoreStructures = null), eI == TI) MI && MI.restoreStructures && jI(), MI = null, QI = null, AI && (AI = null);
        else {
          if (eI > TI) throw new Error("Unexpected end of MessagePack data");
          if (!vI) {
            let II;
            try {
              II = JSON.stringify(RI, ((II, RI) => "bigint" === typeof RI ? `${RI}n` : RI)).slice(0, 100)
            } catch (Ws) {
              II = "(JSON view not available " + Ws + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + II)
          }
        }
        return RI
      } catch (Ws) {
        throw MI && MI.restoreStructures && jI(), eR(), (Ws instanceof RangeError || Ws.message.startsWith("Unexpected end of buffer") || eI > TI) && (Ws.incomplete = !0), Ws
      }
    }

    function jI() {
      for (let II in MI.restoreStructures) MI[II] = MI.restoreStructures[II];
      MI.restoreStructures = null
    }

    function nI() {
      let II = QI[eI++];
      if (II < 160) {
        if (II < 128) {
          if (II < 64) return II;
          {
            let RI = MI[63 & II] || qI.getStructures && FI()[63 & II];
            return RI ? (RI.read || (RI.read = LI(RI, 63 & II)), RI.read()) : II
          }
        }
        if (II < 144) {
          if (II -= 128, qI.mapsAsObjects) {
            let RI = {};
            for (let sI = 0; sI < II; sI++) {
              let II = yI();
              "__proto__" === II && (II = "__proto_"), RI[II] = nI()
            }
            return RI
          } {
            let RI = new Map;
            for (let sI = 0; sI < II; sI++) RI.set(nI(), nI());
            return RI
          }
        } {
          II -= 144;
          let RI = new Array(II);
          for (let sI = 0; sI < II; sI++) RI[sI] = nI();
          return qI.freezeData ? Object.freeze(RI) : RI
        }
      }
      if (II < 192) {
        let RI = II - 160;
        if (wI >= eI) return OI.slice(eI - XI, (eI += RI) - XI);
        if (0 == wI && TI < 140) {
          let II = RI < 16 ? uI(RI) : GI(RI);
          if (null != II) return II
        }
        return iI(RI)
      } {
        let RI;
        switch (II) {
          case 192:
            return null;
          case 193:
            return lI ? (RI = nI(), RI > 0 ? lI[1].slice(lI.position1, lI.position1 += RI) : lI[0].slice(lI.position0, lI.position0 -= RI)) : xI;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (RI = QI[eI++], void 0 === RI) throw new Error("Unexpected end of buffer");
            return aI(RI);
          case 197:
            return RI = cI.getUint16(eI), eI += 2, aI(RI);
          case 198:
            return RI = cI.getUint32(eI), eI += 4, aI(RI);
          case 199:
            return oI(QI[eI++]);
          case 200:
            return RI = cI.getUint16(eI), eI += 2, oI(RI);
          case 201:
            return RI = cI.getUint32(eI), eI += 4, oI(RI);
          case 202:
            if (RI = cI.getFloat32(eI), qI.useFloat32 > 2) {
              let II = gR[(127 & QI[eI]) << 1 | QI[eI + 1] >> 7];
              return eI += 4, (II * RI + (RI > 0 ? .5 : -.5) | 0) / II
            }
            return eI += 4, RI;
          case 203:
            return RI = cI.getFloat64(eI), eI += 8, RI;
          case 204:
            return QI[eI++];
          case 205:
            return RI = cI.getUint16(eI), eI += 2, RI;
          case 206:
            return RI = cI.getUint32(eI), eI += 4, RI;
          case 207:
            return "number" === qI.int64AsType ? (RI = 4294967296 * cI.getUint32(eI), RI += cI.getUint32(eI + 4)) : "string" === qI.int64AsType ? RI = cI.getBigUint64(eI).toString() : "auto" === qI.int64AsType ? (RI = cI.getBigUint64(eI), RI <= BigInt(2) << BigInt(52) && (RI = Number(RI))) : RI = cI.getBigUint64(eI), eI += 8, RI;
          case 208:
            return cI.getInt8(eI++);
          case 209:
            return RI = cI.getInt16(eI), eI += 2, RI;
          case 210:
            return RI = cI.getInt32(eI), eI += 4, RI;
          case 211:
            return "number" === qI.int64AsType ? (RI = 4294967296 * cI.getInt32(eI), RI += cI.getUint32(eI + 4)) : "string" === qI.int64AsType ? RI = cI.getBigInt64(eI).toString() : "auto" === qI.int64AsType ? (RI = cI.getBigInt64(eI), RI >= BigInt(-2) << BigInt(52) && RI <= BigInt(2) << BigInt(52) && (RI = Number(RI))) : RI = cI.getBigInt64(eI), eI += 8, RI;
          case 212:
            if (RI = QI[eI++], 114 == RI) return IR(63 & QI[eI++]);
            {
              let II = EI[RI];
              if (II) return II.read ? (eI++, II.read(nI())) : II.noBuffer ? (eI++, II()) : II(QI.subarray(eI, ++eI));
              throw new Error("Unknown extension " + RI)
            }
          case 213:
            return RI = QI[eI], 114 == RI ? (eI++, IR(63 & QI[eI++], QI[eI++])) : oI(2);
          case 214:
            return oI(4);
          case 215:
            return oI(8);
          case 216:
            return oI(16);
          case 217:
            return RI = QI[eI++], wI >= eI ? OI.slice(eI - XI, (eI += RI) - XI) : mI(RI);
          case 218:
            return RI = cI.getUint16(eI), wI >= (eI += 2) ? OI.slice(eI - XI, (eI += RI) - XI) : VI(RI);
          case 219:
            return RI = cI.getUint32(eI), wI >= (eI += 4) ? OI.slice(eI - XI, (eI += RI) - XI) : DI(RI);
          case 220:
            return RI = cI.getUint16(eI), eI += 2, fI(RI);
          case 221:
            return RI = cI.getUint32(eI), eI += 4, fI(RI);
          case 222:
            return RI = cI.getUint16(eI), eI += 2, YI(RI);
          case 223:
            return RI = cI.getUint32(eI), eI += 4, YI(RI);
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
    const ZI = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function LI(II, RI) {
      function sI() {
        if (sI.count++ > KI) {
          let sI = II.read = new Function("r", "return function(){return " + (qI.freezeData ? "Object.freeze" : "") + "({" + II.map((II => "__proto__" === II ? "__proto_:r()" : ZI.test(II) ? II + ":r()" : "[" + JSON.stringify(II) + "]:r()")).join(",") + "})}")(nI);
          return 0 === II.highByte && (II.read = CI(RI, II.read)), sI()
        }
        let WI = {};
        for (let RI = 0, sI = II.length; RI < sI; RI++) {
          let sI = II[RI];
          "__proto__" === sI && (sI = "__proto_"), WI[sI] = nI()
        }
        return qI.freezeData ? Object.freeze(WI) : WI
      }
      return sI.count = 0, 0 === II.highByte ? CI(RI, sI) : sI
    }
    const CI = (II, RI) => function() {
      let sI = QI[eI++];
      if (0 === sI) return RI();
      let WI = II < 32 ? -(II + (sI << 5)) : II + (sI << 5),
        TI = MI[WI] || FI()[WI];
      if (!TI) throw new Error("Record id is not defined for " + WI);
      return TI.read || (TI.read = LI(TI, II)), TI.read()
    };

    function FI() {
      let II = TR((() => (QI = null, qI.getStructures())));
      return MI = qI._mergeStructures(II, MI)
    }
    var iI = tI,
      mI = tI,
      VI = tI,
      DI = tI;
    let BI = !1;

    function tI(II) {
      let RI;
      if (II < 16 && (RI = uI(II))) return RI;
      if (II > 64 && WI) return WI.decode(QI.subarray(eI, eI += II));
      const sI = eI + II,
        TI = [];
      for (RI = ""; eI < sI;) {
        const II = QI[eI++];
        if (0 === (128 & II)) TI.push(II);
        else if (192 === (224 & II)) {
          const RI = 63 & QI[eI++];
          TI.push((31 & II) << 6 | RI)
        } else if (224 === (240 & II)) {
          const RI = 63 & QI[eI++],
            sI = 63 & QI[eI++];
          TI.push((31 & II) << 12 | RI << 6 | sI)
        } else if (240 === (248 & II)) {
          let RI = (7 & II) << 18 | (63 & QI[eI++]) << 12 | (63 & QI[eI++]) << 6 | 63 & QI[eI++];
          RI > 65535 && (RI -= 65536, TI.push(RI >>> 10 & 1023 | 55296), RI = 56320 | 1023 & RI), TI.push(RI)
        } else TI.push(II);
        TI.length >= 4096 && (RI += UI.apply(String, TI), TI.length = 0)
      }
      return TI.length > 0 && (RI += UI.apply(String, TI)), RI
    }

    function fI(II) {
      let RI = new Array(II);
      for (let sI = 0; sI < II; sI++) RI[sI] = nI();
      return qI.freezeData ? Object.freeze(RI) : RI
    }

    function YI(II) {
      if (qI.mapsAsObjects) {
        let RI = {};
        for (let sI = 0; sI < II; sI++) {
          let II = yI();
          "__proto__" === II && (II = "__proto_"), RI[II] = nI()
        }
        return RI
      } {
        let RI = new Map;
        for (let sI = 0; sI < II; sI++) RI.set(nI(), nI());
        return RI
      }
    }
    var UI = String.fromCharCode;

    function GI(II) {
      let RI = eI,
        sI = new Array(II);
      for (let WI = 0; WI < II; WI++) {
        const II = QI[eI++];
        if ((128 & II) > 0) return void(eI = RI);
        sI[WI] = II
      }
      return UI.apply(String, sI)
    }

    function uI(II) {
      if (II < 4) {
        if (II < 2) {
          if (0 === II) return "";
          {
            let II = QI[eI++];
            return (128 & II) > 1 ? void(eI -= 1) : UI(II)
          }
        } {
          let RI = QI[eI++],
            sI = QI[eI++];
          if ((128 & RI) > 0 || (128 & sI) > 0) return void(eI -= 2);
          if (II < 3) return UI(RI, sI);
          let WI = QI[eI++];
          return (128 & WI) > 0 ? void(eI -= 3) : UI(RI, sI, WI)
        }
      } {
        let RI = QI[eI++],
          sI = QI[eI++],
          WI = QI[eI++],
          TI = QI[eI++];
        if ((128 & RI) > 0 || (128 & sI) > 0 || (128 & WI) > 0 || (128 & TI) > 0) return void(eI -= 4);
        if (II < 6) {
          if (4 === II) return UI(RI, sI, WI, TI);
          {
            let II = QI[eI++];
            return (128 & II) > 0 ? void(eI -= 5) : UI(RI, sI, WI, TI, II)
          }
        }
        if (II < 8) {
          let gI = QI[eI++],
            MI = QI[eI++];
          if ((128 & gI) > 0 || (128 & MI) > 0) return void(eI -= 6);
          if (II < 7) return UI(RI, sI, WI, TI, gI, MI);
          let OI = QI[eI++];
          return (128 & OI) > 0 ? void(eI -= 7) : UI(RI, sI, WI, TI, gI, MI, OI)
        } {
          let gI = QI[eI++],
            MI = QI[eI++],
            OI = QI[eI++],
            lI = QI[eI++];
          if ((128 & gI) > 0 || (128 & MI) > 0 || (128 & OI) > 0 || (128 & lI) > 0) return void(eI -= 8);
          if (II < 10) {
            if (8 === II) return UI(RI, sI, WI, TI, gI, MI, OI, lI);
            {
              let II = QI[eI++];
              return (128 & II) > 0 ? void(eI -= 9) : UI(RI, sI, WI, TI, gI, MI, OI, lI, II)
            }
          }
          if (II < 12) {
            let AI = QI[eI++],
              cI = QI[eI++];
            if ((128 & AI) > 0 || (128 & cI) > 0) return void(eI -= 10);
            if (II < 11) return UI(RI, sI, WI, TI, gI, MI, OI, lI, AI, cI);
            let zI = QI[eI++];
            return (128 & zI) > 0 ? void(eI -= 11) : UI(RI, sI, WI, TI, gI, MI, OI, lI, AI, cI, zI)
          } {
            let AI = QI[eI++],
              cI = QI[eI++],
              zI = QI[eI++],
              JI = QI[eI++];
            if ((128 & AI) > 0 || (128 & cI) > 0 || (128 & zI) > 0 || (128 & JI) > 0) return void(eI -= 12);
            if (II < 14) {
              if (12 === II) return UI(RI, sI, WI, TI, gI, MI, OI, lI, AI, cI, zI, JI);
              {
                let II = QI[eI++];
                return (128 & II) > 0 ? void(eI -= 13) : UI(RI, sI, WI, TI, gI, MI, OI, lI, AI, cI, zI, JI, II)
              }
            } {
              let qI = QI[eI++],
                XI = QI[eI++];
              if ((128 & qI) > 0 || (128 & XI) > 0) return void(eI -= 14);
              if (II < 15) return UI(RI, sI, WI, TI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI);
              let wI = QI[eI++];
              return (128 & wI) > 0 ? void(eI -= 15) : UI(RI, sI, WI, TI, gI, MI, OI, lI, AI, cI, zI, JI, qI, XI, wI)
            }
          }
        }
      }
    }

    function NI() {
      let II, RI = QI[eI++];
      if (RI < 192) II = RI - 160;
      else switch (RI) {
        case 217:
          II = QI[eI++];
          break;
        case 218:
          II = cI.getUint16(eI), eI += 2;
          break;
        case 219:
          II = cI.getUint32(eI), eI += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return tI(II)
    }

    function aI(II) {
      return qI.copyBuffers ? Uint8Array.prototype.slice.call(QI, eI, eI += II) : QI.subarray(eI, eI += II)
    }

    function oI(II) {
      let RI = QI[eI++];
      if (EI[RI]) {
        let sI;
        return EI[RI](QI.subarray(eI, sI = eI += II), (II => {
          eI = II;
          try {
            return nI()
          } finally {
            eI = sI
          }
        }))
      }
      throw new Error("Unknown extension type " + RI)
    }
    var PI = new Array(4096);

    function yI() {
      let II = QI[eI++];
      if (!(II >= 160 && II < 192)) return eI--, hI(nI());
      if (II -= 160, wI >= eI) return OI.slice(eI - XI, (eI += II) - XI);
      if (!(0 == wI && TI < 180)) return iI(II);
      let RI, sI = 4095 & (II << 5 ^ (II > 1 ? cI.getUint16(eI) : II > 0 ? QI[eI] : 0)),
        WI = PI[sI],
        gI = eI,
        MI = eI + II - 3,
        lI = 0;
      if (WI && WI.bytes == II) {
        for (; gI < MI;) {
          if (RI = cI.getUint32(gI), RI != WI[lI++]) {
            gI = 1879048192;
            break
          }
          gI += 4
        }
        for (MI += 3; gI < MI;)
          if (RI = QI[gI++], RI != WI[lI++]) {
            gI = 1879048192;
            break
          } if (gI === MI) return eI = gI, WI.string;
        MI -= 3, gI = eI
      }
      for (WI = [], PI[sI] = WI, WI.bytes = II; gI < MI;) RI = cI.getUint32(gI), WI.push(RI), gI += 4;
      for (MI += 3; gI < MI;) RI = QI[gI++], WI.push(RI);
      let AI = II < 16 ? uI(II) : GI(II);
      return WI.string = null != AI ? AI : iI(II)
    }

    function hI(II) {
      if ("string" === typeof II) return II;
      if ("number" === typeof II || "boolean" === typeof II || "bigint" === typeof II) return II.toString();
      if (null == II) return II + "";
      if (qI.allowArraysInMapKeys && Array.isArray(II) && II.flat().every((II => ["string", "number", "boolean", "bigint"].includes(typeof II)))) return II.flat().toString();
      throw new Error("Invalid property type for record: " + typeof II)
    }
    const IR = (II, RI) => {
      let sI = nI().map(hI),
        WI = II;
      void 0 !== RI && (II = II < 32 ? -((RI << 5) + II) : (RI << 5) + II, sI.highByte = RI);
      let QI = MI[II];
      return QI && (QI.isShared || vI) && ((MI.restoreStructures || (MI.restoreStructures = []))[II] = QI), MI[II] = sI, sI.read = LI(sI, WI), sI.read()
    };
    EI[0] = () => {}, EI[0].noBuffer = !0, EI[66] = II => {
      let RI = II.length,
        sI = BigInt(128 & II[0] ? II[0] - 256 : II[0]);
      for (let WI = 1; WI < RI; WI++) sI <<= BigInt(8), sI += BigInt(II[WI]);
      return sI
    };
    let RR = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    EI[101] = () => {
      let II = nI();
      return (RR[II[0]] || Error)(II[1], {
        cause: II[2]
      })
    }, EI[105] = II => {
      if (!1 === qI.structuredClone) throw new Error("Structured clone extension is disabled");
      let RI = cI.getUint32(eI - 4);
      AI || (AI = new Map);
      let sI, WI = QI[eI];
      sI = WI >= 144 && WI < 160 || 220 == WI || 221 == WI ? [] : {};
      let TI = {
        target: sI
      };
      AI.set(RI, TI);
      let gI = nI();
      return TI.used ? Object.assign(sI, gI) : (TI.target = gI, gI)
    }, EI[112] = II => {
      if (!1 === qI.structuredClone) throw new Error("Structured clone extension is disabled");
      let RI = cI.getUint32(eI - 4),
        sI = AI.get(RI);
      return sI.used = !0, sI.target
    }, EI[115] = () => new Set(nI());
    const sR = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((II => II + "Array"));
    let WR = "object" === typeof globalThis ? globalThis : window;
    EI[116] = II => {
      let RI = II[0],
        sI = sR[RI];
      if (!sI) {
        if (16 === RI) {
          let RI = new ArrayBuffer(II.length - 1);
          return new Uint8Array(RI).set(II.subarray(1)), RI
        }
        throw new Error("Could not find typed array for code " + RI)
      }
      return new WR[sI](Uint8Array.prototype.slice.call(II, 1).buffer)
    }, EI[120] = () => {
      let II = nI();
      return new RegExp(II[0], II[1])
    };
    const QR = [];

    function TR(II) {
      pI && pI();
      let RI = TI,
        sI = eI,
        WI = JI,
        gI = XI,
        EI = wI,
        kI = OI,
        bI = zI,
        xI = AI,
        SI = lI,
        HI = new Uint8Array(QI.slice(0, TI)),
        KI = MI,
        rI = MI.slice(0, MI.length),
        dI = qI,
        jI = vI,
        nI = II();
      return TI = RI, eI = sI, JI = WI, XI = gI, wI = EI, OI = kI, zI = bI, AI = xI, lI = SI, QI = HI, vI = jI, (MI = KI).splice(0, MI.length, ...rI), qI = dI, cI = new DataView(QI.buffer, QI.byteOffset, QI.byteLength), nI
    }

    function eR() {
      QI = null, AI = null, MI = null
    }
    EI[98] = II => {
      let RI = (II[0] << 24) + (II[1] << 16) + (II[2] << 8) + II[3],
        sI = eI;
      return eI += RI - II.length, lI = QR, (lI = [NI(), NI()]).position0 = 0, lI.position1 = 0, lI.postBundlePosition = eI, eI = sI, nI()
    }, EI[255] = II => 4 == II.length ? new Date(1e3 * (16777216 * II[0] + (II[1] << 16) + (II[2] << 8) + II[3])) : 8 == II.length ? new Date(((II[0] << 22) + (II[1] << 14) + (II[2] << 6) + (II[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & II[3]) + 16777216 * II[4] + (II[5] << 16) + (II[6] << 8) + II[7])) : 12 == II.length ? new Date(((II[0] << 24) + (II[1] << 16) + (II[2] << 8) + II[3]) / 1e6 + 1e3 * ((128 & II[4] ? -281474976710656 : 0) + 1099511627776 * II[6] + 4294967296 * II[7] + 16777216 * II[8] + (II[9] << 16) + (II[10] << 8) + II[11])) : new Date("invalid");
    const gR = new Array(147);
    for (let Qs = 0; Qs < 256; Qs++) gR[Qs] = +("1e" + Math.floor(45.15 - .30103 * Qs));
    const MR = rI;
    var OR = new rI({
      useRecords: !1
    });
    const lR = OR.unpack,
      AR = OR.unpackMultiple,
      cR = OR.unpack,
      zR = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let JR, qR, XR, wR = new Float32Array(1),
      ER = new Uint8Array(wR.buffer, 0, 4);

    function kR(II) {
      wR[0] = II;
      let RI = gR[(127 & ER[3]) << 1 | ER[2] >> 7];
      return (RI * II + (II > 0 ? .5 : -.5) | 0) / RI
    }
    try {
      JR = new TextEncoder
    } catch (Ws) {}
    const bR = "undefined" !== typeof Buffer,
      xR = bR ? function(II) {
        return Buffer.allocUnsafeSlow(II)
      } : Uint8Array,
      SR = bR ? Buffer : Uint8Array,
      HR = bR ? 4294967296 : 2144337920;
    let pR, vR, KR, rR, dR, jR = 0,
      nR = null;
    const ZR = /[\u0080-\uFFFF]/,
      LR = Symbol("record-id");
    class CR extends rI {
      constructor(II) {
        let RI, sI, WI, QI;
        super(II), this.offset = 0;
        let TI = SR.prototype.utf8Write ? function(II, RI) {
            return pR.utf8Write(II, RI, pR.byteLength - RI)
          } : !(!JR || !JR.encodeInto) && function(II, RI) {
            return JR.encodeInto(II, pR.subarray(RI)).written
          },
          eI = this;
        II || (II = {});
        let gI = II && II.sequential,
          MI = II.structures || II.saveStructures,
          OI = II.maxSharedStructures;
        if (null == OI && (OI = MI ? 32 : 0), OI > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        II.structuredClone && void 0 == II.moreTypes && (this.moreTypes = !0);
        let lI = II.maxOwnStructures;
        null == lI && (lI = MI ? 32 : 64), this.structures || 0 == II.useRecords || (this.structures = []);
        let AI = OI > 32 || lI + OI > 64,
          cI = OI + 64,
          zI = OI + lI + 64;
        if (zI > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let JI = [],
          qI = 0,
          XI = 0;
        this.pack = this.encode = function(II, TI) {
          if (pR || (pR = new xR(8192), KR = pR.dataView || (pR.dataView = new DataView(pR.buffer, 0, 8192)), jR = 0), rR = pR.length - 10, rR - jR < 2048 ? (pR = new xR(pR.length), KR = pR.dataView || (pR.dataView = new DataView(pR.buffer, 0, pR.length)), rR = pR.length - 10, jR = 0) : jR = jR + 7 & 2147483640, RI = jR, TI & yR && (jR += 255 & TI), QI = eI.structuredClone ? new Map : null, eI.bundleStrings && "string" !== typeof II ? (nR = [], nR.size = 1 / 0) : nR = null, WI = eI.structures, WI) {
            WI.uninitialized && (WI = eI._mergeStructures(eI.getStructures()));
            let II = WI.sharedLength || 0;
            if (II > OI) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + WI.sharedLength);
            if (!WI.transitions) {
              WI.transitions = Object.create(null);
              for (let RI = 0; RI < II; RI++) {
                let II = WI[RI];
                if (!II) continue;
                let sI, QI = WI.transitions;
                for (let RI = 0, WI = II.length; RI < WI; RI++) {
                  let WI = II[RI];
                  sI = QI[WI], sI || (sI = QI[WI] = Object.create(null)), QI = sI
                }
                QI[LR] = RI + 64
              }
              this.lastNamedStructuresLength = II
            }
            gI || (WI.nextId = II + 64)
          }
          let MI;
          sI && (sI = !1);
          try {
            eI.randomAccessStructure && II && II.constructor && II.constructor === Object ? rI(II) : kI(II);
            let sI = nR;
            if (nR && VR(RI, kI, 0), QI && QI.idsToInsert) {
              let II = QI.idsToInsert.sort(((II, RI) => II.offset > RI.offset ? 1 : -1)),
                WI = II.length,
                TI = -1;
              for (; sI && WI > 0;) {
                let QI = II[--WI].offset + RI;
                QI < sI.stringsPosition + RI && -1 === TI && (TI = 0), QI > sI.position + RI ? TI >= 0 && (TI += 6) : (TI >= 0 && (KR.setUint32(sI.position + RI, KR.getUint32(sI.position + RI) + TI), TI = -1), sI = sI.previous, WI++)
              }
              TI >= 0 && sI && KR.setUint32(sI.position + RI, KR.getUint32(sI.position + RI) + TI), jR += 6 * II.length, jR > rR && pI(jR), eI.offset = jR;
              let gI = function(II, RI) {
                let sI, WI = 6 * RI.length,
                  QI = II.length - WI;
                for (; sI = RI.pop();) {
                  let RI = sI.offset,
                    TI = sI.id;
                  II.copyWithin(RI + WI, RI, QI), WI -= 6;
                  let eI = RI + WI;
                  II[eI++] = 214, II[eI++] = 105, II[eI++] = TI >> 24, II[eI++] = TI >> 16 & 255, II[eI++] = TI >> 8 & 255, II[eI++] = 255 & TI, QI = RI
                }
                return II
              }(pR.subarray(RI, jR), II);
              return QI = null, gI
            }
            return eI.offset = jR, TI & oR ? (pR.start = RI, pR.end = jR, pR) : pR.subarray(RI, jR)
          } catch (Ws) {
            throw MI = Ws, Ws
          } finally {
            if (WI && (wI(), sI && eI.saveStructures)) {
              let sI = WI.sharedLength || 0,
                QI = pR.subarray(RI, jR),
                gI = BR(WI, eI);
              if (!MI) return !1 === eI.saveStructures(gI, gI.isCompatible) ? eI.pack(II, TI) : (eI.lastNamedStructuresLength = sI, pR.length > 1073741824 && (pR = null), QI)
            }
            pR.length > 1073741824 && (pR = null), TI & PR && (jR = RI)
          }
        };
        const wI = () => {
            XI < 10 && XI++;
            let II = WI.sharedLength || 0;
            if (WI.length > II && !gI && (WI.length = II), qI > 1e4) WI.transitions = null, XI = 0, qI = 0, JI.length > 0 && (JI = []);
            else if (JI.length > 0 && !gI) {
              for (let II = 0, RI = JI.length; II < RI; II++) JI[II][LR] = 0;
              JI = []
            }
          },
          EI = II => {
            var RI = II.length;
            RI < 16 ? pR[jR++] = 144 | RI : RI < 65536 ? (pR[jR++] = 220, pR[jR++] = RI >> 8, pR[jR++] = 255 & RI) : (pR[jR++] = 221, KR.setUint32(jR, RI), jR += 4);
            for (let sI = 0; sI < RI; sI++) kI(II[sI])
          },
          kI = II => {
            jR > rR && (pR = pI(jR));
            var sI, WI = typeof II;
            if ("string" === WI) {
              let WI, QI = II.length;
              if (nR && QI >= 4 && QI < 4096) {
                if ((nR.size += QI) > 21760) {
                  let II, sI, WI = (nR[0] ? 3 * nR[0].length + nR[1].length : 0) + 10;
                  jR + WI > rR && (pR = pI(jR + WI)), nR.position ? (sI = nR, pR[jR] = 200, jR += 3, pR[jR++] = 98, II = jR - RI, jR += 4, VR(RI, kI, 0), KR.setUint16(II + RI - 3, jR - RI - II)) : (pR[jR++] = 214, pR[jR++] = 98, II = jR - RI, jR += 4), nR = ["", ""], nR.previous = sI, nR.size = 0, nR.position = II
                }
                let sI = ZR.test(II);
                return nR[sI ? 0 : 1] += II, pR[jR++] = 193, void kI(sI ? -QI : QI)
              }
              WI = QI < 32 ? 1 : QI < 256 ? 2 : QI < 65536 ? 3 : 5;
              let eI = 3 * QI;
              if (jR + eI > rR && (pR = pI(jR + eI)), QI < 64 || !TI) {
                let RI, TI, eI, gI = jR + WI;
                for (RI = 0; RI < QI; RI++) TI = II.charCodeAt(RI), TI < 128 ? pR[gI++] = TI : TI < 2048 ? (pR[gI++] = TI >> 6 | 192, pR[gI++] = 63 & TI | 128) : 55296 === (64512 & TI) && 56320 === (64512 & (eI = II.charCodeAt(RI + 1))) ? (TI = 65536 + ((1023 & TI) << 10) + (1023 & eI), RI++, pR[gI++] = TI >> 18 | 240, pR[gI++] = TI >> 12 & 63 | 128, pR[gI++] = TI >> 6 & 63 | 128, pR[gI++] = 63 & TI | 128) : (pR[gI++] = TI >> 12 | 224, pR[gI++] = TI >> 6 & 63 | 128, pR[gI++] = 63 & TI | 128);
                sI = gI - jR - WI
              } else sI = TI(II, jR + WI);
              sI < 32 ? pR[jR++] = 160 | sI : sI < 256 ? (WI < 2 && pR.copyWithin(jR + 2, jR + 1, jR + 1 + sI), pR[jR++] = 217, pR[jR++] = sI) : sI < 65536 ? (WI < 3 && pR.copyWithin(jR + 3, jR + 2, jR + 2 + sI), pR[jR++] = 218, pR[jR++] = sI >> 8, pR[jR++] = 255 & sI) : (WI < 5 && pR.copyWithin(jR + 5, jR + 3, jR + 3 + sI), pR[jR++] = 219, KR.setUint32(jR, sI), jR += 4), jR += sI
            } else if ("number" === WI)
              if (II >>> 0 === II) II < 32 || II < 128 && !1 === this.useRecords || II < 64 && !this.randomAccessStructure ? pR[jR++] = II : II < 256 ? (pR[jR++] = 204, pR[jR++] = II) : II < 65536 ? (pR[jR++] = 205, pR[jR++] = II >> 8, pR[jR++] = 255 & II) : (pR[jR++] = 206, KR.setUint32(jR, II), jR += 4);
              else if ((II | 0) === II) II >= -32 ? pR[jR++] = 256 + II : II >= -128 ? (pR[jR++] = 208, pR[jR++] = II + 256) : II >= -32768 ? (pR[jR++] = 209, KR.setInt16(jR, II), jR += 2) : (pR[jR++] = 210, KR.setInt32(jR, II), jR += 4);
            else {
              let RI;
              if ((RI = this.useFloat32) > 0 && II < 4294967296 && II >= -2147483648) {
                let sI;
                if (pR[jR++] = 202, KR.setFloat32(jR, II), RI < 4 || ((sI = II * gR[(127 & pR[jR]) << 1 | pR[jR + 1] >> 7]) | 0) === sI) return void(jR += 4);
                jR--
              }
              pR[jR++] = 203, KR.setFloat64(jR, II), jR += 8
            } else if ("object" === WI || "function" === WI)
              if (II) {
                if (QI) {
                  let sI = QI.get(II);
                  if (sI) {
                    if (!sI.id) {
                      let II = QI.idsToInsert || (QI.idsToInsert = []);
                      sI.id = II.push(sI)
                    }
                    return pR[jR++] = 214, pR[jR++] = 112, KR.setUint32(jR, sI.id), void(jR += 4)
                  }
                  QI.set(II, {
                    offset: jR - RI
                  })
                }
                let TI = II.constructor;
                if (TI === Object) HI(II);
                else if (TI === Array) EI(II);
                else if (TI === Map)
                  if (this.mapAsEmptyObject) pR[jR++] = 128;
                  else {
                    (sI = II.size) < 16 ? pR[jR++] = 128 | sI : sI < 65536 ? (pR[jR++] = 222, pR[jR++] = sI >> 8, pR[jR++] = 255 & sI) : (pR[jR++] = 223, KR.setUint32(jR, sI), jR += 4);
                    for (let [RI, sI] of II) kI(RI), kI(sI)
                  }
                else {
                  for (let RI = 0, sI = qR.length; RI < sI; RI++) {
                    if (II instanceof XR[RI]) {
                      let sI = qR[RI];
                      if (sI.write) {
                        sI.type && (pR[jR++] = 212, pR[jR++] = sI.type, pR[jR++] = 0);
                        let RI = sI.write.call(this, II);
                        return void(RI === II ? Array.isArray(II) ? EI(II) : HI(II) : kI(RI))
                      }
                      let WI, QI = pR,
                        TI = KR,
                        eI = jR;
                      pR = null;
                      try {
                        WI = sI.pack.call(this, II, (II => (pR = QI, QI = null, jR += II, jR > rR && pI(jR), {
                          target: pR,
                          targetView: KR,
                          position: jR - II
                        })), kI)
                      } finally {
                        QI && (pR = QI, KR = TI, jR = eI, rR = pR.length - 10)
                      }
                      return void(WI && (WI.length + jR > rR && pI(WI.length + jR), jR = mR(WI, pR, jR, sI.type)))
                    }
                  }
                  if (Array.isArray(II)) EI(II);
                  else {
                    if (II.toJSON) {
                      const RI = II.toJSON();
                      if (RI !== II) return kI(RI)
                    }
                    if ("function" === WI) return kI(this.writeFunction && this.writeFunction(II));
                    HI(II)
                  }
                }
              } else pR[jR++] = 192;
            else if ("boolean" === WI) pR[jR++] = II ? 195 : 194;
            else if ("bigint" === WI) {
              if (II < BigInt(1) << BigInt(63) && II >= -(BigInt(1) << BigInt(63))) pR[jR++] = 211, KR.setBigInt64(jR, II);
              else if (II < BigInt(1) << BigInt(64) && II > 0) pR[jR++] = 207, KR.setBigUint64(jR, II);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return kI(II.toString());
                  if (this.useBigIntExtension && II < BigInt(2) ** BigInt(1023) && II > -(BigInt(2) ** BigInt(1023))) {
                    pR[jR++] = 199, jR++, pR[jR++] = 66;
                    let RI, sI = [];
                    do {
                      let WI = II & BigInt(255);
                      RI = (WI & BigInt(128)) === (II < BigInt(0) ? BigInt(128) : BigInt(0)), sI.push(WI), II >>= BigInt(8)
                    } while (II !== BigInt(0) && II !== BigInt(-1) || !RI);
                    pR[jR - 2] = sI.length;
                    for (let II = sI.length; II > 0;) pR[jR++] = Number(sI[--II]);
                    return
                  }
                  throw new RangeError(II + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                pR[jR++] = 203, KR.setFloat64(jR, Number(II))
              }
              jR += 8
            } else {
              if ("undefined" !== WI) throw new Error("Unknown type: " + WI);
              this.encodeUndefinedAsNil ? pR[jR++] = 192 : (pR[jR++] = 212, pR[jR++] = 0, pR[jR++] = 0)
            }
          },
          bI = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? II => {
            let RI;
            if (this.skipValues) {
              RI = [];
              for (let sI in II) "function" === typeof II.hasOwnProperty && !II.hasOwnProperty(sI) || this.skipValues.includes(II[sI]) || RI.push(sI)
            } else RI = Object.keys(II);
            let sI, WI = RI.length;
            if (WI < 16 ? pR[jR++] = 128 | WI : WI < 65536 ? (pR[jR++] = 222, pR[jR++] = WI >> 8, pR[jR++] = 255 & WI) : (pR[jR++] = 223, KR.setUint32(jR, WI), jR += 4), this.coercibleKeyAsNumber)
              for (let QI = 0; QI < WI; QI++) {
                sI = RI[QI];
                let WI = Number(sI);
                kI(isNaN(WI) ? sI : WI), kI(II[sI])
              } else
                for (let QI = 0; QI < WI; QI++) kI(sI = RI[QI]), kI(II[sI])
          } : II => {
            pR[jR++] = 222;
            let sI = jR - RI;
            jR += 2;
            let WI = 0;
            for (let RI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(RI)) && (kI(RI), kI(II[RI]), WI++);
            if (WI > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            pR[sI++ + RI] = WI >> 8, pR[sI + RI] = 255 & WI
          },
          xI = !1 === this.useRecords ? bI : II.progressiveRecords && !AI ? II => {
            let sI, QI, TI = WI.transitions || (WI.transitions = Object.create(null)),
              eI = jR++ - RI;
            for (let gI in II)
              if ("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(gI)) {
                if (sI = TI[gI], sI) TI = sI;
                else {
                  let MI = Object.keys(II),
                    OI = TI;
                  TI = WI.transitions;
                  let lI = 0;
                  for (let II = 0, RI = MI.length; II < RI; II++) {
                    let RI = MI[II];
                    sI = TI[RI], sI || (sI = TI[RI] = Object.create(null), lI++), TI = sI
                  }
                  eI + RI + 1 == jR ? (jR--, vI(TI, MI, lI)) : KI(TI, MI, eI, lI), QI = !0, TI = OI[gI]
                }
                kI(II[gI])
              } if (!QI) {
              let sI = TI[LR];
              sI ? pR[eI + RI] = sI : KI(TI, Object.keys(II), eI, 0)
            }
          } : II => {
            let RI, sI = WI.transitions || (WI.transitions = Object.create(null)),
              QI = 0;
            for (let WI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(WI)) && (RI = sI[WI], RI || (RI = sI[WI] = Object.create(null), QI++), sI = RI);
            let TI = sI[LR];
            TI ? TI >= 96 && AI ? (pR[jR++] = 96 + (31 & (TI -= 96)), pR[jR++] = TI >> 5) : pR[jR++] = TI : vI(sI, sI.__keys__ || Object.keys(II), QI);
            for (let WI in II)("function" !== typeof II.hasOwnProperty || II.hasOwnProperty(WI)) && kI(II[WI])
          },
          SI = "function" == typeof this.useRecords && this.useRecords,
          HI = SI ? II => {
            SI(II) ? xI(II) : bI(II)
          } : xI,
          pI = II => {
            let sI;
            if (II > 16777216) {
              if (II - RI > HR) throw new Error("Packed buffer would be larger than maximum buffer size");
              sI = Math.min(HR, 4096 * Math.round(Math.max((II - RI) * (II > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else sI = 1 + (Math.max(II - RI << 2, pR.length - 1) >> 12) << 12;
            let WI = new xR(sI);
            return KR = WI.dataView || (WI.dataView = new DataView(WI.buffer, 0, sI)), II = Math.min(II, pR.length), pR.copy ? pR.copy(WI, 0, RI, II) : WI.set(pR.slice(RI, II)), jR -= RI, RI = 0, rR = WI.length - 10, pR = WI
          },
          vI = (II, RI, QI) => {
            let TI = WI.nextId;
            TI || (TI = 64), TI < cI && this.shouldShareStructure && !this.shouldShareStructure(RI) ? (TI = WI.nextOwnId, TI < zI || (TI = cI), WI.nextOwnId = TI + 1) : (TI >= zI && (TI = cI), WI.nextId = TI + 1);
            let eI = RI.highByte = TI >= 96 && AI ? TI - 96 >> 5 : -1;
            II[LR] = TI, II.__keys__ = RI, WI[TI - 64] = RI, TI < cI ? (RI.isShared = !0, WI.sharedLength = TI - 63, sI = !0, eI >= 0 ? (pR[jR++] = 96 + (31 & TI), pR[jR++] = eI) : pR[jR++] = TI) : (eI >= 0 ? (pR[jR++] = 213, pR[jR++] = 114, pR[jR++] = 96 + (31 & TI), pR[jR++] = eI) : (pR[jR++] = 212, pR[jR++] = 114, pR[jR++] = TI), QI && (qI += XI * QI), JI.length >= lI && (JI.shift()[LR] = 0), JI.push(II), kI(RI))
          },
          KI = (II, sI, WI, QI) => {
            let TI = pR,
              eI = jR,
              gI = rR,
              MI = RI;
            pR = vR, jR = 0, RI = 0, pR || (vR = pR = new xR(8192)), rR = pR.length - 10, vI(II, sI, QI), vR = pR;
            let OI = jR;
            if (pR = TI, jR = eI, rR = gI, RI = MI, OI > 1) {
              let II = jR + OI - 1;
              II > rR && pI(II);
              let sI = WI + RI;
              pR.copyWithin(sI + OI, sI + 1, jR), pR.set(vR.slice(0, OI), sI), jR = II
            } else pR[WI + RI] = vR[0]
          },
          rI = II => {
            let QI = dR(II, pR, RI, jR, WI, pI, ((II, RI, WI) => {
              if (WI) return sI = !0;
              jR = RI;
              let QI = pR;
              return kI(II), wI(), QI !== pR ? {
                position: jR,
                targetView: KR,
                target: pR
              } : jR
            }), this);
            if (0 === QI) return HI(II);
            jR = QI
          }
      }
      useBuffer(II) {
        pR = II, KR = pR.dataView || (pR.dataView = new DataView(pR.buffer, pR.byteOffset, pR.byteLength)), jR = 0
      }
      set position(II) {
        jR = II
      }
      get position() {
        return jR
      }
      set buffer(II) {
        pR = II
      }
      get buffer() {
        return pR
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function FR(II, RI, sI, WI) {
      let QI = II.byteLength;
      if (QI + 1 < 256) {
        var {
          target: TI,
          position: eI
        } = sI(4 + QI);
        TI[eI++] = 199, TI[eI++] = QI + 1
      } else if (QI + 1 < 65536) {
        var {
          target: TI,
          position: eI
        } = sI(5 + QI);
        TI[eI++] = 200, TI[eI++] = QI + 1 >> 8, TI[eI++] = QI + 1 & 255
      } else {
        var {
          target: TI,
          position: eI,
          targetView: gI
        } = sI(7 + QI);
        TI[eI++] = 201, gI.setUint32(eI, QI + 1), eI += 4
      }
      TI[eI++] = 116, TI[eI++] = RI, II.buffer || (II = new Uint8Array(II)), TI.set(new Uint8Array(II.buffer, II.byteOffset, II.byteLength), eI)
    }

    function iR(II, RI) {
      let sI = II.byteLength;
      var WI, QI;
      if (sI < 256) {
        var {
          target: WI,
          position: QI
        } = RI(sI + 2);
        WI[QI++] = 196, WI[QI++] = sI
      } else if (sI < 65536) {
        var {
          target: WI,
          position: QI
        } = RI(sI + 3);
        WI[QI++] = 197, WI[QI++] = sI >> 8, WI[QI++] = 255 & sI
      } else {
        var {
          target: WI,
          position: QI,
          targetView: TI
        } = RI(sI + 5);
        WI[QI++] = 198, TI.setUint32(QI, sI), QI += 4
      }
      WI.set(II, QI)
    }

    function mR(II, RI, sI, WI) {
      let QI = II.length;
      switch (QI) {
        case 1:
          RI[sI++] = 212;
          break;
        case 2:
          RI[sI++] = 213;
          break;
        case 4:
          RI[sI++] = 214;
          break;
        case 8:
          RI[sI++] = 215;
          break;
        case 16:
          RI[sI++] = 216;
          break;
        default:
          QI < 256 ? (RI[sI++] = 199, RI[sI++] = QI) : QI < 65536 ? (RI[sI++] = 200, RI[sI++] = QI >> 8, RI[sI++] = 255 & QI) : (RI[sI++] = 201, RI[sI++] = QI >> 24, RI[sI++] = QI >> 16 & 255, RI[sI++] = QI >> 8 & 255, RI[sI++] = 255 & QI)
      }
      return RI[sI++] = WI, RI.set(II, sI), sI += QI
    }

    function VR(II, RI, sI) {
      if (nR.length > 0) {
        KR.setUint32(nR.position + II, jR + sI - nR.position - II), nR.stringsPosition = jR - II;
        let WI = nR;
        nR = null, RI(WI[0]), RI(WI[1])
      }
    }

    function DR(II) {
      if (II.Class) {
        if (!II.pack && !II.write) throw new Error("Extension has no pack or write function");
        if (II.pack && !II.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        XR.unshift(II.Class), qR.unshift(II)
      }! function(II) {
        II.unpack ? EI[II.type] = II.unpack : EI[II.type] = II
      }(II)
    }

    function BR(II, RI) {
      return II.isCompatible = II => {
        let sI = !II || (RI.lastNamedStructuresLength || 0) === II.length;
        return sI || RI._mergeStructures(II), sI
      }, II
    }
    XR = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, bI], qR = [{
      pack(II, RI, sI) {
        let WI = II.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === II.getMilliseconds()) && WI >= 0 && WI < 4294967296) {
          let {
            target: II,
            targetView: sI,
            position: QI
          } = RI(6);
          II[QI++] = 214, II[QI++] = 255, sI.setUint32(QI, WI)
        } else if (WI > 0 && WI < 4294967296) {
          let {
            target: sI,
            targetView: QI,
            position: TI
          } = RI(10);
          sI[TI++] = 215, sI[TI++] = 255, QI.setUint32(TI, 4e6 * II.getMilliseconds() + (WI / 1e3 / 4294967296 | 0)), QI.setUint32(TI + 4, WI)
        } else if (isNaN(WI)) {
          if (this.onInvalidDate) return RI(0), sI(this.onInvalidDate());
          let {
            target: II,
            targetView: WI,
            position: QI
          } = RI(3);
          II[QI++] = 212, II[QI++] = 255, II[QI++] = 255
        } else {
          let {
            target: sI,
            targetView: QI,
            position: TI
          } = RI(15);
          sI[TI++] = 199, sI[TI++] = 12, sI[TI++] = 255, QI.setUint32(TI, 1e6 * II.getMilliseconds()), QI.setBigInt64(TI + 4, BigInt(Math.floor(WI)))
        }
      }
    }, {
      pack(II, RI, sI) {
        if (this.setAsEmptyObject) return RI(0), sI({});
        let WI = Array.from(II),
          {
            target: QI,
            position: TI
          } = RI(this.moreTypes ? 3 : 0);
        this.moreTypes && (QI[TI++] = 212, QI[TI++] = 115, QI[TI++] = 0), sI(WI)
      }
    }, {
      pack(II, RI, sI) {
        let {
          target: WI,
          position: QI
        } = RI(this.moreTypes ? 3 : 0);
        this.moreTypes && (WI[QI++] = 212, WI[QI++] = 101, WI[QI++] = 0), sI([II.name, II.message, II.cause])
      }
    }, {
      pack(II, RI, sI) {
        let {
          target: WI,
          position: QI
        } = RI(this.moreTypes ? 3 : 0);
        this.moreTypes && (WI[QI++] = 212, WI[QI++] = 120, WI[QI++] = 0), sI([II.source, II.flags])
      }
    }, {
      pack(II, RI) {
        this.moreTypes ? FR(II, 16, RI) : iR(bR ? Buffer.from(II) : new Uint8Array(II), RI)
      }
    }, {
      pack(II, RI) {
        let sI = II.constructor;
        sI !== SR && this.moreTypes ? FR(II, sR.indexOf(sI.name), RI) : iR(II, RI)
      }
    }, {
      pack(II, RI) {
        let {
          target: sI,
          position: WI
        } = RI(1);
        sI[WI] = 193
      }
    }];
    let tR = new CR({
      useRecords: !1
    });
    const fR = tR.pack,
      YR = tR.pack,
      UR = CR,
      {
        NEVER: GR,
        ALWAYS: uR,
        DECIMAL_ROUND: NR,
        DECIMAL_FIT: aR
      } = zR,
      oR = 512,
      PR = 1024,
      yR = 2048;
    const hR = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!II || "object" !== typeof II) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const sI = new rI(RI);
        let WI;
        const QI = II => {
          let RI;
          WI && (II = Buffer.concat([WI, II]), WI = void 0);
          try {
            RI = sI.unpackMultiple(II)
          } catch (QI) {
            if (!QI.incomplete) throw QI;
            WI = II.slice(QI.lastPosition), RI = QI.values
          }
          return RI
        };
        return "function" === typeof II[Symbol.iterator] ? function*() {
          for (const RI of II) yield* QI(RI)
        }() : "function" === typeof II[Symbol.asyncIterator] ? async function*() {
          for await (const RI of II) yield* QI(RI)
        }(): void 0
      },
      Is = function(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (II && "object" === typeof II) {
          if ("function" === typeof II[Symbol.iterator]) return function*(II, RI) {
            const sI = new CR(RI);
            for (const WI of II) yield sI.pack(WI)
          }(II, RI);
          if ("function" === typeof II.then || "function" === typeof II[Symbol.asyncIterator]) return async function*(II, RI) {
            const sI = new CR(RI);
            for await (const WI of II) yield sI.pack(WI)
          }(II, RI);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      Rs = !1,
      ss = !0
  },
  11185: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      $changes: () => qI,
      $childType: () => XI,
      $decoder: () => lI,
      $deleteByIndex: () => zI,
      $encoder: () => OI,
      $filter: () => AI,
      $getByIndex: () => cI,
      $numFields: () => KI,
      $refId: () => gI,
      $track: () => MI,
      $values: () => xI,
      ArraySchema: () => QW,
      Callbacks: () => QQ,
      ChangeTree: () => Zs,
      CollectionSchema: () => gW,
      Decoder: () => oW,
      Encoder: () => GW,
      FieldBuilder: () => lW,
      MapSchema: () => eW,
      Metadata: () => NR,
      OPERATION: () => QI,
      Reflection: () => IQ,
      ReflectionField: () => yW,
      ReflectionType: () => hW,
      Root: () => LW,
      Schema: () => nW,
      SetSchema: () => MW,
      StateCallbackStrategy: () => WQ,
      StateView: () => VW,
      StreamSchema: () => OW,
      TypeContext: () => BR,
      createPool: () => eQ,
      decode: () => kR,
      decodeKeyValueOperation: () => ys,
      decodeSchemaOperation: () => Ps,
      defineCustomTypes: () => HR,
      defineTypes: () => rW,
      deprecated: () => vW,
      dumpChanges: () => jW,
      encode: () => RR,
      encodeArray: () => Bs,
      encodeIndexedEntry: () => Vs,
      encodeKeyValueOperation: () => Ds,
      encodeMapEntry: () => ms,
      encodeSchemaOperation: () => is,
      EJ: () => wW,
      fullStateOnly: () => xW,
      getDecoderStateCallbacks: () => RQ,
      getEncodeDescriptor: () => Is,
      getRawChangesCallback: () => sQ,
      isBuilder: () => AW,
      patchOnly: () => bW,
      registerType: () => SR,
      schema: () => dW,
      t: () => qW,
      type: () => SW,
      unreliable: () => kW,
      view: () => EW
    });
    const WI = 255;
    var QI;

    function TI(II) {
      Object.defineProperty(II, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(II) {
      II[II.ADD = 128] = "ADD", II[II.REPLACE = 0] = "REPLACE", II[II.DELETE = 64] = "DELETE", II[II.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", II[II.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", II[II.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", II[II.CLEAR = 10] = "CLEAR", II[II.REVERSE = 15] = "REVERSE", II[II.MOVE = 32] = "MOVE", II[II.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", II[II.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(QI || (QI = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const eI = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const II = "colyseus.symbolRegistry",
        RI = eI[II] || (eI[II] = Object.create(null));
      Symbol.for = function(II) {
        return RI[II] || (RI[II] = Symbol(II))
      }, Symbol.keyFor = function(II) {
        for (const sI in RI)
          if (RI[sI] === II) return sI
      }
    }
    const gI = Symbol.for("$refId"),
      MI = "~track",
      OI = "~encoder",
      lI = "~decoder",
      AI = "~filter",
      cI = "~getByIndex",
      zI = "~deleteByIndex",
      JI = "~resyncPrune",
      qI = Symbol.for("$changes"),
      XI = Symbol.for("$childType"),
      wI = Symbol.for("$proxyTarget"),
      EI = "~onEncodeEnd",
      kI = "~reset",
      bI = "~onDecodeEnd",
      xI = Symbol.for("$values"),
      SI = "~builder",
      HI = "~descriptors",
      pI = "~__encodeDescriptor",
      vI = "~encoders",
      KI = "~__numFields",
      rI = "~__refTypeFieldIndexes",
      dI = "~__viewFieldIndexes",
      jI = "$__fieldIndexesByViewTag",
      nI = "~__unreliableFieldIndexes",
      ZI = "~__patchOnlyFieldIndexes",
      LI = "~__fullSyncSkipIndexes",
      CI = "~__fullStateOnlyFieldIndexes",
      FI = "~__streamFieldIndexes",
      iI = "~__streamPriorities";
    let mI;
    try {
      mI = new TextEncoder
    } catch (gQ) {}
    const VI = new ArrayBuffer(8),
      DI = new Int32Array(VI),
      BI = new Float32Array(VI),
      tI = new Float64Array(VI),
      fI = new BigInt64Array(VI),
      YI = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(II, RI) {
        for (var sI = 0, WI = 0, QI = 0, TI = II.length; QI < TI; QI++)(sI = II.charCodeAt(QI)) < 128 ? WI += 1 : sI < 2048 ? WI += 2 : sI < 55296 || sI >= 57344 ? WI += 3 : (QI++, WI += 4);
        return WI
      };

    function UI(II, RI, sI) {
      for (var WI = 0, QI = 0, TI = RI.length; QI < TI; QI++)(WI = RI.charCodeAt(QI)) < 128 ? II[sI.offset++] = WI : WI < 2048 ? (II[sI.offset] = 192 | WI >> 6, II[sI.offset + 1] = 128 | 63 & WI, sI.offset += 2) : WI < 55296 || WI >= 57344 ? (II[sI.offset] = 224 | WI >> 12, II[sI.offset + 1] = 128 | WI >> 6 & 63, II[sI.offset + 2] = 128 | 63 & WI, sI.offset += 3) : (QI++, WI = 65536 + ((1023 & WI) << 10 | 1023 & RI.charCodeAt(QI)), II[sI.offset] = 240 | WI >> 18, II[sI.offset + 1] = 128 | WI >> 12 & 63, II[sI.offset + 2] = 128 | WI >> 6 & 63, II[sI.offset + 3] = 128 | 63 & WI, sI.offset += 4)
    }

    function GI(II, RI, sI) {
      II[sI.offset++] = 255 & RI
    }

    function uI(II, RI, sI) {
      II[sI.offset++] = 255 & RI, II[sI.offset++] = RI >> 8 & 255
    }

    function NI(II, RI, sI) {
      II[sI.offset++] = 255 & RI, II[sI.offset++] = RI >> 8 & 255
    }

    function aI(II, RI, sI) {
      II[sI.offset++] = 255 & RI, II[sI.offset++] = RI >> 8 & 255, II[sI.offset++] = RI >> 16 & 255, II[sI.offset++] = RI >> 24 & 255
    }

    function oI(II, RI, sI) {
      const WI = RI >> 24,
        QI = RI >> 16,
        TI = RI >> 8,
        eI = RI;
      II[sI.offset++] = 255 & eI, II[sI.offset++] = 255 & TI, II[sI.offset++] = 255 & QI, II[sI.offset++] = 255 & WI
    }

    function PI(II, RI, sI) {
      const WI = Math.floor(RI / Math.pow(2, 32));
      oI(II, RI >>> 0, sI), oI(II, WI, sI)
    }

    function yI(II, RI, sI) {
      const WI = RI / Math.pow(2, 32) | 0;
      oI(II, RI >>> 0, sI), oI(II, WI, sI)
    }

    function hI(II, RI, sI) {
      BI[0] = RI, aI(II, DI[0], sI)
    }

    function IR(II, RI, sI) {
      tI[0] = RI, aI(II, DI[0], sI), aI(II, DI[1], sI)
    }
    const RR = {
        int8: GI,
        uint8: function(II, RI, sI) {
          II[sI.offset++] = 255 & RI
        },
        int16: uI,
        uint16: NI,
        int32: aI,
        uint32: oI,
        int64: PI,
        uint64: yI,
        bigint64: function(II, RI, sI) {
          fI[0] = BigInt.asIntN(64, RI), aI(II, DI[0], sI), aI(II, DI[1], sI)
        },
        biguint64: function(II, RI, sI) {
          fI[0] = BigInt.asIntN(64, RI), aI(II, DI[0], sI), aI(II, DI[1], sI)
        },
        float32: hI,
        float64: IR,
        boolean: function(II, RI, sI) {
          II[sI.offset++] = RI ? 1 : 0
        },
        string: function(II, RI, sI) {
          RI || (RI = "");
          let WI = YI(RI, "utf8"),
            QI = 0;
          if (WI < 32) II[sI.offset++] = 160 | WI, QI = 1;
          else if (WI < 256) II[sI.offset++] = 217, II[sI.offset++] = WI, QI = 2;
          else if (WI < 65536) II[sI.offset++] = 218, NI(II, WI, sI), QI = 3;
          else {
            if (!(WI < 4294967296)) throw new Error("String too long");
            II[sI.offset++] = 219, oI(II, WI, sI), QI = 5
          }
          return UI(II, RI, sI), QI + WI
        },
        number: function II(RI, sI, WI) {
          return isNaN(sI) ? II(RI, 0, WI) : isFinite(sI) ? sI !== (0 | sI) ? Math.abs(sI) <= 34028235e31 && (BI[0] = sI, Math.abs(Math.abs(BI[0]) - Math.abs(sI)) < 1e-4) ? (RI[WI.offset++] = 202, hI(RI, sI, WI), 5) : (RI[WI.offset++] = 203, IR(RI, sI, WI), 9) : sI >= 0 ? sI < 128 ? (RI[WI.offset++] = 255 & sI, 1) : sI < 256 ? (RI[WI.offset++] = 204, RI[WI.offset++] = 255 & sI, 2) : sI < 65536 ? (RI[WI.offset++] = 205, NI(RI, sI, WI), 3) : sI < 4294967296 ? (RI[WI.offset++] = 206, oI(RI, sI, WI), 5) : (RI[WI.offset++] = 207, yI(RI, sI, WI), 9) : sI >= -32 ? (RI[WI.offset++] = 224 | sI + 32, 1) : sI >= -128 ? (RI[WI.offset++] = 208, GI(RI, sI, WI), 2) : sI >= -32768 ? (RI[WI.offset++] = 209, uI(RI, sI, WI), 3) : sI >= -2147483648 ? (RI[WI.offset++] = 210, aI(RI, sI, WI), 5) : (RI[WI.offset++] = 211, PI(RI, sI, WI), 9) : II(RI, sI > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, WI)
        },
        utf8Write: UI,
        utf8Length: YI
      },
      sR = new ArrayBuffer(8),
      WR = new Int32Array(sR),
      QR = new Float32Array(sR),
      TR = new Float64Array(sR),
      eR = new BigUint64Array(sR),
      gR = new BigInt64Array(sR);

    function MR(II, RI, sI) {
      sI > II.length - RI.offset && (sI = II.length - RI.offset);
      for (var WI = "", QI = 0, TI = RI.offset, eI = RI.offset + sI; TI < eI; TI++) {
        var gI = II[TI];
        if (0 !== (128 & gI))
          if (192 !== (224 & gI))
            if (224 !== (240 & gI)) {
              if (240 !== (248 & gI)) {
                console.error("decode.utf8Read(): Invalid byte " + gI + " at offset " + TI + ". Skip to end of string: " + (RI.offset + sI));
                break
              }(QI = (7 & gI) << 18 | (63 & II[++TI]) << 12 | (63 & II[++TI]) << 6 | 63 & II[++TI]) >= 65536 ? (QI -= 65536, WI += String.fromCharCode(55296 + (QI >>> 10), 56320 + (1023 & QI))) : WI += String.fromCharCode(QI)
            } else WI += String.fromCharCode((15 & gI) << 12 | (63 & II[++TI]) << 6 | 63 & II[++TI]);
        else WI += String.fromCharCode((31 & gI) << 6 | 63 & II[++TI]);
        else WI += String.fromCharCode(gI)
      }
      return RI.offset += sI, WI
    }

    function OR(II, RI) {
      return lR(II, RI) << 24 >> 24
    }

    function lR(II, RI) {
      return II[RI.offset++]
    }

    function AR(II, RI) {
      return cR(II, RI) << 16 >> 16
    }

    function cR(II, RI) {
      return II[RI.offset++] | II[RI.offset++] << 8
    }

    function zR(II, RI) {
      return II[RI.offset++] | II[RI.offset++] << 8 | II[RI.offset++] << 16 | II[RI.offset++] << 24
    }

    function JR(II, RI) {
      return zR(II, RI) >>> 0
    }

    function qR(II, RI) {
      return WR[0] = zR(II, RI), QR[0]
    }

    function XR(II, RI) {
      return WR[0] = zR(II, RI), WR[1] = zR(II, RI), TR[0]
    }

    function wR(II, RI) {
      const sI = JR(II, RI);
      return zR(II, RI) * Math.pow(2, 32) + sI
    }

    function ER(II, RI) {
      const sI = JR(II, RI);
      return JR(II, RI) * Math.pow(2, 32) + sI
    }
    const kR = {
        utf8Read: MR,
        int8: OR,
        uint8: lR,
        int16: AR,
        uint16: cR,
        int32: zR,
        uint32: JR,
        float32: qR,
        float64: XR,
        int64: wR,
        uint64: ER,
        bigint64: function(II, RI) {
          return WR[0] = zR(II, RI), WR[1] = zR(II, RI), gR[0]
        },
        biguint64: function(II, RI) {
          return WR[0] = zR(II, RI), WR[1] = zR(II, RI), eR[0]
        },
        boolean: function(II, RI) {
          return lR(II, RI) > 0
        },
        string: function(II, RI) {
          const sI = II[RI.offset++];
          let WI;
          return sI < 192 ? WI = 31 & sI : 217 === sI ? WI = lR(II, RI) : 218 === sI ? WI = cR(II, RI) : 219 === sI && (WI = JR(II, RI)), MR(II, RI, WI)
        },
        number: function(II, RI) {
          const sI = II[RI.offset++];
          return sI < 128 ? sI : 202 === sI ? qR(II, RI) : 203 === sI ? XR(II, RI) : 204 === sI ? lR(II, RI) : 205 === sI ? cR(II, RI) : 206 === sI ? JR(II, RI) : 207 === sI ? ER(II, RI) : 208 === sI ? OR(II, RI) : 209 === sI ? AR(II, RI) : 210 === sI ? zR(II, RI) : 211 === sI ? wR(II, RI) : sI > 223 ? -1 * (255 - sI + 1) : void 0
        },
        stringCheck: function(II, RI) {
          const sI = II[RI.offset];
          return sI < 192 && sI > 160 || 217 === sI || 218 === sI || 219 === sI
        }
      },
      bR = {},
      xR = new Map;

    function SR(II, RI) {
      RI.constructor && (Object.prototype.hasOwnProperty.call(RI, "constructor") && null == RI.constructor[Symbol.metadata] && TI(RI.constructor), xR.set(RI.constructor, II), bR[II] = RI), RI.encode && (RR[II] = RI.encode), RI.decode && (kR[II] = RI.decode)
    }

    function HR(II) {
      for (const RI in II) SR(RI, II[RI]);
      return II => SW(II)
    }
    const pR = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function vR() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function KR(II) {
      return II._stream ??= vR()
    }

    function rR(II, RI, sI) {
      0 === RI.activeViews.size && KR(II).broadcastPending.add(sI)
    }

    function dR(II, RI, sI, WI) {
      const TI = II._stream;
      if (void 0 === TI) return !0;
      let eI = !1;
      return TI.broadcastPending.delete(WI) ? eI = !0 : TI.sentBroadcast.delete(WI) && TI.broadcastDeletes.add(WI), RI.forEachActiveView((II => {
        const RI = TI.pendingByView.get(II.id);
        if (RI?.has(WI)) return RI.delete(WI), void(eI = !0);
        const gI = TI.sentByView.get(II.id);
        if (gI?.has(WI)) {
          gI.delete(WI);
          let RI = II.changes.get(sI);
          void 0 === RI && (RI = new Map, II.changes.set(sI, RI)), RI.set(WI, QI.DELETE)
        }
      })), eI
    }

    function jR(II, RI) {
      const sI = II._stream?.pendingByView;
      if (void 0 === sI) return !1;
      for (const [WI, QI] of sI)
        if (QI.size > 0 && void 0 !== RI.activeViews.get(WI)?.deref()) return !0;
      return !1
    }

    function nR(II) {
      const RI = II._stream;
      return void 0 !== RI && (RI.broadcastPending.size > 0 || RI.broadcastDeletes.size > 0)
    }

    function ZR(II, RI, sI) {
      const WI = KR(II);
      let QI = WI.pendingByView.get(RI);
      void 0 === QI && (QI = new Set, WI.pendingByView.set(RI, QI)), QI.add(sI)
    }

    function LR(II, RI) {
      const sI = II._stream;
      void 0 !== sI && (sI.pendingByView.delete(RI), sI.sentByView.delete(RI), sI.priorityByView?.delete(RI))
    }
    const CR = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function FR(II) {
      if (null == II || "object" !== typeof II) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: RI,
        max: sI
      } = II;
      if ("number" !== typeof RI || "number" !== typeof sI || !(sI > RI) || !Number.isFinite(RI) || !Number.isFinite(sI)) throw new Error(`t.quantized(): require finite min < max (got min=${RI}, max=${sI}).`);
      const WI = II.bits ?? 16;
      if (8 !== WI && 16 !== WI && 32 !== WI) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${WI}).`);
      const QI = II.mode ?? "clamp";
      if ("clamp" !== QI && "wrap" !== QI) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(QI)}).`);
      const TI = "wrap" === QI,
        eI = Math.pow(2, WI);
      return {
        min: RI,
        max: sI,
        bits: WI,
        wrap: TI,
        wire: CR[WI],
        range: sI - RI,
        span: TI ? eI : RI === -sI ? eI - 2 : eI - 1
      }
    }

    function iR(II) {
      return null !== II && "object" === typeof II && void 0 !== II.quantized
    }

    function mR(II, RI) {
      if (II.wrap) {
        if (!Number.isFinite(RI)) return 0;
        const sI = II.range;
        let WI = (RI - II.min) % sI;
        WI < 0 && (WI += sI);
        const QI = II.span;
        return Math.floor(WI / sI * QI + .5) % QI
      }
      if (RI !== RI) return 0;
      const sI = RI < II.min ? II.min : RI > II.max ? II.max : RI;
      return Math.floor((sI - II.min) / II.range * II.span + .5)
    }

    function VR(II, RI) {
      return II.min + RI / II.span * II.range
    }

    function DR(II) {
      const RI = RR[II.wire];
      return (sI, WI, QI) => RI(sI, mR(II, WI), QI)
    }
    class BR {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(II) {
        const RI = Object.getPrototypeOf(II);
        if (RI !== nW) {
          let sI = BR.inheritedTypes.get(RI);
          sI || (sI = new Set, BR.inheritedTypes.set(RI, sI)), sI.add(II)
        }
      }
      static cache(II) {
        let RI = BR.cachedContexts.get(II);
        return RI || (RI = new BR(II), BR.cachedContexts.set(II, RI)), RI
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(II) && (this.types[RI] = II, null == II[Symbol.metadata] && NR.initialize(II), this.schemas.set(II, RI), !0)
      }
      getTypeId(II) {
        return this.schemas.get(II)
      }
      discoverTypes(II) {
        if (!this.add(II)) return;
        BR.inheritedTypes.get(II)?.forEach((II => {
          this.discoverTypes(II)
        }));
        let RI = II;
        for (;
          (RI = Object.getPrototypeOf(RI)) && RI !== nW && RI !== Function.prototype;) this.discoverTypes(RI);
        const sI = II[Symbol.metadata];
        (sI[dI] || sI[FI]) && (this.hasFilters = !0);
        for (const WI in sI) {
          const II = sI[WI].type;
          if ("string" !== typeof II && !iR(II))
            if ("function" === typeof II) this.discoverTypes(II);
            else {
              const RI = Object.values(II)[0];
              if ("string" === typeof RI) continue;
              this.discoverTypes(RI)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function tR(II) {
      const RI = YR(II);
      return RI ? {
        complexTypeKlass: bR[RI],
        childType: II[RI]
      } : {
        complexTypeKlass: !1,
        childType: II
      }
    }

    function fR(II, RI) {
      const sI = UR(II),
        WI = YR(sI),
        QI = WI && YR(sI[WI]);
      if (QI) throw new Error(`${RI?`${RI}: `:""}@colyseus/schema: nested collections are not supported ("${WI}" of "${QI}"). Collections can only hold primitive types or Schema classes, wrap the inner ${QI} in a Schema class.`);
      return sI
    }

    function YR(II) {
      return "object" === typeof II && null !== II ? Object.keys(II).find((II => void 0 !== bR[II])) : void 0
    }

    function UR(II) {
      if ("object" !== typeof II || null === II) return II;
      if (Array.isArray(II)) return {
        array: UR(II[0])
      };
      const RI = function(II) {
        const RI = Object.keys(II),
          sI = RI.filter((II => /\d+/.test(II)));
        if (sI.length > 0 && sI.length === RI.length / 2 && II[II[sI[0]]] == sI[0]) return "number";
        if (RI.length > 0 && RI.every((RI => II[RI] === RI))) return "string"
      }(II);
      if (RI) return RI;
      if (iR(II)) return "string" === typeof II.quantized.wire ? II : {
        quantized: FR(II.quantized)
      };
      if (void 0 !== II.type) return UR(II.type);
      const sI = YR(II);
      return sI && (II[sI] = UR(II[sI])), II
    }
    const GR = [rI, nI, ZI, LI, CI, FI, vI];

    function uR(II, RI, sI) {
      II[RI] || Object.defineProperty(II, RI, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), II[RI].push(sI)
    }
    const NR = {
        addField(II, RI, sI, WI, QI) {
          if (RI >= 63) throw new Error(`Can't define field '${sI}'.\nSchema instances may only have up to 63 fields.`);
          II[RI] = Object.assign(II[RI] || {}, {
            type: WI,
            index: RI,
            name: sI
          }), Object.defineProperty(II, HI, {
            value: II[HI] || {},
            enumerable: !1,
            configurable: !0
          }), II[HI][sI] = QI || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(II, KI, {
            value: RI,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(II, sI, {
            value: RI,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof II[RI].type || iR(II[RI].type) || (void 0 === II[rI] && Object.defineProperty(II, rI, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), II[rI].push(RI));
          const TI = II[RI].type;
          if (TI && "object" === typeof TI && void 0 !== TI.stream) {
            if (void 0 !== TI.array) throw new Error(pR);
            II[RI].stream = !0, II[FI] || Object.defineProperty(II, FI, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), II[FI].includes(RI) || II[FI].push(RI);
            const QI = WI?.priority;
            "function" === typeof QI && NR.setStreamPriority(II, sI, QI)
          }
        },
        setTag(II, RI, sI) {
          const WI = II[RI];
          if (II[WI].tag = sI, II[dI] || (Object.defineProperty(II, dI, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(II, jI, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), II[dI].push(WI), sI < 0) II[jI][sI] || (II[jI][sI] = []), II[jI][sI].push(WI);
          else
            for (let QI = sI; QI > 0; QI &= QI - 1) {
              const RI = QI & -QI;
              II[jI][RI] || (II[jI][RI] = []), II[jI][RI].push(WI)
            }
        },
        setUnreliable(II, RI) {
          const sI = II[RI];
          if ("string" !== typeof II[sI].type) throw new Error(`@unreliable cannot be applied to ref-type field "${RI}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          II[sI].unreliable = !0, II[nI] || Object.defineProperty(II, nI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[nI].push(sI)
        },
        setPatchOnly(II, RI) {
          const sI = II[RI];
          if (II[sI].fullStateOnly) throw new Error(`field "${RI}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          II[sI].patchOnly = !0, uR(II, ZI, sI), uR(II, LI, sI)
        },
        setDeprecated(II, RI) {
          const sI = II[RI];
          II[sI].deprecated = !0, uR(II, LI, sI), Object.defineProperty(II, sI, {
            value: II[sI],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(II, RI) {
          const sI = II[RI];
          if (II[sI].patchOnly) throw new Error(`field "${RI}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          II[sI].fullStateOnly = !0, uR(II, CI, sI)
        },
        setStream(II, RI) {
          const sI = II[RI];
          II[sI].stream = !0, II[FI] || Object.defineProperty(II, FI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[FI].push(sI)
        },
        setStreamPriority(II, RI, sI) {
          const WI = II[RI];
          II[iI] || Object.defineProperty(II, iI, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), II[iI][WI] = sI
        },
        getStreamPriority: (II, RI) => II?.[iI]?.[RI],
        defineField(II, RI, sI, WI, QI) {
          const TI = fR(QI, `${II.name}.${WI}`),
            {
              complexTypeKlass: eI,
              childType: gI
            } = tR(TI);
          NR.addField(RI, sI, WI, TI, pW(WI, sI, gI, eI)), RI[HI][WI] && Object.defineProperty(II.prototype, WI, RI[HI][WI]), ("string" === typeof TI || iR(TI)) && (RI[vI] || Object.defineProperty(RI, vI, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), RI[vI][sI] = "string" === typeof TI ? RR[TI] : DR(TI.quantized))
        },
        setFields(II, RI) {
          const sI = II.prototype.constructor;
          BR.register(sI);
          const WI = Object.getPrototypeOf(sI),
            QI = WI && WI[Symbol.metadata],
            TI = NR.initialize(sI);
          sI[MI] || (sI[MI] = nW[MI]), sI[OI] || (sI[OI] = nW[OI]), sI[lI] || (sI[lI] = nW[lI]), sI.prototype.toJSON || (sI.prototype.toJSON = nW.prototype.toJSON);
          let eI = TI[KI] ?? (QI && QI[KI]) ?? -1;
          eI++, TI[vI] || Object.defineProperty(TI, vI, {
            value: QI?.[vI] ? [...QI[vI]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const gI in RI) {
            if (void 0 !== TI[gI]) throw new Error(`@colyseus/schema: Duplicate '${gI}' definition on '${sI.name||"(anonymous)"}'.`);
            NR.defineField(sI, TI, eI, gI, RI[gI]), eI++
          }
          return II
        },
        isDeprecated: (II, RI) => !0 === II[RI].deprecated,
        initialize(II) {
          const RI = Object.getPrototypeOf(II),
            sI = RI[Symbol.metadata];
          let WI = II[Symbol.metadata] ?? Object.create(null);
          if (RI !== nW && WI === sI && (WI = Object.create(null), sI)) {
            Object.setPrototypeOf(WI, sI), Object.defineProperty(WI, KI, {
              value: sI[KI],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== sI[dI] && (Object.defineProperty(WI, dI, {
              value: [...sI[dI]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(WI, jI, {
              value: {
                ...sI[jI]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const II of GR) {
              const RI = sI[II];
              void 0 !== RI && Object.defineProperty(WI, II, {
                value: [...RI],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(WI, HI, {
              value: {
                ...sI[HI]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(II, Symbol.metadata, {
            value: WI,
            writable: !1,
            configurable: !0
          }), WI
        },
        isValidInstance: II => II.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(II.constructor[Symbol.metadata], KI),
        getFields(II) {
          const RI = II[Symbol.metadata],
            sI = {};
          for (let WI = 0; WI <= RI[KI]; WI++) sI[RI[WI].name] = RI[WI].type;
          return sI
        },
        hasViewTagAtIndex: (II, RI) => II?.[dI]?.includes(RI),
        hasUnreliableAtIndex: (II, RI) => II?.[nI]?.includes(RI),
        hasPatchOnlyAtIndex: (II, RI) => II?.[ZI]?.includes(RI),
        hasFullStateOnlyAtIndex: (II, RI) => II?.[CI]?.includes(RI),
        hasStreamAtIndex: (II, RI) => II?.[FI]?.includes(RI)
      },
      aR = (II, RI, sI) => II(RI, sI);
    class oR {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(II) {
        this.ops = new Uint8Array(Math.max(II + 1, 1))
      }
      record(II, RI) {
        const sI = this.ops[II];
        0 === sI ? this.ops[II] = RI : (sI === QI.DELETE || sI === QI.ADD && RI === QI.DELETE_AND_ADD) && (this.ops[II] = QI.DELETE_AND_ADD), II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      recordDelete(II, RI) {
        this.ops[II] = RI, II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      recordRaw(II, RI) {
        this.record(II, RI)
      }
      operationAt(II) {
        const RI = this.ops[II];
        return 0 === RI ? void 0 : RI
      }
      setOperationAt(II, RI) {
        this.ops[II] = RI
      }
      forEach(II) {
        this.forEachWithCtx(II, aR)
      }
      forEachWithCtx(II, RI) {
        let sI = this.dirtyLow,
          WI = this.dirtyHigh;
        const QI = this.ops;
        for (; 0 !== sI;) {
          const WI = sI & -sI,
            TI = 31 - Math.clz32(WI);
          sI ^= WI, RI(II, TI, QI[TI])
        }
        for (; 0 !== WI;) {
          const sI = WI & -WI,
            TI = 31 - Math.clz32(sI) + 32;
          WI ^= sI, RI(II, TI, QI[TI])
        }
      }
      size() {
        return yR(this.dirtyLow) + yR(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class PR {
      YJ = new Map;
      pureOps = [];
      record(II, RI) {
        const sI = this.YJ.get(II);
        void 0 === sI ? this.YJ.set(II, RI) : (sI === QI.DELETE || sI === QI.ADD && RI === QI.DELETE_AND_ADD) && this.YJ.set(II, QI.DELETE_AND_ADD)
      }
      recordDelete(II, RI) {
        this.YJ.set(II, RI)
      }
      recordRaw(II, RI) {
        this.YJ.set(II, RI)
      }
      recordPure(II) {
        this.pureOps.push([this.YJ.size, II])
      }
      operationAt(II) {
        return this.YJ.get(II)
      }
      setOperationAt(II, RI) {
        this.YJ.has(II) && this.YJ.set(II, RI)
      }
      forEach(II) {
        this.forEachWithCtx(II, aR)
      }
      forEachWithCtx(II, RI) {
        const sI = this.pureOps;
        if (sI.length > 0) {
          let WI = 0,
            QI = 0;
          for (const [TI, eI] of this.YJ) {
            for (; WI < sI.length && sI[WI][0] <= QI;) {
              const QI = sI[WI++][1];
              RI(II, -QI, QI)
            }
            RI(II, TI, eI), QI++
          }
          for (; WI < sI.length;) {
            const QI = sI[WI++][1];
            RI(II, -QI, QI)
          }
        } else
          for (const [WI, QI] of this.YJ) RI(II, WI, QI)
      }
      size() {
        return this.YJ.size + this.pureOps.length
      }
      has() {
        return this.YJ.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.YJ.clear(), this.pureOps.length = 0
      }
      shift(II) {
        const RI = new Map;
        for (const [sI, WI] of this.YJ) RI.set(sI + II, WI);
        this.YJ = RI
      }
    }

    function yR(II) {
      return 16843009 * ((II = (858993459 & (II -= II >>> 1 & 1431655765)) + (II >>> 2 & 858993459)) + (II >>> 4) & 252645135) >>> 24
    }

    function hR(II) {
      if (void 0 === II) return 0;
      let RI = 0;
      for (let sI = 0, WI = II.length; sI < WI; sI++) {
        const WI = II[sI];
        WI < 32 && (RI |= 1 << WI)
      }
      return RI
    }

    function Is(II) {
      const RI = II.constructor;
      if (Object.prototype.hasOwnProperty.call(RI, pI)) return RI[pI];
      const sI = RI[Symbol.metadata],
        WI = NR.isValidInstance(II),
        QI = (sI?.[dI]?.length ?? 0) > 0,
        TI = function(II) {
          const RI = [],
            sI = [],
            WI = [],
            QI = [],
            TI = II?.[KI];
          if (void 0 === TI) return {
            names: RI,
            types: sI,
            tags: WI,
            encoders: QI
          };
          const eI = II[vI];
          for (let gI = 0; gI <= TI; gI++) {
            const TI = II[gI];
            void 0 !== TI ? (RI[gI] = TI.name, sI[gI] = TI.type, WI[gI] = TI.tag, QI[gI] = eI?.[gI]) : (RI[gI] = void 0, sI[gI] = void 0, WI[gI] = void 0, QI[gI] = void 0)
          }
          return {
            names: RI,
            types: sI,
            tags: WI,
            encoders: QI
          }
        }(sI),
        eI = WI && !QI ? void 0 : RI[AI],
        gI = {
          encoder: RI[OI],
          filter: eI,
          metadata: sI,
          isSchema: WI,
          filterBitmask: WI ? hR(sI?.[dI]) : 0,
          hasAnyFullStateOnly: (sI?.[CI]?.length ?? 0) > 0,
          hasAnyUnreliable: (sI?.[nI]?.length ?? 0) > 0,
          hasAnyStream: (sI?.[FI]?.length ?? 0) > 0,
          hasAnyView: QI,
          fullStateOnlyBitmask: hR(sI?.[CI]),
          unreliableBitmask: hR(sI?.[nI]),
          streamBitmask: hR(sI?.[FI]),
          names: TI.names,
          types: TI.types,
          tags: TI.tags,
          encoders: TI.encoders
        };
      return Object.defineProperty(RI, pI, {
        value: gI,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), gI
    }

    function Rs(II, RI) {
      if (void 0 !== II.parentRef && RI(II.parentRef, II._parentIndex)) return !0;
      for (let sI = II.extraParents; void 0 !== sI; sI = sI.next)
        if (RI(sI.ref, sI.index)) return !0;
      return !1
    }
    const ss = (II, RI) => {
        II.isFieldUnreliable(RI) ? II.ensureUnreliableRecorder().record(RI, QI.ADD) : II.record(RI, QI.ADD)
      },
      Ws = (II, RI) => II(RI);

    function Qs(II, RI, sI) {
      const WI = II.refTarget;
      if (void 0 !== WI[XI]) {
        if (II.isPatchOnly) return;
        if (Array.isArray(WI.items)) {
          const II = WI.items;
          for (let WI = 0, QI = II.length; WI < QI; WI++) void 0 !== II[WI] && sI(RI, WI)
        } else if (void 0 !== WI.journal)
          for (const [II, QI] of WI.journal.keyByIndex) WI.$items.has(QI) && sI(RI, II);
        else if (void 0 !== WI.$items)
          for (const II of WI.$items.keys()) sI(RI, II)
      } else {
        const QI = II.metadata;
        if (!QI) return;
        const TI = QI[KI] ?? -1,
          eI = QI[LI],
          gI = II.encDescriptor.names;
        for (let II = 0; II <= TI; II++) {
          const QI = gI[II];
          if (void 0 === QI) continue;
          if (eI && eI.includes(II)) continue;
          const TI = WI[QI];
          void 0 !== TI && null !== TI && sI(RI, II)
        }
      }
    }

    function Ts(II, RI, sI, WI) {
      ! function(II, RI, sI) {
        if (!RI) return;
        const WI = RI[qI],
          QI = !WI._isSchema;
        let TI;
        QI ? (RI = WI.parent, sI = WI.parentIndex, TI = RI?.[qI].metadata) : TI = WI.metadata;
        const eI = (TI?.[ZI]?.includes(sI) ? vs : 0) | (TI?.[CI]?.includes(sI) ? Ks : 0),
          gI = WI.flags & ns | eI,
          MI = II.flags;
        II.flags = MI | gI;
        gI & ~MI & Ks && (II.reset(), II.unreliableRecorder?.reset());
        const OI = II.root?.types;
        if (!OI?.hasFilters) return;
        const lI = TI?.[dI]?.includes(sI) ?? !1,
          AI = TI?.[FI]?.includes(sI) ?? !1,
          cI = WI.isFiltered || lI || AI;
        if (II.isFiltered = cI, AI && !QI) {
          II.isStreamCollection = !0;
          const RI = KR(II.ref);
          if (void 0 === RI.priority) {
            const II = NR.getStreamPriority(TI, sI);
            void 0 !== II && (RI.priority = II)
          }
          II.root?.registerStream(II.ref)
        }
        if (cI) {
          const RI = gs(II);
          II.isVisibilitySharedWithParent = WI.isFiltered && RI && !AI && (!lI || QI && TI[sI].tag !== XW)
        }
      }(II, RI, sI), II.isFullStateOnly || (II.has() && II.root?.enqueueChangeTree(II), II.unreliableRecorder?.has() && II.root?.enqueueUnreliable(II), II.has() || II.unreliableRecorder?.has() || II.root?.enqueueChangeTree(II))
    }

    function es(II) {
      const RI = II.pendingFilterRefresh;
      for (let sI = 0; sI < RI.length; sI++) {
        const II = RI[sI];
        0 !== (II.flags & ds) && Ms(II)
      }
      RI.length = 0
    }

    function gs(II) {
      return II._isSchema || "string" !== typeof II.refTarget[XI]
    }

    function Ms(II) {
      II.flags &= ~ds;
      const RI = II.root;
      if (void 0 === RI || void 0 === II.parentRef) return;
      const sI = gs(II);
      let WI = zs(II, II.parentRef, II._parentIndex, sI);
      for (let TI = II.extraParents; void 0 !== TI && WI !== cs; TI = TI.next) WI |= zs(II, TI.ref, TI.index, sI);
      if (0 === WI) return;
      II.isVisibilitySharedWithParent = 0 !== (WI & As);
      const QI = 0 === (WI & ls);
      QI !== II.isFiltered && (II.isFiltered = QI, QI || II.isFullStateOnly || (II.forEachLiveWithCtx(II, ss), II.has() && RI.enqueueChangeTree(II), II.unreliableRecorder?.has() && RI.enqueueUnreliable(II)), II.forEachChildWithCtx(II, qs))
    }
    const Os = 1,
      ls = 2,
      As = 4,
      cs = Os | ls | As;

    function zs(II, RI, sI, WI) {
      const QI = RI[qI];
      if (QI.root !== II.root || ! function(II, RI, sI) {
          const WI = RI.refTarget;
          if (RI.isArray) {
            const RI = WI.items,
              QI = RI[sI];
            if (void 0 !== QI && QI[qI] === II) return !0;
            for (let sI = 0, WI = RI.length; sI < WI; sI++) {
              const WI = RI[sI];
              if (void 0 !== WI && WI[qI] === II) return !0
            }
            return !1
          }
          const QI = RI.getValue(sI);
          return void 0 !== QI && QI[qI] === II
        }(II, QI, sI)) return 0;
      QI.flags & ds && Ms(QI);
      let TI = Os;
      if (QI._isSchema) {
        void 0 !== QI.encDescriptor.tags[sI] || QI.isFieldStream(sI) || (QI.isFiltered ? WI && (TI |= As) : TI |= ls)
      } else if (QI.isFiltered) {
        if (WI && !QI.isStreamCollection) {
          const II = QI.parent?.[qI];
          (II?._isSchema ? II.encDescriptor.tags[QI.parentIndex] : void 0) !== XW && (TI |= As)
        }
      } else TI |= ls;
      return TI
    }
    const qs = (II, RI, sI) => {
      Ms(RI)
    };

    function Xs(II, RI, sI, WI) {
      if (II.addParent(RI, WI), !sI) return;
      const QI = sI.add(II);
      sI !== II.root && (II.root = sI, Ts(II, RI, WI));
      const TI = RI?.[qI];
      if (void 0 !== TI && void 0 !== TI.subscribedViews && void 0 !== RI[XI] && function(II, RI, sI, WI) {
          const QI = II.subscribedViews;
          if (void 0 === QI) return;
          const TI = II.isStreamCollection,
            eI = TI ? II.ref : void 0,
            gI = TI ? void 0 : sI[qI];
          for (let MI = 0, OI = QI.length; MI < OI; MI++) {
            let II = QI[MI];
            for (; 0 !== II;) {
              const sI = II & -II;
              II ^= sI;
              const OI = 32 * MI + (31 - Math.clz32(sI)),
                lI = WI.activeViews.get(OI),
                AI = lI?.deref();
              void 0 !== AI ? TI ? ZR(eI, OI, RI) : void 0 !== gI && AI.markVisible(gI) : QI[MI] &= ~sI
            }
          }
        }(TI, WI, II.ref, sI), QI) {
        let RI = bs[xs];
        void 0 === RI && (RI = {
          parentRef: void 0,
          root: void 0
        }, bs[xs] = RI), RI.parentRef = II.ref, RI.root = sI, xs++, Es(II, RI, Ss), xs--
      }
    }

    function ws(II, RI, sI) {
      II(RI, sI)
    }

    function Es(II, RI, sI) {
      const WI = II.refTarget;
      if (WI[XI]) {
        if ("string" !== typeof WI[XI]) {
          const II = WI.items;
          if (void 0 !== II)
            for (let WI = 0, QI = II.length; WI < QI; WI++) {
              const QI = II[WI];
              QI && sI(RI, QI[qI], WI)
            } else {
              const II = WI.$items,
                QI = WI._collectionIndexes;
              for (const WI of II.keys()) {
                const TI = II.get(WI);
                TI && sI(RI, TI[qI], QI?.[WI] ?? WI)
              }
            }
        }
      } else {
        const QI = II.metadata,
          TI = QI?.[rI];
        if (!TI) return;
        const eI = II.encDescriptor.names;
        for (let II = 0, gI = TI.length; II < gI; II++) {
          const QI = TI[II],
            gI = WI[eI[QI]];
          gI && sI(RI, gI[qI], QI)
        }
      }
    }

    function ks(II, RI, sI) {
      RI.root !== II ? RI.setRoot(II) : II.add(RI)
    }
    const bs = [];
    let xs = 0;

    function Ss(II, RI, sI) {
      if (RI.root === II.root) return II.root.add(RI), void II.root.moveNextToParent(RI);
      RI.setParent(II.parentRef, II.root, sI)
    }

    function Hs(II, RI, sI) {
      const WI = (3 & sI) << 3;
      return sI < 4 ? II >>> WI & 255 : RI >>> WI & 255
    }
    const ps = (II, RI, sI) => II(RI, sI);
    const vs = 16,
      Ks = 32,
      rs = 128,
      ds = 256,
      ns = vs | Ks;
    class Zs {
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
        return 0 !== (this.flags & vs)
      }
      set isPatchOnly(II) {
        this.flags = II ? this.flags | vs : this.flags & ~vs
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & Ks)
      }
      set isFullStateOnly(II) {
        this.flags = II ? this.flags | Ks : this.flags & ~Ks
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(II) {
        this.flags = II ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & rs)
      }
      set needsRestage(II) {
        this.flags = II ? this.flags | rs : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new oR(this.metadata?.[KI] ?? 0) : new PR), this.unreliableRecorder
      }
      isFieldUnreliable(II) {
        const RI = this.encDescriptor;
        return !!RI.hasAnyUnreliable && (II < 32 ? 0 !== (RI.unreliableBitmask & 1 << II) : NR.hasUnreliableAtIndex(this.metadata, II))
      }
      isFieldFullStateOnly(II) {
        if (this.isFullStateOnly) return !0;
        const RI = this.encDescriptor;
        return !!RI.hasAnyFullStateOnly && (II < 32 ? 0 !== (RI.fullStateOnlyBitmask & 1 << II) : NR.hasFullStateOnlyAtIndex(this.metadata, II))
      }
      isFieldStream(II) {
        const RI = this.encDescriptor;
        return !!RI.hasAnyStream && (II < 32 ? 0 !== (RI.streamBitmask & 1 << II) : NR.hasStreamAtIndex(this.metadata, II))
      }
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
        this.ref = II, this.refTarget = RI;
        const sI = Is(II);
        this.encDescriptor = sI, this.metadata = sI.metadata;
        const WI = sI.isSchema;
        if (this._isSchema = WI, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, WI) {
          const II = this.metadata?.[KI] ?? 0;
          II > 7 && (this.ops = new Uint8Array(II + 1))
        } else this.collDirty = new Map
      }
      _opAt(II) {
        const RI = this.ops;
        if (void 0 !== RI) return RI[II];
        const sI = (3 & II) << 3;
        return II < 4 ? this.opsLow >>> sI & 255 : this.opsHigh >>> sI & 255
      }
      _opPut(II, RI) {
        const sI = this.ops;
        if (void 0 !== sI) return void(sI[II] = RI);
        const WI = (3 & II) << 3,
          QI = ~(255 << WI);
        II < 4 ? this.opsLow = this.opsLow & QI | RI << WI : this.opsHigh = this.opsHigh & QI | RI << WI
      }
      _markDirty(II) {
        II < 32 ? this.dirtyLow |= 1 << II : this.dirtyHigh |= 1 << II - 32
      }
      record(II, RI) {
        if (this._isSchema) {
          const sI = this._opAt(II);
          0 === sI ? this._opPut(II, RI) : (sI === QI.DELETE || sI === QI.ADD && RI === QI.DELETE_AND_ADD) && this._opPut(II, QI.DELETE_AND_ADD), this._markDirty(II)
        } else {
          const sI = this.collDirty,
            WI = sI.get(II);
          let TI;
          TI = void 0 === WI ? RI : WI === QI.DELETE || WI === QI.ADD && RI === QI.DELETE_AND_ADD ? QI.DELETE_AND_ADD : WI, sI.set(II, TI)
        }
      }
      recordDelete(II, RI) {
        this._isSchema ? (this._opPut(II, RI), this._markDirty(II)) : this.collDirty.set(II, RI)
      }
      recordRaw(II, RI) {
        this._isSchema ? (this._opPut(II, RI), this._markDirty(II)) : this.collDirty.set(II, RI)
      }
      recordPure(II) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, II])
      }
      operationAt(II) {
        if (this._isSchema) {
          const RI = this._opAt(II);
          return 0 === RI ? void 0 : RI
        }
        return this.collDirty.get(II)
      }
      setOperationAt(II, RI) {
        if (this._isSchema) this._opPut(II, RI);
        else {
          const sI = this.collDirty;
          sI.has(II) && sI.set(II, RI)
        }
      }
      forEach(II) {
        this.forEachWithCtx(II, ps)
      }
      forEachWithCtx(II, RI) {
        if (this._isSchema) {
          let sI = this.dirtyLow,
            WI = this.dirtyHigh;
          const QI = this.ops;
          if (void 0 !== QI) {
            for (; 0 !== sI;) {
              const WI = sI & -sI,
                TI = 31 - Math.clz32(WI);
              sI ^= WI, RI(II, TI, QI[TI])
            }
            for (; 0 !== WI;) {
              const sI = WI & -WI,
                TI = 31 - Math.clz32(sI) + 32;
              WI ^= sI, RI(II, TI, QI[TI])
            }
          } else {
            const WI = this.opsLow,
              QI = this.opsHigh;
            for (; 0 !== sI;) {
              const TI = sI & -sI,
                eI = 31 - Math.clz32(TI);
              sI ^= TI, RI(II, eI, Hs(WI, QI, eI))
            }
          }
          return
        }
        const sI = this.collDirty,
          WI = this.collPureOps;
        if (void 0 !== WI && WI.length > 0) {
          let QI = 0,
            TI = 0;
          for (const [eI, gI] of sI) {
            for (; QI < WI.length && WI[QI][0] <= TI;) {
              const sI = WI[QI++][1];
              RI(II, -sI, sI)
            }
            RI(II, eI, gI), TI++
          }
          for (; QI < WI.length;) {
            const sI = WI[QI++][1];
            RI(II, -sI, sI)
          }
        } else
          for (const [QI, TI] of sI) RI(II, QI, TI)
      }
      size() {
        return this._isSchema ? yR(this.dirtyLow) + yR(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(II, RI) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const sI = this.collDirty,
          WI = new Map,
          TI = !this.paused && !this.isFullStateOnly;
        if (II > 0)
          for (const [QI, eI] of sI) QI < II && WI.set(QI, eI);
        if (TI)
          for (let eI = 0; eI < RI; eI++) WI.set(II + eI, QI.ADD);
        for (const [QI, eI] of sI) QI >= II && WI.set(QI + RI, eI);
        this.collDirty = WI, TI && this.root?.enqueueChangeTree(this)
      }
      removeAt(II, RI) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const sI = this.collDirty,
          WI = II + RI;
        let QI = !1;
        for (const eI of sI.keys())
          if (eI >= WI) {
            QI = !0;
            break
          } if (!QI) {
          for (let RI = II; RI < WI; RI++) sI.delete(RI);
          return
        }
        const TI = new Map;
        for (const [eI, gI] of sI) eI < II ? TI.set(eI, gI) : eI >= WI && TI.set(eI - RI, gI);
        this.collDirty = TI
      }
      unshift(II) {
        this.insertAt(0, II)
      }
      setRoot(II) {
        ! function(II, RI) {
          II.root = RI;
          const sI = RI.add(II);
          Ts(II, II.parent, II.parentIndex), sI && Es(II, RI, ks)
        }(this, II)
      }
      setParent(II, RI, sI) {
        Xs(this, II, RI, sI)
      }
      forEachChild(II) {
        Es(this, II, ws)
      }
      forEachChildWithCtx(II, RI) {
        Es(this, II, RI)
      }
      forEachLive(II) {
        Qs(this, II, Ws)
      }
      forEachLiveWithCtx(II, RI) {
        Qs(this, II, RI)
      }
      operation(II) {
        this.paused || this.isFullStateOnly || (this.recordPure(II), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(II, RI, sI) {
        if (!this.paused && !this.isFieldFullStateOnly(II)) {
          if (this.isFieldUnreliable(II) && !this.isNew) {
            const WI = this.ensureUnreliableRecorder();
            return sI ? WI.recordRaw(II, RI) : WI.record(II, RI), void this.root?.enqueueUnreliable(this)
          }
          sI ? this.recordRaw(II, RI) : this.record(II, RI), this.root?.enqueueChangeTree(this)
        }
      }
      change(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI.ADD;
        this._routeAndRecord(II, RI, !1)
      }
      indexedOperation(II, RI) {
        this._routeAndRecord(II, RI, !0)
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
        const RI = this.paused;
        this.paused = !0;
        try {
          return II()
        } finally {
          this.paused = RI
        }
      }
      markDirty(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI.ADD;
        const sI = this.paused;
        this.paused = !1;
        try {
          this.change(II, RI)
        } finally {
          this.paused = sI
        }
      }
      getValue(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[cI](II, RI)
      }
      delete(II, RI) {
        if (void 0 === II) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${II}'`)
          } catch (gQ) {
            console.warn(gQ)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(II)) return this.getValue(II);
        const sI = this.isFieldUnreliable(II) && !this.isNew;
        sI ? this.ensureUnreliableRecorder().recordDelete(II, RI ?? QI.DELETE) : this.recordDelete(II, RI ?? QI.DELETE);
        const WI = this.getValue(II);
        return WI && WI[qI] && this.root?.remove(WI[qI]), sI ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), WI
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[EI]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[EI]?.()
      }
      discard() {
        this._isSchema || this.refTarget[EI]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const II = II => {
          if (II < 0) return;
          const RI = this.getValue(II);
          RI && RI[qI] && RI[qI].discardAll()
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
      addParent(II, RI) {
        ! function(II, RI, sI) {
          if (II.parentRef) {
            if (II.parentRef[qI] === RI[qI]) return void(II._parentIndex = sI);
            if (Rs(II, ((II, sI) => II[qI] === RI[qI]))) return void(II._parentIndex = sI)
          }
          void 0 === II.parentRef ? (II.parentRef = RI, II._parentIndex = sI) : (II.extraParents = {
            ref: II.parentRef,
            index: II._parentIndex,
            next: II.extraParents
          }, II.parentRef = RI, II._parentIndex = sI)
        }(this, II, RI)
      }
      setParentIndex(II, RI) {
        ! function(II, RI, sI) {
          if (void 0 !== II.extraParents)
            if (II.parentRef[qI] !== RI[qI]) {
              for (let WI = II.extraParents; void 0 !== WI; WI = WI.next)
                if (WI.ref[qI] === RI[qI]) return void(WI.index = sI)
            } else II._parentIndex = sI;
          else II._parentIndex = sI
        }(this, II, RI)
      }
      removeParent() {
        return function(II, RI) {
          if (II.parentRef && II.parentRef[qI] === RI[qI]) return II.extraParents ? (II.parentRef = II.extraParents.ref, II._parentIndex = II.extraParents.index, II.extraParents = II.extraParents.next) : (II.parentRef = void 0, II._parentIndex = void 0), !0;
          let sI = II.extraParents,
            WI = null;
          for (; sI;) {
            if (sI.ref[qI] === RI[qI]) return WI ? WI.next = sI.next : II.extraParents = sI.next, !0;
            WI = sI, sI = sI.next
          }
          return void 0 === II.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(II) {
        return function(II, RI) {
          if (void 0 !== II.parentRef && RI(II.parentRef, II._parentIndex)) return {
            ref: II.parentRef,
            index: II._parentIndex
          };
          for (let sI = II.extraParents; void 0 !== sI; sI = sI.next)
            if (RI(sI.ref, sI.index)) return {
              ref: sI.ref,
              index: sI.index
            }
        }(this, II)
      }
      hasParent(II) {
        return Rs(this, II)
      }
      indexInParent(II) {
        return function(II, RI) {
          if (II.parentRef && II.parentRef[qI] === RI[qI]) return II._parentIndex;
          for (let sI = II.extraParents; void 0 !== sI; sI = sI.next)
            if (sI.ref[qI] === RI[qI]) return sI.index
        }(this, II)
      }
      getAllParents() {
        return function(II) {
          const RI = [];
          II.parentRef && RI.push({
            ref: II.parentRef,
            index: II._parentIndex
          });
          let sI = II.extraParents;
          for (; sI;) RI.push({
            ref: sI.ref,
            index: sI.index
          }), sI = sI.next;
          return RI
        }(this)
      }
    }
    class Ls {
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
        const RI = this.ref;
        if (RI[XI]) {
          if ("string" !== typeof RI[XI])
            for (const [sI, WI] of RI.entries()) WI && II(WI[qI], RI._collectionIndexes?.[sI] ?? sI);
          return
        }
        const sI = RI.constructor,
          WI = sI?.[Symbol.metadata];
        if (!WI) return;
        const QI = WI[rI] ?? [];
        for (let TI = 0; TI < QI.length; TI++) {
          const sI = QI[TI],
            eI = RI[WI[sI].name];
          eI && II(eI[qI], sI)
        }
      }
      forEachChildWithCtx(II, RI) {
        this.forEachChild(((sI, WI) => RI(II, sI, WI)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Cs(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II;
      var sI;
      Object.defineProperty(II, qI, {
        value: (sI = RI, new Ls(sI)),
        enumerable: !1,
        writable: !0
      })
    }

    function Fs(II, RI, sI, WI, TI, eI, MI) {
      void 0 !== MI ? MI(RI, WI, eI) : "string" === typeof sI ? RR[sI]?.(RI, WI, eI) : null != sI[Symbol.metadata] ? (RR.number(RI, WI[gI], eI), (TI & QI.ADD) === QI.ADD && II.tryEncodeTypeId(RI, sI, WI.constructor, eI)) : RR.number(RI, WI[gI], eI)
    }
    const is = function(II, RI, sI, WI, TI, eI, gI, MI) {
        if (RI[eI.offset++] = 255 & (WI | TI), TI === QI.DELETE) return;
        const OI = sI.encDescriptor,
          lI = sI.ref,
          AI = lI[xI][WI] ?? lI[OI.names[WI]];
        Fs(II, RI, OI.types[WI], AI, TI, eI, OI.encoders[WI])
      },
      ms = function(II, RI, sI, WI, TI, eI) {
        if (RI[eI.offset++] = 255 & TI, RR.number(RI, WI, eI), TI === QI.DELETE) return;
        const gI = sI.ref;
        if ((TI & QI.ADD) === QI.ADD) {
          const II = gI.$indexes.get(WI);
          RR.string(RI, II, eI)
        }
        Fs(II, RI, gI[XI], gI[cI](WI), TI, eI)
      },
      Vs = function(II, RI, sI, WI, TI, eI) {
        if (RI[eI.offset++] = 255 & TI, RR.number(RI, WI, eI), TI === QI.DELETE) return;
        const gI = sI.ref;
        Fs(II, RI, gI[XI], gI[cI](WI), TI, eI)
      },
      Ds = function(II, RI, sI, WI, TI, eI) {
        const gI = sI.ref;
        (TI & QI.ADD) === QI.ADD && "function" === typeof gI.set ? ms(II, RI, sI, WI, TI, eI) : Vs(II, RI, sI, WI, TI, eI)
      },
      Bs = function(II, RI, sI, WI, TI, eI, MI, OI) {
        const lI = sI.refTarget,
          AI = lI[XI],
          zI = "string" !== typeof AI;
        let JI;
        if (OI && sI.isFiltered && zI) {
          const II = lI.tmpItems[WI];
          if (!II) return;
          if (JI = II[gI], TI === QI.DELETE) TI = QI.DELETE_BY_REFID;
          else if ((TI & QI.ADD) === QI.ADD) TI = QI.ADD_BY_REFID;
          else if ((TI & QI.MOVE) === QI.MOVE) return
        } else if (TI === QI.DELETE && zI) {
          const II = lI.tmpItems[WI];
          if (!II) return;
          JI = II[gI], TI = QI.DELETE_BY_REFID
        } else JI = WI;
        if (RI[eI.offset++] = 255 & TI, RR.number(RI, JI, eI), TI === QI.DELETE || TI === QI.DELETE_BY_REFID) return;
        Fs(II, RI, AI, lI[cI](WI, MI), TI, eI)
      };

    function ts(II, RI, sI, WI, TI, eI, MI) {
      const OI = II.resyncVisited;
      let lI = OI.get(II.currentRefId);
      if (void 0 === lI && OI.set(II.currentRefId, lI = new Set), lI.add(WI), void 0 !== TI && sI === QI.ADD && TI !== eI) {
        const sI = TI[gI];
        void 0 !== sI && (II.root.removeRef(sI), MI?.push({
          ref: RI,
          refId: II.currentRefId,
          op: QI.DELETE,
          dynamicIndex: WI,
          value: void 0,
          previousValue: TI
        }))
      }
    }

    function fs(II, RI, sI, WI) {
      const QI = RI[gI];
      if (void 0 === QI || sI.has(QI)) return;
      sI.add(QI);
      const TI = RI.constructor[Symbol.metadata],
        eI = TI?.[rI];
      if (void 0 === eI) return;
      const MI = TI[ZI];
      for (let gI = 0; gI < eI.length; gI++) {
        const QI = eI[gI];
        if (void 0 !== MI && MI.includes(QI)) continue;
        const OI = TI[QI],
          lI = RI[OI.name];
        lI && (nW.is(OI.type) ? fs(II, lI, sI, WI) : Ys(II, lI, sI, WI))
      }
    }

    function Ys(II, RI, sI, WI) {
      const TI = RI[wI] ?? RI,
        eI = TI[gI];
      if (void 0 === eI || sI.has(eI)) return;
      sI.add(eI);
      const MI = II.resyncVisited.get(eI);
      if (void 0 === MI) return;
      const OI = II.root;
      TI[JI](MI, ((II, sI) => {
        WI?.push({
          ref: RI,
          refId: eI,
          op: QI.DELETE,
          dynamicIndex: sI,
          value: void 0,
          previousValue: II
        });
        const TI = II?.[gI];
        void 0 !== TI && OI.removeRef(TI)
      }), (RI => {
        nW.isSchema(RI) && fs(II, RI, sI, WI)
      }))
    }
    const Us = 1,
      Gs = 2,
      us = 3,
      Ns = 4,
      as = 5;

    function os(II, RI, sI, WI, TI, eI, MI, OI, lI) {
      const AI = II.root;
      let cI;
      if ((RI & QI.DELETE) === QI.DELETE) {
        const II = TI?.[gI];
        void 0 !== II && AI.removeRef(II), RI !== QI.DELETE_AND_ADD && sI[zI](WI), cI = void 0
      }
      if (RI === QI.DELETE);
      else if ("string" === typeof eI) cI = kR[eI](MI, OI);
      else if (iR(eI)) cI = function(II, RI, sI) {
        return VR(II, (0, kR[II.wire])(RI, sI))
      }(eI.quantized, MI, OI);
      else if (nW.is(eI)) {
        const sI = kR.number(MI, OI);
        if (cI = AI.refs.get(sI), (RI & QI.ADD) === QI.ADD) {
          const WI = II.getInstanceType(MI, OI, eI);
          cI || (cI = II.createInstanceOfType(WI)), AI.addRef(sI, cI, cI !== TI || RI === QI.DELETE_AND_ADD && cI === TI)
        }
      } else {
        const sI = (JI = Object.keys(eI)[0], bR[JI]),
          WI = kR.number(MI, OI);
        null !== II.resyncVisited && function(II, RI) {
          const sI = II.resyncVisited;
          sI.has(RI) || sI.set(RI, new Set)
        }(II, WI);
        const zI = AI.refs.has(WI) ? TI || AI.refs.get(WI) : sI.constructor.initializeForDecoder();
        if (cI = zI.clone(!0), cI[XI] = Object.values(eI)[0], TI) {
          let II = TI[gI];
          if (void 0 !== II && WI !== II) {
            (RI & QI.DELETE) !== QI.DELETE && AI.removeRef(II);
            const sI = TI.entries();
            let WI;
            for (;
              (WI = sI.next()) && !WI.done;) {
              const [RI, sI] = WI.value;
              "object" === typeof sI && (II = sI[gI]), lI?.push({
                ref: TI,
                refId: II,
                op: QI.DELETE,
                field: RI,
                value: void 0,
                previousValue: sI
              })
            }
          }
        }
        AI.addRef(WI, cI, zI !== TI || RI === QI.DELETE_AND_ADD && zI === TI)
      }
      var JI;
      return cI
    }
    const Ps = function(II, RI, sI, WI, QI) {
        const TI = RI[sI.offset++],
          eI = WI.constructor[Symbol.metadata],
          gI = TI >> 6 << 6,
          MI = TI % (gI || 255),
          OI = eI[MI];
        if (void 0 === OI) return console.warn("@colyseus/schema: field not defined at", {
          index: MI,
          ref: WI.constructor.name,
          metadata: eI
        }), -1;
        const lI = !0 === OI.deprecated,
          AI = lI ? void 0 : WI[cI](MI),
          zI = os(II, gI, WI, MI, AI, OI.type, RI, sI, QI);
        lI || (null !== zI && void 0 !== zI && (WI[OI.name] = zI), AI !== zI && QI?.push({
          ref: WI,
          refId: II.currentRefId,
          op: gI,
          field: OI.name,
          value: zI,
          previousValue: AI
        }))
      },
      ys = function(II, RI, sI, WI, TI) {
        const eI = WI[wI] ?? WI,
          gI = RI[sI.offset++];
        if (gI === QI.CLEAR) return II.removeChildRefs(eI, TI), void eI.clear();
        const MI = kR.number(RI, sI),
          OI = eI[XI],
          lI = eI.constructor.COLLECTION_KIND;
        let AI;
        (gI & QI.ADD) === QI.ADD ? lI === Us ? (AI = kR.string(RI, sI), eI.setIndex(MI, AI)) : AI = MI : AI = eI.getIndex(MI);
        const zI = eI[cI](MI),
          JI = os(II, gI, WI, MI, zI, OI, RI, sI, TI);
        if (null !== II.resyncVisited && ts(II, WI, gI, AI, zI, JI, TI), null !== JI && void 0 !== JI) switch (lI) {
          case Us:
            eI.$items.set(AI, JI);
            break;
          case Gs:
            eI.$setAt(MI, JI, null !== II.resyncVisited && gI === QI.ADD ? QI.REPLACE : gI);
            break;
          case us:
          case Ns:
          case as:
            eI.$items.has(MI) || (eI.$items.set(MI, JI), "number" === typeof eI.$refId && MI >= eI.$refId && (eI.$refId = MI + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${eI.constructor?.name} \u2014 item at index ${MI} was not stored.`)
        }
        zI !== JI && TI?.push({
          ref: WI,
          refId: II.currentRefId,
          op: gI,
          dynamicIndex: AI,
          value: JI,
          previousValue: zI
        })
      },
      hs = function(II, RI, sI, WI, TI) {
        const eI = WI[wI] ?? WI;
        let gI, MI = RI[sI.offset++];
        if (MI === QI.CLEAR) return II.removeChildRefs(eI, TI), void eI.clear();
        if (MI === QI.REVERSE) return void eI.items.reverse();
        if (MI === QI.DELETE_BY_REFID) {
          const MI = kR.number(RI, sI),
            OI = II.root.refs.get(MI);
          if (void 0 === OI) return;
          if (II.root.removeRef(MI), gI = eI.findIndex((II => II === OI)), -1 === gI) return;
          return eI[zI](gI), void TI?.push({
            ref: WI,
            refId: II.currentRefId,
            op: QI.DELETE,
            dynamicIndex: gI,
            value: void 0,
            previousValue: OI
          })
        }
        if (MI === QI.ADD_BY_REFID) {
          const WI = kR.number(RI, sI),
            QI = II.root.refs.get(WI);
          QI && (gI = eI.findIndex((II => II === QI))), -1 !== gI && void 0 !== gI || (gI = eI.length)
        } else gI = kR.number(RI, sI);
        const OI = eI[XI];
        let lI = gI;
        const AI = eI.items[gI],
          cI = os(II, MI, WI, gI, AI, OI, RI, sI, TI);
        null !== II.resyncVisited && ts(II, WI, MI, gI, AI, cI, TI), null !== cI && void 0 !== cI && cI !== AI && eI.$setAt(gI, cI, null !== II.resyncVisited && MI === QI.ADD ? QI.REPLACE : MI), AI !== cI && TI?.push({
          ref: WI,
          refId: II.currentRefId,
          op: MI,
          dynamicIndex: lI,
          value: cI,
          previousValue: AI
        })
      };
    class IW extends Error {}

    function RW(II, RI, sI, WI) {
      if (!(II instanceof RI)) throw new IW(`a '${RI.name}' was expected, but '${II&&II.constructor.name}' was provided in ${sI.constructor.name}#${WI}`)
    }
    const sW = (II, RI) => {
        const sI = II.toString(),
          WI = RI.toString();
        return sI < WI ? -1 : sI > WI ? 1 : 0
      },
      WW = {
        get: (II, RI) => "symbol" === typeof RI || isNaN(RI) ? Reflect.get(II, RI) : II.items[RI],
        set: (II, RI, sI) => {
          if ("symbol" !== typeof RI && !isNaN(RI)) {
            if (void 0 === sI || null === sI) II.$deleteAt(RI);
            else {
              let WI;
              if (sI[qI]) {
                RW(sI, II[XI], II, RI);
                const TI = II.items[RI];
                II.isMovingItems ? (WI = II.$wireIndex(Number(RI)), void 0 !== TI ? sI[qI].isNew ? II[qI].indexedOperation(WI, QI.MOVE_AND_ADD) : (II[qI].getChange(WI) & QI.DELETE) === QI.DELETE ? II[qI].indexedOperation(WI, QI.DELETE_AND_MOVE) : II[qI].indexedOperation(WI, QI.MOVE) : sI[qI].isNew && II[qI].indexedOperation(WI, QI.ADD), sI[qI].setParent(II, II[qI].root, WI)) : WI = II.$changeAt(Number(RI), sI), void 0 !== TI && TI[qI].root?.remove(TI[qI])
              } else WI = II.$changeAt(Number(RI), sI);
              II.items[RI] = sI, void 0 !== WI && (II.tmpItems[WI] = sI)
            }
            return !0
          }
          return Reflect.set(II, RI, sI)
        },
        deleteProperty: (II, RI) => ("number" === typeof RI ? II.$deleteAt(RI) : delete II[RI], !0),
        has: (II, RI) => "symbol" === typeof RI || isNaN(Number(RI)) ? Reflect.has(II, RI) : Reflect.has(II.items, RI)
      };
    class QW {
      [qI];
      [gI];
      [wI];
      [XI];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[OI] = Bs;
      static[lI] = hs;
      static COLLECTION_KIND = Gs;
      static[AI](II, RI, sI) {
        if (!sI) return !0;
        const WI = II[wI] ?? II;
        return "string" === typeof WI[XI] || sI.isChangeTreeVisible(WI.tmpItems[RI]?.[qI])
      }
      static is(II) {
        return Array.isArray(II) || void 0 !== II.array
      }
      static from(II) {
        return new QW(...Array.from(II))
      }
      constructor() {
        this[XI] = void 0, this[wI] = this;
        const II = new Proxy(this, WW);
        return Object.defineProperty(this, qI, {
          value: new Zs(II, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), II
      }
      static initializeForDecoder() {
        const II = Object.create(QW.prototype);
        II.items = [], II.isMovingItems = !1, II._needsCompaction = !1, II[XI] = void 0, II[wI] = II;
        const RI = new Proxy(II, WW);
        return Cs(II, RI), RI
      }
      set length(II) {
        0 === II ? this.clear() : II < this.items.length ? this.splice(II, this.length - II) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[qI].pause()
      }
      resumeTracking() {
        this[qI].resume()
      }
      untracked(II) {
        return this[qI].untracked(II)
      }
      get isTrackingPaused() {
        return this[qI].paused
      }
      push() {
        const II = this[wI],
          RI = II.items,
          sI = II.tmpItems,
          WI = II[qI],
          TI = II[XI];
        let eI = sI.length;
        for (let gI = 0, MI = arguments.length; gI < MI; gI++, eI++) {
          const MI = gI < 0 || arguments.length <= gI ? void 0 : arguments[gI];
          if (void 0 === MI || null === MI) return;
          "object" === typeof MI && TI && RW(MI, TI, II, gI), WI.indexedOperation(eI, QI.ADD), RI.push(MI), sI.push(MI), MI[qI]?.setParent(this, WI.root, eI)
        }
        return eI
      }
      pop() {
        const II = this[wI],
          RI = II.tmpItems,
          sI = II.deletedIndexes;
        let WI = -1;
        for (let TI = RI.length - 1; TI >= 0; TI--)
          if (!0 !== sI[TI]) {
            WI = TI;
            break
          } if (WI < 0) return;
        const QI = II.$isUnsentAdd(WI);
        return II[qI].delete(WI), QI ? II.$cancelAdd(WI) : sI[WI] = !0, II.items.pop()
      }
      at(II) {
        return II < 0 && (II += this.length), this.items[II]
      }
      $wireIndex(II) {
        const RI = this.deletedIndexes;
        if (0 === RI.length) return II;
        const sI = this.tmpItems;
        let WI = 0;
        for (let QI = 0; QI < sI.length; QI++)
          if (!0 !== RI[QI]) {
            if (WI === II) return QI;
            WI++
          } return sI.length + (II - WI)
      }
      $isUnsentAdd(II) {
        const RI = this[qI];
        return 0 === (576 & RI.flags) && !RI.paused && "string" !== typeof this[XI] && RI.operationAt(II) === QI.ADD
      }
      $cancelAdd(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const sI = this[qI],
          WI = this.tmpItems[II];
        this.tmpItems.splice(II, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(II, 1), sI.removeAt(II, 1);
        const QI = WI?.[qI];
        void 0 !== QI && void 0 === QI.root && QI.removeParent(this), RI && this.$reindexChildren(II)
      }
      $reindexChildren(II, RI) {
        if (!this[qI].hasFilteredFields) return;
        if ("string" === typeof this[XI]) return;
        const sI = this.tmpItems,
          WI = sI.length;
        if (void 0 !== RI)
          for (; II < WI && sI[II] === RI[II];) II++;
        for (let QI = II; QI < WI; QI++) sI[QI]?.[qI]?.setParentIndex(this, QI)
      }
      $changeAt(II, RI) {
        if (void 0 === RI || null === RI) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[II] === RI) return;
        const sI = void 0 !== this.items[II] ? "object" === typeof RI ? QI.DELETE_AND_ADD : QI.REPLACE : QI.ADD,
          WI = this.$wireIndex(II),
          TI = this[qI];
        return TI.change(WI, sI), RI[qI]?.setParent(this, TI.root, WI), WI
      }
      $deleteAt(II, RI) {
        this[qI].delete(this.$wireIndex(II), RI)
      }
      $setAt(II, RI, sI) {
        sI === QI.ADD && void 0 !== this.items[II] ? this.items.splice(II, 0, RI) : sI === QI.DELETE_AND_MOVE ? (this.items.splice(II, 1), this.items[II] = RI) : (II > this.items.length && (this._needsCompaction = !0), this.items[II] = RI)
      }
      clear() {
        const II = this[wI];
        if (0 === II.items.length) return;
        const RI = II[qI];
        RI.forEachChild(((II, sI) => {
          RI.root?.remove(II)
        })), RI.discard(), RI.operation(QI.CLEAR), II.items.length = 0, II.tmpItems.length = 0
      } [kI]() {
        const II = this[wI] ?? this,
          RI = II[qI];
        if (RI.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const sI = II.items;
        for (let WI = 0; WI < sI.length; WI++) sI[WI]?.[kI]?.();
        II.items.length = 0, II.tmpItems.length = 0, II.deletedIndexes.length = 0, RI.recycle(), II[gI] = void 0
      }
      concat() {
        return new QW(...this.items.concat(...arguments))
      }
      join(II) {
        return this.items.join(II)
      }
      reverse() {
        const II = this[wI],
          RI = II[qI];
        if (RI.has() || II.deletedIndexes.length > 0) {
          const RI = II.items.slice().reverse();
          return this.clear(), this.push(...RI), this
        }
        return RI.operation(QI.REVERSE), II.items.reverse(), II.tmpItems.reverse(), II.$reindexChildren(0), this
      }
      shift() {
        const II = this[wI],
          RI = II.items;
        if (0 === RI.length) return;
        const sI = II[qI],
          WI = II.deletedIndexes;
        let TI = 0;
        for (; !0 === WI[TI];) TI++;
        const eI = II.$isUnsentAdd(TI);
        return sI.delete(TI, QI.DELETE), eI ? II.$cancelAdd(TI) : WI[TI] = !0, RI.shift()
      }
      slice(II, RI) {
        const sI = new QW;
        return sI.push(...this.items.slice(II, RI)), sI
      }
      sort() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sW;
        const RI = this[wI];
        RI.isMovingItems = !0;
        const sI = RI[qI];
        return RI.items.sort(II).forEach(((II, RI) => sI.change(RI, QI.REPLACE))), RI.tmpItems.sort(II), RI.$reindexChildren(0), RI.isMovingItems = !1, this
      }
      splice(II, RI) {
        const sI = this[wI],
          WI = sI[qI],
          TI = sI.items,
          eI = sI.tmpItems,
          gI = sI.deletedIndexes,
          MI = TI.length,
          OI = eI.length;
        for (var lI = arguments.length, AI = new Array(lI > 2 ? lI - 2 : 0), cI = 2; cI < lI; cI++) AI[cI - 2] = arguments[cI];
        const zI = AI.length,
          JI = [];
        for (let QI = 0; QI < OI; QI++) !0 !== gI[QI] && JI.push(QI);
        let XI;
        if (MI > II) {
          void 0 === RI && (RI = MI - II);
          for (let TI = II; TI < II + RI; TI++) {
            const II = JI[TI],
              RI = sI.$isUnsentAdd(II);
            WI.delete(II, QI.DELETE), RI ? (XI ??= []).push(II) : gI[II] = !0
          }
        } else RI = 0;
        if (zI > 0) {
          const TI = JI[II] ?? MI,
            OI = Math.min(zI, RI);
          for (let II = 0; II < OI; II++) {
            const RI = TI + II;
            let sI;
            const MI = void 0 !== XI ? XI.indexOf(RI) : -1; - 1 !== MI ? (XI.splice(MI, 1), sI = QI.ADD) : sI = gI[RI] ? QI.DELETE_AND_ADD : QI.ADD, WI.indexedOperation(RI, sI), eI[RI] = AI[II], gI[RI] = !1, AI[II][qI]?.setParent(this, WI.root, RI)
          }
          const lI = zI - OI;
          if (lI > 0) {
            const II = TI + OI;
            WI.insertAt(II, lI);
            for (let RI = 0; RI < lI; RI++) AI[OI + RI][qI]?.setParent(this, WI.root, II + RI);
            gI.length > 0 && gI.splice(II, 0, ...new Array(lI).fill(!1)), eI.splice(II, 0, ...AI.slice(OI)), sI.$reindexChildren(II + lI)
          }
        }
        if (void 0 !== XI && XI.length > 0) {
          for (let II = XI.length - 1; II >= 0; II--) sI.$cancelAdd(XI[II], !1);
          sI.$reindexChildren(XI[0])
        }
        return WI.root?.enqueueChangeTree(WI), TI.splice(II, RI, ...AI)
      }
      unshift() {
        const II = this[wI],
          RI = II[qI];
        RI.unshift(arguments.length);
        for (let WI = 0; WI < arguments.length; WI++)(WI < 0 || arguments.length <= WI ? void 0 : arguments[WI])?.[qI]?.setParent(this, RI.root, WI);
        const sI = II.deletedIndexes;
        return sI.length > 0 && sI.unshift(...new Array(arguments.length).fill(!1)), II.tmpItems.unshift(...arguments), II.$reindexChildren(arguments.length), II.items.unshift(...arguments)
      }
      indexOf(II, RI) {
        return this.items.indexOf(II, RI)
      }
      lastIndexOf(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(II, RI)
      }
      every(II, RI) {
        return this.items.every(II, RI)
      }
      some(II, RI) {
        return this.items.some(II, RI)
      }
      forEach(II, RI) {
        return this.items.forEach(II, RI)
      }
      map(II, RI) {
        return this.items.map(II, RI)
      }
      filter(II, RI) {
        return this.items.filter(II, RI)
      }
      reduce(II, RI) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(II, RI) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(II, RI) {
        return this.items.find(II, RI)
      }
      findIndex(II, RI) {
        return this.items.findIndex(II, RI)
      }
      fill(II, RI, sI) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(II, RI, sI) {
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
        return QW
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
      includes(II, RI) {
        return this.items.includes(II, RI)
      }
      flatMap(II, RI) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(II) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(II, RI) {
        const sI = this.items.slice();
        return II < 0 && (II += this.length), sI[II] = RI, new QW(...sI)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(II) {
        return this.items.slice().sort(II)
      }
      toSpliced(II, RI) {
        for (var sI = arguments.length, WI = new Array(sI > 2 ? sI - 2 : 0), QI = 2; QI < sI; QI++) WI[QI - 2] = arguments[QI];
        const TI = this.items.slice();
        return TI.splice.apply(TI, arguments), TI
      }
      shuffle() {
        return this.move((II => {
          let RI = this.items.length;
          for (; 0 != RI;) {
            let II = Math.floor(Math.random() * RI);
            RI--, [this[RI], this[II]] = [this[II], this[RI]]
          }
        }))
      }
      move(II) {
        return this.isMovingItems = !0, II(this), this.isMovingItems = !1, this
      } [cI](II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = this[wI] ?? this;
        return RI || sI.deletedIndexes[II] ? sI.items[II] : sI.tmpItems[II] || sI.items[II]
      } [zI](II) {
        const RI = this[wI] ?? this;
        RI.items[II] = void 0, RI._needsCompaction = !0
      } [EI]() {
        const II = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, II), this.deletedIndexes.length = 0)
      } [bI]() {
        const II = this[wI] ?? this;
        II._needsCompaction && (II._needsCompaction = !1, II.items = II.items.filter((II => void 0 !== II)))
      } [JI](II, RI, sI) {
        const WI = this[wI] ?? this,
          QI = WI.items;
        let TI = !1;
        for (let eI = 0; eI < QI.length; eI++) {
          const gI = QI[eI];
          II.has(eI) ? sI(gI) : (TI = !0, RI(gI, eI), WI[zI](eI))
        }
        TI && WI[bI]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((II => "function" === typeof II.toJSON ? II.toJSON() : II))
      }
      clone(II) {
        let RI;
        return II ? (RI = new QW, RI.push(...this.items)) : RI = new QW(...this.map((II => II[qI] ? II.clone() : II))), RI
      }
    }
    SR("array", {
      constructor: QW
    });
    class TW {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(II) {
        const RI = this.indexByKey[II];
        return void 0 === RI ? void 0 : RI
      }
      assign(II) {
        const RI = this.nextIndex++;
        return this.indexByKey[II] = RI, this.keyByIndex.set(RI, II), RI
      }
      snapshot(II, RI) {
        (this.snapshots ??= new Map).set(II, RI)
      }
      forgetSnapshot(II) {
        this.snapshots?.delete(II)
      }
      snapshotAt(II) {
        return this.snapshots?.get(II)
      }
      setIndex(II, RI) {
        this.keyByIndex.set(II, RI), this.indexByKey[RI] = II
      }
      keyOf(II) {
        return this.keyByIndex.get(II)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [II] of this.snapshots) {
            const RI = this.keyByIndex.get(II);
            void 0 !== RI && (delete this.indexByKey[RI], this.keyByIndex.delete(II))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class eW {
      [qI];
      [gI];
      childType;
      [XI];
      $items = new Map;
      journal = new TW;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= vR()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= vR()).priority = II
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[OI] = ms;
      static[lI] = ys;
      static COLLECTION_KIND = Us;
      static[AI](II, RI, sI) {
        if (!sI || "string" === typeof II[XI]) return !0;
        const WI = II[cI](RI) ?? II.journal.snapshotAt(RI);
        return sI.isChangeTreeVisible(WI[qI])
      }
      static is(II) {
        return void 0 !== II.map
      }
      constructor(II) {
        if (Object.defineProperty(this, qI, {
            value: new Zs(this),
            enumerable: !1,
            writable: !0
          }), this[XI] = void 0, II)
          if (II instanceof Map || II instanceof eW) II.forEach(((II, RI) => this.set(RI, II)));
          else
            for (const RI in II) this.set(RI, II[RI])
      }
      static initializeForDecoder() {
        const II = Object.create(eW.prototype);
        return II.$items = new Map, II.journal = new TW, II[XI] = void 0, Cs(II), II
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return eW
      }
      set(II, RI) {
        if (void 0 === RI || null === RI) throw new Error(`MapSchema#set('${II}', ${RI}): trying to set ${RI} value on '${II}'.`);
        "object" === typeof RI && this[XI] && RW(RI, this[XI], this, II), II = II.toString();
        const sI = this[qI],
          WI = void 0 !== RI[qI],
          TI = this.journal;
        let eI, gI = TI.indexOf(II);
        if (void 0 !== gI) {
          eI = QI.REPLACE;
          const sI = this.$items.get(II);
          if (sI === RI) return;
          WI && (eI = QI.DELETE_AND_ADD, void 0 !== sI && sI[qI].root?.remove(sI[qI])), void 0 !== TI.snapshotAt(gI) && TI.forgetSnapshot(gI)
        } else gI = TI.assign(II), eI = QI.ADD;
        return this.$items.set(II, RI), eI === QI.ADD && sI.isStreamCollection ? void 0 !== sI.root && rR(this, sI.root, gI) : sI.change(gI, eI), WI && RI[qI].setParent(this, sI.root, gI), this
      }
      get(II) {
        return this.$items.get(II)
      }
      getOrInsert(II, RI) {
        return this.$items.has(II) ? this.$items.get(II) : (this.set(II, RI), RI)
      }
      getOrInsertComputed(II, RI) {
        if (this.$items.has(II)) return this.$items.get(II);
        const sI = RI(II);
        return this.set(II, sI), sI
      }
      delete(II) {
        if (!this.$items.has(II)) return !1;
        const RI = this.journal.indexOf(II),
          sI = this.$items.get(II),
          WI = this[qI];
        if (WI.isStreamCollection) {
          const QI = WI.root;
          let TI = !1;
          return void 0 !== QI && (TI = dR(this, QI, this[gI], RI)), void 0 !== sI?.[qI] && QI?.remove(sI[qI]), this.$items.delete(II), TI || this.journal.snapshot(RI, sI), !0
        }
        return this.journal.snapshot(RI, sI), WI.delete(RI), this.$items.delete(II)
      }
      clear() {
        const II = this[qI];
        II.discard(), II.forEachChild(((RI, sI) => {
          II.root?.remove(RI)
        })), this.journal.reset(), this.$items.clear(), II.operation(QI.CLEAR)
      } [kI]() {
        const II = this[qI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((II => II?.[kI]?.())), this.$items.clear(), this.journal.reset(), II.recycle(), this[gI] = void 0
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
        this[qI].pause()
      }
      resumeTracking() {
        this[qI].resume()
      }
      untracked(II) {
        return this[qI].untracked(II)
      }
      get isTrackingPaused() {
        return this[qI].paused
      }
      setIndex(II, RI) {
        this.journal.setIndex(II, RI)
      }
      getIndex(II) {
        return this.journal.keyOf(II)
      } [cI](II) {
        const RI = this.journal.keyOf(II);
        return void 0 !== RI ? this.$items.get(RI) : void 0
      } [zI](II) {
        const RI = this.journal.keyOf(II);
        void 0 !== RI && (this.$items.delete(RI), this.journal.keyByIndex.delete(II))
      } [JI](II, RI, sI) {
        let WI = null;
        if (this.$items.forEach(((QI, TI) => {
            II.has(TI) ? sI(QI) : ((WI ??= new Set).add(TI), RI(QI, TI))
          })), null !== WI) {
          WI.forEach((II => {
            this.$items.delete(II), delete this.journal.indexByKey[II]
          }));
          const II = [];
          this.journal.keyByIndex.forEach(((RI, sI) => {
            WI.has(RI) && II.push(sI)
          }));
          for (let RI = 0; RI < II.length; RI++) this.journal.keyByIndex.delete(II[RI])
        }
      } [EI]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(II) {
        LR(this, II)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (II => {
          let [RI, sI] = II;
          return [RI, "function" === typeof sI.toJSON ? sI.toJSON() : sI]
        })))
      }
      clone(II) {
        let RI;
        return II ? RI = Object.assign(new eW, this) : (RI = new eW, this.forEach(((II, sI) => {
          II[qI] ? RI.set(sI, II.clone()) : RI.set(sI, II)
        }))), RI
      }
    }
    SR("map", {
      constructor: eW
    });
    class gW {
      [qI];
      [gI];
      [XI];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= vR()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= vR()).priority = II
      }
      static[OI] = Vs;
      static[lI] = ys;
      static COLLECTION_KIND = Ns;
      static[AI](II, RI, sI) {
        return !sI || "string" === typeof II[XI] || sI.isChangeTreeVisible((II[cI](RI) ?? II.deletedItems[RI])[qI])
      }
      static is(II) {
        return void 0 !== II.collection
      }
      constructor(II) {
        Object.defineProperty(this, qI, {
          value: new Zs(this),
          enumerable: !1,
          writable: !0
        }), this[XI] = void 0, II && II.forEach((II => this.add(II)))
      }
      static initializeForDecoder() {
        const II = Object.create(gW.prototype);
        return II.$items = new Map, II.deletedItems = {}, II.$refId = 0, II[XI] = void 0, Cs(II), II
      }
      add(II) {
        const RI = this.$refId++,
          sI = this[qI];
        return this.$items.set(RI, II), sI.isStreamCollection ? void 0 !== sI.root && rR(this, sI.root, RI) : sI.change(RI), void 0 !== II[qI] && II[qI].setParent(this, sI.root, RI), RI
      }
      at(II) {
        const RI = Array.from(this.$items.keys())[II];
        return this.$items.get(RI)
      }
      entries() {
        return this.$items.entries()
      }
      delete(II) {
        const RI = this.$items.entries();
        let sI, WI;
        for (;
          (WI = RI.next()) && !WI.done;)
          if (II === WI.value[1]) {
            sI = WI.value[0];
            break
          } if (void 0 === sI) return !1;
        const QI = this[qI];
        if (QI.isStreamCollection) {
          const II = QI.root,
            RI = this.$items.get(sI);
          return void 0 !== II && dR(this, II, this[gI], sI), void 0 !== RI?.[qI] && II?.remove(RI[qI]), this.deletedItems[sI] = RI, this.$items.delete(sI)
        }
        return this.deletedItems[sI] = QI.delete(sI), this.$items.delete(sI)
      }
      clear() {
        const II = this[qI];
        II.discard(), II.forEachChild(((RI, sI) => {
          II.root?.remove(RI)
        })), this.$items.clear(), II.operation(QI.CLEAR)
      } [kI]() {
        const II = this[qI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((II => II?.[kI]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, II.recycle(), this[gI] = void 0
      }
      has(II) {
        return Array.from(this.$items.values()).some((RI => RI === II))
      }
      forEach(II) {
        this.$items.forEach(((RI, sI, WI) => II(RI, sI, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[qI].pause()
      }
      resumeTracking() {
        this[qI].resume()
      }
      untracked(II) {
        return this[qI].untracked(II)
      }
      get isTrackingPaused() {
        return this[qI].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(II, RI) {}
      getIndex(II) {
        return II
      } [cI](II) {
        return this.$items.get(II)
      } [zI](II) {
        this.$items.delete(II)
      } [JI](II, RI, sI) {
        let WI = null;
        if (this.$items.forEach(((QI, TI) => {
            II.has(TI) ? sI(QI) : ((WI ??= []).push(TI), RI(QI, TI))
          })), null !== WI)
          for (let QI = 0; QI < WI.length; QI++) this[zI](WI[QI])
      } [EI]() {
        for (const II in this.deletedItems) delete this.deletedItems[II]
      }
      _dropView(II) {
        LR(this, II)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach(((RI, sI) => {
          II.push("function" === typeof RI.toJSON ? RI.toJSON() : RI)
        })), II
      }
      clone(II) {
        let RI;
        return II ? RI = Object.assign(new gW, this) : (RI = new gW, this.forEach((II => {
          II[qI] ? RI.add(II.clone()) : RI.add(II)
        }))), RI
      }
    }
    SR("collection", {
      constructor: gW
    });
    class MW {
      [qI];
      [gI];
      [XI];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= vR()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= vR()).priority = II
      }
      static[OI] = Vs;
      static[lI] = ys;
      static COLLECTION_KIND = us;
      static[AI](II, RI, sI) {
        return !sI || "string" === typeof II[XI] || sI.isVisible((II[cI](RI) ?? II.deletedItems[RI])[qI])
      }
      static is(II) {
        return void 0 !== II.set
      }
      constructor(II) {
        Object.defineProperty(this, qI, {
          value: new Zs(this),
          enumerable: !1,
          writable: !0
        }), this[XI] = void 0, II && II.forEach((II => this.add(II)))
      }
      static initializeForDecoder() {
        const II = Object.create(MW.prototype);
        return II.$items = new Map, II.deletedItems = {}, II.$refId = 0, II[XI] = void 0, Cs(II), II
      }
      add(II) {
        if (this.has(II)) return !1;
        const RI = this.$refId++,
          sI = this[qI];
        return this.$items.set(RI, II), sI.isStreamCollection ? void 0 !== sI.root && rR(this, sI.root, RI) : sI.change(RI, QI.ADD), void 0 !== II[qI] && II[qI].setParent(this, sI.root, RI), RI
      }
      entries() {
        return this.$items.entries()
      }
      delete(II) {
        const RI = this.$items.entries();
        let sI, WI;
        for (;
          (WI = RI.next()) && !WI.done;)
          if (II === WI.value[1]) {
            sI = WI.value[0];
            break
          } if (void 0 === sI) return !1;
        const QI = this[qI];
        if (QI.isStreamCollection) {
          const II = QI.root,
            RI = this.$items.get(sI);
          return void 0 !== II && dR(this, II, this[gI], sI), void 0 !== RI?.[qI] && II?.remove(RI[qI]), this.deletedItems[sI] = RI, this.$items.delete(sI)
        }
        return this.deletedItems[sI] = QI.delete(sI), this.$items.delete(sI)
      }
      clear() {
        const II = this[qI];
        II.discard(), this.$items.clear(), II.operation(QI.CLEAR)
      } [kI]() {
        const II = this[qI];
        if (II.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((II => II?.[kI]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, II.recycle(), this[gI] = void 0
      }
      has(II) {
        const RI = this.$items.values();
        let sI, WI = !1;
        for (;
          (sI = RI.next()) && !sI.done;)
          if (II === sI.value) {
            WI = !0;
            break
          } return WI
      }
      forEach(II) {
        this.$items.forEach(((RI, sI, WI) => II(RI, sI, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[qI].pause()
      }
      resumeTracking() {
        this[qI].resume()
      }
      untracked(II) {
        return this[qI].untracked(II)
      }
      get isTrackingPaused() {
        return this[qI].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(II, RI) {}
      getIndex(II) {
        return II
      } [cI](II) {
        return this.$items.get(II)
      } [zI](II) {
        this.$items.delete(II)
      } [JI](II, RI, sI) {
        let WI = null;
        if (this.$items.forEach(((QI, TI) => {
            II.has(TI) ? sI(QI) : ((WI ??= []).push(TI), RI(QI, TI))
          })), null !== WI)
          for (let QI = 0; QI < WI.length; QI++) this[zI](WI[QI])
      } [EI]() {
        for (const II in this.deletedItems) delete this.deletedItems[II]
      }
      _dropView(II) {
        LR(this, II)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach(((RI, sI) => {
          II.push("function" === typeof RI.toJSON ? RI.toJSON() : RI)
        })), II
      }
      clone(II) {
        let RI;
        return II ? RI = Object.assign(new MW, this) : (RI = new MW, this.forEach((II => {
          II[qI] ? RI.add(II.clone()) : RI.add(II)
        }))), RI
      }
    }
    SR("set", {
      constructor: MW
    });
    class OW {
      [qI];
      [gI];
      [XI];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(II) {
        (this._stream ??= vR()).maxPerTick = II
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(II) {
        (this._stream ??= vR()).priority = II
      }
      static $isStream = !0;
      static[OI] = Vs;
      static[lI] = ys;
      static COLLECTION_KIND = as;
      static[AI](II, RI, sI) {
        if (!sI) return !0;
        const WI = II[cI](RI);
        return void 0 !== WI && sI.isVisible(WI[qI])
      }
      static is(II) {
        return II && void 0 !== II.stream
      }
      constructor() {
        Object.defineProperty(this, qI, {
          value: new Zs(this),
          enumerable: !1,
          writable: !0
        }), this[XI] = void 0
      }
      static initializeForDecoder() {
        const II = Object.create(OW.prototype);
        return II.$items = new Map, II.$nextPosition = 0, II._itemIndex = new Map, II[XI] = void 0, Cs(II), II
      }
      add(II) {
        if (this._itemIndex.has(II)) return -1;
        const RI = this.$nextPosition++;
        this.$items.set(RI, II), this._itemIndex.set(II, RI);
        const sI = this[qI].root;
        return void 0 !== II[qI] && II[qI].setParent(this, sI, RI), void 0 !== sI && rR(this, sI, RI), RI
      }
      remove(II) {
        const RI = this._itemIndex.get(II);
        if (void 0 === RI) return !1;
        this._itemIndex.delete(II), this.$items.delete(RI);
        const sI = this[qI].root;
        return void 0 !== sI && (dR(this, sI, this[gI], RI), void 0 !== II[qI] && sI.remove(II[qI])), !0
      }
      has(II) {
        return this._itemIndex.has(II)
      }
      clear() {
        const II = this[qI].root;
        if (void 0 !== II) {
          ! function(II, RI, sI) {
            const WI = II._stream;
            if (void 0 !== WI) {
              WI.broadcastPending.clear();
              for (const II of WI.sentBroadcast) WI.broadcastDeletes.add(II);
              WI.sentBroadcast.clear(), RI.forEachActiveView((II => {
                WI.pendingByView.get(II.id)?.clear();
                const RI = WI.sentByView.get(II.id);
                if (void 0 !== RI && RI.size > 0) {
                  let WI = II.changes.get(sI);
                  void 0 === WI && (WI = new Map, II.changes.set(sI, WI));
                  for (const II of RI) WI.set(II, QI.DELETE);
                  RI.clear()
                }
              }))
            }
          }(this, II, this[gI]);
          for (const RI of this.$items.values()) void 0 !== RI[qI] && II.remove(RI[qI])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(II) {
        for (const [RI, sI] of this.$items) II(sI, RI, this)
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
      setIndex(II, RI) {}
      getIndex(II) {
        return II
      } [cI](II) {
        return this.$items.get(II)
      } [zI](II) {
        const RI = this.$items.get(II);
        void 0 !== RI && (this._itemIndex.delete(RI), this.$items.delete(II))
      } [JI]() {} [EI]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const II = [];
        return this.forEach((RI => {
          II.push("function" === typeof RI?.toJSON ? RI.toJSON() : RI)
        })), II
      }
      clone(II) {
        if (II) {
          return Object.assign(new OW, this)
        }
        const RI = new OW;
        return RI.maxPerTick = this.maxPerTick, this.forEach((II => {
          RI.add("function" === typeof II?.clone ? II.clone() : II)
        })), RI
      }
      _dropView(II) {
        LR(this, II)
      }
      _unregister() {}
    }
    SR("stream", {
      constructor: OW
    });
    class lW {
      [SI] = !0;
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
        if (II && "object" === typeof II && void 0 !== II.array) throw new Error(pR);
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

    function AW(II) {
      return null != II && !0 === II[SI]
    }

    function cW(II) {
      return () => new lW(II)
    }

    function zW(II) {
      if (AW(II)) {
        const RI = II._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof RI?`use the type name instead: t.array("${RI}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return II
    }

    function JW(II) {
      return new lW({
        quantized: FR(II)
      })
    }
    const qW = Object.freeze({
        string: cW("string"),
        number: cW("number"),
        boolean: cW("boolean"),
        int8: cW("int8"),
        uint8: cW("uint8"),
        int16: cW("int16"),
        uint16: cW("uint16"),
        int32: cW("int32"),
        uint32: cW("uint32"),
        int64: cW("int64"),
        uint64: cW("uint64"),
        float32: cW("float32"),
        float64: cW("float64"),
        bigint64: cW("bigint64"),
        biguint64: cW("biguint64"),
        ref: II => new lW(II),
        array: II => new lW({
          array: zW(II)
        }),
        map: II => new lW({
          map: zW(II)
        }),
        set: II => new lW({
          set: zW(II)
        }),
        collection: II => new lW({
          collection: zW(II)
        }),
        stream: II => {
          const RI = new lW({
            stream: zW(II)
          });
          return RI._stream = !0, RI
        },
        quantized: JW,
        angle: II => JW({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: II?.bits ?? 16
        })
      }),
      XW = -1;

    function wW(II) {
      return BR.register(II), II
    }

    function EW() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XW;
      return function(RI, sI) {
        const WI = NR.initialize(RI.constructor);
        NR.setTag(WI, sI, II)
      }
    }

    function kW(II, RI) {
      const sI = NR.initialize(II.constructor);
      NR.setUnreliable(sI, RI)
    }

    function bW(II, RI) {
      const sI = NR.initialize(II.constructor);
      NR.setPatchOnly(sI, RI)
    }

    function xW(II, RI) {
      const sI = NR.initialize(II.constructor);
      NR.setFullStateOnly(sI, RI)
    }

    function SW(II, RI) {
      return function(sI, WI) {
        const QI = sI.constructor;
        if (!II) throw new Error(`${QI.name}: @type() reference provided for "${WI}" is undefined. Make sure you don't have any circular dependencies.`);
        II = fR(II, `${QI.name}.${WI}`), BR.register(QI);
        const TI = Object.getPrototypeOf(QI)[Symbol.metadata],
          eI = NR.initialize(QI);
        let gI = eI[WI];
        if (void 0 !== eI[gI]) {
          if (eI[gI].deprecated) return;
          if (void 0 !== eI[gI].type) {
            const II = new Error(`@colyseus/schema: Duplicate '${WI}' definition on '${QI.name}'.\nCheck @type() annotation`);
            throw new Error(`${II.message} ${II.stack.split("\n")[4].trim()}`)
          }
        } else gI = eI[KI] ?? (TI && TI[KI]) ?? -1, gI++;
        if (RI && RI.manual) NR.addField(eI, gI, WI, II, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: RI,
            childType: sI
          } = tR(II);
          NR.addField(eI, gI, WI, II, pW(WI, gI, sI, RI))
        }
        eI[HI][WI] && Object.defineProperty(sI, WI, eI[HI][WI]), ("string" === typeof II || iR(II)) && (eI[vI] || Object.defineProperty(eI, vI, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), eI[vI][gI] = "string" === typeof II ? RR[II] : DR(II.quantized))
      }
    }
    const HW = {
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

    function pW(II, RI, sI, WI) {
      let TI;
      return TI = WI ? function(II, RI, sI, WI) {
        const TI = WI.constructor === QW,
          eI = WI.constructor === eW;
        return function(II) {
          const WI = this[xI],
            gI = WI[RI];
          if (II !== gI) {
            if (void 0 !== II && null !== II) {
              if (!TI || II instanceof QW)
                if (!eI || II instanceof eW) II[XI] = sI;
                else {
                  const RI = new eW;
                  if (RI[XI] = sI, II instanceof Map) II.forEach(((II, sI) => RI.set(sI, II)));
                  else
                    for (const sI in II) RI.set(sI, II[sI]);
                  II = RI
                }
              else {
                const RI = new QW;
                RI[XI] = sI, RI.push(...II), II = RI
              }
              const WI = this[qI],
                OI = this.constructor;
              void 0 !== gI && null !== gI && gI[qI] ? (WI.root?.remove(gI[qI]), OI[MI](WI, RI, QI.DELETE_AND_ADD)) : OI[MI](WI, RI, QI.ADD), II[qI]?.setParent(this, WI.root, RI)
            } else void 0 !== gI && null !== gI && this[qI].delete(RI);
            WI[RI] = II
          }
        }
      }(0, RI, sI, WI) : "string" === typeof sI ? function(II, RI, sI) {
        const WI = HW[sI],
          TI = "string" === sI,
          eI = "boolean" === sI;
        return function(sI) {
          const gI = this[xI],
            OI = gI[RI];
          if (sI !== OI) {
            if (void 0 !== sI && null !== sI) {
              if (!eI && void 0 !== WI && typeof sI !== WI && (!TI || null !== sI)) {
                const RI = sI && sI.constructor ? ` (${sI.constructor.name})` : "";
                throw new IW(`a '${WI}' was expected, but '${JSON.stringify(sI)}'${RI} was provided in ${this.constructor.name}#${II}`)
              }
              this.constructor[MI](this[qI], RI, QI.ADD)
            } else void 0 !== OI && null !== OI && this[qI].delete(RI);
            gI[RI] = sI
          }
        }
      }(II, RI, sI) : iR(sI) ? function(II, RI, sI) {
        return function(WI) {
          const TI = this[xI],
            eI = TI[RI];
          if (void 0 !== WI && null !== WI) {
            if ("number" !== typeof WI) throw new IW(`a 'number' was expected, but '${JSON.stringify(WI)}' was provided in ${this.constructor.name}#${II}`);
            if ((WI = VR(sI, mR(sI, WI))) === eI) return;
            this.constructor[MI](this[qI], RI, QI.ADD)
          } else {
            if (WI === eI) return;
            void 0 !== eI && null !== eI && this[qI].delete(RI)
          }
          TI[RI] = WI
        }
      }(II, RI, sI.quantized) : function(II, RI, sI) {
        return function(WI) {
          const TI = this[xI],
            eI = TI[RI];
          if (WI !== eI) {
            if (void 0 !== WI && null !== WI) {
              RW(WI, sI, this, II);
              const TI = this[qI],
                gI = this.constructor;
              void 0 !== eI && null !== eI && eI[qI] ? (TI.root?.remove(eI[qI]), gI[MI](TI, RI, QI.DELETE_AND_ADD)) : gI[MI](TI, RI, QI.ADD), WI[qI]?.setParent(this, TI.root, RI)
            } else void 0 !== eI && null !== eI && this[qI].delete(RI);
            TI[RI] = WI
          }
        }
      }(II, RI, sI), {
        get: function() {
          return this[xI][RI]
        },
        set: TI,
        enumerable: !0,
        configurable: !0
      }
    }

    function vW() {
      let II = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(RI, sI) {
        const WI = NR.initialize(RI.constructor);
        NR.setDeprecated(WI, sI), II && (WI[HI] ??= {}, WI[HI][sI] = {
          get: function() {
            throw new Error(`${sI} is deprecated.`)
          },
          set: function(II) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(RI, sI, WI[HI][sI]))
      }
    }
    let KW = !1;

    function rW(II, RI, sI) {
      KW || (KW = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let WI in RI) SW(RI[WI], sI)(II.prototype, WI);
      return II
    }

    function dW(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nW;
      if (null == II || "object" !== typeof II) throw new Error(`schema(): first argument must be a fields object (got ${typeof II}).`);
      const WI = {},
        QI = {},
        TI = {},
        eI = {},
        gI = (II, RI) => {
          if (RI.hasDefault)((II, RI) => {
            "function" === typeof RI ? eI[II] = RI : RI && "function" === typeof RI.clone ? eI[II] = () => RI.clone() : TI[II] = RI
          })(II, RI.default);
          else if (!RI.optional) {
            const sI = function(II) {
              if (II && "object" === typeof II) {
                if (void 0 !== II.array) return () => new QW;
                if (void 0 !== II.map) return () => new eW;
                if (void 0 !== II.set) return () => new MW;
                if (void 0 !== II.collection) return () => new gW;
                if (void 0 !== II.stream) return () => new OW
              } else if ("function" === typeof II && nW.is(II) && (!II.prototype.initialize || 0 === II.prototype.initialize.length)) return () => new II
            }(RI.type);
            sI && (eI[II] = sI)
          }
        },
        MI = {},
        OI = [],
        lI = [],
        AI = {},
        cI = [],
        zI = [],
        JI = {},
        qI = [];
      for (const xI in II) {
        const sI = II[xI],
          TI = `schema(${RI?`'${RI}'`:""}): field '${xI}'`;
        if (AW(sI)) {
          const II = sI.toDefinition();
          if (II.noSync) {
            if (void 0 !== II.view || II.unreliable || II.patchOnly || II.fullStateOnly || II.stream) throw new Error(`${TI} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            gI(xI, II);
            continue
          }
          if (II.patchOnly && II.fullStateOnly) throw new Error(`${TI} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const RI = fR(II.type, TI);
          if ("function" === typeof RI && !nW.is(RI)) throw new Error(`${TI} is a synced ref to non-Schema class '${RI.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          WI[xI] = RI, void 0 !== II.view && (MI[xI] = II.view), II.unreliable && OI.push(xI), II.patchOnly && lI.push(xI), II.deprecated && (AI[xI] = II.deprecatedThrows), II.fullStateOnly && cI.push(xI), II.stream && zI.push(xI), void 0 !== II.streamPriority && (JI[xI] = II.streamPriority), II.optional && qI.push(xI), gI(xI, II)
        } else {
          if ("function" !== typeof sI) throw new Error(`${TI} must be a t.* builder, Schema subclass, or method (got ${typeof sI}).`);
          nW.is(sI) ? (WI[xI] = sI, sI.prototype.initialize && 0 !== sI.prototype.initialize.length || (eI[xI] = () => new sI)) : QI[xI] = sI
        }
      }
      const XI = II => {
          for (const RI in TI) II[RI] = TI[RI];
          for (const RI in eI) II[RI] = eI[RI]()
        },
        wI = () => {
          const II = {};
          return XI(II), II
        },
        EI = "function" === typeof QI.initialize,
        kI = QI.initialize ?? sI._initialize,
        bI = class extends sI {
          constructor() {
            for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
            const QI = RI[0];
            void 0 === QI ? (super(), XI(this)) : super(Object.assign(wI(), EI ? (II => {
              const RI = Object.keys(WI),
                sI = {};
              for (const WI in II) RI.includes(WI) || (sI[WI] = II[WI]);
              return sI
            })(QI) : QI)), kI && new.target === bI && kI.apply(this, RI)
          }
        };
      RI && Object.defineProperty(bI, "name", {
        value: RI
      }), NR.setFields(bI, WI), bI._getDefaultValues = wI, bI._initialize = kI, Object.assign(bI.prototype, QI);
      for (const xI in MI) EW(MI[xI])(bI.prototype, xI);
      for (const xI of OI) kW(bI.prototype, xI);
      for (const xI of lI) bW(bI.prototype, xI);
      for (const xI in AI) vW(AI[xI])(bI.prototype, xI);
      if (cI.length > 0 || zI.length > 0) {
        const II = bI[Symbol.metadata];
        for (const RI of cI) NR.setFullStateOnly(II, RI);
        for (const RI of zI) NR.setStream(II, RI);
        for (const RI in JI) NR.setStreamPriority(II, RI, JI[RI])
      }
      if (qI.length > 0) {
        const II = bI[Symbol.metadata];
        for (const RI of qI) II[II[RI]].optional = !0
      }
      return bI.extend = (II, RI) => dW(II, RI, bI), bI
    }

    function jW(II) {
      const RI = II[qI].root,
        sI = {
          ops: {},
          refs: []
        };
      let WI = RI.changes.next;
      for (; WI;) {
        const II = WI.changeTree;
        void 0 !== II ? (sI.refs.push(`refId#${II.ref[gI]}`), II.forEach(((II, RI) => {
          if (II < 0 || !RI) return;
          const WI = QI[RI];
          sI.ops[WI] || (sI.ops[WI] = 0), sI.ops[WI]++
        })), WI = WI.next) : WI = WI.next
      }
      return sI
    }
    class nW {
      static[OI] = is;
      static[lI] = Ps;
      [gI];
      [xI];
      static initialize(II) {
        Object.defineProperty(II, qI, {
          value: new Zs(II),
          enumerable: !1,
          writable: !0
        }), II[xI] = []
      }
      static initializeForDecoder() {
        const II = Object.create(this.prototype);
        return Cs(II), II[xI] = [], II
      }
      static reset(II) {
        const RI = II?.[qI];
        if (void 0 === RI || "function" !== typeof RI.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== RI.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${II.constructor.name}) with multiple parents.`);
        II[kI]()
      } [kI]() {
        const II = this.constructor[Symbol.metadata],
          RI = II?.[rI] ?? [],
          sI = this[xI];
        for (let WI = 0; WI < RI.length; WI++) {
          const II = sI[RI[WI]];
          II?.[kI]?.()
        }
        this[qI].recycle(), this[gI] = void 0
      }
      static is(II) {
        const RI = II[Symbol.metadata];
        return "object" === typeof RI && null !== RI
      }
      static isSchema(II) {
        return "function" === typeof II?.assign
      }
      static[MI](II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : QI.ADD;
        II.change(RI, sI)
      }
      static[AI](II, RI, sI) {
        const WI = II.constructor[Symbol.metadata],
          QI = WI[RI]?.tag;
        return void 0 === sI ? void 0 === QI : void 0 === QI || (QI === XW ? sI.isChangeTreeVisible(II[qI]) : sI.hasTagOnTree(II[qI], QI))
      }
      constructor(II) {
        nW.initialize(this), II && nW.assignProps(this, II)
      }
      assign(II) {
        return nW.assignProps(this, II), this
      }
      static assignProps(II, RI) {
        const sI = II.constructor[Symbol.metadata];
        if (sI && void 0 !== sI[KI])
          for (let QI = 0; QI <= sI[KI]; QI++) {
            const WI = sI[QI];
            if (!WI) continue;
            const TI = RI[WI.name];
            void 0 !== TI && (II[WI.name] = TI)
          }
        const WI = Object.keys(RI);
        for (let QI = 0; QI < WI.length; QI++) {
          const TI = WI[QI];
          sI && void 0 !== sI[TI] || (II[TI] = RI[TI])
        }
      }
      restore(II) {
        const RI = this.constructor[Symbol.metadata];
        for (const sI in RI) {
          const WI = RI[sI],
            QI = WI.name,
            TI = WI.type,
            eI = II[QI];
          if (void 0 !== eI && null !== eI)
            if ("string" === typeof TI) this[QI] = eI;
            else if (nW.is(TI)) {
            const II = new TI;
            II.restore(eI), this[QI] = II
          } else if ("object" === typeof TI) {
            const II = Object.keys(TI)[0],
              RI = TI[II];
            if ("map" === II) {
              const II = this[QI];
              for (const sI in eI)
                if (nW.is(RI)) {
                  const WI = new RI;
                  WI.restore(eI[sI]), II.set(sI, WI)
                } else II.set(sI, eI[sI])
            } else if ("array" === II) {
              const II = this[QI];
              for (let sI = 0; sI < eI.length; sI++)
                if (nW.is(RI)) {
                  const WI = new RI;
                  WI.restore(eI[sI]), II.push(WI)
                } else II.push(eI[sI])
            }
          }
        }
        return this
      }
      setDirty(II, RI) {
        const sI = this.constructor[Symbol.metadata];
        this[qI].change(sI[sI[II]].index, RI)
      }
      pauseTracking() {
        this[qI].pause()
      }
      resumeTracking() {
        this[qI].resume()
      }
      untracked(II) {
        return this[qI].untracked(II)
      }
      get isTrackingPaused() {
        return this[qI].paused
      }
      clone() {
        const II = Object.create(this.constructor.prototype);
        nW.initialize(II);
        const RI = this.constructor[Symbol.metadata];
        for (const sI in RI) {
          const WI = RI[sI].name;
          "object" === typeof this[WI] && "function" === typeof this[WI]?.clone ? II[WI] = this[WI].clone() : II[WI] = this[WI]
        }
        return II
      }
      toJSON() {
        const II = {},
          RI = this.constructor[Symbol.metadata];
        for (const sI in RI) {
          const WI = RI[sI],
            QI = WI.name;
          WI.deprecated || null === this[QI] || "undefined" === typeof this[QI] || (II[QI] = "function" === typeof this[QI].toJSON ? this[QI].toJSON() : this[QI])
        }
        return II
      }
      discardAllChanges() {
        this[qI].discardAll()
      } [cI](II) {
        return this[this.constructor[Symbol.metadata][II].name]
      } [zI](II) {
        this[this.constructor[Symbol.metadata][II].name] = void 0
      }
      static debugRefIds(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const TI = RI ? ` - ${JSON.stringify(II.toJSON())}` : "",
          eI = II[qI],
          MI = II[gI],
          OI = WI ? WI.root.refCount[MI] : eI.refCount,
          lI = OI > 1 ? ` [\xd7${OI}]` : "";
        let AI = `${function(II){return new Array(II).fill(0).map(((RI,sI)=>sI===II-1?"\u2514\u2500 ":"   ")).join("")}(sI)}${QI}${II.constructor.name} (refId: ${MI})${lI}${TI}\n`;
        return eI.forEachChild(((QI, TI) => {
          let eI = TI;
          "number" === typeof TI && II.$indexes && (eI = II.$indexes.get(TI) ?? TI);
          const gI = void 0 !== II.forEach && void 0 !== eI ? `["${eI}"]: ` : "";
          AI += this.debugRefIds(QI.ref, RI, sI + 1, WI, gI)
        })), AI
      }
      static debugRefIdEncodingOrder(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const sI = [],
          WI = II[qI];
        if ("changes" === RI) {
          let II = WI.root.changes?.next;
          for (; II;) II.changeTree && sI.push(II.changeTree.ref[gI]), II = II.next;
          return sI
        }
        const QI = "allFilteredChanges" === RI,
          TI = new Set,
          eI = II => {
            TI.has(II) || (TI.add(II), II.isFiltered === QI && sI.push(II.ref[gI]), II.forEachChild(((II, RI) => eI(II))))
          };
        return eI(WI), sI
      }
      static debugRefIdsFromDecoder(II) {
        return this.debugRefIds(II.state, !1, 0, II)
      }
      static debugChanges(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const sI = II[qI],
          WI = RI ? "allChanges" : "changes";
        let TI = `${II.constructor.name} (${II[gI]}) -> .${WI}:\n`;
        return RI ? sI.forEachLive((II => {
          TI += `- [${II}]: ADD (${JSON.stringify(sI.getValue(Number(II),!0))})\n`
        })) : sI.forEach(((II, RI) => {
          II < 0 || !RI || (TI += `- [${II}]: ${QI[RI]} (${JSON.stringify(sI.getValue(Number(II),!1))})\n`)
        })), TI
      }
    }
    TI(nW);
    const ZW = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class LW {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const II = {};
        for (const RI in this.changeTrees) II[RI] = this.changeTrees[RI].refCount;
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
        this.types.hasFilters && (II.flags & ds || (II.flags |= ds, this.pendingFilterRefresh.push(II)))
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
        const RI = II.id;
        for (const sI of this.streamTrees) sI._dropView(RI)
      }
      forEachActiveView(II) {
        for (const [RI, sI] of this.activeViews) {
          const WI = sI.deref();
          if (void 0 !== WI) II(WI);
          else {
            this.activeViews.delete(RI);
            for (const II of this.streamTrees) II._dropView(RI)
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
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = II, this.nextUniqueId = RI
      }
      add(II) {
        const RI = II.ref;
        void 0 === RI[gI] && (ZW.value = this.nextUniqueId++, Object.defineProperty(RI, gI, ZW));
        const sI = RI[gI],
          WI = void 0 === this.changeTrees[sI];
        WI && (this.changeTrees[sI] = II), II.needsRestage && (II.needsRestage = !1, II.forEachLiveWithCtx(II, ss));
        const QI = WI ? 0 : II.refCount;
        return II.refCount = QI + 1, QI > 0 && this.enqueueFilterRefresh(II), WI
      }
      remove(II) {
        const RI = II.refCount - 1;
        if (RI <= 0) {
          if (II.root = void 0, delete this.changeTrees[II.ref[gI]], II.isStreamCollection) {
            const RI = II.ref;
            RI._unregister?.(), this.unregisterStream(RI)
          }
          this.removeFromQueue(II), this.removeFromUnreliableQueue(II), II.refCount = 0, II.needsRestage = !0, II.forEachChild(((RI, sI) => {
            RI.removeParent(II.ref) && (void 0 === RI.parentRef || RI.refCount > 0 ? this.remove(RI) : this.moveNextToParent(RI))
          }))
        } else II.refCount = RI, this.enqueueFilterRefresh(II), this.recursivelyMoveNextToParent(II);
        return RI
      }
      recursivelyMoveNextToParent(II) {
        this.moveNextToParent(II), II.forEachChild(((II, RI) => this.recursivelyMoveNextToParent(II)))
      }
      moveNextToParent(II) {
        II.changesNode && this._moveNextToParentInList(this.changes, II, II.changesNode, "changesNode"), II.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, II, II.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(II, RI, sI, WI) {
        const QI = RI.parent;
        if (!QI || !QI[qI]) return;
        const TI = QI[qI][WI];
        TI && TI !== sI && (sI.position > TI.position || (sI.prev ? sI.prev.next = sI.next : II.next = sI.next, sI.next ? sI.next.prev = sI.prev : II.tail = sI.prev, sI.prev = II.tail, sI.next = void 0, II.tail.next = sI, II.tail = sI, sI.position = II.nextPosition++))
      }
      enqueueChangeTree(II) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.changesNode) || (II.changesNode = this._appendToList(this.changes, II))
      }
      enqueueUnreliable(II) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II.unreliableChangesNode) || (II.unreliableChangesNode = this._appendToList(this.unreliableChanges, II))
      }
      _appendToList(II, RI) {
        const sI = this._nodePool;
        let WI;
        return sI.length > 0 ? (WI = sI.pop(), WI.changeTree = RI, WI.next = void 0, WI.prev = void 0) : WI = {
          changeTree: RI,
          next: void 0,
          prev: void 0,
          position: 0
        }, II.next ? (WI.prev = II.tail, II.tail.next = WI, II.tail = WI) : (II.nextPosition = 0, II.next = WI, II.tail = WI), WI.position = II.nextPosition++, WI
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
      _removeNode(II, RI, sI, WI) {
        return !(!sI || sI.changeTree !== RI) && (sI.prev ? sI.prev.next = sI.next : II.next = sI.next, sI.next ? sI.next.prev = sI.prev : II.tail = sI.prev, RI[WI] = void 0, this.releaseNode(sI), !0)
      }
    }

    function CW(II, RI) {
      if (-1 === RI || RI >= II.length) return !1;
      const sI = II.length - 1;
      for (let WI = RI; WI < sI; WI++) II[WI] = II[WI + 1];
      return II.length = sI, !0
    }

    function FW(II, RI, sI) {
      const WI = ~sI,
        QI = II.changeTrees;
      for (const TI in QI) {
        const II = QI[TI],
          sI = II.visibleViews;
        void 0 !== sI && RI < sI.length && (sI[RI] &= WI);
        const eI = II.subscribedViews;
        void 0 !== eI && RI < eI.length && (eI[RI] &= WI);
        const gI = II.tagViews;
        void 0 !== gI && gI.forEach((II => {
          RI < II.length && (II[RI] &= WI)
        }))
      }
    }
    const iW = new FinalizationRegistry((II => {
      let {
        root: RI,
        id: sI,
        slot: WI,
        bit: QI
      } = II;
      FW(RI, WI, QI), RI.activeViews.delete(sI);
      for (const TI of RI.streamTrees) TI._dropView(sI);
      RI.releaseViewId(sI)
    }));

    function mW(II) {
      if (void 0 === II) return "undefined";
      if (null === II) return "null";
      const RI = typeof II;
      return "string" === RI ? JSON.stringify(II.length > 30 ? `${II.slice(0,30)}\u2026` : II) : "object" !== RI && "function" !== RI ? `${RI} ${String(II)}` : Array.isArray(II) ? `Array(${II.length})` : II.constructor?.name ?? "Object"
    }
    class VW {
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
        void 0 === this._root && (this._root = II, this.id = II.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), II.registerView(this), iW.register(this, {
          root: II,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), FW(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), iW.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(II) {
        const RI = II.visibleViews,
          sI = this._slot;
        return void 0 !== RI && sI < RI.length && 0 !== (RI[sI] & this._bit)
      }
      markVisible(II) {
        const RI = this._slot;
        let sI = II.visibleViews;
        for (void 0 === sI && (sI = II.visibleViews = []); sI.length <= RI;) sI.push(0);
        sI[RI] |= this._bit
      }
      unmarkVisible(II) {
        const RI = II.visibleViews;
        if (void 0 === RI) return;
        const sI = this._slot;
        sI < RI.length && (RI[sI] &= ~this._bit)
      }
      isSubscribed(II) {
        const RI = II.subscribedViews,
          sI = this._slot;
        return void 0 !== RI && sI < RI.length && 0 !== (RI[sI] & this._bit)
      }
      _setSubscribed(II) {
        const RI = this._slot;
        let sI = II.subscribedViews;
        for (void 0 === sI && (sI = II.subscribedViews = []); sI.length <= RI;) sI.push(0);
        sI[RI] |= this._bit
      }
      _clearSubscribed(II) {
        const RI = II.subscribedViews;
        if (void 0 === RI) return;
        const sI = this._slot;
        sI < RI.length && (RI[sI] &= ~this._bit)
      }
      hasTagOnTree(II, RI) {
        const sI = II.tagViews;
        if (void 0 === sI) return !1;
        const WI = this._slot,
          QI = this._bit;
        for (let TI = RI; 0 !== TI; TI &= TI - 1) {
          const II = sI.get(TI & -TI);
          if (void 0 !== II && WI < II.length && 0 !== (II[WI] & QI)) return !0
        }
        return !1
      }
      addTag(II, RI) {
        if (RI === XW) return;
        let sI = II.tagViews;
        void 0 === sI && (sI = II.tagViews = new Map);
        const WI = this._slot,
          QI = this._bit;
        for (let TI = RI; TI > 0; TI &= TI - 1) {
          const II = TI & -TI;
          let RI = sI.get(II);
          for (void 0 === RI && (RI = [], sI.set(II, RI)); RI.length <= WI;) RI.push(0);
          RI[WI] |= QI
        }
      }
      removeTag(II, RI) {
        if (RI === XW) return;
        const sI = II.tagViews;
        if (void 0 === sI) return;
        const WI = this._slot,
          QI = ~this._bit;
        for (let TI = RI; TI > 0; TI &= TI - 1) {
          const II = sI.get(TI & -TI);
          void 0 !== II && WI < II.length && (II[WI] &= QI)
        }
      }
      removeAllTagsOnTree(II) {
        const RI = II.tagViews;
        if (void 0 === RI) return;
        const sI = this._slot,
          WI = ~this._bit;
        RI.forEach((II => {
          sI < II.length && (II[sI] &= WI)
        }))
      }
      add(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XW,
          sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(II, RI, sI, !1)
      }
      _addImmediate(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XW;
        this._add(II, RI, !0, !0)
      }
      _add(II, RI, sI, WI) {
        const TI = II?.[qI];
        if (!TI) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${mW(II)}`), !1;
        const eI = TI.parent;
        if (!eI && 0 !== II[gI]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${TI.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== TI.root && this._bindRoot(TI.root);
        const MI = eI?.[qI];
        if (!WI && MI?.isStreamCollection) return ZR(eI, this.id, TI.parentIndex), !0;
        const OI = II.constructor[Symbol.metadata],
          lI = this.isVisible(TI);
        if (!this.iterable || !sI || lI && -1 !== this.items.indexOf(II) || this.items.push(II), this.markVisible(TI), sI && eI && this.addParentOf(TI, RI), !WI && TI.isStreamCollection) return !0;
        if (RI === XW && TI.isNew) return this._markSubtreeVisible(TI, RI), !1;
        let AI = this.changes.get(II[gI]);
        void 0 === AI && (AI = new Map, this.changes.set(II[gI], AI));
        let cI = !1;
        const zI = TI.encDescriptor.tags;
        if (TI.forEachChild(((II, sI) => {
            const WI = zI[sI];
            if (void 0 !== WI) {
              if (!(WI === XW || RI !== XW && 0 !== (WI & RI))) return
            }
            this.add(II.ref, RI, !1) && (cI = !0)
          })), RI !== XW) {
          this.addTag(TI, RI);
          const II = OI?.[jI];
          if (void 0 !== II)
            for (let sI = RI; sI > 0; sI &= sI - 1) II[sI & -sI]?.forEach((II => {
              TI.getChange(II) !== QI.DELETE && AI.set(II, QI.ADD)
            }))
        }
        if ((RI === XW || !lI) && (!TI.isNew || cI))
          if (TI.isArray && "string" !== typeof TI.refTarget[XI]) TI.refTarget.items.length > 0 && (AI.set(-1, QI.ADD), cI = !0);
          else {
            const II = TI.encDescriptor.tags;
            TI.forEachLive((sI => {
              const WI = II[sI];
              (void 0 === WI || WI === XW || RI !== XW && 0 !== (WI & RI)) && (AI.set(sI, QI.ADD), cI = !0)
            }))
          } return cI
      }
      _markSubtreeVisible(II, RI) {
        const sI = II.encDescriptor.tags;
        II.forEachChild(((II, WI) => {
          const QI = sI[WI];
          if (void 0 !== QI) {
            if (!(QI === XW || RI !== XW && 0 !== (QI & RI))) return
          }
          II.isNew ? (this.markVisible(II), this._markSubtreeVisible(II, RI)) : this._add(II.ref, RI, !1, !1)
        }))
      }
      addParentOf(II, RI) {
        const sI = II.parent[qI],
          WI = II.parentIndex;
        this.isVisible(sI) || this.markVisible(sI);
        const TI = sI.parent?.[qI];
        if (TI && this.addParentOf(sI, RI), sI.hasFilteredFields && sI.getChange(WI) !== QI.DELETE) {
          let TI = this.changes.get(sI.ref[gI]);
          void 0 === TI && (TI = new Map, this.changes.set(sI.ref[gI], TI));
          const eI = sI.encDescriptor.tags[WI];
          void 0 !== eI && eI !== XW && 0 !== (eI & RI) && this.addTag(sI, RI), TI.set(sI.isArray ? II : WI, QI.ADD)
        }
      }
      _touchAncestorsOf(II) {
        let RI = II.parent?.[qI];
        if (void 0 === RI) return;
        const sI = [];
        for (; void 0 !== RI;) {
          if (RI.hasFilteredFields) {
            const II = RI.ref[gI];
            if (this.changes.has(II)) break;
            sI.push(RI)
          }
          RI = RI.parent?.[qI]
        }
        for (let WI = sI.length - 1; WI >= 0; WI--) this.changes.set(sI[WI].ref[gI], new Map)
      }
      remove(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XW,
          sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = II?.[qI];
        if (!WI) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${mW(II)}`), this;
        const TI = WI.parent?.[qI];
        if (TI?.isStreamCollection) return this.unmarkVisible(WI), this.iterable && !sI && CW(this.items, this.items.indexOf(II)),
          function(II, RI, sI, WI, TI) {
            const eI = II._stream;
            if (void 0 === eI) return !1;
            const gI = eI.pendingByView.get(RI);
            if (gI?.has(WI)) return gI.delete(WI), !1;
            const MI = eI.sentByView.get(RI);
            if (MI?.has(WI)) {
              MI.delete(WI);
              let II = TI.get(sI);
              return void 0 === II && (II = new Map, TI.set(sI, II)), II.set(WI, QI.DELETE), !0
            }
          }(WI.parent, this.id, WI.parent[gI], WI.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(WI), this;
        if (WI.isStreamCollection) {
          this.unmarkVisible(WI), this.iterable && !sI && CW(this.items, this.items.indexOf(II));
          const RI = WI.ref,
            TI = RI._stream;
          if (void 0 !== TI) {
            TI.pendingByView.get(this.id)?.clear();
            const II = TI.sentByView.get(this.id);
            if (void 0 !== II && II.size > 0) {
              const sI = RI[gI];
              let WI = this.changes.get(sI);
              void 0 === WI && (WI = new Map, this.changes.set(sI, WI));
              for (const RI of II) WI.set(RI, QI.DELETE);
              II.clear()
            }
          }
          return this
        }
        this.unmarkVisible(WI), this.iterable && !sI && CW(this.items, this.items.indexOf(II));
        const eI = WI.ref,
          MI = eI.constructor[Symbol.metadata],
          OI = eI[gI];
        this._touchAncestorsOf(WI);
        let lI = this.changes.get(OI);
        if (void 0 === lI && (lI = new Map, this.changes.set(OI, lI)), RI === XW) {
          const II = WI.parent;
          if (II && !NR.isValidInstance(II) && WI.isFiltered) {
            const RI = TI.isArray ? WI : WI.parentIndex,
              sI = II[gI];
            let eI = this.changes.get(sI);
            void 0 === eI ? (eI = new Map, this.changes.set(sI, eI)) : eI.get(RI) === QI.ADD && this._dropPendingEntries(WI), eI.set(RI, QI.DELETE), this._recursiveDeleteVisibleChangeTree(WI)
          } else MI?.[dI]?.forEach((II => this._removeViewField(WI, lI, II)))
        } else {
          const II = MI?.[jI];
          if (void 0 !== II)
            for (let sI = RI; sI > 0; sI &= sI - 1) II[sI & -sI]?.forEach((II => this._removeViewField(WI, lI, II)))
        }
        return void 0 === RI ? this.removeAllTagsOnTree(WI) : this.removeTag(WI, RI), this
      }
      has(II) {
        return this.isVisible(II[qI])
      }
      hasTag(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XW;
        return this.hasTagOnTree(II[qI], RI)
      }
      subscribe(II, RI) {
        const sI = II?.[qI];
        if (!sI) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${mW(II)}`), this;
        if (void 0 === this._root && void 0 !== sI.root && this._bindRoot(sI.root), void 0 !== RI)
          if (sI.isStreamCollection) {
            const sI = KR(II);
            null === RI ? sI.priorityByView?.delete(this.id) : (sI.priorityByView ??= new Map).set(this.id, RI)
          } else {
            const RI = II?.constructor?.name ?? "collection",
              WI = sI.parent;
            if (void 0 === WI) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${RI} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const II = WI?.constructor?.[Symbol.metadata]?.[sI.parentIndex]?.name,
                QI = II ? `${WI.constructor.name}#${II}` : RI;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${QI} is a ${RI}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(sI)) return this;
        const WI = void 0 !== sI.parent && !this.isVisible(sI);
        if (WI ? (this.addParentOf(sI, XW), this._add(II, XW, !1, !1)) : this.markVisible(sI), this._setSubscribed(sI), sI.isStreamCollection) {
          const RI = II;
          sI.forEachChild(((II, sI) => {
            ZR(RI, this.id, sI)
          }))
        } else WI || sI.forEachChild((II => {
          this.markVisible(II)
        }));
        return this
      }
      unsubscribe(II) {
        const RI = II?.[qI];
        if (!RI) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${mW(II)}`), this;
        if (!this.isSubscribed(RI)) return this;
        this._clearSubscribed(RI);
        const sI = RI.ref[gI];
        if (RI.isStreamCollection) {
          const RI = II._stream;
          if (void 0 !== RI) {
            RI.pendingByView.get(this.id)?.clear();
            const II = RI.sentByView.get(this.id);
            if (void 0 !== II && II.size > 0) {
              let RI = this.changes.get(sI);
              void 0 === RI && (RI = new Map, this.changes.set(sI, RI));
              for (const sI of II) RI.set(sI, QI.DELETE);
              II.clear()
            }
          }
        } else {
          const II = RI.isArray;
          let WI = this.changes.get(sI);
          RI.forEachChild(((RI, TI) => {
            void 0 === WI && (WI = new Map, this.changes.set(sI, WI)), WI.set(II ? RI : TI, QI.DELETE), this.unmarkVisible(RI)
          }))
        }
        return this.unmarkVisible(RI), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let II = 0, RI = this.items.length; II < RI; II++) this.remove(this.items[II], XW, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(II) {
        let RI = this.isVisible(II);
        if (!RI && II.isVisibilitySharedWithParent)
          if (this.isVisible(II.parent[qI])) this.markVisible(II), RI = !0;
          else
            for (let sI = II.extraParents; void 0 !== sI; sI = sI.next) {
              const WI = sI.ref[qI];
              if (WI.isFiltered && this.isVisible(WI)) {
                this.markVisible(II), RI = !0;
                break
              }
            }
        return RI
      }
      _recursiveDeleteVisibleChangeTree(II) {
        II.forEachChild((II => {
          this.unmarkVisible(II), this._recursiveDeleteVisibleChangeTree(II)
        }))
      }
      _dropPendingEntries(II) {
        this.changes.delete(II.ref[gI]), II.forEachChild((II => this._dropPendingEntries(II)))
      }
      _removeViewField(II, RI, sI) {
        const WI = RI.get(sI) === QI.ADD;
        RI.set(sI, QI.DELETE);
        const TI = II.ref[II.encDescriptor.names[sI]],
          eI = TI?.[qI];
        eI && (this.unmarkVisible(eI), this._recursiveDeleteVisibleChangeTree(eI), WI && this._dropPendingEntries(eI))
      }
    }

    function DW(II) {
      II.structSwitchEmitted || (II.shouldEmitSwitch && (II.buffer[II.it.offset++] = 255, RR.number(II.buffer, II.ref[gI], II.it)), II.structSwitchEmitted = !0)
    }

    function BW(II, RI) {
      YW(II, RI, QI.ADD)
    }

    function tW(II, RI) {
      if (RI._fullSyncGen === II.gen) return;
      RI._fullSyncGen = II.gen;
      if (!II.hasView || II.view.isChangeTreeVisible(RI)) {
        const sI = RI.encDescriptor;
        II.changeTree = RI, II.ref = RI.ref, II.encoder = sI.encoder, II.filter = sI.filter, II.metadata = sI.metadata, II.treeIsFiltered = RI.isFiltered, II.isSchema = sI.isSchema, II.filterBitmask = sI.filterBitmask, II.tags = sI.tags, II.structSwitchEmitted = !1, II.shouldEmitSwitch = II.hasView || II.it.offset > II.initialOffset || RI !== II.rootChangeTree, RI.isArray && RI.collDirty.size > 0 && (RI.flags |= 512), Qs(RI, II, BW)
      }
      Es(RI, II, fW)
    }

    function fW(II, RI, sI) {
      tW(II, RI)
    }

    function YW(II, RI, sI) {
      if (RI < 0) {
        if (II.treeIsFiltered !== II.emitFiltered) return;
        return DW(II), void(II.buffer[II.it.offset++] = 255 & Math.abs(RI))
      }
      if ((II.isSchema ? II.treeIsFiltered || (RI < 32 ? 0 !== (II.filterBitmask & 1 << RI) : void 0 !== II.tags[RI]) : II.treeIsFiltered) !== II.emitFiltered) return;
      const WI = II.isEncodeAll ? QI.ADD : sI;
      void 0 !== WI && (void 0 === II.filter || II.filter(II.ref, RI, II.view)) && (DW(II), II.encoder(II.self, II.buffer, II.changeTree, RI, WI, II.it, II.isEncodeAll, II.hasView, II.metadata))
    }

    function UW(II, RI) {
      const sI = new Uint8Array(II.length + RI.length);
      return sI.set(II, 0), sI.set(RI, II.length), sI
    }
    class GW {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(GW.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(II, RI) {
        this.context = BR.cache(II.constructor), this.root = RI ?? new LW(this.context), this.setState(II)
      }
      setState(II) {
        this.state = II, this.state[qI].setRoot(this.root)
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
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.offset;
        return this._encodeChannel(II, RI, sI, WI, !1)
      }
      encodeUnreliable() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : II.offset;
        return this._encodeChannel(II, RI, sI, WI, !0)
      }
      _encodeChannel(II, RI, sI, WI, QI) {
        this.root.pendingFilterRefresh.length > 0 && es(this.root);
        const TI = void 0 !== RI,
          eI = this.state[qI],
          gI = this._encodeCtx;
        gI.self = this, gI.buffer = sI, gI.it = II, gI.view = RI, gI.isEncodeAll = !1, gI.hasView = TI, gI.emitFiltered = TI;
        let MI = QI ? this.root.unreliableChanges : this.root.changes;
        for (; MI = MI.next;) {
          const sI = MI.changeTree;
          if (TI && !RI.isChangeTreeVisible(sI)) continue;
          const OI = QI ? sI.unreliableRecorder : sI;
          if (!OI || !OI.has()) continue;
          const lI = sI.encDescriptor;
          gI.changeTree = sI, gI.ref = sI.ref, gI.encoder = lI.encoder, gI.filter = lI.filter, gI.metadata = lI.metadata, gI.treeIsFiltered = sI.isFiltered, gI.isSchema = lI.isSchema, gI.filterBitmask = lI.filterBitmask, gI.tags = lI.tags, gI.structSwitchEmitted = !1, gI.isRootTree = sI === eI, gI.shouldEmitSwitch = TI || II.offset > WI || !gI.isRootTree, OI.forEachWithCtx(gI, YW)
        }
        return QI || TI || !this._isStreamBroadcastMode || this._emitStreamBroadcast(sI, II), II.offset > sI.byteLength ? (sI = this._resizeBuffer(sI, II.offset), II.offset = WI, this._encodeChannel(II, RI, sI, WI, QI)) : sI.subarray(0, II.offset)
      }
      encodeFullSync(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : II.offset;
        this.root.pendingFilterRefresh.length > 0 && es(this.root);
        const TI = void 0 !== WI,
          eI = this.state[qI],
          gI = this._encodeCtx;
        return gI.self = this, gI.buffer = RI, gI.it = II, gI.view = WI, gI.isEncodeAll = !0, gI.hasView = TI, gI.emitFiltered = sI, gI.gen = ++this._fullSyncGen, gI.initialOffset = QI, gI.rootChangeTree = eI, tW(gI, eI), II.offset > RI.byteLength ? (RI = this._resizeBuffer(RI, II.offset), II.offset = QI, this.encodeFullSync(II, RI, sI, WI, QI)) : RI.subarray(0, II.offset)
      }
      _resizeBuffer(II, RI) {
        const sI = Math.ceil(RI / GW.BUFFER_SIZE) * GW.BUFFER_SIZE,
          WI = new Uint8Array(sI);
        return WI.set(II), II === this.sharedBuffer && (this.sharedBuffer = WI), WI
      }
      encodeAll() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(II, RI, !1)
      }
      encodeAllView(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const QI = sI.offset;
        return WI = this.encodeFullSync(sI, WI, !0, II, QI), UW(WI.subarray(0, RI), WI.subarray(QI, sI.offset))
      }
      ensureCapacity(II, RI) {
        if (RI + GW.BUFFER_SIZE <= II.byteLength) return II;
        const sI = Math.ceil((RI + GW.BUFFER_SIZE) / GW.BUFFER_SIZE) * GW.BUFFER_SIZE,
          WI = new Uint8Array(sI);
        return WI.set(II.subarray(0, RI)), II === this.sharedBuffer && (this.sharedBuffer = WI), WI
      }
      encodeView(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          TI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const eI = sI.offset;
        this._emitStreamPriority(II);
        for (const MI of II.changes.keys()) {
          const RI = II.changes.get(MI),
            TI = this.root.changeTrees[MI];
          if (void 0 === TI) {
            II.changes.delete(MI);
            continue
          }
          if (0 === RI.size) continue;
          const eI = TI.encDescriptor,
            OI = eI.encoder,
            lI = eI.metadata,
            AI = TI.ref,
            zI = TI.refTarget;
          WI = this.ensureCapacity(WI, sI.offset), WI[sI.offset++] = 255, RR.number(WI, AI[gI], sI);
          for (const [MI, JI] of RI) {
            let RI;
            if (-1 === MI) {
              const II = zI.tmpItems,
                RI = zI.deletedIndexes;
              for (let eI = 0; eI < II.length; eI++) void 0 !== II[eI] && !0 !== RI[eI] && OI(this, WI, TI, eI, QI.ADD, sI, !1, !0, lI);
              continue
            }
            if ("number" === typeof MI) RI = MI;
            else {
              const sI = MI.indexInParent(AI);
              if (void 0 === sI) continue;
              if (RI = sI, JI === QI.ADD && TI.getChange(RI) === QI.DELETE) {
                II.changes.delete(MI.ref[gI]);
                continue
              }
            }
            OI(this, WI, TI, RI, void 0 !== zI[cI](RI) && JI || QI.DELETE, sI, !1, !0, lI)
          }
        }
        return II.changes.clear(), WI = this.encode(sI, II, WI), TI ? UW(WI.subarray(0, RI), WI.subarray(eI, sI.offset)) : WI.subarray(eI, sI.offset)
      }
      encodeUnreliableView(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const QI = sI.offset;
        return WI = this.encodeUnreliable(sI, II, WI, QI), UW(WI.subarray(0, RI), WI.subarray(QI, sI.offset))
      }
      _emitStreamBroadcast(II, RI) {
        const sI = this.root.streamTrees;
        for (const WI of sI) {
          const sI = WI,
            TI = sI[qI],
            eI = sI[gI];
          if (void 0 === eI) continue;
          const MI = sI._stream,
            OI = MI.broadcastDeletes,
            lI = MI.broadcastPending,
            AI = MI.sentBroadcast,
            zI = OI.size > 0,
            JI = lI.size > 0,
            XI = TI.encDescriptor,
            wI = XI.encoder,
            EI = XI.metadata;
          if (zI || JI) {
            if (II[RI.offset++] = 255, RR.number(II, eI, RI), zI) {
              for (const sI of OI) wI(this, II, TI, sI, QI.DELETE, RI, !1, !1, EI);
              OI.clear()
            }
            const WI = MI.maxPerTick,
              JI = [];
            let XI = 0;
            const kI = [];
            for (const eI of lI) {
              if (XI >= WI) break;
              const gI = sI[cI](eI);
              void 0 !== gI ? (wI(this, II, TI, eI, QI.ADD, RI, !1, !1, EI), AI.add(eI), JI.push(gI), kI.push(eI), XI++) : kI.push(eI)
            }
            for (const II of kI) lI.delete(II);
            for (const sI of JI) {
              const WI = sI[qI];
              if (void 0 === WI) continue;
              const TI = sI[gI];
              if (void 0 === TI) continue;
              II[RI.offset++] = 255, RR.number(II, TI, RI);
              const eI = WI.encDescriptor,
                MI = eI.encoder,
                OI = eI.metadata;
              WI.forEachLive((sI => {
                NR.hasUnreliableAtIndex(OI, sI) || MI(this, II, WI, sI, QI.ADD, RI, !1, !1, OI)
              }))
            }
          }
          for (const WI of AI) {
            const QI = sI[cI](WI);
            if (void 0 === QI) continue;
            const TI = QI[qI];
            if (void 0 === TI || !TI.has()) continue;
            const eI = QI[gI];
            if (void 0 === eI) continue;
            II[RI.offset++] = 255, RR.number(II, eI, RI);
            const MI = TI.encDescriptor,
              OI = MI.encoder,
              lI = MI.metadata;
            TI.forEach(((sI, WI) => {
              sI < 0 || NR.hasUnreliableAtIndex(lI, sI) || OI(this, II, TI, sI, WI, RI, !1, !1, lI)
            }))
          }
        }
      }
      _emitStreamPriority(II) {
        const RI = this.root.streamTrees;
        if (0 === RI.size) return;
        const sI = II.id;
        for (const WI of RI) {
          const RI = WI,
            TI = RI._stream,
            eI = TI.pendingByView.get(sI);
          if (void 0 === eI || 0 === eI.size) continue;
          const MI = TI.priorityByView?.get(sI),
            OI = void 0 !== MI,
            lI = TI.priority,
            AI = TI.maxPerTick,
            zI = [],
            JI = [];
          if (OI || void 0 !== lI) {
            const sI = [],
              WI = [];
            let QI = 0;
            for (const TI of eI) {
              const eI = RI[cI](TI);
              if (void 0 === eI) {
                JI.push(TI);
                continue
              }
              const gI = OI ? MI(eI) : lI(II, eI);
              if (QI < AI) {
                let II = QI++;
                for (; II > 0 && WI[II - 1] < gI;) WI[II] = WI[II - 1], sI[II] = sI[II - 1], II--;
                WI[II] = gI, sI[II] = TI
              } else if (gI > WI[AI - 1]) {
                let II = AI - 1;
                for (; II > 0 && WI[II - 1] < gI;) WI[II] = WI[II - 1], sI[II] = sI[II - 1], II--;
                WI[II] = gI, sI[II] = TI
              }
            }
            for (let II = 0; II < QI; II++) zI.push(sI[II])
          } else
            for (const II of eI) {
              if (zI.length >= AI) break;
              zI.push(II)
            }
          for (const II of JI) eI.delete(II);
          const XI = zI.length;
          let wI = TI.sentByView.get(sI);
          void 0 === wI && (wI = new Set, TI.sentByView.set(sI, wI));
          for (let sI = 0; sI < XI; sI++) {
            const WI = zI[sI],
              TI = RI[cI](WI);
            if (void 0 === TI) {
              eI.delete(WI);
              continue
            }
            II._addImmediate(TI);
            const MI = TI[qI];
            if (void 0 !== MI) {
              const RI = TI[gI];
              let sI = II.changes.get(RI);
              void 0 === sI && (sI = new Map, II.changes.set(RI, sI));
              const WI = MI.metadata;
              MI.forEachLive((II => {
                NR.hasUnreliableAtIndex(WI, II) || sI.set(II, QI.ADD)
              }))
            }
            eI.delete(WI), wI.add(WI)
          }
        }
      }
      discardChanges() {
        const II = this.root.changes;
        let RI = II.next;
        const sI = this.root;
        for (; RI;) {
          const II = RI.next;
          RI.changeTree.endEncode(), sI.releaseNode(RI), RI = II
        }
        II.next = void 0, II.tail = void 0
      }
      discardUnreliableChanges() {
        const II = this.root.unreliableChanges;
        let RI = II.next;
        const sI = this.root;
        for (; RI;) {
          const II = RI.next;
          RI.changeTree.endEncodeUnreliable(), sI.releaseNode(RI), RI = II
        }
        II.next = void 0, II.tail = void 0
      }
      tryEncodeTypeId(II, RI, sI, WI) {
        const QI = this.context.getTypeId(RI),
          TI = this.context.getTypeId(sI);
        void 0 !== TI ? QI !== TI && (II[WI.offset++] = 213, RR.number(II, TI, WI)) : console.warn(`@colyseus/schema WARNING: Class "${sI.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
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
        const RI = 0 === II.activeViews.size;
        for (const sI of II.streamTrees)
          if (RI ? nR(sI) : jR(sI, II)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class uW extends Error {
      constructor(II) {
        super(II), this.name = "DecodingWarning"
      }
    }
    const NW = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class aW {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(II, RI) {
        let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(II, RI), void 0 === RI[gI] ? (NW.value = II, Object.defineProperty(RI, gI, NW)) : RI[gI] !== II && (RI[gI] = II), sI && (this.refCount[II] = (this.refCount[II] || 0) + 1), this.deletedRefs.has(II) && this.deletedRefs.delete(II)
      }
      removeRef(II) {
        const RI = this.refCount[II];
        if (void 0 !== RI)
          if (0 !== RI)(this.refCount[II] = RI - 1) <= 0 && this.deletedRefs.add(II);
          else try {
            const RI = this.refs.get(II);
            throw new uW(`trying to remove refId '${II}' with 0 refCount (${RI.constructor.name}: ${JSON.stringify(RI)})`)
          } catch (gQ) {
            console.warn(gQ)
          } else try {
            throw new uW("trying to remove refId that doesn't exist: " + II)
          } catch (gQ) {
            console.warn(gQ)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((II => {
          if (this.refCount[II] > 0) return;
          const RI = this.refs.get(II),
            sI = RI.constructor[Symbol.metadata];
          if (null != sI)
            for (const WI in sI) {
              const II = RI[sI[WI].name];
              if ("object" === typeof II && II) {
                const RI = II[gI];
                void 0 === RI || this.deletedRefs.has(RI) || this.removeRef(RI)
              }
            } else "function" === typeof RI[XI] && Array.from(RI.values()).forEach((II => {
              const RI = II[gI];
              void 0 === RI || this.deletedRefs.has(RI) || this.removeRef(RI)
            }));
          this.refs.delete(II), delete this.refCount[II], delete this.callbacks[II]
        })), this.deletedRefs.clear()
      }
      addCallback(II, RI, sI) {
        if (void 0 === II) {
          const II = "number" === typeof RI ? QI[RI] : RI;
          throw new Error(`Can't addCallback on '${II}' (refId is undefined)`)
        }
        return this.callbacks[II] || (this.callbacks[II] = {}), this.callbacks[II][RI] || (this.callbacks[II][RI] = []), this.callbacks[II][RI].push(sI), () => this.removeCallback(II, RI, sI)
      }
      removeCallback(II, RI, sI) {
        const WI = this.callbacks?.[II]?.[RI]?.indexOf(sI);
        void 0 !== WI && -1 !== WI && CW(this.callbacks[II][RI], WI)
      }
    }
    class oW {
      context;
      state;
      root;
      currentRefId = 0;
      JY;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(II, RI) {
        this.setState(II), this.context = RI || new BR(II.constructor)
      }
      setState(II) {
        this.state = II, this.root = new aW, this.root.addRef(0, II)
      }
      decode(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const QI = void 0 !== this.JY ? [] : null,
          TI = this.root,
          eI = II.byteLength;
        let gI = sI.constructor[lI];
        for (this.currentRefId = 0; RI.offset < eI;) {
          if (II[RI.offset] == WI) {
            RI.offset++, sI[bI]?.();
            const WI = kR.number(II, RI),
              QI = TI.refs.get(WI);
            QI ? (sI = QI, gI = sI.constructor[lI], this.currentRefId = WI) : (console.error(`"refId" not found: ${WI}`, {
              previousRef: sI,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(II, RI, eI));
            continue
          } - 1 !== gI(this, II, RI, sI, QI) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(II, RI, eI))
        }
        return sI[bI]?.(), null !== this.resyncVisited && function(II, RI) {
          II.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : fs(II, II.state, new Set, RI)
        }(this, QI), null !== QI && this.JY?.(QI), TI.garbageCollectDeletedRefs(), QI
      }
      decodeResync(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(II, RI)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(II, RI, sI) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const QI = {
          offset: RI.offset
        };
        for (; RI.offset < sI && (II[RI.offset] !== WI || (QI.offset = RI.offset + 1, !this.root.refs.has(kR.number(II, QI))));) RI.offset++
      }
      getInstanceType(II, RI, sI) {
        let WI;
        if (213 === II[RI.offset]) {
          RI.offset++;
          const sI = kR.number(II, RI);
          WI = this.context.get(sI)
        }
        return WI || sI
      }
      createInstanceOfType(II) {
        return II.initializeForDecoder()
      }
      removeChildRefs(II, RI) {
        const sI = "string" !== typeof II[XI],
          WI = II[gI];
        II.forEach(((TI, eI) => {
          RI?.push({
            ref: II,
            refId: WI,
            op: QI.DELETE,
            field: eI,
            value: void 0,
            previousValue: TI
          }), sI && this.root.removeRef(TI[gI])
        }))
      }
    }
    const PW = dW({
        min: qW.float64(),
        max: qW.float64(),
        bits: qW.uint8(),
        mode: qW.uint8()
      }, "QuantizedDescriptor"),
      yW = dW({
        name: qW.string(),
        type: qW.string(),
        referencedType: qW.number(),
        childPrimitive: qW.string(),
        quantized: qW.ref(PW).optional()
      }, "ReflectionField"),
      hW = dW({
        id: qW.number(),
        extendsId: qW.number(),
        fields: qW.array(yW)
      }, "ReflectionType"),
      IQ = dW({
        types: qW.array(hW),
        rootType: qW.number()
      }, "Reflection");

    function RQ(II) {
      const RI = II.root,
        sI = RI.callbacks,
        WI = new WeakMap;
      let TI;

      function eI(II, sI) {
        let OI = sI.instance?.constructor[Symbol.metadata] || II,
          lI = sI.instance && "function" === typeof sI.instance.forEach || II && !nW.is(II);
        if (OI && !lI) {
          const II = function(II, QI, eI, MI) {
            return MI && void 0 !== sI.instance[QI] && !WI.has(TI) && eI(sI.instance[QI], void 0), RI.addCallback(II[gI], QI, eI)
          };
          return new Proxy({
            listen: function(RI, QI) {
              let eI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (sI.instance) return II(sI.instance, RI, QI, eI);
              {
                let gI = () => {};
                return sI.onInstanceAvailable(((sI, MI) => {
                  gI = II(sI, RI, QI, eI && MI && !WI.has(TI))
                })), () => gI()
              }
            },
            onChange: function(II) {
              return RI.addCallback(sI.instance[gI], QI.REPLACE, II)
            },
            bindTo: function(II, WI) {
              return WI || (WI = Object.keys(OI).map((II => OI[II].name))), RI.addCallback(sI.instance[gI], QI.REPLACE, (() => {
                WI.forEach((RI => II[RI] = sI.instance[RI]))
              }))
            }
          }, {
            get(II, RI) {
              const WI = OI[OI[RI]];
              if (WI) {
                const II = sI.instance?.[RI],
                  QI = WI => {
                    const QI = MI(sI.instance).listen(RI, ((II, RI) => {
                      WI(II, !1), QI?.()
                    }), !1);
                    void 0 !== II?.[gI] && WI(II, !0)
                  };
                return eI(WI.type, {
                  instance: void 0 !== II?.[gI] && II,
                  parentInstance: sI.instance,
                  onInstanceAvailable: QI
                })
              }
              return II[RI]
            },
            has: (II, RI) => void 0 !== OI[RI],
            set(II, RI, sI) {
              throw new Error("not allowed")
            },
            deleteProperty(II, RI) {
              throw new Error("not allowed")
            }
          })
        } {
          const II = function(II, sI, eI) {
              return eI && II.forEach(((II, RI) => sI(II, RI))), RI.addCallback(II[gI], QI.ADD, ((II, RI) => {
                WI.set(sI, !0), TI = sI, sI(II, RI), WI.delete(sI), TI = void 0
              }))
            },
            eI = function(II, sI) {
              return RI.addCallback(II[gI], QI.DELETE, sI)
            },
            MI = function(II, sI) {
              return RI.addCallback(II[gI], QI.REPLACE, sI)
            };
          return new Proxy({
            WK: function(RI) {
              let QI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (sI.instance) return II(sI.instance, RI, QI && !WI.has(TI));
              if (sI.onInstanceAvailable) {
                let eI = () => {};
                return sI.onInstanceAvailable(((sI, gI) => {
                  eI = II(sI, RI, QI && gI && !WI.has(TI))
                })), () => eI()
              }
            },
            lB: function(II) {
              if (sI.instance) return eI(sI.instance, II);
              if (sI.onInstanceAvailable) {
                let RI = () => {};
                return sI.onInstanceAvailable((sI => {
                  RI = eI(sI, II)
                })), () => RI()
              }
            },
            onChange: function(II) {
              if (sI.instance) return MI(sI.instance, II);
              if (sI.onInstanceAvailable) {
                let RI = () => {};
                return sI.onInstanceAvailable((sI => {
                  RI = MI(sI, II)
                })), () => RI()
              }
            }
          }, {
            get(II, RI) {
              if (!II[RI]) throw new Error(`Can't access '${RI}' through callback proxy. access the instance directly.`);
              return II[RI]
            },
            has: (II, RI) => void 0 !== II[RI],
            set(II, RI, sI) {
              throw new Error("not allowed")
            },
            deleteProperty(II, RI) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function MI(II) {
        return eI(void 0, {
          instance: II
        })
      }
      return II.JY = function(II) {
        const RI = new Set;
        for (let WI = 0, TI = II.length; WI < TI; WI++) {
          const TI = II[WI],
            eI = TI.refId,
            MI = TI.ref,
            OI = sI[eI];
          if (OI) {
            if ((TI.op & QI.DELETE) === QI.DELETE && nW.isSchema(TI.previousValue)) {
              const II = sI[TI.previousValue[gI]]?.[QI.DELETE];
              for (let RI = II?.length - 1; RI >= 0; RI--) II[RI]()
            }
            if (nW.isSchema(MI)) {
              if (!RI.has(eI)) {
                const II = OI?.[QI.REPLACE];
                for (let RI = II?.length - 1; RI >= 0; RI--) II[RI]()
              }
              if (OI.hasOwnProperty(TI.field)) {
                const II = OI[TI.field];
                for (let RI = II?.length - 1; RI >= 0; RI--) II[RI](TI.value, TI.previousValue)
              }
            } else {
              if ((TI.op & QI.DELETE) === QI.DELETE) {
                if (void 0 !== TI.previousValue) {
                  const II = OI[QI.DELETE];
                  for (let RI = II?.length - 1; RI >= 0; RI--) II[RI](TI.previousValue, TI.dynamicIndex ?? TI.field)
                }
                if ((TI.op & QI.ADD) === QI.ADD) {
                  const II = OI[QI.ADD];
                  for (let RI = II?.length - 1; RI >= 0; RI--) II[RI](TI.value, TI.dynamicIndex ?? TI.field)
                }
              } else if ((TI.op & QI.ADD) === QI.ADD && TI.previousValue !== TI.value) {
                const II = OI[QI.ADD];
                for (let RI = II?.length - 1; RI >= 0; RI--) II[RI](TI.value, TI.dynamicIndex ?? TI.field)
              }
              if (TI.value !== TI.previousValue && (void 0 !== TI.value || void 0 !== TI.previousValue)) {
                const II = OI[QI.REPLACE];
                for (let RI = II?.length - 1; RI >= 0; RI--) II[RI](TI.value, TI.dynamicIndex ?? TI.field)
              }
            }
            RI.add(eI)
          }
        }
      }, MI
    }

    function sQ(II, RI) {
      II.JY = RI
    }
    IQ.encode = function(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const sI = II.context,
        WI = new IQ,
        QI = new GW(WI),
        TI = sI.schemas.get(II.state.constructor);
      TI > 0 && (WI.rootType = TI);
      const eI = new Set,
        gI = {},
        MI = II => {
          if (void 0 === II.extendsId || eI.has(II.extendsId)) {
            eI.add(II.id), WI.types.push(II);
            const RI = gI[II.id];
            void 0 !== RI && (delete gI[II.id], RI.forEach((II => MI(II))))
          } else void 0 === gI[II.extendsId] && (gI[II.extendsId] = []), gI[II.extendsId].push(II)
        };
      sI.schemas.forEach(((II, RI) => {
        const WI = new hW;
        WI.id = Number(II);
        const QI = Object.getPrototypeOf(RI);
        QI !== nW && (WI.extendsId = sI.schemas.get(QI));
        const TI = RI[Symbol.metadata];
        if (TI !== QI[Symbol.metadata]) {
          const II = TI[KI] ?? -1;
          for (let RI = 0; RI <= II; RI++) {
            const II = TI[RI];
            if (void 0 === II) continue;
            const QI = II.name;
            if (!Object.prototype.hasOwnProperty.call(TI, QI)) continue;
            const eI = new yW;
            let gI;
            if (eI.name = QI, "string" === typeof II.type) gI = II.type;
            else if (iR(II.type)) {
              const RI = II.type.quantized;
              gI = "quantized";
              const sI = new PW;
              sI.min = RI.min, sI.max = RI.max, sI.bits = RI.bits, sI.mode = RI.wrap ? 1 : 0, eI.quantized = sI
            } else {
              let RI;
              nW.is(II.type) ? (gI = "ref", RI = II.type) : (gI = Object.keys(II.type)[0], "string" === typeof II.type[gI] ? eI.childPrimitive = II.type[gI] : RI = II.type[gI]), eI.referencedType = RI ? sI.getTypeId(RI) : -1
            }
            eI.type = gI, WI.fields.push(eI)
          }
        }
        MI(WI)
      }));
      for (const OI in gI) gI[OI].forEach((II => WI.types.push(II)));
      return QI.encodeAll(RI).slice(0, RI.offset)
    }, IQ.decode = function(II, RI) {
      const sI = new IQ;
      new oW(sI).decode(II, RI);
      const WI = new BR;
      sI.types.forEach((II => {
        const RI = WI.get(II.extendsId) ?? nW,
          sI = class extends RI {};
        BR.register(sI), WI.add(sI, II.id)
      }), {});
      sI.types.forEach((II => {
        const RI = WI.get(II.id),
          QI = NR.initialize(RI),
          TI = [];
        let eI = II;
        do {
          TI.push(eI), eI = sI.types.find((II => II.id === eI.extendsId))
        } while (eI);
        let gI = 0;
        TI.reverse().forEach((II => {
          ((II, RI, sI) => {
            RI.fields.forEach(((RI, QI) => {
              const TI = sI + QI;
              if (void 0 !== RI.quantized) {
                const sI = RI.quantized;
                NR.addField(II, TI, RI.name, {
                  quantized: FR({
                    min: sI.min,
                    max: sI.max,
                    bits: sI.bits,
                    mode: 1 === sI.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== RI.referencedType) {
                const sI = RI.type,
                  QI = WI.get(RI.referencedType) ?? RI.childPrimitive;
                "ref" === sI ? NR.addField(II, TI, RI.name, QI) : NR.addField(II, TI, RI.name, {
                  [sI]: QI
                })
              } else NR.addField(II, TI, RI.name, RI.type)
            }))
          })(QI, II, gI), gI += II.fields.length
        }))
      }));
      const QI = new(WI.get(sI.rootType || 0));
      return new oW(QI, WI)
    }, IQ.makeEncodable = function(II) {
      const RI = II[Symbol.metadata];
      if (!RI) return II;
      const sI = RI[KI];
      if (void 0 === sI) return II;
      for (let WI = 0; WI <= sI; WI++) {
        const sI = RI[WI];
        sI && NR.defineField(II, RI, WI, sI.name, sI.type)
      }
      return Object.prototype.hasOwnProperty.call(II, pI) && delete II[pI], II
    };
    class WQ {
      zA;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(II) {
        this.zA = II, this.zA.JY = this.JY.bind(this)
      }
      get callbacks() {
        return this.zA.root.callbacks
      }
      get state() {
        return this.zA.state
      }
      addCallback(II, RI, sI) {
        return this.zA.root.addCallback(II, RI, sI)
      }
      addCallbackOrWaitCollectionAvailable(II, RI, sI, WI) {
        let TI = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          eI = () => {};
        const MI = () => eI(),
          OI = II[RI];
        if (OI && void 0 !== OI[gI]) return TI = TI && !1 === this.isTriggering, sI === QI.ADD && TI && OI.forEach(((II, RI) => {
          WI(II, RI)
        })), this.addCallback(OI[gI], sI, WI);
        {
          let QI;
          return QI = this.addCallback(II[gI], RI, ((II, RI) => {
            null !== II && void 0 !== II && (QI(), eI = this.addCallback(II[gI], sI, WI))
          })), eI = QI, MI
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(II, RI, sI) {
        let WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        WI = WI && !1 === this.isTriggering;
        const QI = II[RI];
        return WI && null !== QI && void 0 !== QI && sI(QI, void 0), this.addCallback(II[gI], RI, sI)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const II = arguments.length <= 0 ? void 0 : arguments[0],
            RI = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(II[gI], QI.REPLACE, RI)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], QI.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], QI.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      WK() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], QI.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], QI.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      lB() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], QI.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], QI.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(II, RI, sI) {
        let WI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const TI = II.constructor[Symbol.metadata];
        sI || (sI = Object.keys(TI).filter((II => !isNaN(Number(II)))).map((II => TI[II].name)));
        const eI = () => {
          for (const WI of sI) {
            const sI = II[WI];
            void 0 !== sI && (RI[WI] = sI)
          }
        };
        return WI && eI(), this.addCallback(II[gI], QI.REPLACE, eI)
      }
      JY(II) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let RI = 0, sI = II.length; RI < sI; RI++) {
          const sI = II[RI],
            WI = sI.refId,
            TI = sI.ref,
            eI = this.callbacks[WI];
          if (eI) {
            if ((sI.op & QI.DELETE) === QI.DELETE && nW.isSchema(sI.previousValue)) {
              const II = sI.previousValue[gI],
                RI = this.callbacks[II]?.[QI.DELETE];
              if (RI)
                for (let sI = RI.length - 1; sI >= 0; sI--) try {
                  RI[sI]()
                } catch (gQ) {
                  console.error(gQ)
                }
            }
            if (nW.isSchema(TI)) {
              if (!this.uniqueRefIds.has(WI)) {
                const II = eI[QI.REPLACE];
                if (II)
                  for (let RI = II.length - 1; RI >= 0; RI--) try {
                    II[RI]()
                  } catch (gQ) {
                    console.error(gQ)
                  }
              }
              const II = eI[sI.field];
              if (II)
                for (let RI = II.length - 1; RI >= 0; RI--) try {
                  II[RI](sI.value, sI.previousValue)
                } catch (gQ) {
                  console.error(gQ)
                }
            } else {
              const II = sI.dynamicIndex ?? sI.field;
              if ((sI.op & QI.DELETE) === QI.DELETE) {
                if (void 0 !== sI.previousValue) {
                  const RI = eI[QI.DELETE];
                  if (RI)
                    for (let WI = RI.length - 1; WI >= 0; WI--) try {
                      RI[WI](sI.previousValue, II)
                    } catch (gQ) {
                      console.error(gQ)
                    }
                }
                if ((sI.op & QI.ADD) === QI.ADD) {
                  const RI = eI[QI.ADD];
                  if (RI)
                    for (let WI = RI.length - 1; WI >= 0; WI--) try {
                      RI[WI](sI.value, II)
                    } catch (gQ) {
                      console.error(gQ)
                    }
                }
              } else if ((sI.op & QI.ADD) === QI.ADD && sI.previousValue !== sI.value) {
                const RI = eI[QI.ADD];
                if (RI)
                  for (let WI = RI.length - 1; WI >= 0; WI--) try {
                    RI[WI](sI.value, II)
                  } catch (gQ) {
                    console.error(gQ)
                  }
              }
              if (sI.value !== sI.previousValue) {
                const RI = eI[QI.REPLACE];
                if (RI)
                  for (let WI = RI.length - 1; WI >= 0; WI--) try {
                    RI[WI](II, sI.value)
                  } catch (gQ) {
                    console.error(gQ)
                  }
              }
            }
            this.uniqueRefIds.add(WI)
          }
        }
        this.isTriggering = !1
      }
    }
    const QQ = {
      get(II) {
        if (II instanceof oW) return new WQ(II);
        if ("zA" in II.lE) return new WQ(II.lE.zA);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(II) {
        if (II instanceof oW) return RQ(II);
        if ("zA" in II.lE) return RQ(II.lE.zA);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (II, RI) => sQ(II, RI)
    };
    class TQ {
      _free = [];
      _factory;
      _maxSize;
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = II, this._maxSize = RI.maxSize ?? 1 / 0;
        const sI = RI.preallocate ?? 0;
        for (let WI = 0; WI < sI; WI++) this._free.push(II())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(II) {
        nW.reset(II), this._free.length < this._maxSize && this._free.push(II)
      }
      get size() {
        return this._free.length
      }
    }

    function eQ(II) {
      return new TQ((() => new II), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    SR("map", {
      constructor: eW
    }), SR("array", {
      constructor: QW
    }), SR("set", {
      constructor: MW
    }), SR("collection", {
      constructor: gW
    })
  },
  11158: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      __addDisposableResource: () => iI,
      __assign: () => TI,
      __asyncDelegator: () => vI,
      __asyncGenerator: () => pI,
      __asyncValues: () => KI,
      __await: () => HI,
      __awaiter: () => JI,
      __classPrivateFieldGet: () => LI,
      __classPrivateFieldIn: () => FI,
      __classPrivateFieldSet: () => CI,
      __createBinding: () => XI,
      __decorate: () => gI,
      __disposeResources: () => VI,
      __esDecorate: () => OI,
      __exportStar: () => wI,
      __extends: () => QI,
      __generator: () => qI,
      __importDefault: () => ZI,
      __importStar: () => nI,
      __makeTemplateObject: () => rI,
      __metadata: () => zI,
      __param: () => MI,
      __propKey: () => AI,
      __read: () => kI,
      __rest: () => eI,
      __rewriteRelativeImportExtension: () => DI,
      __runInitializers: () => lI,
      __setFunctionName: () => cI,
      __spread: () => bI,
      __spreadArray: () => SI,
      __spreadArrays: () => xI,
      __values: () => EI,
      default: () => BI
    });
    var WI = function(II, RI) {
      return WI = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(II, RI) {
        II.__proto__ = RI
      } || function(II, RI) {
        for (var sI in RI) Object.prototype.hasOwnProperty.call(RI, sI) && (II[sI] = RI[sI])
      }, WI(II, RI)
    };

    function QI(II, RI) {
      if ("function" !== typeof RI && null !== RI) throw new TypeError("Class extends value " + String(RI) + " is not a constructor or null");

      function sI() {
        this.constructor = II
      }
      WI(II, RI), II.prototype = null === RI ? Object.create(RI) : (sI.prototype = RI.prototype, new sI)
    }
    var TI = function() {
      return TI = Object.assign || function(II) {
        for (var RI, sI = 1, WI = arguments.length; sI < WI; sI++)
          for (var QI in RI = arguments[sI]) Object.prototype.hasOwnProperty.call(RI, QI) && (II[QI] = RI[QI]);
        return II
      }, TI.apply(this, arguments)
    };

    function eI(II, RI) {
      var sI = {};
      for (var WI in II) Object.prototype.hasOwnProperty.call(II, WI) && RI.indexOf(WI) < 0 && (sI[WI] = II[WI]);
      if (null != II && "function" === typeof Object.getOwnPropertySymbols) {
        var QI = 0;
        for (WI = Object.getOwnPropertySymbols(II); QI < WI.length; QI++) RI.indexOf(WI[QI]) < 0 && Object.prototype.propertyIsEnumerable.call(II, WI[QI]) && (sI[WI[QI]] = II[WI[QI]])
      }
      return sI
    }

    function gI(II, RI, sI, WI) {
      var QI, TI = arguments.length,
        eI = TI < 3 ? RI : null === WI ? WI = Object.getOwnPropertyDescriptor(RI, sI) : WI;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) eI = Reflect.decorate(II, RI, sI, WI);
      else
        for (var gI = II.length - 1; gI >= 0; gI--)(QI = II[gI]) && (eI = (TI < 3 ? QI(eI) : TI > 3 ? QI(RI, sI, eI) : QI(RI, sI)) || eI);
      return TI > 3 && eI && Object.defineProperty(RI, sI, eI), eI
    }

    function MI(II, RI) {
      return function(sI, WI) {
        RI(sI, WI, II)
      }
    }

    function OI(II, RI, sI, WI, QI, TI) {
      function eI(II) {
        if (void 0 !== II && "function" !== typeof II) throw new TypeError("Function expected");
        return II
      }
      for (var gI, MI = WI.kind, OI = "getter" === MI ? "get" : "setter" === MI ? "set" : "value", lI = !RI && II ? WI.static ? II : II.prototype : null, AI = RI || (lI ? Object.getOwnPropertyDescriptor(lI, WI.name) : {}), cI = !1, zI = sI.length - 1; zI >= 0; zI--) {
        var JI = {};
        for (var qI in WI) JI[qI] = "access" === qI ? {} : WI[qI];
        for (var qI in WI.access) JI.access[qI] = WI.access[qI];
        JI.addInitializer = function(II) {
          if (cI) throw new TypeError("Cannot add initializers after decoration has completed");
          TI.push(eI(II || null))
        };
        var XI = (0, sI[zI])("accessor" === MI ? {
          get: AI.get,
          set: AI.set
        } : AI[OI], JI);
        if ("accessor" === MI) {
          if (void 0 === XI) continue;
          if (null === XI || "object" !== typeof XI) throw new TypeError("Object expected");
          (gI = eI(XI.get)) && (AI.get = gI), (gI = eI(XI.set)) && (AI.set = gI), (gI = eI(XI.init)) && QI.unshift(gI)
        } else(gI = eI(XI)) && ("field" === MI ? QI.unshift(gI) : AI[OI] = gI)
      }
      lI && Object.defineProperty(lI, WI.name, AI), cI = !0
    }

    function lI(II, RI, sI) {
      for (var WI = arguments.length > 2, QI = 0; QI < RI.length; QI++) sI = WI ? RI[QI].call(II, sI) : RI[QI].call(II);
      return WI ? sI : void 0
    }

    function AI(II) {
      return "symbol" === typeof II ? II : "".concat(II)
    }

    function cI(II, RI, sI) {
      return "symbol" === typeof RI && (RI = RI.description ? "[".concat(RI.description, "]") : ""), Object.defineProperty(II, "name", {
        configurable: !0,
        value: sI ? "".concat(sI, " ", RI) : RI
      })
    }

    function zI(II, RI) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(II, RI)
    }

    function JI(II, RI, sI, WI) {
      return new(sI || (sI = Promise))((function(QI, TI) {
        function eI(II) {
          try {
            MI(WI.next(II))
          } catch (RI) {
            TI(RI)
          }
        }

        function gI(II) {
          try {
            MI(WI.throw(II))
          } catch (RI) {
            TI(RI)
          }
        }

        function MI(II) {
          var RI;
          II.done ? QI(II.value) : (RI = II.value, RI instanceof sI ? RI : new sI((function(II) {
            II(RI)
          }))).then(eI, gI)
        }
        MI((WI = WI.apply(II, RI || [])).next())
      }))
    }

    function qI(II, RI) {
      var sI, WI, QI, TI = {
          label: 0,
          sent: function() {
            if (1 & QI[0]) throw QI[1];
            return QI[1]
          },
          trys: [],
          ops: []
        },
        eI = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return eI.next = gI(0), eI.throw = gI(1), eI.return = gI(2), "function" === typeof Symbol && (eI[Symbol.iterator] = function() {
        return this
      }), eI;

      function gI(gI) {
        return function(MI) {
          return function(gI) {
            if (sI) throw new TypeError("Generator is already executing.");
            for (; eI && (eI = 0, gI[0] && (TI = 0)), TI;) try {
              if (sI = 1, WI && (QI = 2 & gI[0] ? WI.return : gI[0] ? WI.throw || ((QI = WI.return) && QI.call(WI), 0) : WI.next) && !(QI = QI.call(WI, gI[1])).done) return QI;
              switch (WI = 0, QI && (gI = [2 & gI[0], QI.value]), gI[0]) {
                case 0:
                case 1:
                  QI = gI;
                  break;
                case 4:
                  return TI.label++, {
                    value: gI[1],
                    done: !1
                  };
                case 5:
                  TI.label++, WI = gI[1], gI = [0];
                  continue;
                case 7:
                  gI = TI.ops.pop(), TI.trys.pop();
                  continue;
                default:
                  if (!(QI = (QI = TI.trys).length > 0 && QI[QI.length - 1]) && (6 === gI[0] || 2 === gI[0])) {
                    TI = 0;
                    continue
                  }
                  if (3 === gI[0] && (!QI || gI[1] > QI[0] && gI[1] < QI[3])) {
                    TI.label = gI[1];
                    break
                  }
                  if (6 === gI[0] && TI.label < QI[1]) {
                    TI.label = QI[1], QI = gI;
                    break
                  }
                  if (QI && TI.label < QI[2]) {
                    TI.label = QI[2], TI.ops.push(gI);
                    break
                  }
                  QI[2] && TI.ops.pop(), TI.trys.pop();
                  continue
              }
              gI = RI.call(II, TI)
            } catch (MI) {
              gI = [6, MI], WI = 0
            } finally {
              sI = QI = 0
            }
            if (5 & gI[0]) throw gI[1];
            return {
              value: gI[0] ? gI[1] : void 0,
              done: !0
            }
          }([gI, MI])
        }
      }
    }
    var XI = Object.create ? function(II, RI, sI, WI) {
      void 0 === WI && (WI = sI);
      var QI = Object.getOwnPropertyDescriptor(RI, sI);
      QI && !("get" in QI ? !RI.__esModule : QI.writable || QI.configurable) || (QI = {
        enumerable: !0,
        get: function() {
          return RI[sI]
        }
      }), Object.defineProperty(II, WI, QI)
    } : function(II, RI, sI, WI) {
      void 0 === WI && (WI = sI), II[WI] = RI[sI]
    };

    function wI(II, RI) {
      for (var sI in II) "default" === sI || Object.prototype.hasOwnProperty.call(RI, sI) || XI(RI, II, sI)
    }

    function EI(II) {
      var RI = "function" === typeof Symbol && Symbol.iterator,
        sI = RI && II[RI],
        WI = 0;
      if (sI) return sI.call(II);
      if (II && "number" === typeof II.length) return {
        next: function() {
          return II && WI >= II.length && (II = void 0), {
            value: II && II[WI++],
            done: !II
          }
        }
      };
      throw new TypeError(RI ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function kI(II, RI) {
      var sI = "function" === typeof Symbol && II[Symbol.iterator];
      if (!sI) return II;
      var WI, QI, TI = sI.call(II),
        eI = [];
      try {
        for (;
          (void 0 === RI || RI-- > 0) && !(WI = TI.next()).done;) eI.push(WI.value)
      } catch (gI) {
        QI = {
          error: gI
        }
      } finally {
        try {
          WI && !WI.done && (sI = TI.return) && sI.call(TI)
        } finally {
          if (QI) throw QI.error
        }
      }
      return eI
    }

    function bI() {
      for (var II = [], RI = 0; RI < arguments.length; RI++) II = II.concat(kI(arguments[RI]));
      return II
    }

    function xI() {
      for (var II = 0, RI = 0, sI = arguments.length; RI < sI; RI++) II += arguments[RI].length;
      var WI = Array(II),
        QI = 0;
      for (RI = 0; RI < sI; RI++)
        for (var TI = arguments[RI], eI = 0, gI = TI.length; eI < gI; eI++, QI++) WI[QI] = TI[eI];
      return WI
    }

    function SI(II, RI, sI) {
      if (sI || 2 === arguments.length)
        for (var WI, QI = 0, TI = RI.length; QI < TI; QI++) !WI && QI in RI || (WI || (WI = Array.prototype.slice.call(RI, 0, QI)), WI[QI] = RI[QI]);
      return II.concat(WI || Array.prototype.slice.call(RI))
    }

    function HI(II) {
      return this instanceof HI ? (this.v = II, this) : new HI(II)
    }

    function pI(II, RI, sI) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var WI, QI = sI.apply(II, RI || []),
        TI = [];
      return WI = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), eI("next"), eI("throw"), eI("return", (function(II) {
        return function(RI) {
          return Promise.resolve(RI).then(II, OI)
        }
      })), WI[Symbol.asyncIterator] = function() {
        return this
      }, WI;

      function eI(II, RI) {
        QI[II] && (WI[II] = function(RI) {
          return new Promise((function(sI, WI) {
            TI.push([II, RI, sI, WI]) > 1 || gI(II, RI)
          }))
        }, RI && (WI[II] = RI(WI[II])))
      }

      function gI(II, RI) {
        try {
          (sI = QI[II](RI)).value instanceof HI ? Promise.resolve(sI.value.v).then(MI, OI) : lI(TI[0][2], sI)
        } catch (WI) {
          lI(TI[0][3], WI)
        }
        var sI
      }

      function MI(II) {
        gI("next", II)
      }

      function OI(II) {
        gI("throw", II)
      }

      function lI(II, RI) {
        II(RI), TI.shift(), TI.length && gI(TI[0][0], TI[0][1])
      }
    }

    function vI(II) {
      var RI, sI;
      return RI = {}, WI("next"), WI("throw", (function(II) {
        throw II
      })), WI("return"), RI[Symbol.iterator] = function() {
        return this
      }, RI;

      function WI(WI, QI) {
        RI[WI] = II[WI] ? function(RI) {
          return (sI = !sI) ? {
            value: HI(II[WI](RI)),
            done: !1
          } : QI ? QI(RI) : RI
        } : QI
      }
    }

    function KI(II) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var RI, sI = II[Symbol.asyncIterator];
      return sI ? sI.call(II) : (II = EI(II), RI = {}, WI("next"), WI("throw"), WI("return"), RI[Symbol.asyncIterator] = function() {
        return this
      }, RI);

      function WI(sI) {
        RI[sI] = II[sI] && function(RI) {
          return new Promise((function(WI, QI) {
            (function(II, RI, sI, WI) {
              Promise.resolve(WI).then((function(RI) {
                II({
                  value: RI,
                  done: sI
                })
              }), RI)
            })(WI, QI, (RI = II[sI](RI)).done, RI.value)
          }))
        }
      }
    }

    function rI(II, RI) {
      return Object.defineProperty ? Object.defineProperty(II, "raw", {
        value: RI
      }) : II.raw = RI, II
    }
    var dI = Object.create ? function(II, RI) {
        Object.defineProperty(II, "default", {
          enumerable: !0,
          value: RI
        })
      } : function(II, RI) {
        II.default = RI
      },
      jI = function(II) {
        return jI = Object.getOwnPropertyNames || function(II) {
          var RI = [];
          for (var sI in II) Object.prototype.hasOwnProperty.call(II, sI) && (RI[RI.length] = sI);
          return RI
        }, jI(II)
      };

    function nI(II) {
      if (II && II.__esModule) return II;
      var RI = {};
      if (null != II)
        for (var sI = jI(II), WI = 0; WI < sI.length; WI++) "default" !== sI[WI] && XI(RI, II, sI[WI]);
      return dI(RI, II), RI
    }

    function ZI(II) {
      return II && II.__esModule ? II : {
        default: II
      }
    }

    function LI(II, RI, sI, WI) {
      if ("a" === sI && !WI) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof RI ? II !== RI || !WI : !RI.has(II)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === sI ? WI : "a" === sI ? WI.call(II) : WI ? WI.value : RI.get(II)
    }

    function CI(II, RI, sI, WI, QI) {
      if ("m" === WI) throw new TypeError("Private method is not writable");
      if ("a" === WI && !QI) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof RI ? II !== RI || !QI : !RI.has(II)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === WI ? QI.call(II, sI) : QI ? QI.value = sI : RI.set(II, sI), sI
    }

    function FI(II, RI) {
      if (null === RI || "object" !== typeof RI && "function" !== typeof RI) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof II ? RI === II : II.has(RI)
    }

    function iI(II, RI, sI) {
      if (null !== RI && void 0 !== RI) {
        if ("object" !== typeof RI && "function" !== typeof RI) throw new TypeError("Object expected.");
        var WI, QI;
        if (sI) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          WI = RI[Symbol.asyncDispose]
        }
        if (void 0 === WI) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          WI = RI[Symbol.dispose], sI && (QI = WI)
        }
        if ("function" !== typeof WI) throw new TypeError("Object not disposable.");
        QI && (WI = function() {
          try {
            QI.call(this)
          } catch (II) {
            return Promise.reject(II)
          }
        }), II.stack.push({
          value: RI,
          dispose: WI,
          async: sI
        })
      } else sI && II.stack.push({
        async: !0
      });
      return RI
    }
    var mI = "function" === typeof SuppressedError ? SuppressedError : function(II, RI, sI) {
      var WI = new Error(sI);
      return WI.name = "SuppressedError", WI.error = II, WI.suppressed = RI, WI
    };

    function VI(II) {
      function RI(RI) {
        II.error = II.hasError ? new mI(RI, II.error, "An error was suppressed during disposal.") : RI, II.hasError = !0
      }
      var sI, WI = 0;
      return function QI() {
        for (; sI = II.stack.pop();) try {
          if (!sI.async && 1 === WI) return WI = 0, II.stack.push(sI), Promise.resolve().then(QI);
          if (sI.dispose) {
            var TI = sI.dispose.call(sI.value);
            if (sI.async) return WI |= 2, Promise.resolve(TI).then(QI, (function(II) {
              return RI(II), QI()
            }))
          } else WI |= 1
        } catch (eI) {
          RI(eI)
        }
        if (1 === WI) return II.hasError ? Promise.reject(II.error) : Promise.resolve();
        if (II.hasError) throw II.error
      }()
    }

    function DI(II, RI) {
      return "string" === typeof II && /^\.\.?\//.test(II) ? II.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(II, sI, WI, QI, TI) {
        return sI ? RI ? ".jsx" : ".js" : !WI || QI && TI ? WI + QI + "." + TI.toLowerCase() + "js" : II
      })) : II
    }
    const BI = {
      __extends: QI,
      __assign: TI,
      __rest: eI,
      __decorate: gI,
      __param: MI,
      __esDecorate: OI,
      __runInitializers: lI,
      __propKey: AI,
      __setFunctionName: cI,
      __metadata: zI,
      __awaiter: JI,
      __generator: qI,
      __createBinding: XI,
      __exportStar: wI,
      __values: EI,
      __read: kI,
      __spread: bI,
      __spreadArrays: xI,
      __spreadArray: SI,
      __await: HI,
      __asyncGenerator: pI,
      __asyncDelegator: vI,
      __asyncValues: KI,
      __makeTemplateObject: rI,
      __importStar: nI,
      __importDefault: ZI,
      __classPrivateFieldGet: LI,
      __classPrivateFieldSet: CI,
      __classPrivateFieldIn: FI,
      __addDisposableResource: iI,
      __disposeResources: VI,
      __rewriteRelativeImportExtension: DI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);