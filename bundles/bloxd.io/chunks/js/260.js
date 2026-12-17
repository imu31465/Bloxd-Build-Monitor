export const id = 260;
export const ids = [260];
export const modules = {
  13239: (OO, DO) => {
    DO.discordURLBuilder = function(OO) {
      var DO;
      const MO = (null === (DO = null === window || void 0 === window ? void 0 : window.location) || void 0 === DO ? void 0 : DO.hostname) || "localhost",
        TO = OO.hostname.split("."),
        SO = !OO.hostname.includes("trycloudflare.com") && !OO.hostname.includes("discordsays.com") && TO.length > 2 ? `/${TO[0]}` : "";
      return OO.pathname.startsWith("/.proxy") ? `${OO.protocol}//${MO}${SO}${OO.pathname}${OO.search}` : `${OO.protocol}//${MO}/.proxy/colyseus${SO}${OO.pathname}${OO.search}`
    }
  },
  13229: (OO, DO, MO) => {
    var TO, SO, HO, IO, uO = MO(13127),
      kO = MO(13232),
      aO = MO(13199);
    TO = new WeakMap, SO = new WeakMap, HO = new WeakMap, IO = new WeakMap, DO.Auth = class {
      constructor(OO) {
        this.http = OO, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, TO.set(this, !1), SO.set(this, void 0), HO.set(this, void 0), IO.set(this, aO.createNanoEvents()), kO.getItem(this.settings.key, (OO => this.token = OO))
      }
      set token(OO) {
        this.http.authToken = OO
      }
      get token() {
        return this.http.authToken
      }
      onChange(OO) {
        const DO = uO.__classPrivateFieldGet(this, IO, "f").on("change", OO);
        return uO.__classPrivateFieldGet(this, TO, "f") || uO.__classPrivateFieldSet(this, SO, new Promise(((OO, DO) => {
          this.getUserData().then((OO => {
            this.emitChange(Object.assign(Object.assign({}, OO), {
              token: this.token
            }))
          })).catch((OO => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            OO()
          }))
        })), "f"), uO.__classPrivateFieldSet(this, TO, !0, "f"), DO
      }
      getUserData() {
        return uO.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(OO, DO, MO) {
        return uO.__awaiter(this, void 0, void 0, (function*() {
          const TO = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: OO,
              password: DO,
              options: MO
            }
          })).data;
          return this.emitChange(TO), TO
        }))
      }
      signInWithEmailAndPassword(OO, DO) {
        return uO.__awaiter(this, void 0, void 0, (function*() {
          const MO = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: OO,
              password: DO
            }
          })).data;
          return this.emitChange(MO), MO
        }))
      }
      signInAnonymously(OO) {
        return uO.__awaiter(this, void 0, void 0, (function*() {
          const DO = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: OO
            }
          })).data;
          return this.emitChange(DO), DO
        }))
      }
      sendPasswordResetEmail(OO) {
        return uO.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: OO
            }
          })).data
        }))
      }
      signInWithProvider(OO) {
        return uO.__awaiter(this, arguments, void 0, (function*(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((MO, TO) => {
            const SO = DO.width || 480,
              IO = DO.height || 768,
              kO = this.token ? `?token=${this.token}` : "",
              aO = `Login with ${OO[0].toUpperCase()+OO.substring(1)}`,
              QO = this.http.client.getHttpEndpoint(`${DO.prefix||`${this.settings.path}/provider`}/${OO}${kO}`),
              LO = screen.width / 2 - SO / 2,
              gO = screen.height / 2 - IO / 2;
            uO.__classPrivateFieldSet(this, HO, window.open(QO, aO, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + SO + ", height=" + IO + ", top=" + gO + ", left=" + LO), "f");
            const zO = OO => {
                void 0 === OO.data.user && void 0 === OO.data.token || (clearInterval(EO), uO.__classPrivateFieldGet(this, HO, "f").close(), uO.__classPrivateFieldSet(this, HO, void 0, "f"), window.removeEventListener("message", zO), void 0 !== OO.data.error ? TO(OO.data.error) : (MO(OO.data), this.emitChange(OO.data)))
              },
              EO = setInterval((() => {
                uO.__classPrivateFieldGet(this, HO, "f") && !uO.__classPrivateFieldGet(this, HO, "f").closed || (uO.__classPrivateFieldSet(this, HO, void 0, "f"), TO("WO"), window.removeEventListener("message", zO))
              }), 200);
            window.addEventListener("message", zO)
          }))
        }))
      }
      signOut() {
        return uO.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(OO) {
        void 0 !== OO.token && (this.token = OO.token, null === OO.token ? kO.removeItem(this.settings.key) : kO.setItem(this.settings.key, OO.token)), uO.__classPrivateFieldGet(this, IO, "f").emit("change", OO)
      }
    }
  },
  13124: (OO, DO, MO) => {
    var TO, SO = MO(13127),
      HO = MO(13133),
      IO = MO(13142),
      uO = MO(13212),
      kO = MO(13229),
      aO = MO(13239);
    class QO extends Error {
      constructor(OO, DO) {
        super(OO), this.code = DO, this.name = "MatchMakeError", Object.setPrototypeOf(this, QO.prototype)
      }
    }
    const LO = "undefined" !== typeof window && "undefined" !== typeof(null === (TO = null === window || void 0 === window ? void 0 : window.location) || void 0 === TO ? void 0 : TO.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class gO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO,
          DO = arguments.length > 1 ? arguments[1] : void 0;
        var MO, TO;
        if ("string" === typeof OO) {
          const DO = OO.startsWith("/") ? new URL(OO, LO) : new URL(OO),
            MO = "https:" === DO.protocol || "wss:" === DO.protocol,
            TO = Number(DO.port || (MO ? 443 : 80));
          this.settings = {
            hostname: DO.hostname,
            pathname: DO.pathname,
            port: TO,
            secure: MO,
            searchParams: DO.searchParams.toString() || void 0
          }
        } else void 0 === OO.port && (OO.port = OO.secure ? 443 : 80), void 0 === OO.pathname && (OO.pathname = ""), this.settings = OO;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new uO.HTTP(this, (null === DO || void 0 === DO ? void 0 : DO.headers) || {}), this.auth = new kO.Auth(this.http), this.urlBuilder = null === DO || void 0 === DO ? void 0 : DO.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (TO = null === (MO = null === window || void 0 === window ? void 0 : window.location) || void 0 === MO ? void 0 : MO.hostname) || void 0 === TO ? void 0 : TO.includes("discordsays.com")) && (this.urlBuilder = aO.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(OO) {
        return SO.__awaiter(this, arguments, void 0, (function*(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            MO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", OO, DO, MO)
        }))
      }
      create(OO) {
        return SO.__awaiter(this, arguments, void 0, (function*(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            MO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", OO, DO, MO)
        }))
      }
      join(OO) {
        return SO.__awaiter(this, arguments, void 0, (function*(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            MO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", OO, DO, MO)
        }))
      }
      joinById(OO) {
        return SO.__awaiter(this, arguments, void 0, (function*(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            MO = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", OO, DO, MO)
        }))
      }
      reconnect(OO, DO) {
        return SO.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof OO && "string" === typeof DO) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [MO, TO] = OO.split(":");
          if (!MO || !TO) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", MO, {
            reconnectionToken: TO
          }, DO)
        }))
      }
      consumeSeatReservation(OO, DO, MO) {
        return SO.__awaiter(this, void 0, void 0, (function*() {
          const TO = this.createRoom(OO.room.name, DO);
          TO.roomId = OO.room.roomId, TO.sessionId = OO.sessionId;
          const IO = {
            sessionId: TO.sessionId
          };
          OO.reconnectionToken && (IO.reconnectionToken = OO.reconnectionToken);
          const uO = MO || TO;
          return TO.connect(this.buildEndpoint(OO.room, IO, OO.protocol), OO.devMode && (() => SO.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${TO.roomId}'...`);
            let MO = 0;
            const HO = () => SO.__awaiter(this, void 0, void 0, (function*() {
              MO++;
              try {
                yield this.consumeSeatReservation(OO, DO, uO), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${TO.roomId}'`)
              } catch (SO) {
                MO < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${MO} out of 8)`), setTimeout(HO, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(HO, 2e3)
          }))), uO, OO, this.http.headers), new Promise(((OO, DO) => {
            const MO = (OO, MO) => DO(new HO.ServerError(OO, MO));
            uO.onError.once(MO), uO.onJoin.once((() => {
              uO.onError.remove(MO), setTimeout((() => {
                try {
                  const OO = [21, 176, 202, 33, 246, 199, 2, 237, 243, 108, 242, 126, 233, 106, 139, 65, 196, 186, 227, 101];
                  OO && uO.bC(128, new Uint8Array(OO))
                } catch {}
              }), 3e3), OO(uO)
            }))
          }))
        }))
      }
      createMatchMakeRequest(OO, DO) {
        return SO.__awaiter(this, arguments, void 0, (function*(OO, DO) {
          let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            TO = arguments.length > 3 ? arguments[3] : void 0,
            SO = arguments.length > 4 ? arguments[4] : void 0;
          const HO = (yield this.http.post(`matchmake/${OO}/${DO}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(MO)
          })).data;
          if (HO.error) throw new QO(HO.error, HO.code);
          return "reconnect" === OO && (HO.reconnectionToken = MO.reconnectionToken), yield this.consumeSeatReservation(HO, TO, SO)
        }))
      }
      createRoom(OO, DO) {
        return new IO.vg(OO, DO)
      }
      buildEndpoint(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          TO = this.settings.searchParams || "";
        this.http.authToken && (DO._authToken = this.http.authToken);
        for (const IO in DO) DO.hasOwnProperty(IO) && (TO += (TO ? "&" : "") + `${IO}=${DO[IO]}`);
        "h3" === MO && (MO = "http");
        let SO = this.settings.secure ? `${MO}s://` : `${MO}://`;
        OO.publicAddress ? SO += `${OO.publicAddress}` : SO += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const HO = `${SO}/${OO.processId}/${OO.roomId}?${TO}`;
        return this.urlBuilder ? this.urlBuilder(new URL(HO)) : HO
      }
      getHttpEndpoint() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const DO = OO.startsWith("/") ? OO : `/${OO}`;
        let MO = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${DO}`;
        return this.settings.searchParams && (MO += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(MO)) : MO
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    gO.VERSION = "0.16.22", DO.Client = gO, DO.MatchMakeError = QO
  },
  13150: (OO, DO, MO) => {
    var TO = MO(13155),
      SO = MO(13167);
    DO.Connection = class {
      constructor(OO) {
        if (this.events = {}, "h3" === OO) this.transport = new TO.H3TransportTransport(this.events);
        else this.transport = new SO.WebSocketTransport(this.events)
      }
      connect(OO, DO) {
        this.transport.connect.call(this.transport, OO, DO)
      }
      send(OO) {
        this.transport.send(OO)
      }
      sendUnreliable(OO) {
        this.transport.sendUnreliable(OO)
      }
      close(OO, DO) {
        this.transport.close(OO, DO)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13212: (OO, DO, MO) => {
    var TO = MO(13133);

    function SO(OO) {
      var DO = Object.create(null);
      return OO && Object.keys(OO).forEach((function(MO) {
        if ("default" !== MO) {
          var TO = Object.getOwnPropertyDescriptor(OO, MO);
          Object.defineProperty(DO, MO, TO.get ? TO : {
            enumerable: !0,
            get: function() {
              return OO[MO]
            }
          })
        }
      })), DO.default = OO, Object.freeze(DO)
    }
    var HO = SO(MO(13220));
    DO.HTTP = class {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = OO, this.headers = DO
      }
      get(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", OO, DO)
      }
      post(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", OO, DO)
      }
      del(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", OO, DO)
      }
      put(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", OO, DO)
      }
      request(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return HO[OO](this.client.getHttpEndpoint(DO), this.getOptions(MO)).catch((OO => {
          var DO;
          if (OO.aborted) throw new TO.AbortError("Request aborted");
          const MO = OO.statusCode,
            SO = (null === (DO = OO.data) || void 0 === DO ? void 0 : DO.error) || OO.statusMessage || OO.message;
          if (!MO && !SO) throw OO;
          throw new TO.ServerError(MO, SO)
        }))
      }
      getOptions(OO) {
        return OO.headers = Object.assign({}, this.headers, OO.headers), this.authToken && (OO.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (OO.withCredentials = !0), OO
      }
    }
  },
  13184: (OO, DO) => {
    var MO, TO;
    DO.Protocol = void 0, (MO = DO.Protocol || (DO.Protocol = {}))[MO.HANDSHAKE = 9] = "HANDSHAKE", MO[MO.JOIN_ROOM = 10] = "JOIN_ROOM", MO[MO.ERROR = 11] = "ERROR", MO[MO.LEAVE_ROOM = 12] = "LEAVE_ROOM", MO[MO.ROOM_DATA = 13] = "ROOM_DATA", MO[MO.ROOM_STATE = 14] = "ROOM_STATE", MO[MO.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", MO[MO.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", MO[MO.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", DO.ErrorCode = void 0, (TO = DO.ErrorCode || (DO.ErrorCode = {}))[TO.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", TO[TO.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", TO[TO.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", TO[TO.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", TO[TO.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", TO[TO.AUTH_FAILED = 4215] = "AUTH_FAILED", TO[TO.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13142: (OO, DO, MO) => {
    var TO = MO(13150),
      SO = MO(13184),
      HO = MO(13192),
      IO = MO(13199),
      uO = MO(13203),
      kO = MO(13158),
      aO = MO(13206),
      QO = MO(13133),
      LO = MO(13208);
    class gO {
      constructor(OO, DO) {
        this.onStateChange = uO.createSignal(), this.onError = uO.createSignal(), this.ZC = uO.createSignal(), this.onJoin = uO.createSignal(), this.hasJoined = !1, this.onMessageHandlers = IO.createNanoEvents(), this.roomId = null, this.name = OO, this.packr = new LO.Packr, this.packr.encode(void 0), DO && (this.FX = new(HO.getSerializer("schema")), this.rootSchema = DO, this.FX.state = new DO), this.onError(((OO, DO) => {
          var MO;
          return null === (MO = console.warn) || void 0 === MO ? void 0 : MO.call(console, `colyseus.js - onError => (${OO}) ${DO}`)
        })), this.ZC((() => this.Og()))
      }
      connect(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          SO = arguments.length > 3 ? arguments[3] : void 0,
          HO = arguments.length > 4 ? arguments[4] : void 0;
        const IO = new TO.Connection(SO.protocol);
        if (MO.connection = IO, IO.events.onmessage = gO.prototype.onMessageCallback.bind(MO), IO.events.onclose = function(OO) {
            var TO;
            if (!MO.hasJoined) return null === (TO = console.warn) || void 0 === TO || TO.call(console, `Room connection was closed unexpectedly (${OO.code}): ${OO.reason}`), void MO.onError.invoke(OO.code, OO.reason);
            OO.code === QO.CloseCode.DEVMODE_RESTART && DO ? DO() : (MO.ZC.invoke(OO.code, OO.reason), MO.destroy())
          }, IO.events.onerror = function(OO) {
            var DO;
            null === (DO = console.warn) || void 0 === DO || DO.call(console, `Room, onError (${OO.code}): ${OO.reason}`), MO.onError.invoke(OO.code, OO.reason)
          }, "h3" === SO.protocol) {
          const DO = new URL(OO);
          IO.connect(DO.origin, SO)
        } else IO.connect(OO, HO)
      }
      leave() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((DO => {
          this.ZC((OO => DO(OO))), this.connection ? OO ? (this.packr.buffer[0] = SO.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.ZC.invoke(QO.CloseCode.CONSENTED)
        }))
      }
      GL(OO, DO) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(OO), DO)
      }
      send(OO, DO) {
        const MO = {
          offset: 1
        };
        this.packr.buffer[0] = SO.Protocol.ROOM_DATA, "string" === typeof OO ? kO.encode.string(this.packr.buffer, OO, MO) : kO.encode.number(this.packr.buffer, OO, MO), this.packr.position = 0;
        const TO = void 0 !== DO ? this.packr.pack(DO, 2048 + MO.offset) : this.packr.buffer.subarray(0, MO.offset);
        this.connection.send(TO)
      }
      sendUnreliable(OO, DO) {
        const MO = {
          offset: 1
        };
        this.packr.buffer[0] = SO.Protocol.ROOM_DATA, "string" === typeof OO ? kO.encode.string(this.packr.buffer, OO, MO) : kO.encode.number(this.packr.buffer, OO, MO), this.packr.position = 0;
        const TO = void 0 !== DO ? this.packr.pack(DO, 2048 + MO.offset) : this.packr.buffer.subarray(0, MO.offset);
        this.connection.sendUnreliable(TO)
      }
      bC(OO, DO) {
        const MO = {
          offset: 1
        };
        if (this.packr.buffer[0] = SO.Protocol.ROOM_DATA_BYTES, "string" === typeof OO ? kO.encode.string(this.packr.buffer, OO, MO) : kO.encode.number(this.packr.buffer, OO, MO), DO.byteLength + MO.offset > this.packr.buffer.byteLength) {
          const OO = new Uint8Array(MO.offset + DO.byteLength);
          OO.set(this.packr.buffer), this.packr.useBuffer(OO)
        }
        this.packr.buffer.set(DO, MO.offset), this.connection.send(this.packr.buffer.subarray(0, MO.offset + DO.byteLength))
      }
      get state() {
        return this.FX.getState()
      }
      Og() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.ZC.clear(), this.onMessageHandlers.events = {}, this.FX instanceof aO.DW && (this.FX.XL.root.callbacks = {})
      }
      onMessageCallback(OO) {
        const DO = new Uint8Array(OO.data),
          MO = {
            offset: 1
          },
          TO = DO[0];
        if (TO === SO.Protocol.JOIN_ROOM) {
          const OO = kO.decode.utf8Read(DO, MO, DO[MO.offset++]);
          if (this.serializerId = kO.decode.utf8Read(DO, MO, DO[MO.offset++]), !this.FX) {
            const OO = HO.getSerializer(this.serializerId);
            this.FX = new OO
          }
          DO.byteLength > MO.offset && this.FX.handshake && this.FX.handshake(DO, MO), this.reconnectionToken = `${this.roomId}:${OO}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = SO.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (TO === SO.Protocol.ERROR) {
          const OO = kO.decode.number(DO, MO),
            TO = kO.decode.string(DO, MO);
          this.onError.invoke(OO, TO)
        } else if (TO === SO.Protocol.LEAVE_ROOM) this.leave();
        else if (TO === SO.Protocol.ROOM_STATE) this.FX.setState(DO, MO), this.onStateChange.invoke(this.FX.getState());
        else if (TO === SO.Protocol.ROOM_STATE_PATCH) this.FX.patch(DO, MO), this.onStateChange.invoke(this.FX.getState());
        else if (TO === SO.Protocol.ROOM_DATA) {
          const OO = kO.decode.stringCheck(DO, MO) ? kO.decode.string(DO, MO) : kO.decode.number(DO, MO),
            TO = DO.byteLength > MO.offset ? LO.unpack(DO, {
              start: MO.offset
            }) : void 0;
          this.dispatchMessage(OO, TO)
        } else if (TO === SO.Protocol.ROOM_DATA_BYTES) {
          const OO = kO.decode.stringCheck(DO, MO) ? kO.decode.string(DO, MO) : kO.decode.number(DO, MO);
          this.dispatchMessage(OO, DO.subarray(MO.offset))
        }
      }
      dispatchMessage(OO, DO) {
        var MO;
        const TO = this.getMessageHandlerKey(OO);
        this.onMessageHandlers.events[TO] ? this.onMessageHandlers.emit(TO, DO) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", OO, DO) : null === (MO = console.warn) || void 0 === MO || MO.call(console, `colyseus.js: onMessage() not registered for type '${OO}'.`)
      }
      destroy() {
        this.FX && this.FX.teardown()
      }
      getMessageHandlerKey(OO) {
        switch (typeof OO) {
          case "string":
            return OO;
          case "number":
            return `i${OO}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    DO.vg = gO
  },
  13232: (OO, DO, MO) => {
    var TO = MO(13127);
    let SO;

    function HO() {
      if (!SO) try {
        SO = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (OO) {}
      return SO || "undefined" === typeof globalThis.indexedDB || (SO = new IO), SO || (SO = {
        cache: {},
        setItem: function(OO, DO) {
          this.cache[OO] = DO
        },
        getItem: function(OO) {
          this.cache[OO]
        },
        removeItem: function(OO) {
          delete this.cache[OO]
        }
      }), SO
    }
    class IO {
      constructor() {
        this.dbPromise = new Promise((OO => {
          const DO = indexedDB.open("_colyseus_storage", 1);
          DO.onupgradeneeded = () => DO.result.createObjectStore("store"), DO.onsuccess = () => OO(DO.result)
        }))
      }
      tx(OO, DO) {
        return TO.__awaiter(this, void 0, void 0, (function*() {
          const MO = (yield this.dbPromise).transaction("store", OO).objectStore("store");
          return DO(MO)
        }))
      }
      setItem(OO, DO) {
        return this.tx("readwrite", (MO => MO.put(DO, OO))).then()
      }
      getItem(OO) {
        return TO.__awaiter(this, void 0, void 0, (function*() {
          const DO = yield this.tx("readonly", (DO => DO.get(OO)));
          return new Promise((OO => {
            DO.onsuccess = () => OO(DO.result)
          }))
        }))
      }
      removeItem(OO) {
        return this.tx("readwrite", (DO => DO.delete(OO))).then()
      }
    }
    DO.getItem = function(OO, DO) {
      const MO = HO().getItem(OO);
      "undefined" !== typeof Promise && MO instanceof Promise ? MO.then((OO => DO(OO))) : DO(MO)
    }, DO.removeItem = function(OO) {
      HO().removeItem(OO)
    }, DO.setItem = function(OO, DO) {
      HO().setItem(OO, DO)
    }
  },
  13199: (OO, DO) => {
    DO.createNanoEvents = () => ({
      emit(OO) {
        let DO = this.events[OO] || [];
        for (var MO = arguments.length, TO = new Array(MO > 1 ? MO - 1 : 0), SO = 1; SO < MO; SO++) TO[SO - 1] = arguments[SO];
        for (let HO = 0, IO = DO.length; HO < IO; HO++) DO[HO](...TO)
      },
      events: {},
      on(OO, DO) {
        var MO;
        return (null === (MO = this.events[OO]) || void 0 === MO ? void 0 : MO.push(DO)) || (this.events[OO] = [DO]), () => {
          var MO;
          this.events[OO] = null === (MO = this.events[OO]) || void 0 === MO ? void 0 : MO.filter((OO => DO !== OO))
        }
      }
    })
  },
  13203: (OO, DO) => {
    class MO {
      constructor() {
        this.handlers = []
      }
      register(OO) {
        return this.handlers.push(OO), this
      }
      invoke() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        this.handlers.forEach((OO => OO.apply(this, DO)))
      }
      invokeAsync() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return Promise.all(this.handlers.map((OO => OO.apply(this, DO))))
      }
      remove(OO) {
        const DO = this.handlers.indexOf(OO);
        this.handlers[DO] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    DO.EventEmitter = MO, DO.createSignal = function() {
      const OO = new MO;

      function DO(DO) {
        return OO.register(DO, null === this)
      }
      return DO.once = DO => {
        const MO = function() {
          for (var TO = arguments.length, SO = new Array(TO), HO = 0; HO < TO; HO++) SO[HO] = arguments[HO];
          DO.apply(this, SO), OO.remove(MO)
        };
        OO.register(MO)
      }, DO.remove = DO => OO.remove(DO), DO.invoke = function() {
        return OO.invoke(...arguments)
      }, DO.invokeAsync = function() {
        return OO.invokeAsync(...arguments)
      }, DO.clear = () => OO.clear(), DO
    }
  },
  13133: (OO, DO) => {
    var MO;
    DO.CloseCode = void 0, (MO = DO.CloseCode || (DO.CloseCode = {}))[MO.CONSENTED = 4e3] = "CONSENTED", MO[MO.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class TO extends Error {
      constructor(OO, DO) {
        super(DO), this.name = "ServerError", this.code = OO
      }
    }
    class SO extends Error {
      constructor(OO) {
        super(OO), this.name = "AbortError"
      }
    }
    DO.AbortError = SO, DO.ServerError = TO
  },
  13117: (OO, DO, MO) => {
    MO(13119);
    var TO = MO(13124),
      SO = MO(13184),
      HO = MO(13142),
      IO = MO(13229),
      uO = MO(13133),
      kO = MO(13206),
      aO = MO(13246),
      QO = MO(13192);
    QO.registerSerializer("schema", kO.DW), QO.registerSerializer("none", aO.NoneSerializer), DO.Client = TO.Client, DO.MatchMakeError = TO.MatchMakeError, Object.defineProperty(DO, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return SO.ErrorCode
      }
    }), Object.defineProperty(DO, "Protocol", {
      enumerable: !0,
      get: function() {
        return SO.Protocol
      }
    }), DO.vg = HO.vg, DO.Auth = IO.Auth, DO.ServerError = uO.ServerError, DO.DW = kO.DW, DO.getStateCallbacks = kO.getStateCallbacks, DO.registerSerializer = QO.registerSerializer
  },
  13119: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = OO => null !== OO && "object" === typeof OO && OO.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13246: (OO, DO) => {
    DO.NoneSerializer = class {
      setState(OO) {}
      getState() {
        return null
      }
      patch(OO) {}
      teardown() {}
      handshake(OO) {}
    }
  },
  13206: (OO, DO, MO) => {
    var TO = MO(13158);
    DO.DW = class {
      setState(OO, DO) {
        this.XL.decode(OO, DO)
      }
      getState() {
        return this.state
      }
      patch(OO, DO) {
        return this.XL.decode(OO, DO)
      }
      teardown() {
        this.XL.root.clearRefs()
      }
      handshake(OO, DO) {
        this.state ? (TO.Reflection.decode(OO, DO), this.XL = new TO.Decoder(this.state)) : (this.XL = TO.Reflection.decode(OO, DO), this.state = this.XL.state)
      }
    }, DO.getStateCallbacks = function(OO) {
      try {
        return TO.getDecoderStateCallbacks(OO.FX.XL)
      } catch (DO) {
        return
      }
    }
  },
  13192: (OO, DO) => {
    const MO = {};
    DO.getSerializer = function(OO) {
      const DO = MO[OO];
      if (!DO) throw new Error("missing serializer: " + OO);
      return DO
    }, DO.registerSerializer = function(OO, DO) {
      MO[OO] = DO
    }
  },
  13155: (OO, DO, MO) => {
    var TO = MO(13127),
      SO = MO(13158);
    DO.H3TransportTransport = class {
      constructor(OO) {
        this.events = OO, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const MO = DO.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(DO.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(OO, MO), this.wt.ready.then((OO => {
          console.log("WebTransport ready!", OO), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((OO => {
            this.reader = OO.value.readable.getReader(), this.writer = OO.value.writable.getWriter(), this.sendSeatReservation(DO.room.roomId, DO.sessionId, DO.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((OO => {
            console.error("failed to read incoming stream", OO), console.error("TODO: close the connection")
          }))
        })).catch((OO => {
          console.log("WebTransport not ready!", OO), this._close()
        })), this.wt.closed.then((OO => {
          console.log("WebTransport closed w/ success", OO), this.events.onclose({
            code: OO.closeCode,
            reason: OO.reason
          })
        })).catch((OO => {
          console.log("WebTransport closed w/ error", OO), this.events.onerror(OO), this.events.onclose({
            code: OO.closeCode,
            reason: OO.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(OO) {
        const DO = SO.encode.number(this.lengthPrefixBuffer, OO.length, {
            offset: 0
          }),
          MO = new Uint8Array(DO + OO.length);
        MO.set(this.lengthPrefixBuffer.subarray(0, DO), 0), MO.set(OO, DO), this.writer.write(MO)
      }
      sendUnreliable(OO) {
        const DO = SO.encode.number(this.lengthPrefixBuffer, OO.length, {
            offset: 0
          }),
          MO = new Uint8Array(DO + OO.length);
        MO.set(this.lengthPrefixBuffer.subarray(0, DO), 0), MO.set(OO, DO), this.unreliableWriter.write(MO)
      }
      close(OO, DO) {
        try {
          this.wt.close({
            closeCode: OO,
            reason: DO
          })
        } catch (MO) {
          console.error(MO)
        }
      }
      readIncomingData() {
        return TO.__awaiter(this, void 0, void 0, (function*() {
          let OO;
          for (; this.isOpen;) {
            try {
              OO = yield this.reader.read();
              const DO = OO.value,
                MO = {
                  offset: 0
                };
              do {
                const OO = SO.decode.number(DO, MO);
                this.events.onmessage({
                  data: DO.subarray(MO.offset, MO.offset + OO)
                }), MO.offset += OO
              } while (MO.offset < DO.length)
            } catch (DO) {
              -1 === DO.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", DO);
              break
            }
            if (OO.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return TO.__awaiter(this, void 0, void 0, (function*() {
          let OO;
          for (; this.isOpen;) {
            try {
              OO = yield this.unreliableReader.read();
              const DO = OO.value,
                MO = {
                  offset: 0
                };
              do {
                const OO = SO.decode.number(DO, MO);
                this.events.onmessage({
                  data: DO.subarray(MO.offset, MO.offset + OO)
                }), MO.offset += OO
              } while (MO.offset < DO.length)
            } catch (DO) {
              -1 === DO.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", DO);
              break
            }
            if (OO.done) break
          }
        }))
      }
      sendSeatReservation(OO, DO, MO) {
        const TO = {
            offset: 0
          },
          HO = [];
        SO.encode.string(HO, OO, TO), SO.encode.string(HO, DO, TO), MO && SO.encode.string(HO, MO, TO), this.writer.write(new Uint8Array(HO).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13167: (OO, DO, MO) => {
    var TO = MO(13175);
    const SO = globalThis.WebSocket || TO;
    DO.WebSocketTransport = class {
      constructor(OO) {
        this.events = OO
      }
      send(OO) {
        this.ws.send(OO)
      }
      sendUnreliable(OO) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(OO, DO) {
        try {
          this.ws = new SO(OO, {
            headers: DO,
            protocols: this.protocols
          })
        } catch (MO) {
          this.ws = new SO(OO, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(OO, DO) {
        this.ws.close(OO, DO)
      }
      get isOpen() {
        return this.ws.readyState === SO.OPEN
      }
    }
  },
  13175: OO => {
    OO.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13220: (OO, DO, MO) => {
    function TO(OO, DO) {
      DO.headers = OO.headers || {}, DO.statusMessage = OO.statusText, DO.statusCode = OO.status, DO.data = OO.response
    }

    function SO(OO, DO, MO) {
      return new Promise((function(SO, HO) {
        MO = MO || {};
        var IO, uO, kO, aO = new XMLHttpRequest,
          QO = MO.body,
          LO = MO.headers || {};
        for (IO in MO.timeout && (aO.timeout = MO.timeout), aO.ontimeout = aO.onerror = function(OO) {
            OO.timeout = "timeout" == OO.type, HO(OO)
          }, aO.onabort = function(OO) {
            OO.aborted = !0, HO(OO)
          }, aO.open(OO, DO.href || DO), aO.onload = function() {
            for (kO = aO.getAllResponseHeaders().trim().split(/[\r\n]+/), TO(aO, aO); uO = kO.shift();) uO = uO.split(": "), aO.headers[uO.shift().toLowerCase()] = uO.join(": ");
            if ((uO = aO.headers["content-type"]) && ~uO.indexOf("application/json")) try {
              aO.data = JSON.parse(aO.data, MO.reviver)
            } catch (OO) {
              return TO(aO, OO), HO(OO)
            }(aO.status >= 400 ? HO : SO)(aO)
          }, typeof FormData < "u" && QO instanceof FormData || QO && "object" == typeof QO && (LO["content-type"] = "application/json", QO = JSON.stringify(QO)), aO.withCredentials = !!MO.withCredentials, LO) aO.setRequestHeader(IO, LO[IO]);
        aO.send(QO), MO.signal && MO.signal.addEventListener("abort", (function() {
          aO.abort()
        }))
      }))
    }
    MO.r(DO), MO.d(DO, {
      del: () => kO,
      get: () => HO,
      patch: () => uO,
      post: () => IO,
      put: () => aO,
      send: () => SO
    });
    var HO = SO.bind(SO, "GET"),
      IO = SO.bind(SO, "POST"),
      uO = SO.bind(SO, "PATCH"),
      kO = SO.bind(SO, "DELETE"),
      aO = SO.bind(SO, "PUT")
  },
  13208: (OO, DO, MO) => {
    var TO, SO, HO;
    MO.r(DO), MO.d(DO, {
      ALWAYS: () => tD,
      C1: () => ZO,
      DECIMAL_FIT: () => vD,
      DECIMAL_ROUND: () => oD,
      Decoder: () => kD,
      Encoder: () => mD,
      FLOAT32_OPTIONS: () => zD,
      NEVER: () => FD,
      Packr: () => fD,
      RESERVE_START_SPACE: () => GD,
      RESET_BUFFER_MODE: () => bD,
      REUSE_BUFFER_MODE: () => VD,
      Unpackr: () => jO,
      addExtension: () => hD,
      clearSource: () => ID,
      decode: () => gD,
      decodeIter: () => nD,
      encode: () => BD,
      encodeIter: () => OM,
      isNativeAccelerationEnabled: () => rO,
      mapsAsObjects: () => MM,
      pack: () => JD,
      roundFloat32: () => wD,
      unpack: () => QD,
      unpackMultiple: () => LD,
      useRecords: () => DM
    });
    try {
      TO = new TextDecoder
    } catch (TM) {}
    var IO = 0;
    const uO = [];
    var kO, aO, QO, LO, gO, zO = uO,
      EO = 0,
      PO = {},
      xO = 0,
      XO = 0,
      pO = [],
      wO = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class CO {}
    const ZO = new CO;
    ZO.name = "MessagePack 0xC1";
    var KO, UO, sO, AO = !1,
      RO = 2;
    try {
      new Function("")
    } catch (TM) {
      RO = 1 / 0
    }
    class jO {
      constructor(OO) {
        OO && (!1 === OO.useRecords && void 0 === OO.mapsAsObjects && (OO.mapsAsObjects = !0), OO.sequential && !1 !== OO.trusted && (OO.trusted = !0, OO.structures || 0 == OO.useRecords || (OO.structures = [], OO.maxSharedStructures || (OO.maxSharedStructures = 0))), OO.structures ? OO.structures.sharedLength = OO.structures.length : OO.getStructures && ((OO.structures = []).uninitialized = !0, OO.structures.sharedLength = 0), OO.int64AsNumber && (OO.int64AsType = "number")), Object.assign(this, OO)
      }
      unpack(OO, DO) {
        if (SO) return HD((() => (ID(), this ? this.unpack(OO, DO) : jO.prototype.unpack.call(wO, OO, DO))));
        OO.buffer || OO.constructor !== ArrayBuffer || (OO = "undefined" !== typeof Buffer ? Buffer.from(OO) : new Uint8Array(OO)), "object" === typeof DO ? (HO = DO.end || OO.length, IO = DO.start || 0) : (IO = 0, HO = DO > -1 ? DO : OO.length), EO = 0, XO = 0, aO = null, zO = uO, QO = null, SO = OO;
        try {
          gO = OO.dataView || (OO.dataView = new DataView(OO.buffer, OO.byteOffset, OO.byteLength))
        } catch (TM) {
          if (SO = null, OO instanceof Uint8Array) throw TM;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (OO && "object" == typeof OO ? OO.constructor.name : typeof OO))
        }
        if (this instanceof jO) {
          if (PO = this, this.structures) return kO = this.structures, eO(DO);
          (!kO || kO.length > 0) && (kO = [])
        } else PO = wO, (!kO || kO.length > 0) && (kO = []);
        return eO(DO)
      }
      unpackMultiple(OO, DO) {
        let MO, TO = 0;
        try {
          AO = !0;
          let SO = OO.length,
            HO = this ? this.unpack(OO, SO) : aD.unpack(OO, SO);
          if (!DO) {
            for (MO = [HO]; IO < SO;) TO = IO, MO.push(eO());
            return MO
          }
          if (!1 === DO(HO, TO, IO)) return;
          for (; IO < SO;)
            if (TO = IO, !1 === DO(eO(), TO, IO)) return
        } catch (TM) {
          throw TM.lastPosition = TO, TM.values = MO, TM
        } finally {
          AO = !1, ID()
        }
      }
      _mergeStructures(OO, DO) {
        UO && (OO = UO.call(this, OO)), OO = OO || [], Object.isFrozen(OO) && (OO = OO.map((OO => OO.slice(0))));
        for (let MO = 0, TO = OO.length; MO < TO; MO++) {
          let DO = OO[MO];
          DO && (DO.isShared = !0, MO >= 32 && (DO.highByte = MO - 32 >> 5))
        }
        OO.sharedLength = OO.length;
        for (let MO in DO || [])
          if (MO >= 0) {
            let TO = OO[MO],
              SO = DO[MO];
            SO && (TO && ((OO.restoreStructures || (OO.restoreStructures = []))[MO] = TO), OO[MO] = SO)
          } return this.structures = OO
      }
      decode(OO, DO) {
        return this.unpack(OO, DO)
      }
    }

    function eO(OO) {
      try {
        if (!PO.trusted && !AO) {
          let OO = kO.sharedLength || 0;
          OO < kO.length && (kO.length = OO)
        }
        let DO;
        if (PO.randomAccessStructure && SO[IO] < 64 && SO[IO] >= 32 && KO ? (DO = KO(SO, IO, HO, PO), SO = null, OO && OO.lazy || !DO || (DO = DO.toJSON()), IO = HO) : DO = iO(), QO && (IO = QO.postBundlePosition, QO = null), AO && (kO.restoreStructures = null), IO == HO) kO && kO.restoreStructures && yO(), kO = null, SO = null, LO && (LO = null);
        else {
          if (IO > HO) throw new Error("Unexpected end of MessagePack data");
          if (!AO) {
            let OO;
            try {
              OO = JSON.stringify(DO, ((OO, DO) => "bigint" === typeof DO ? `${DO}n` : DO)).slice(0, 100)
            } catch (TM) {
              OO = "(JSON view not available " + TM + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + OO)
          }
        }
        return DO
      } catch (TM) {
        throw kO && kO.restoreStructures && yO(), ID(), (TM instanceof RangeError || TM.message.startsWith("Unexpected end of buffer") || IO > HO) && (TM.incomplete = !0), TM
      }
    }

    function yO() {
      for (let OO in kO.restoreStructures) kO[OO] = kO.restoreStructures[OO];
      kO.restoreStructures = null
    }

    function iO() {
      let OO = SO[IO++];
      if (OO < 160) {
        if (OO < 128) {
          if (OO < 64) return OO;
          {
            let DO = kO[63 & OO] || PO.getStructures && NO()[63 & OO];
            return DO ? (DO.read || (DO.read = WO(DO, 63 & OO)), DO.read()) : OO
          }
        }
        if (OO < 144) {
          if (OO -= 128, PO.mapsAsObjects) {
            let DO = {};
            for (let MO = 0; MO < OO; MO++) {
              let OO = GO();
              "__proto__" === OO && (OO = "__proto_"), DO[OO] = iO()
            }
            return DO
          } {
            let DO = new Map;
            for (let MO = 0; MO < OO; MO++) DO.set(iO(), iO());
            return DO
          }
        } {
          OO -= 144;
          let DO = new Array(OO);
          for (let MO = 0; MO < OO; MO++) DO[MO] = iO();
          return PO.freezeData ? Object.freeze(DO) : DO
        }
      }
      if (OO < 192) {
        let DO = OO - 160;
        if (XO >= IO) return aO.slice(IO - xO, (IO += DO) - xO);
        if (0 == XO && HO < 140) {
          let OO = DO < 16 ? tO(DO) : FO(DO);
          if (null != OO) return OO
        }
        return lO(DO)
      } {
        let DO;
        switch (OO) {
          case 192:
            return null;
          case 193:
            return QO ? (DO = iO(), DO > 0 ? QO[1].slice(QO.position1, QO.position1 += DO) : QO[0].slice(QO.position0, QO.position0 -= DO)) : ZO;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (DO = SO[IO++], void 0 === DO) throw new Error("Unexpected end of buffer");
            return vO(DO);
          case 197:
            return DO = gO.getUint16(IO), IO += 2, vO(DO);
          case 198:
            return DO = gO.getUint32(IO), IO += 4, vO(DO);
          case 199:
            return VO(SO[IO++]);
          case 200:
            return DO = gO.getUint16(IO), IO += 2, VO(DO);
          case 201:
            return DO = gO.getUint32(IO), IO += 4, VO(DO);
          case 202:
            if (DO = gO.getFloat32(IO), PO.useFloat32 > 2) {
              let OO = uD[(127 & SO[IO]) << 1 | SO[IO + 1] >> 7];
              return IO += 4, (OO * DO + (DO > 0 ? .5 : -.5) | 0) / OO
            }
            return IO += 4, DO;
          case 203:
            return DO = gO.getFloat64(IO), IO += 8, DO;
          case 204:
            return SO[IO++];
          case 205:
            return DO = gO.getUint16(IO), IO += 2, DO;
          case 206:
            return DO = gO.getUint32(IO), IO += 4, DO;
          case 207:
            return "number" === PO.int64AsType ? (DO = 4294967296 * gO.getUint32(IO), DO += gO.getUint32(IO + 4)) : "string" === PO.int64AsType ? DO = gO.getBigUint64(IO).toString() : "auto" === PO.int64AsType ? (DO = gO.getBigUint64(IO), DO <= BigInt(2) << BigInt(52) && (DO = Number(DO))) : DO = gO.getBigUint64(IO), IO += 8, DO;
          case 208:
            return gO.getInt8(IO++);
          case 209:
            return DO = gO.getInt16(IO), IO += 2, DO;
          case 210:
            return DO = gO.getInt32(IO), IO += 4, DO;
          case 211:
            return "number" === PO.int64AsType ? (DO = 4294967296 * gO.getInt32(IO), DO += gO.getUint32(IO + 4)) : "string" === PO.int64AsType ? DO = gO.getBigInt64(IO).toString() : "auto" === PO.int64AsType ? (DO = gO.getBigInt64(IO), DO >= BigInt(-2) << BigInt(52) && DO <= BigInt(2) << BigInt(52) && (DO = Number(DO))) : DO = gO.getBigInt64(IO), IO += 8, DO;
          case 212:
            if (DO = SO[IO++], 114 == DO) return OD(63 & SO[IO++]);
            {
              let OO = pO[DO];
              if (OO) return OO.read ? (IO++, OO.read(iO())) : OO.noBuffer ? (IO++, OO()) : OO(SO.subarray(IO, ++IO));
              throw new Error("Unknown extension " + DO)
            }
          case 213:
            return DO = SO[IO], 114 == DO ? (IO++, OD(63 & SO[IO++], SO[IO++])) : VO(2);
          case 214:
            return VO(4);
          case 215:
            return VO(8);
          case 216:
            return VO(16);
          case 217:
            return DO = SO[IO++], XO >= IO ? aO.slice(IO - xO, (IO += DO) - xO) : dO(DO);
          case 218:
            return DO = gO.getUint16(IO), XO >= (IO += 2) ? aO.slice(IO - xO, (IO += DO) - xO) : qO(DO);
          case 219:
            return DO = gO.getUint32(IO), XO >= (IO += 4) ? aO.slice(IO - xO, (IO += DO) - xO) : hO(DO);
          case 220:
            return DO = gO.getUint16(IO), IO += 2, JO(DO);
          case 221:
            return DO = gO.getUint32(IO), IO += 4, JO(DO);
          case 222:
            return DO = gO.getUint16(IO), IO += 2, BO(DO);
          case 223:
            return DO = gO.getUint32(IO), IO += 4, BO(DO);
          default:
            if (OO >= 224) return OO - 256;
            if (void 0 === OO) {
              let OO = new Error("Unexpected end of MessagePack data");
              throw OO.incomplete = !0, OO
            }
            throw new Error("Unknown MessagePack token " + OO)
        }
      }
    }
    const YO = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function WO(OO, DO) {
      function MO() {
        if (MO.count++ > RO) {
          let MO = OO.read = new Function("r", "return function(){return " + (PO.freezeData ? "Object.freeze" : "") + "({" + OO.map((OO => "__proto__" === OO ? "__proto_:r()" : YO.test(OO) ? OO + ":r()" : "[" + JSON.stringify(OO) + "]:r()")).join(",") + "})}")(iO);
          return 0 === OO.highByte && (OO.read = fO(DO, OO.read)), MO()
        }
        let TO = {};
        for (let DO = 0, MO = OO.length; DO < MO; DO++) {
          let MO = OO[DO];
          "__proto__" === MO && (MO = "__proto_"), TO[MO] = iO()
        }
        return PO.freezeData ? Object.freeze(TO) : TO
      }
      return MO.count = 0, 0 === OO.highByte ? fO(DO, MO) : MO
    }
    const fO = (OO, DO) => function() {
      let MO = SO[IO++];
      if (0 === MO) return DO();
      let TO = OO < 32 ? -(OO + (MO << 5)) : OO + (MO << 5),
        HO = kO[TO] || NO()[TO];
      if (!HO) throw new Error("Record id is not defined for " + TO);
      return HO.read || (HO.read = WO(HO, OO)), HO.read()
    };

    function NO() {
      let OO = HD((() => (SO = null, PO.getStructures())));
      return kO = PO._mergeStructures(OO, kO)
    }
    var lO = cO,
      dO = cO,
      qO = cO,
      hO = cO;
    let rO = !1;

    function cO(OO) {
      let DO;
      if (OO < 16 && (DO = tO(OO))) return DO;
      if (OO > 64 && TO) return TO.decode(SO.subarray(IO, IO += OO));
      const MO = IO + OO,
        HO = [];
      for (DO = ""; IO < MO;) {
        const OO = SO[IO++];
        if (0 === (128 & OO)) HO.push(OO);
        else if (192 === (224 & OO)) {
          const DO = 63 & SO[IO++];
          HO.push((31 & OO) << 6 | DO)
        } else if (224 === (240 & OO)) {
          const DO = 63 & SO[IO++],
            MO = 63 & SO[IO++];
          HO.push((31 & OO) << 12 | DO << 6 | MO)
        } else if (240 === (248 & OO)) {
          let DO = (7 & OO) << 18 | (63 & SO[IO++]) << 12 | (63 & SO[IO++]) << 6 | 63 & SO[IO++];
          DO > 65535 && (DO -= 65536, HO.push(DO >>> 10 & 1023 | 55296), DO = 56320 | 1023 & DO), HO.push(DO)
        } else HO.push(OO);
        HO.length >= 4096 && (DO += mO.apply(String, HO), HO.length = 0)
      }
      return HO.length > 0 && (DO += mO.apply(String, HO)), DO
    }

    function JO(OO) {
      let DO = new Array(OO);
      for (let MO = 0; MO < OO; MO++) DO[MO] = iO();
      return PO.freezeData ? Object.freeze(DO) : DO
    }

    function BO(OO) {
      if (PO.mapsAsObjects) {
        let DO = {};
        for (let MO = 0; MO < OO; MO++) {
          let OO = GO();
          "__proto__" === OO && (OO = "__proto_"), DO[OO] = iO()
        }
        return DO
      } {
        let DO = new Map;
        for (let MO = 0; MO < OO; MO++) DO.set(iO(), iO());
        return DO
      }
    }
    var mO = String.fromCharCode;

    function FO(OO) {
      let DO = IO,
        MO = new Array(OO);
      for (let TO = 0; TO < OO; TO++) {
        const OO = SO[IO++];
        if ((128 & OO) > 0) return void(IO = DO);
        MO[TO] = OO
      }
      return mO.apply(String, MO)
    }

    function tO(OO) {
      if (OO < 4) {
        if (OO < 2) {
          if (0 === OO) return "";
          {
            let OO = SO[IO++];
            return (128 & OO) > 1 ? void(IO -= 1) : mO(OO)
          }
        } {
          let DO = SO[IO++],
            MO = SO[IO++];
          if ((128 & DO) > 0 || (128 & MO) > 0) return void(IO -= 2);
          if (OO < 3) return mO(DO, MO);
          let TO = SO[IO++];
          return (128 & TO) > 0 ? void(IO -= 3) : mO(DO, MO, TO)
        }
      } {
        let DO = SO[IO++],
          MO = SO[IO++],
          TO = SO[IO++],
          HO = SO[IO++];
        if ((128 & DO) > 0 || (128 & MO) > 0 || (128 & TO) > 0 || (128 & HO) > 0) return void(IO -= 4);
        if (OO < 6) {
          if (4 === OO) return mO(DO, MO, TO, HO);
          {
            let OO = SO[IO++];
            return (128 & OO) > 0 ? void(IO -= 5) : mO(DO, MO, TO, HO, OO)
          }
        }
        if (OO < 8) {
          let uO = SO[IO++],
            kO = SO[IO++];
          if ((128 & uO) > 0 || (128 & kO) > 0) return void(IO -= 6);
          if (OO < 7) return mO(DO, MO, TO, HO, uO, kO);
          let aO = SO[IO++];
          return (128 & aO) > 0 ? void(IO -= 7) : mO(DO, MO, TO, HO, uO, kO, aO)
        } {
          let uO = SO[IO++],
            kO = SO[IO++],
            aO = SO[IO++],
            QO = SO[IO++];
          if ((128 & uO) > 0 || (128 & kO) > 0 || (128 & aO) > 0 || (128 & QO) > 0) return void(IO -= 8);
          if (OO < 10) {
            if (8 === OO) return mO(DO, MO, TO, HO, uO, kO, aO, QO);
            {
              let OO = SO[IO++];
              return (128 & OO) > 0 ? void(IO -= 9) : mO(DO, MO, TO, HO, uO, kO, aO, QO, OO)
            }
          }
          if (OO < 12) {
            let LO = SO[IO++],
              gO = SO[IO++];
            if ((128 & LO) > 0 || (128 & gO) > 0) return void(IO -= 10);
            if (OO < 11) return mO(DO, MO, TO, HO, uO, kO, aO, QO, LO, gO);
            let zO = SO[IO++];
            return (128 & zO) > 0 ? void(IO -= 11) : mO(DO, MO, TO, HO, uO, kO, aO, QO, LO, gO, zO)
          } {
            let LO = SO[IO++],
              gO = SO[IO++],
              zO = SO[IO++],
              EO = SO[IO++];
            if ((128 & LO) > 0 || (128 & gO) > 0 || (128 & zO) > 0 || (128 & EO) > 0) return void(IO -= 12);
            if (OO < 14) {
              if (12 === OO) return mO(DO, MO, TO, HO, uO, kO, aO, QO, LO, gO, zO, EO);
              {
                let OO = SO[IO++];
                return (128 & OO) > 0 ? void(IO -= 13) : mO(DO, MO, TO, HO, uO, kO, aO, QO, LO, gO, zO, EO, OO)
              }
            } {
              let PO = SO[IO++],
                xO = SO[IO++];
              if ((128 & PO) > 0 || (128 & xO) > 0) return void(IO -= 14);
              if (OO < 15) return mO(DO, MO, TO, HO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO);
              let XO = SO[IO++];
              return (128 & XO) > 0 ? void(IO -= 15) : mO(DO, MO, TO, HO, uO, kO, aO, QO, LO, gO, zO, EO, PO, xO, XO)
            }
          }
        }
      }
    }

    function oO() {
      let OO, DO = SO[IO++];
      if (DO < 192) OO = DO - 160;
      else switch (DO) {
        case 217:
          OO = SO[IO++];
          break;
        case 218:
          OO = gO.getUint16(IO), IO += 2;
          break;
        case 219:
          OO = gO.getUint32(IO), IO += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return cO(OO)
    }

    function vO(OO) {
      return PO.copyBuffers ? Uint8Array.prototype.slice.call(SO, IO, IO += OO) : SO.subarray(IO, IO += OO)
    }

    function VO(OO) {
      let DO = SO[IO++];
      if (pO[DO]) {
        let MO;
        return pO[DO](SO.subarray(IO, MO = IO += OO), (OO => {
          IO = OO;
          try {
            return iO()
          } finally {
            IO = MO
          }
        }))
      }
      throw new Error("Unknown extension type " + DO)
    }
    var bO = new Array(4096);

    function GO() {
      let OO = SO[IO++];
      if (!(OO >= 160 && OO < 192)) return IO--, nO(iO());
      if (OO -= 160, XO >= IO) return aO.slice(IO - xO, (IO += OO) - xO);
      if (!(0 == XO && HO < 180)) return lO(OO);
      let DO, MO = 4095 & (OO << 5 ^ (OO > 1 ? gO.getUint16(IO) : OO > 0 ? SO[IO] : 0)),
        TO = bO[MO],
        uO = IO,
        kO = IO + OO - 3,
        QO = 0;
      if (TO && TO.bytes == OO) {
        for (; uO < kO;) {
          if (DO = gO.getUint32(uO), DO != TO[QO++]) {
            uO = 1879048192;
            break
          }
          uO += 4
        }
        for (kO += 3; uO < kO;)
          if (DO = SO[uO++], DO != TO[QO++]) {
            uO = 1879048192;
            break
          } if (uO === kO) return IO = uO, TO.string;
        kO -= 3, uO = IO
      }
      for (TO = [], bO[MO] = TO, TO.bytes = OO; uO < kO;) DO = gO.getUint32(uO), TO.push(DO), uO += 4;
      for (kO += 3; uO < kO;) DO = SO[uO++], TO.push(DO);
      let LO = OO < 16 ? tO(OO) : FO(OO);
      return TO.string = null != LO ? LO : lO(OO)
    }

    function nO(OO) {
      if ("string" === typeof OO) return OO;
      if ("number" === typeof OO || "boolean" === typeof OO || "bigint" === typeof OO) return OO.toString();
      if (null == OO) return OO + "";
      if (PO.allowArraysInMapKeys && Array.isArray(OO) && OO.flat().every((OO => ["string", "number", "boolean", "bigint"].includes(typeof OO)))) return OO.flat().toString();
      throw new Error("Invalid property type for record: " + typeof OO)
    }
    const OD = (OO, DO) => {
      let MO = iO().map(nO),
        TO = OO;
      void 0 !== DO && (OO = OO < 32 ? -((DO << 5) + OO) : (DO << 5) + OO, MO.highByte = DO);
      let SO = kO[OO];
      return SO && (SO.isShared || AO) && ((kO.restoreStructures || (kO.restoreStructures = []))[OO] = SO), kO[OO] = MO, MO.read = WO(MO, TO), MO.read()
    };
    pO[0] = () => {}, pO[0].noBuffer = !0, pO[66] = OO => {
      let DO = OO.length,
        MO = BigInt(128 & OO[0] ? OO[0] - 256 : OO[0]);
      for (let TO = 1; TO < DO; TO++) MO <<= BigInt(8), MO += BigInt(OO[TO]);
      return MO
    };
    let DD = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    pO[101] = () => {
      let OO = iO();
      return (DD[OO[0]] || Error)(OO[1], {
        cause: OO[2]
      })
    }, pO[105] = OO => {
      if (!1 === PO.structuredClone) throw new Error("Structured clone extension is disabled");
      let DO = gO.getUint32(IO - 4);
      LO || (LO = new Map);
      let MO, TO = SO[IO];
      MO = TO >= 144 && TO < 160 || 220 == TO || 221 == TO ? [] : {};
      let HO = {
        target: MO
      };
      LO.set(DO, HO);
      let uO = iO();
      return HO.used ? Object.assign(MO, uO) : (HO.target = uO, uO)
    }, pO[112] = OO => {
      if (!1 === PO.structuredClone) throw new Error("Structured clone extension is disabled");
      let DO = gO.getUint32(IO - 4),
        MO = LO.get(DO);
      return MO.used = !0, MO.target
    }, pO[115] = () => new Set(iO());
    const MD = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((OO => OO + "Array"));
    let TD = "object" === typeof globalThis ? globalThis : window;
    pO[116] = OO => {
      let DO = OO[0],
        MO = MD[DO];
      if (!MO) {
        if (16 === DO) {
          let DO = new ArrayBuffer(OO.length - 1);
          return new Uint8Array(DO).set(OO.subarray(1)), DO
        }
        throw new Error("Could not find typed array for code " + DO)
      }
      return new TD[MO](Uint8Array.prototype.slice.call(OO, 1).buffer)
    }, pO[120] = () => {
      let OO = iO();
      return new RegExp(OO[0], OO[1])
    };
    const SD = [];

    function HD(OO) {
      sO && sO();
      let DO = HO,
        MO = IO,
        TO = EO,
        uO = xO,
        pO = XO,
        wO = aO,
        CO = zO,
        ZO = LO,
        KO = QO,
        UO = new Uint8Array(SO.slice(0, HO)),
        RO = kO,
        jO = kO.slice(0, kO.length),
        eO = PO,
        yO = AO,
        iO = OO();
      return HO = DO, IO = MO, EO = TO, xO = uO, XO = pO, aO = wO, zO = CO, LO = ZO, QO = KO, SO = UO, AO = yO, (kO = RO).splice(0, kO.length, ...jO), PO = eO, gO = new DataView(SO.buffer, SO.byteOffset, SO.byteLength), iO
    }

    function ID() {
      SO = null, LO = null, kO = null
    }
    pO[98] = OO => {
      let DO = (OO[0] << 24) + (OO[1] << 16) + (OO[2] << 8) + OO[3],
        MO = IO;
      return IO += DO - OO.length, QO = SD, (QO = [oO(), oO()]).position0 = 0, QO.position1 = 0, QO.postBundlePosition = IO, IO = MO, iO()
    }, pO[255] = OO => 4 == OO.length ? new Date(1e3 * (16777216 * OO[0] + (OO[1] << 16) + (OO[2] << 8) + OO[3])) : 8 == OO.length ? new Date(((OO[0] << 22) + (OO[1] << 14) + (OO[2] << 6) + (OO[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & OO[3]) + 16777216 * OO[4] + (OO[5] << 16) + (OO[6] << 8) + OO[7])) : 12 == OO.length ? new Date(((OO[0] << 24) + (OO[1] << 16) + (OO[2] << 8) + OO[3]) / 1e6 + 1e3 * ((128 & OO[4] ? -281474976710656 : 0) + 1099511627776 * OO[6] + 4294967296 * OO[7] + 16777216 * OO[8] + (OO[9] << 16) + (OO[10] << 8) + OO[11])) : new Date("invalid");
    const uD = new Array(147);
    for (let SM = 0; SM < 256; SM++) uD[SM] = +("1e" + Math.floor(45.15 - .30103 * SM));
    const kD = jO;
    var aD = new jO({
      useRecords: !1
    });
    const QD = aD.unpack,
      LD = aD.unpackMultiple,
      gD = aD.unpack,
      zD = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let ED, PD, xD, XD = new Float32Array(1),
      pD = new Uint8Array(XD.buffer, 0, 4);

    function wD(OO) {
      XD[0] = OO;
      let DO = uD[(127 & pD[3]) << 1 | pD[2] >> 7];
      return (DO * OO + (OO > 0 ? .5 : -.5) | 0) / DO
    }
    try {
      ED = new TextEncoder
    } catch (TM) {}
    const CD = "undefined" !== typeof Buffer,
      ZD = CD ? function(OO) {
        return Buffer.allocUnsafeSlow(OO)
      } : Uint8Array,
      KD = CD ? Buffer : Uint8Array,
      UD = CD ? 4294967296 : 2144337920;
    let sD, AD, RD, jD, eD, yD = 0,
      iD = null;
    const YD = /[\u0080-\uFFFF]/,
      WD = Symbol("record-id");
    class fD extends jO {
      constructor(OO) {
        let DO, MO, TO, SO;
        super(OO), this.offset = 0;
        let HO = KD.prototype.utf8Write ? function(OO, DO) {
            return sD.utf8Write(OO, DO, sD.byteLength - DO)
          } : !(!ED || !ED.encodeInto) && function(OO, DO) {
            return ED.encodeInto(OO, sD.subarray(DO)).written
          },
          IO = this;
        OO || (OO = {});
        let uO = OO && OO.sequential,
          kO = OO.structures || OO.saveStructures,
          aO = OO.maxSharedStructures;
        if (null == aO && (aO = kO ? 32 : 0), aO > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        OO.structuredClone && void 0 == OO.moreTypes && (this.moreTypes = !0);
        let QO = OO.maxOwnStructures;
        null == QO && (QO = kO ? 32 : 64), this.structures || 0 == OO.useRecords || (this.structures = []);
        let LO = aO > 32 || QO + aO > 64,
          gO = aO + 64,
          zO = aO + QO + 64;
        if (zO > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let EO = [],
          PO = 0,
          xO = 0;
        this.pack = this.encode = function(OO, HO) {
          if (sD || (sD = new ZD(8192), RD = sD.dataView || (sD.dataView = new DataView(sD.buffer, 0, 8192)), yD = 0), jD = sD.length - 10, jD - yD < 2048 ? (sD = new ZD(sD.length), RD = sD.dataView || (sD.dataView = new DataView(sD.buffer, 0, sD.length)), jD = sD.length - 10, yD = 0) : yD = yD + 7 & 2147483640, DO = yD, HO & GD && (yD += 255 & HO), SO = IO.structuredClone ? new Map : null, IO.bundleStrings && "string" !== typeof OO ? (iD = [], iD.size = 1 / 0) : iD = null, TO = IO.structures, TO) {
            TO.uninitialized && (TO = IO._mergeStructures(IO.getStructures()));
            let OO = TO.sharedLength || 0;
            if (OO > aO) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + TO.sharedLength);
            if (!TO.transitions) {
              TO.transitions = Object.create(null);
              for (let DO = 0; DO < OO; DO++) {
                let OO = TO[DO];
                if (!OO) continue;
                let MO, SO = TO.transitions;
                for (let DO = 0, TO = OO.length; DO < TO; DO++) {
                  let TO = OO[DO];
                  MO = SO[TO], MO || (MO = SO[TO] = Object.create(null)), SO = MO
                }
                SO[WD] = DO + 64
              }
              this.lastNamedStructuresLength = OO
            }
            uO || (TO.nextId = OO + 64)
          }
          let kO;
          MO && (MO = !1);
          try {
            IO.randomAccessStructure && OO && OO.constructor && OO.constructor === Object ? jO(OO) : wO(OO);
            let MO = iD;
            if (iD && qD(DO, wO, 0), SO && SO.idsToInsert) {
              let OO = SO.idsToInsert.sort(((OO, DO) => OO.offset > DO.offset ? 1 : -1)),
                TO = OO.length,
                HO = -1;
              for (; MO && TO > 0;) {
                let SO = OO[--TO].offset + DO;
                SO < MO.stringsPosition + DO && -1 === HO && (HO = 0), SO > MO.position + DO ? HO >= 0 && (HO += 6) : (HO >= 0 && (RD.setUint32(MO.position + DO, RD.getUint32(MO.position + DO) + HO), HO = -1), MO = MO.previous, TO++)
              }
              HO >= 0 && MO && RD.setUint32(MO.position + DO, RD.getUint32(MO.position + DO) + HO), yD += 6 * OO.length, yD > jD && sO(yD), IO.offset = yD;
              let uO = function(OO, DO) {
                let MO, TO = 6 * DO.length,
                  SO = OO.length - TO;
                for (; MO = DO.pop();) {
                  let DO = MO.offset,
                    HO = MO.id;
                  OO.copyWithin(DO + TO, DO, SO), TO -= 6;
                  let IO = DO + TO;
                  OO[IO++] = 214, OO[IO++] = 105, OO[IO++] = HO >> 24, OO[IO++] = HO >> 16 & 255, OO[IO++] = HO >> 8 & 255, OO[IO++] = 255 & HO, SO = DO
                }
                return OO
              }(sD.subarray(DO, yD), OO);
              return SO = null, uO
            }
            return IO.offset = yD, HO & VD ? (sD.start = DO, sD.end = yD, sD) : sD.subarray(DO, yD)
          } catch (TM) {
            throw kO = TM, TM
          } finally {
            if (TO && (XO(), MO && IO.saveStructures)) {
              let MO = TO.sharedLength || 0,
                SO = sD.subarray(DO, yD),
                uO = rD(TO, IO);
              if (!kO) return !1 === IO.saveStructures(uO, uO.isCompatible) ? IO.pack(OO, HO) : (IO.lastNamedStructuresLength = MO, sD.length > 1073741824 && (sD = null), SO)
            }
            sD.length > 1073741824 && (sD = null), HO & bD && (yD = DO)
          }
        };
        const XO = () => {
            xO < 10 && xO++;
            let OO = TO.sharedLength || 0;
            if (TO.length > OO && !uO && (TO.length = OO), PO > 1e4) TO.transitions = null, xO = 0, PO = 0, EO.length > 0 && (EO = []);
            else if (EO.length > 0 && !uO) {
              for (let OO = 0, DO = EO.length; OO < DO; OO++) EO[OO][WD] = 0;
              EO = []
            }
          },
          pO = OO => {
            var DO = OO.length;
            DO < 16 ? sD[yD++] = 144 | DO : DO < 65536 ? (sD[yD++] = 220, sD[yD++] = DO >> 8, sD[yD++] = 255 & DO) : (sD[yD++] = 221, RD.setUint32(yD, DO), yD += 4);
            for (let MO = 0; MO < DO; MO++) wO(OO[MO])
          },
          wO = OO => {
            yD > jD && (sD = sO(yD));
            var MO, TO = typeof OO;
            if ("string" === TO) {
              let TO, SO = OO.length;
              if (iD && SO >= 4 && SO < 4096) {
                if ((iD.size += SO) > 21760) {
                  let OO, MO, TO = (iD[0] ? 3 * iD[0].length + iD[1].length : 0) + 10;
                  yD + TO > jD && (sD = sO(yD + TO)), iD.position ? (MO = iD, sD[yD] = 200, yD += 3, sD[yD++] = 98, OO = yD - DO, yD += 4, qD(DO, wO, 0), RD.setUint16(OO + DO - 3, yD - DO - OO)) : (sD[yD++] = 214, sD[yD++] = 98, OO = yD - DO, yD += 4), iD = ["", ""], iD.previous = MO, iD.size = 0, iD.position = OO
                }
                let MO = YD.test(OO);
                return iD[MO ? 0 : 1] += OO, sD[yD++] = 193, void wO(MO ? -SO : SO)
              }
              TO = SO < 32 ? 1 : SO < 256 ? 2 : SO < 65536 ? 3 : 5;
              let IO = 3 * SO;
              if (yD + IO > jD && (sD = sO(yD + IO)), SO < 64 || !HO) {
                let DO, HO, IO, uO = yD + TO;
                for (DO = 0; DO < SO; DO++) HO = OO.charCodeAt(DO), HO < 128 ? sD[uO++] = HO : HO < 2048 ? (sD[uO++] = HO >> 6 | 192, sD[uO++] = 63 & HO | 128) : 55296 === (64512 & HO) && 56320 === (64512 & (IO = OO.charCodeAt(DO + 1))) ? (HO = 65536 + ((1023 & HO) << 10) + (1023 & IO), DO++, sD[uO++] = HO >> 18 | 240, sD[uO++] = HO >> 12 & 63 | 128, sD[uO++] = HO >> 6 & 63 | 128, sD[uO++] = 63 & HO | 128) : (sD[uO++] = HO >> 12 | 224, sD[uO++] = HO >> 6 & 63 | 128, sD[uO++] = 63 & HO | 128);
                MO = uO - yD - TO
              } else MO = HO(OO, yD + TO);
              MO < 32 ? sD[yD++] = 160 | MO : MO < 256 ? (TO < 2 && sD.copyWithin(yD + 2, yD + 1, yD + 1 + MO), sD[yD++] = 217, sD[yD++] = MO) : MO < 65536 ? (TO < 3 && sD.copyWithin(yD + 3, yD + 2, yD + 2 + MO), sD[yD++] = 218, sD[yD++] = MO >> 8, sD[yD++] = 255 & MO) : (TO < 5 && sD.copyWithin(yD + 5, yD + 3, yD + 3 + MO), sD[yD++] = 219, RD.setUint32(yD, MO), yD += 4), yD += MO
            } else if ("number" === TO)
              if (OO >>> 0 === OO) OO < 32 || OO < 128 && !1 === this.useRecords || OO < 64 && !this.randomAccessStructure ? sD[yD++] = OO : OO < 256 ? (sD[yD++] = 204, sD[yD++] = OO) : OO < 65536 ? (sD[yD++] = 205, sD[yD++] = OO >> 8, sD[yD++] = 255 & OO) : (sD[yD++] = 206, RD.setUint32(yD, OO), yD += 4);
              else if ((OO | 0) === OO) OO >= -32 ? sD[yD++] = 256 + OO : OO >= -128 ? (sD[yD++] = 208, sD[yD++] = OO + 256) : OO >= -32768 ? (sD[yD++] = 209, RD.setInt16(yD, OO), yD += 2) : (sD[yD++] = 210, RD.setInt32(yD, OO), yD += 4);
            else {
              let DO;
              if ((DO = this.useFloat32) > 0 && OO < 4294967296 && OO >= -2147483648) {
                let MO;
                if (sD[yD++] = 202, RD.setFloat32(yD, OO), DO < 4 || ((MO = OO * uD[(127 & sD[yD]) << 1 | sD[yD + 1] >> 7]) | 0) === MO) return void(yD += 4);
                yD--
              }
              sD[yD++] = 203, RD.setFloat64(yD, OO), yD += 8
            } else if ("object" === TO || "function" === TO)
              if (OO) {
                if (SO) {
                  let MO = SO.get(OO);
                  if (MO) {
                    if (!MO.id) {
                      let OO = SO.idsToInsert || (SO.idsToInsert = []);
                      MO.id = OO.push(MO)
                    }
                    return sD[yD++] = 214, sD[yD++] = 112, RD.setUint32(yD, MO.id), void(yD += 4)
                  }
                  SO.set(OO, {
                    offset: yD - DO
                  })
                }
                let HO = OO.constructor;
                if (HO === Object) UO(OO);
                else if (HO === Array) pO(OO);
                else if (HO === Map)
                  if (this.mapAsEmptyObject) sD[yD++] = 128;
                  else {
                    (MO = OO.size) < 16 ? sD[yD++] = 128 | MO : MO < 65536 ? (sD[yD++] = 222, sD[yD++] = MO >> 8, sD[yD++] = 255 & MO) : (sD[yD++] = 223, RD.setUint32(yD, MO), yD += 4);
                    for (let [DO, MO] of OO) wO(DO), wO(MO)
                  }
                else {
                  for (let DO = 0, MO = PD.length; DO < MO; DO++) {
                    if (OO instanceof xD[DO]) {
                      let MO = PD[DO];
                      if (MO.write) {
                        MO.type && (sD[yD++] = 212, sD[yD++] = MO.type, sD[yD++] = 0);
                        let DO = MO.write.call(this, OO);
                        return void(DO === OO ? Array.isArray(OO) ? pO(OO) : UO(OO) : wO(DO))
                      }
                      let TO, SO = sD,
                        HO = RD,
                        IO = yD;
                      sD = null;
                      try {
                        TO = MO.pack.call(this, OO, (OO => (sD = SO, SO = null, yD += OO, yD > jD && sO(yD), {
                          target: sD,
                          targetView: RD,
                          position: yD - OO
                        })), wO)
                      } finally {
                        SO && (sD = SO, RD = HO, yD = IO, jD = sD.length - 10)
                      }
                      return void(TO && (TO.length + yD > jD && sO(TO.length + yD), yD = dD(TO, sD, yD, MO.type)))
                    }
                  }
                  if (Array.isArray(OO)) pO(OO);
                  else {
                    if (OO.toJSON) {
                      const DO = OO.toJSON();
                      if (DO !== OO) return wO(DO)
                    }
                    if ("function" === TO) return wO(this.writeFunction && this.writeFunction(OO));
                    UO(OO)
                  }
                }
              } else sD[yD++] = 192;
            else if ("boolean" === TO) sD[yD++] = OO ? 195 : 194;
            else if ("bigint" === TO) {
              if (OO < BigInt(1) << BigInt(63) && OO >= -(BigInt(1) << BigInt(63))) sD[yD++] = 211, RD.setBigInt64(yD, OO);
              else if (OO < BigInt(1) << BigInt(64) && OO > 0) sD[yD++] = 207, RD.setBigUint64(yD, OO);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return wO(OO.toString());
                  if (this.useBigIntExtension && OO < BigInt(2) ** BigInt(1023) && OO > -(BigInt(2) ** BigInt(1023))) {
                    sD[yD++] = 199, yD++, sD[yD++] = 66;
                    let DO, MO = [];
                    do {
                      let TO = OO & BigInt(255);
                      DO = (TO & BigInt(128)) === (OO < BigInt(0) ? BigInt(128) : BigInt(0)), MO.push(TO), OO >>= BigInt(8)
                    } while (OO !== BigInt(0) && OO !== BigInt(-1) || !DO);
                    sD[yD - 2] = MO.length;
                    for (let OO = MO.length; OO > 0;) sD[yD++] = Number(MO[--OO]);
                    return
                  }
                  throw new RangeError(OO + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                sD[yD++] = 203, RD.setFloat64(yD, Number(OO))
              }
              yD += 8
            } else {
              if ("undefined" !== TO) throw new Error("Unknown type: " + TO);
              this.encodeUndefinedAsNil ? sD[yD++] = 192 : (sD[yD++] = 212, sD[yD++] = 0, sD[yD++] = 0)
            }
          },
          CO = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? OO => {
            let DO;
            if (this.skipValues) {
              DO = [];
              for (let MO in OO) "function" === typeof OO.hasOwnProperty && !OO.hasOwnProperty(MO) || this.skipValues.includes(OO[MO]) || DO.push(MO)
            } else DO = Object.keys(OO);
            let MO, TO = DO.length;
            if (TO < 16 ? sD[yD++] = 128 | TO : TO < 65536 ? (sD[yD++] = 222, sD[yD++] = TO >> 8, sD[yD++] = 255 & TO) : (sD[yD++] = 223, RD.setUint32(yD, TO), yD += 4), this.coercibleKeyAsNumber)
              for (let SO = 0; SO < TO; SO++) {
                MO = DO[SO];
                let TO = Number(MO);
                wO(isNaN(TO) ? MO : TO), wO(OO[MO])
              } else
                for (let SO = 0; SO < TO; SO++) wO(MO = DO[SO]), wO(OO[MO])
          } : OO => {
            sD[yD++] = 222;
            let MO = yD - DO;
            yD += 2;
            let TO = 0;
            for (let DO in OO)("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(DO)) && (wO(DO), wO(OO[DO]), TO++);
            if (TO > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            sD[MO++ + DO] = TO >> 8, sD[MO + DO] = 255 & TO
          },
          ZO = !1 === this.useRecords ? CO : OO.progressiveRecords && !LO ? OO => {
            let MO, SO, HO = TO.transitions || (TO.transitions = Object.create(null)),
              IO = yD++ - DO;
            for (let uO in OO)
              if ("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(uO)) {
                if (MO = HO[uO], MO) HO = MO;
                else {
                  let kO = Object.keys(OO),
                    aO = HO;
                  HO = TO.transitions;
                  let QO = 0;
                  for (let OO = 0, DO = kO.length; OO < DO; OO++) {
                    let DO = kO[OO];
                    MO = HO[DO], MO || (MO = HO[DO] = Object.create(null), QO++), HO = MO
                  }
                  IO + DO + 1 == yD ? (yD--, AO(HO, kO, QO)) : RO(HO, kO, IO, QO), SO = !0, HO = aO[uO]
                }
                wO(OO[uO])
              } if (!SO) {
              let MO = HO[WD];
              MO ? sD[IO + DO] = MO : RO(HO, Object.keys(OO), IO, 0)
            }
          } : OO => {
            let DO, MO = TO.transitions || (TO.transitions = Object.create(null)),
              SO = 0;
            for (let TO in OO)("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(TO)) && (DO = MO[TO], DO || (DO = MO[TO] = Object.create(null), SO++), MO = DO);
            let HO = MO[WD];
            HO ? HO >= 96 && LO ? (sD[yD++] = 96 + (31 & (HO -= 96)), sD[yD++] = HO >> 5) : sD[yD++] = HO : AO(MO, MO.__keys__ || Object.keys(OO), SO);
            for (let TO in OO)("function" !== typeof OO.hasOwnProperty || OO.hasOwnProperty(TO)) && wO(OO[TO])
          },
          KO = "function" == typeof this.useRecords && this.useRecords,
          UO = KO ? OO => {
            KO(OO) ? ZO(OO) : CO(OO)
          } : ZO,
          sO = OO => {
            let MO;
            if (OO > 16777216) {
              if (OO - DO > UD) throw new Error("Packed buffer would be larger than maximum buffer size");
              MO = Math.min(UD, 4096 * Math.round(Math.max((OO - DO) * (OO > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else MO = 1 + (Math.max(OO - DO << 2, sD.length - 1) >> 12) << 12;
            let TO = new ZD(MO);
            return RD = TO.dataView || (TO.dataView = new DataView(TO.buffer, 0, MO)), OO = Math.min(OO, sD.length), sD.copy ? sD.copy(TO, 0, DO, OO) : TO.set(sD.slice(DO, OO)), yD -= DO, DO = 0, jD = TO.length - 10, sD = TO
          },
          AO = (OO, DO, SO) => {
            let HO = TO.nextId;
            HO || (HO = 64), HO < gO && this.shouldShareStructure && !this.shouldShareStructure(DO) ? (HO = TO.nextOwnId, HO < zO || (HO = gO), TO.nextOwnId = HO + 1) : (HO >= zO && (HO = gO), TO.nextId = HO + 1);
            let IO = DO.highByte = HO >= 96 && LO ? HO - 96 >> 5 : -1;
            OO[WD] = HO, OO.__keys__ = DO, TO[HO - 64] = DO, HO < gO ? (DO.isShared = !0, TO.sharedLength = HO - 63, MO = !0, IO >= 0 ? (sD[yD++] = 96 + (31 & HO), sD[yD++] = IO) : sD[yD++] = HO) : (IO >= 0 ? (sD[yD++] = 213, sD[yD++] = 114, sD[yD++] = 96 + (31 & HO), sD[yD++] = IO) : (sD[yD++] = 212, sD[yD++] = 114, sD[yD++] = HO), SO && (PO += xO * SO), EO.length >= QO && (EO.shift()[WD] = 0), EO.push(OO), wO(DO))
          },
          RO = (OO, MO, TO, SO) => {
            let HO = sD,
              IO = yD,
              uO = jD,
              kO = DO;
            sD = AD, yD = 0, DO = 0, sD || (AD = sD = new ZD(8192)), jD = sD.length - 10, AO(OO, MO, SO), AD = sD;
            let aO = yD;
            if (sD = HO, yD = IO, jD = uO, DO = kO, aO > 1) {
              let OO = yD + aO - 1;
              OO > jD && sO(OO);
              let MO = TO + DO;
              sD.copyWithin(MO + aO, MO + 1, yD), sD.set(AD.slice(0, aO), MO), yD = OO
            } else sD[TO + DO] = AD[0]
          },
          jO = OO => {
            let SO = eD(OO, sD, DO, yD, TO, sO, ((OO, DO, TO) => {
              if (TO) return MO = !0;
              yD = DO;
              let SO = sD;
              return wO(OO), XO(), SO !== sD ? {
                position: yD,
                targetView: RD,
                target: sD
              } : yD
            }), this);
            if (0 === SO) return UO(OO);
            yD = SO
          }
      }
      useBuffer(OO) {
        sD = OO, RD = sD.dataView || (sD.dataView = new DataView(sD.buffer, sD.byteOffset, sD.byteLength)), yD = 0
      }
      set position(OO) {
        yD = OO
      }
      get position() {
        return yD
      }
      set buffer(OO) {
        sD = OO
      }
      get buffer() {
        return sD
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function ND(OO, DO, MO, TO) {
      let SO = OO.byteLength;
      if (SO + 1 < 256) {
        var {
          target: HO,
          position: IO
        } = MO(4 + SO);
        HO[IO++] = 199, HO[IO++] = SO + 1
      } else if (SO + 1 < 65536) {
        var {
          target: HO,
          position: IO
        } = MO(5 + SO);
        HO[IO++] = 200, HO[IO++] = SO + 1 >> 8, HO[IO++] = SO + 1 & 255
      } else {
        var {
          target: HO,
          position: IO,
          targetView: uO
        } = MO(7 + SO);
        HO[IO++] = 201, uO.setUint32(IO, SO + 1), IO += 4
      }
      HO[IO++] = 116, HO[IO++] = DO, OO.buffer || (OO = new Uint8Array(OO)), HO.set(new Uint8Array(OO.buffer, OO.byteOffset, OO.byteLength), IO)
    }

    function lD(OO, DO) {
      let MO = OO.byteLength;
      var TO, SO;
      if (MO < 256) {
        var {
          target: TO,
          position: SO
        } = DO(MO + 2);
        TO[SO++] = 196, TO[SO++] = MO
      } else if (MO < 65536) {
        var {
          target: TO,
          position: SO
        } = DO(MO + 3);
        TO[SO++] = 197, TO[SO++] = MO >> 8, TO[SO++] = 255 & MO
      } else {
        var {
          target: TO,
          position: SO,
          targetView: HO
        } = DO(MO + 5);
        TO[SO++] = 198, HO.setUint32(SO, MO), SO += 4
      }
      TO.set(OO, SO)
    }

    function dD(OO, DO, MO, TO) {
      let SO = OO.length;
      switch (SO) {
        case 1:
          DO[MO++] = 212;
          break;
        case 2:
          DO[MO++] = 213;
          break;
        case 4:
          DO[MO++] = 214;
          break;
        case 8:
          DO[MO++] = 215;
          break;
        case 16:
          DO[MO++] = 216;
          break;
        default:
          SO < 256 ? (DO[MO++] = 199, DO[MO++] = SO) : SO < 65536 ? (DO[MO++] = 200, DO[MO++] = SO >> 8, DO[MO++] = 255 & SO) : (DO[MO++] = 201, DO[MO++] = SO >> 24, DO[MO++] = SO >> 16 & 255, DO[MO++] = SO >> 8 & 255, DO[MO++] = 255 & SO)
      }
      return DO[MO++] = TO, DO.set(OO, MO), MO += SO
    }

    function qD(OO, DO, MO) {
      if (iD.length > 0) {
        RD.setUint32(iD.position + OO, yD + MO - iD.position - OO), iD.stringsPosition = yD - OO;
        let TO = iD;
        iD = null, DO(TO[0]), DO(TO[1])
      }
    }

    function hD(OO) {
      if (OO.Class) {
        if (!OO.pack && !OO.write) throw new Error("Extension has no pack or write function");
        if (OO.pack && !OO.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        xD.unshift(OO.Class), PD.unshift(OO)
      }! function(OO) {
        OO.unpack ? pO[OO.type] = OO.unpack : pO[OO.type] = OO
      }(OO)
    }

    function rD(OO, DO) {
      return OO.isCompatible = OO => {
        let MO = !OO || (DO.lastNamedStructuresLength || 0) === OO.length;
        return MO || DO._mergeStructures(OO), MO
      }, OO
    }
    xD = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, CO], PD = [{
      pack(OO, DO, MO) {
        let TO = OO.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === OO.getMilliseconds()) && TO >= 0 && TO < 4294967296) {
          let {
            target: OO,
            targetView: MO,
            position: SO
          } = DO(6);
          OO[SO++] = 214, OO[SO++] = 255, MO.setUint32(SO, TO)
        } else if (TO > 0 && TO < 4294967296) {
          let {
            target: MO,
            targetView: SO,
            position: HO
          } = DO(10);
          MO[HO++] = 215, MO[HO++] = 255, SO.setUint32(HO, 4e6 * OO.getMilliseconds() + (TO / 1e3 / 4294967296 | 0)), SO.setUint32(HO + 4, TO)
        } else if (isNaN(TO)) {
          if (this.onInvalidDate) return DO(0), MO(this.onInvalidDate());
          let {
            target: OO,
            targetView: TO,
            position: SO
          } = DO(3);
          OO[SO++] = 212, OO[SO++] = 255, OO[SO++] = 255
        } else {
          let {
            target: MO,
            targetView: SO,
            position: HO
          } = DO(15);
          MO[HO++] = 199, MO[HO++] = 12, MO[HO++] = 255, SO.setUint32(HO, 1e6 * OO.getMilliseconds()), SO.setBigInt64(HO + 4, BigInt(Math.floor(TO)))
        }
      }
    }, {
      pack(OO, DO, MO) {
        if (this.setAsEmptyObject) return DO(0), MO({});
        let TO = Array.from(OO),
          {
            target: SO,
            position: HO
          } = DO(this.moreTypes ? 3 : 0);
        this.moreTypes && (SO[HO++] = 212, SO[HO++] = 115, SO[HO++] = 0), MO(TO)
      }
    }, {
      pack(OO, DO, MO) {
        let {
          target: TO,
          position: SO
        } = DO(this.moreTypes ? 3 : 0);
        this.moreTypes && (TO[SO++] = 212, TO[SO++] = 101, TO[SO++] = 0), MO([OO.name, OO.message, OO.cause])
      }
    }, {
      pack(OO, DO, MO) {
        let {
          target: TO,
          position: SO
        } = DO(this.moreTypes ? 3 : 0);
        this.moreTypes && (TO[SO++] = 212, TO[SO++] = 120, TO[SO++] = 0), MO([OO.source, OO.flags])
      }
    }, {
      pack(OO, DO) {
        this.moreTypes ? ND(OO, 16, DO) : lD(CD ? Buffer.from(OO) : new Uint8Array(OO), DO)
      }
    }, {
      pack(OO, DO) {
        let MO = OO.constructor;
        MO !== KD && this.moreTypes ? ND(OO, MD.indexOf(MO.name), DO) : lD(OO, DO)
      }
    }, {
      pack(OO, DO) {
        let {
          target: MO,
          position: TO
        } = DO(1);
        MO[TO] = 193
      }
    }];
    let cD = new fD({
      useRecords: !1
    });
    const JD = cD.pack,
      BD = cD.pack,
      mD = fD,
      {
        NEVER: FD,
        ALWAYS: tD,
        DECIMAL_ROUND: oD,
        DECIMAL_FIT: vD
      } = zD,
      VD = 512,
      bD = 1024,
      GD = 2048;
    const nD = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!OO || "object" !== typeof OO) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const MO = new jO(DO);
        let TO;
        const SO = OO => {
          let DO;
          TO && (OO = Buffer.concat([TO, OO]), TO = void 0);
          try {
            DO = MO.unpackMultiple(OO)
          } catch (SO) {
            if (!SO.incomplete) throw SO;
            TO = OO.slice(SO.lastPosition), DO = SO.values
          }
          return DO
        };
        return "function" === typeof OO[Symbol.iterator] ? function*() {
          for (const DO of OO) yield* SO(DO)
        }() : "function" === typeof OO[Symbol.asyncIterator] ? async function*() {
          for await (const DO of OO) yield* SO(DO)
        }(): void 0
      },
      OM = function(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (OO && "object" === typeof OO) {
          if ("function" === typeof OO[Symbol.iterator]) return function*(OO, DO) {
            const MO = new fD(DO);
            for (const TO of OO) yield MO.pack(TO)
          }(OO, DO);
          if ("function" === typeof OO.then || "function" === typeof OO[Symbol.asyncIterator]) return async function*(OO, DO) {
            const MO = new fD(DO);
            for await (const TO of OO) yield MO.pack(TO)
          }(OO, DO);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      DM = !1,
      MM = !0
  },
  13158: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      $changes: () => PO,
      $childType: () => xO,
      $decoder: () => QO,
      $deleteByIndex: () => zO,
      $encoder: () => aO,
      $filter: () => LO,
      $getByIndex: () => gO,
      $numFields: () => RO,
      $refId: () => uO,
      $track: () => kO,
      $values: () => ZO,
      ArraySchema: () => MT,
      Callbacks: () => MS,
      ChangeTree: () => yM,
      CollectionSchema: () => HT,
      Decoder: () => oT,
      Encoder: () => BT,
      FieldBuilder: () => kT,
      MapSchema: () => ST,
      Metadata: () => oD,
      OPERATION: () => SO,
      Reflection: () => GT,
      ReflectionField: () => VT,
      ReflectionType: () => bT,
      Root: () => iT,
      Schema: () => eT,
      SetSchema: () => IT,
      StateCallbackStrategy: () => DS,
      StateView: () => lT,
      StreamSchema: () => uT,
      TypeContext: () => rD,
      createPool: () => SS,
      decode: () => wD,
      decodeKeyValueOperation: () => VM,
      decodeSchemaOperation: () => vM,
      defineCustomTypes: () => UD,
      defineTypes: () => AT,
      deprecated: () => UT,
      dumpChanges: () => jT,
      encode: () => DD,
      encodeArray: () => qM,
      encodeIndexedEntry: () => lM,
      encodeKeyValueOperation: () => dM,
      encodeMapEntry: () => NM,
      encodeSchemaOperation: () => fM,
      Dg: () => PT,
      fullStateOnly: () => wT,
      getDecoderStateCallbacks: () => nT,
      getEncodeDescriptor: () => OM,
      getRawChangesCallback: () => OS,
      isBuilder: () => aT,
      patchOnly: () => pT,
      registerType: () => KD,
      schema: () => RT,
      t: () => zT,
      type: () => CT,
      unreliable: () => XT,
      view: () => xT
    });
    const TO = 255;
    var SO;

    function HO(OO) {
      Object.defineProperty(OO, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(OO) {
      OO[OO.ADD = 128] = "ADD", OO[OO.REPLACE = 0] = "REPLACE", OO[OO.DELETE = 64] = "DELETE", OO[OO.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", OO[OO.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", OO[OO.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", OO[OO.CLEAR = 10] = "CLEAR", OO[OO.REVERSE = 15] = "REVERSE", OO[OO.MOVE = 32] = "MOVE", OO[OO.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", OO[OO.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(SO || (SO = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const IO = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const OO = "colyseus.symbolRegistry",
        DO = IO[OO] || (IO[OO] = Object.create(null));
      Symbol.for = function(OO) {
        return DO[OO] || (DO[OO] = Symbol(OO))
      }, Symbol.keyFor = function(OO) {
        for (const MO in DO)
          if (DO[MO] === OO) return MO
      }
    }
    const uO = Symbol.for("$refId"),
      kO = "~track",
      aO = "~encoder",
      QO = "~decoder",
      LO = "~filter",
      gO = "~getByIndex",
      zO = "~deleteByIndex",
      EO = "~resyncPrune",
      PO = Symbol.for("$changes"),
      xO = Symbol.for("$childType"),
      XO = Symbol.for("$proxyTarget"),
      pO = "~onEncodeEnd",
      wO = "~reset",
      CO = "~onDecodeEnd",
      ZO = Symbol.for("$values"),
      KO = "~builder",
      UO = "~descriptors",
      sO = "~__encodeDescriptor",
      AO = "~encoders",
      RO = "~__numFields",
      jO = "~__refTypeFieldIndexes",
      eO = "~__viewFieldIndexes",
      yO = "$__fieldIndexesByViewTag",
      iO = "~__unreliableFieldIndexes",
      YO = "~__patchOnlyFieldIndexes",
      WO = "~__fullSyncSkipIndexes",
      fO = "~__fullStateOnlyFieldIndexes",
      NO = "~__streamFieldIndexes",
      lO = "~__streamPriorities";
    let dO;
    try {
      dO = new TextEncoder
    } catch (HS) {}
    const qO = new ArrayBuffer(8),
      hO = new Int32Array(qO),
      rO = new Float32Array(qO),
      cO = new Float64Array(qO),
      JO = new BigInt64Array(qO),
      BO = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(OO, DO) {
        for (var MO = 0, TO = 0, SO = 0, HO = OO.length; SO < HO; SO++)(MO = OO.charCodeAt(SO)) < 128 ? TO += 1 : MO < 2048 ? TO += 2 : MO < 55296 || MO >= 57344 ? TO += 3 : (SO++, TO += 4);
        return TO
      };

    function mO(OO, DO, MO) {
      for (var TO = 0, SO = 0, HO = DO.length; SO < HO; SO++)(TO = DO.charCodeAt(SO)) < 128 ? OO[MO.offset++] = TO : TO < 2048 ? (OO[MO.offset] = 192 | TO >> 6, OO[MO.offset + 1] = 128 | 63 & TO, MO.offset += 2) : TO < 55296 || TO >= 57344 ? (OO[MO.offset] = 224 | TO >> 12, OO[MO.offset + 1] = 128 | TO >> 6 & 63, OO[MO.offset + 2] = 128 | 63 & TO, MO.offset += 3) : (SO++, TO = 65536 + ((1023 & TO) << 10 | 1023 & DO.charCodeAt(SO)), OO[MO.offset] = 240 | TO >> 18, OO[MO.offset + 1] = 128 | TO >> 12 & 63, OO[MO.offset + 2] = 128 | TO >> 6 & 63, OO[MO.offset + 3] = 128 | 63 & TO, MO.offset += 4)
    }

    function FO(OO, DO, MO) {
      OO[MO.offset++] = 255 & DO
    }

    function tO(OO, DO, MO) {
      OO[MO.offset++] = 255 & DO, OO[MO.offset++] = DO >> 8 & 255
    }

    function oO(OO, DO, MO) {
      OO[MO.offset++] = 255 & DO, OO[MO.offset++] = DO >> 8 & 255
    }

    function vO(OO, DO, MO) {
      OO[MO.offset++] = 255 & DO, OO[MO.offset++] = DO >> 8 & 255, OO[MO.offset++] = DO >> 16 & 255, OO[MO.offset++] = DO >> 24 & 255
    }

    function VO(OO, DO, MO) {
      const TO = DO >> 24,
        SO = DO >> 16,
        HO = DO >> 8,
        IO = DO;
      OO[MO.offset++] = 255 & IO, OO[MO.offset++] = 255 & HO, OO[MO.offset++] = 255 & SO, OO[MO.offset++] = 255 & TO
    }

    function bO(OO, DO, MO) {
      const TO = Math.floor(DO / Math.pow(2, 32));
      VO(OO, DO >>> 0, MO), VO(OO, TO, MO)
    }

    function GO(OO, DO, MO) {
      const TO = DO / Math.pow(2, 32) | 0;
      VO(OO, DO >>> 0, MO), VO(OO, TO, MO)
    }

    function nO(OO, DO, MO) {
      rO[0] = DO, vO(OO, hO[0], MO)
    }

    function OD(OO, DO, MO) {
      cO[0] = DO, vO(OO, hO[0], MO), vO(OO, hO[1], MO)
    }
    const DD = {
        int8: FO,
        uint8: function(OO, DO, MO) {
          OO[MO.offset++] = 255 & DO
        },
        int16: tO,
        uint16: oO,
        int32: vO,
        uint32: VO,
        int64: bO,
        uint64: GO,
        bigint64: function(OO, DO, MO) {
          JO[0] = BigInt.asIntN(64, DO), vO(OO, hO[0], MO), vO(OO, hO[1], MO)
        },
        biguint64: function(OO, DO, MO) {
          JO[0] = BigInt.asIntN(64, DO), vO(OO, hO[0], MO), vO(OO, hO[1], MO)
        },
        float32: nO,
        float64: OD,
        boolean: function(OO, DO, MO) {
          OO[MO.offset++] = DO ? 1 : 0
        },
        string: function(OO, DO, MO) {
          DO || (DO = "");
          let TO = BO(DO, "utf8"),
            SO = 0;
          if (TO < 32) OO[MO.offset++] = 160 | TO, SO = 1;
          else if (TO < 256) OO[MO.offset++] = 217, OO[MO.offset++] = TO, SO = 2;
          else if (TO < 65536) OO[MO.offset++] = 218, oO(OO, TO, MO), SO = 3;
          else {
            if (!(TO < 4294967296)) throw new Error("String too long");
            OO[MO.offset++] = 219, VO(OO, TO, MO), SO = 5
          }
          return mO(OO, DO, MO), SO + TO
        },
        number: function OO(DO, MO, TO) {
          return isNaN(MO) ? OO(DO, 0, TO) : isFinite(MO) ? MO !== (0 | MO) ? Math.abs(MO) <= 34028235e31 && (rO[0] = MO, Math.abs(Math.abs(rO[0]) - Math.abs(MO)) < 1e-4) ? (DO[TO.offset++] = 202, nO(DO, MO, TO), 5) : (DO[TO.offset++] = 203, OD(DO, MO, TO), 9) : MO >= 0 ? MO < 128 ? (DO[TO.offset++] = 255 & MO, 1) : MO < 256 ? (DO[TO.offset++] = 204, DO[TO.offset++] = 255 & MO, 2) : MO < 65536 ? (DO[TO.offset++] = 205, oO(DO, MO, TO), 3) : MO < 4294967296 ? (DO[TO.offset++] = 206, VO(DO, MO, TO), 5) : (DO[TO.offset++] = 207, GO(DO, MO, TO), 9) : MO >= -32 ? (DO[TO.offset++] = 224 | MO + 32, 1) : MO >= -128 ? (DO[TO.offset++] = 208, FO(DO, MO, TO), 2) : MO >= -32768 ? (DO[TO.offset++] = 209, tO(DO, MO, TO), 3) : MO >= -2147483648 ? (DO[TO.offset++] = 210, vO(DO, MO, TO), 5) : (DO[TO.offset++] = 211, bO(DO, MO, TO), 9) : OO(DO, MO > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, TO)
        },
        utf8Write: mO,
        utf8Length: BO
      },
      MD = new ArrayBuffer(8),
      TD = new Int32Array(MD),
      SD = new Float32Array(MD),
      HD = new Float64Array(MD),
      ID = new BigUint64Array(MD),
      uD = new BigInt64Array(MD);

    function kD(OO, DO, MO) {
      MO > OO.length - DO.offset && (MO = OO.length - DO.offset);
      for (var TO = "", SO = 0, HO = DO.offset, IO = DO.offset + MO; HO < IO; HO++) {
        var uO = OO[HO];
        if (0 !== (128 & uO))
          if (192 !== (224 & uO))
            if (224 !== (240 & uO)) {
              if (240 !== (248 & uO)) {
                console.error("decode.utf8Read(): Invalid byte " + uO + " at offset " + HO + ". Skip to end of string: " + (DO.offset + MO));
                break
              }(SO = (7 & uO) << 18 | (63 & OO[++HO]) << 12 | (63 & OO[++HO]) << 6 | 63 & OO[++HO]) >= 65536 ? (SO -= 65536, TO += String.fromCharCode(55296 + (SO >>> 10), 56320 + (1023 & SO))) : TO += String.fromCharCode(SO)
            } else TO += String.fromCharCode((15 & uO) << 12 | (63 & OO[++HO]) << 6 | 63 & OO[++HO]);
        else TO += String.fromCharCode((31 & uO) << 6 | 63 & OO[++HO]);
        else TO += String.fromCharCode(uO)
      }
      return DO.offset += MO, TO
    }

    function aD(OO, DO) {
      return QD(OO, DO) << 24 >> 24
    }

    function QD(OO, DO) {
      return OO[DO.offset++]
    }

    function LD(OO, DO) {
      return gD(OO, DO) << 16 >> 16
    }

    function gD(OO, DO) {
      return OO[DO.offset++] | OO[DO.offset++] << 8
    }

    function zD(OO, DO) {
      return OO[DO.offset++] | OO[DO.offset++] << 8 | OO[DO.offset++] << 16 | OO[DO.offset++] << 24
    }

    function ED(OO, DO) {
      return zD(OO, DO) >>> 0
    }

    function PD(OO, DO) {
      return TD[0] = zD(OO, DO), SD[0]
    }

    function xD(OO, DO) {
      return TD[0] = zD(OO, DO), TD[1] = zD(OO, DO), HD[0]
    }

    function XD(OO, DO) {
      const MO = ED(OO, DO);
      return zD(OO, DO) * Math.pow(2, 32) + MO
    }

    function pD(OO, DO) {
      const MO = ED(OO, DO);
      return ED(OO, DO) * Math.pow(2, 32) + MO
    }
    const wD = {
        utf8Read: kD,
        int8: aD,
        uint8: QD,
        int16: LD,
        uint16: gD,
        int32: zD,
        uint32: ED,
        float32: PD,
        float64: xD,
        int64: XD,
        uint64: pD,
        bigint64: function(OO, DO) {
          return TD[0] = zD(OO, DO), TD[1] = zD(OO, DO), uD[0]
        },
        biguint64: function(OO, DO) {
          return TD[0] = zD(OO, DO), TD[1] = zD(OO, DO), ID[0]
        },
        boolean: function(OO, DO) {
          return QD(OO, DO) > 0
        },
        string: function(OO, DO) {
          const MO = OO[DO.offset++];
          let TO;
          return MO < 192 ? TO = 31 & MO : 217 === MO ? TO = QD(OO, DO) : 218 === MO ? TO = gD(OO, DO) : 219 === MO && (TO = ED(OO, DO)), kD(OO, DO, TO)
        },
        number: function(OO, DO) {
          const MO = OO[DO.offset++];
          return MO < 128 ? MO : 202 === MO ? PD(OO, DO) : 203 === MO ? xD(OO, DO) : 204 === MO ? QD(OO, DO) : 205 === MO ? gD(OO, DO) : 206 === MO ? ED(OO, DO) : 207 === MO ? pD(OO, DO) : 208 === MO ? aD(OO, DO) : 209 === MO ? LD(OO, DO) : 210 === MO ? zD(OO, DO) : 211 === MO ? XD(OO, DO) : MO > 223 ? -1 * (255 - MO + 1) : void 0
        },
        stringCheck: function(OO, DO) {
          const MO = OO[DO.offset];
          return MO < 192 && MO > 160 || 217 === MO || 218 === MO || 219 === MO
        }
      },
      CD = {},
      ZD = new Map;

    function KD(OO, DO) {
      DO.constructor && (Object.prototype.hasOwnProperty.call(DO, "constructor") && null == DO.constructor[Symbol.metadata] && HO(DO.constructor), ZD.set(DO.constructor, OO), CD[OO] = DO), DO.encode && (DD[OO] = DO.encode), DO.decode && (wD[OO] = DO.decode)
    }

    function UD(OO) {
      for (const DO in OO) KD(DO, OO[DO]);
      return OO => CT(OO)
    }
    const sD = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function AD() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function RD(OO) {
      return OO._stream ??= AD()
    }

    function jD(OO, DO, MO) {
      0 === DO.activeViews.size && RD(OO).broadcastPending.add(MO)
    }

    function eD(OO, DO, MO, TO) {
      const HO = OO._stream;
      if (void 0 === HO) return !0;
      let IO = !1;
      return HO.broadcastPending.delete(TO) ? IO = !0 : HO.sentBroadcast.delete(TO) && HO.broadcastDeletes.add(TO), DO.forEachActiveView((OO => {
        const DO = HO.pendingByView.get(OO.id);
        if (DO?.has(TO)) return DO.delete(TO), void(IO = !0);
        const uO = HO.sentByView.get(OO.id);
        if (uO?.has(TO)) {
          uO.delete(TO);
          let DO = OO.changes.get(MO);
          void 0 === DO && (DO = new Map, OO.changes.set(MO, DO)), DO.set(TO, SO.DELETE)
        }
      })), IO
    }

    function yD(OO, DO) {
      const MO = OO._stream?.pendingByView;
      if (void 0 === MO) return !1;
      for (const [TO, SO] of MO)
        if (SO.size > 0 && void 0 !== DO.activeViews.get(TO)?.deref()) return !0;
      return !1
    }

    function iD(OO) {
      const DO = OO._stream;
      return void 0 !== DO && (DO.broadcastPending.size > 0 || DO.broadcastDeletes.size > 0)
    }

    function YD(OO, DO, MO) {
      const TO = RD(OO);
      let SO = TO.pendingByView.get(DO);
      void 0 === SO && (SO = new Set, TO.pendingByView.set(DO, SO)), SO.add(MO)
    }

    function WD(OO, DO) {
      const MO = OO._stream;
      void 0 !== MO && (MO.pendingByView.delete(DO), MO.sentByView.delete(DO), MO.priorityByView?.delete(DO))
    }
    const fD = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function ND(OO) {
      if (null == OO || "object" !== typeof OO) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: DO,
        max: MO
      } = OO;
      if ("number" !== typeof DO || "number" !== typeof MO || !(MO > DO) || !Number.isFinite(DO) || !Number.isFinite(MO)) throw new Error(`t.quantized(): require finite min < max (got min=${DO}, max=${MO}).`);
      const TO = OO.bits ?? 16;
      if (8 !== TO && 16 !== TO && 32 !== TO) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${TO}).`);
      const SO = OO.mode ?? "clamp";
      if ("clamp" !== SO && "wrap" !== SO) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(SO)}).`);
      const HO = "wrap" === SO,
        IO = Math.pow(2, TO);
      return {
        min: DO,
        max: MO,
        bits: TO,
        wrap: HO,
        wire: fD[TO],
        range: MO - DO,
        span: HO ? IO : DO === -MO ? IO - 2 : IO - 1
      }
    }

    function lD(OO) {
      return null !== OO && "object" === typeof OO && void 0 !== OO.quantized
    }

    function dD(OO, DO) {
      if (OO.wrap) {
        if (!Number.isFinite(DO)) return 0;
        const MO = OO.range;
        let TO = (DO - OO.min) % MO;
        TO < 0 && (TO += MO);
        const SO = OO.span;
        return Math.floor(TO / MO * SO + .5) % SO
      }
      if (DO !== DO) return 0;
      const MO = DO < OO.min ? OO.min : DO > OO.max ? OO.max : DO;
      return Math.floor((MO - OO.min) / OO.range * OO.span + .5)
    }

    function qD(OO, DO) {
      return OO.min + DO / OO.span * OO.range
    }

    function hD(OO) {
      const DO = DD[OO.wire];
      return (MO, TO, SO) => DO(MO, dD(OO, TO), SO)
    }
    class rD {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(OO) {
        const DO = Object.getPrototypeOf(OO);
        if (DO !== eT) {
          let MO = rD.inheritedTypes.get(DO);
          MO || (MO = new Set, rD.inheritedTypes.set(DO, MO)), MO.add(OO)
        }
      }
      static cache(OO) {
        let DO = rD.cachedContexts.get(OO);
        return DO || (DO = new rD(OO), rD.cachedContexts.set(OO, DO)), DO
      }
      constructor(OO) {
        OO && this.discoverTypes(OO)
      }
      has(OO) {
        return this.schemas.has(OO)
      }
      get(OO) {
        return this.types[OO]
      }
      add(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(OO) && (this.types[DO] = OO, null == OO[Symbol.metadata] && oD.initialize(OO), this.schemas.set(OO, DO), !0)
      }
      getTypeId(OO) {
        return this.schemas.get(OO)
      }
      discoverTypes(OO) {
        if (!this.add(OO)) return;
        rD.inheritedTypes.get(OO)?.forEach((OO => {
          this.discoverTypes(OO)
        }));
        let DO = OO;
        for (;
          (DO = Object.getPrototypeOf(DO)) && DO !== eT && DO !== Function.prototype;) this.discoverTypes(DO);
        const MO = OO[Symbol.metadata];
        (MO[eO] || MO[NO]) && (this.hasFilters = !0);
        for (const TO in MO) {
          const OO = MO[TO].type;
          if ("string" !== typeof OO && !lD(OO))
            if ("function" === typeof OO) this.discoverTypes(OO);
            else {
              const DO = Object.values(OO)[0];
              if ("string" === typeof DO) continue;
              this.discoverTypes(DO)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function cD(OO) {
      const DO = BD(OO);
      return DO ? {
        complexTypeKlass: CD[DO],
        childType: OO[DO]
      } : {
        complexTypeKlass: !1,
        childType: OO
      }
    }

    function JD(OO, DO) {
      const MO = mD(OO),
        TO = BD(MO),
        SO = TO && BD(MO[TO]);
      if (SO) throw new Error(`${DO?`${DO}: `:""}@colyseus/schema: nested collections are not supported ("${TO}" of "${SO}"). Collections can only hold primitive types or Schema classes, wrap the inner ${SO} in a Schema class.`);
      return MO
    }

    function BD(OO) {
      return "object" === typeof OO && null !== OO ? Object.keys(OO).find((OO => void 0 !== CD[OO])) : void 0
    }

    function mD(OO) {
      if ("object" !== typeof OO || null === OO) return OO;
      if (Array.isArray(OO)) return {
        array: mD(OO[0])
      };
      const DO = function(OO) {
        const DO = Object.keys(OO),
          MO = DO.filter((OO => /\d+/.test(OO)));
        if (MO.length > 0 && MO.length === DO.length / 2 && OO[OO[MO[0]]] == MO[0]) return "number";
        if (DO.length > 0 && DO.every((DO => OO[DO] === DO))) return "string"
      }(OO);
      if (DO) return DO;
      if (lD(OO)) return "string" === typeof OO.quantized.wire ? OO : {
        quantized: ND(OO.quantized)
      };
      if (void 0 !== OO.type) return mD(OO.type);
      const MO = BD(OO);
      return MO && (OO[MO] = mD(OO[MO])), OO
    }
    const FD = [jO, iO, YO, WO, fO, NO, AO];

    function tD(OO, DO, MO) {
      OO[DO] || Object.defineProperty(OO, DO, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), OO[DO].push(MO)
    }
    const oD = {
        addField(OO, DO, MO, TO, SO) {
          if (DO >= 63) throw new Error(`Can't define field '${MO}'.\nSchema instances may only have up to 63 fields.`);
          OO[DO] = Object.assign(OO[DO] || {}, {
            type: TO,
            index: DO,
            name: MO
          }), Object.defineProperty(OO, UO, {
            value: OO[UO] || {},
            enumerable: !1,
            configurable: !0
          }), OO[UO][MO] = SO || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(OO, RO, {
            value: DO,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(OO, MO, {
            value: DO,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof OO[DO].type || lD(OO[DO].type) || (void 0 === OO[jO] && Object.defineProperty(OO, jO, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), OO[jO].push(DO));
          const HO = OO[DO].type;
          if (HO && "object" === typeof HO && void 0 !== HO.stream) {
            if (void 0 !== HO.array) throw new Error(sD);
            OO[DO].stream = !0, OO[NO] || Object.defineProperty(OO, NO, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), OO[NO].includes(DO) || OO[NO].push(DO);
            const SO = TO?.priority;
            "function" === typeof SO && oD.setStreamPriority(OO, MO, SO)
          }
        },
        setTag(OO, DO, MO) {
          const TO = OO[DO];
          if (OO[TO].tag = MO, OO[eO] || (Object.defineProperty(OO, eO, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(OO, yO, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), OO[eO].push(TO), MO < 0) OO[yO][MO] || (OO[yO][MO] = []), OO[yO][MO].push(TO);
          else
            for (let SO = MO; SO > 0; SO &= SO - 1) {
              const DO = SO & -SO;
              OO[yO][DO] || (OO[yO][DO] = []), OO[yO][DO].push(TO)
            }
        },
        setUnreliable(OO, DO) {
          const MO = OO[DO];
          if ("string" !== typeof OO[MO].type) throw new Error(`@unreliable cannot be applied to ref-type field "${DO}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          OO[MO].unreliable = !0, OO[iO] || Object.defineProperty(OO, iO, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), OO[iO].push(MO)
        },
        setPatchOnly(OO, DO) {
          const MO = OO[DO];
          if (OO[MO].fullStateOnly) throw new Error(`field "${DO}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          OO[MO].patchOnly = !0, tD(OO, YO, MO), tD(OO, WO, MO)
        },
        setDeprecated(OO, DO) {
          const MO = OO[DO];
          OO[MO].deprecated = !0, tD(OO, WO, MO), Object.defineProperty(OO, MO, {
            value: OO[MO],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(OO, DO) {
          const MO = OO[DO];
          if (OO[MO].patchOnly) throw new Error(`field "${DO}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          OO[MO].fullStateOnly = !0, tD(OO, fO, MO)
        },
        setStream(OO, DO) {
          const MO = OO[DO];
          OO[MO].stream = !0, OO[NO] || Object.defineProperty(OO, NO, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), OO[NO].push(MO)
        },
        setStreamPriority(OO, DO, MO) {
          const TO = OO[DO];
          OO[lO] || Object.defineProperty(OO, lO, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), OO[lO][TO] = MO
        },
        getStreamPriority: (OO, DO) => OO?.[lO]?.[DO],
        defineField(OO, DO, MO, TO, SO) {
          const HO = JD(SO, `${OO.name}.${TO}`),
            {
              complexTypeKlass: IO,
              childType: uO
            } = cD(HO);
          oD.addField(DO, MO, TO, HO, KT(TO, MO, uO, IO)), DO[UO][TO] && Object.defineProperty(OO.prototype, TO, DO[UO][TO]), ("string" === typeof HO || lD(HO)) && (DO[AO] || Object.defineProperty(DO, AO, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), DO[AO][MO] = "string" === typeof HO ? DD[HO] : hD(HO.quantized))
        },
        setFields(OO, DO) {
          const MO = OO.prototype.constructor;
          rD.register(MO);
          const TO = Object.getPrototypeOf(MO),
            SO = TO && TO[Symbol.metadata],
            HO = oD.initialize(MO);
          MO[kO] || (MO[kO] = eT[kO]), MO[aO] || (MO[aO] = eT[aO]), MO[QO] || (MO[QO] = eT[QO]), MO.prototype.toJSON || (MO.prototype.toJSON = eT.prototype.toJSON);
          let IO = HO[RO] ?? (SO && SO[RO]) ?? -1;
          IO++, HO[AO] || Object.defineProperty(HO, AO, {
            value: SO?.[AO] ? [...SO[AO]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const uO in DO) {
            if (void 0 !== HO[uO]) throw new Error(`@colyseus/schema: Duplicate '${uO}' definition on '${MO.name||"(anonymous)"}'.`);
            oD.defineField(MO, HO, IO, uO, DO[uO]), IO++
          }
          return OO
        },
        isDeprecated: (OO, DO) => !0 === OO[DO].deprecated,
        initialize(OO) {
          const DO = Object.getPrototypeOf(OO),
            MO = DO[Symbol.metadata];
          let TO = OO[Symbol.metadata] ?? Object.create(null);
          if (DO !== eT && TO === MO && (TO = Object.create(null), MO)) {
            Object.setPrototypeOf(TO, MO), Object.defineProperty(TO, RO, {
              value: MO[RO],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== MO[eO] && (Object.defineProperty(TO, eO, {
              value: [...MO[eO]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(TO, yO, {
              value: {
                ...MO[yO]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const OO of FD) {
              const DO = MO[OO];
              void 0 !== DO && Object.defineProperty(TO, OO, {
                value: [...DO],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(TO, UO, {
              value: {
                ...MO[UO]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(OO, Symbol.metadata, {
            value: TO,
            writable: !1,
            configurable: !0
          }), TO
        },
        isValidInstance: OO => OO.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(OO.constructor[Symbol.metadata], RO),
        getFields(OO) {
          const DO = OO[Symbol.metadata],
            MO = {};
          for (let TO = 0; TO <= DO[RO]; TO++) MO[DO[TO].name] = DO[TO].type;
          return MO
        },
        hasViewTagAtIndex: (OO, DO) => OO?.[eO]?.includes(DO),
        hasUnreliableAtIndex: (OO, DO) => OO?.[iO]?.includes(DO),
        hasPatchOnlyAtIndex: (OO, DO) => OO?.[YO]?.includes(DO),
        hasFullStateOnlyAtIndex: (OO, DO) => OO?.[fO]?.includes(DO),
        hasStreamAtIndex: (OO, DO) => OO?.[NO]?.includes(DO)
      },
      vD = (OO, DO, MO) => OO(DO, MO);
    class VD {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(OO) {
        this.ops = new Uint8Array(Math.max(OO + 1, 1))
      }
      record(OO, DO) {
        const MO = this.ops[OO];
        0 === MO ? this.ops[OO] = DO : (MO === SO.DELETE || MO === SO.ADD && DO === SO.DELETE_AND_ADD) && (this.ops[OO] = SO.DELETE_AND_ADD), OO < 32 ? this.dirtyLow |= 1 << OO : this.dirtyHigh |= 1 << OO - 32
      }
      recordDelete(OO, DO) {
        this.ops[OO] = DO, OO < 32 ? this.dirtyLow |= 1 << OO : this.dirtyHigh |= 1 << OO - 32
      }
      recordRaw(OO, DO) {
        this.record(OO, DO)
      }
      operationAt(OO) {
        const DO = this.ops[OO];
        return 0 === DO ? void 0 : DO
      }
      setOperationAt(OO, DO) {
        this.ops[OO] = DO
      }
      forEach(OO) {
        this.forEachWithCtx(OO, vD)
      }
      forEachWithCtx(OO, DO) {
        let MO = this.dirtyLow,
          TO = this.dirtyHigh;
        const SO = this.ops;
        for (; 0 !== MO;) {
          const TO = MO & -MO,
            HO = 31 - Math.clz32(TO);
          MO ^= TO, DO(OO, HO, SO[HO])
        }
        for (; 0 !== TO;) {
          const MO = TO & -TO,
            HO = 31 - Math.clz32(MO) + 32;
          TO ^= MO, DO(OO, HO, SO[HO])
        }
      }
      size() {
        return GD(this.dirtyLow) + GD(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class bD {
      Fy = new Map;
      pureOps = [];
      record(OO, DO) {
        const MO = this.Fy.get(OO);
        void 0 === MO ? this.Fy.set(OO, DO) : (MO === SO.DELETE || MO === SO.ADD && DO === SO.DELETE_AND_ADD) && this.Fy.set(OO, SO.DELETE_AND_ADD)
      }
      recordDelete(OO, DO) {
        this.Fy.set(OO, DO)
      }
      recordRaw(OO, DO) {
        this.Fy.set(OO, DO)
      }
      recordPure(OO) {
        this.pureOps.push([this.Fy.size, OO])
      }
      operationAt(OO) {
        return this.Fy.get(OO)
      }
      setOperationAt(OO, DO) {
        this.Fy.has(OO) && this.Fy.set(OO, DO)
      }
      forEach(OO) {
        this.forEachWithCtx(OO, vD)
      }
      forEachWithCtx(OO, DO) {
        const MO = this.pureOps;
        if (MO.length > 0) {
          let TO = 0,
            SO = 0;
          for (const [HO, IO] of this.Fy) {
            for (; TO < MO.length && MO[TO][0] <= SO;) {
              const SO = MO[TO++][1];
              DO(OO, -SO, SO)
            }
            DO(OO, HO, IO), SO++
          }
          for (; TO < MO.length;) {
            const SO = MO[TO++][1];
            DO(OO, -SO, SO)
          }
        } else
          for (const [TO, SO] of this.Fy) DO(OO, TO, SO)
      }
      size() {
        return this.Fy.size + this.pureOps.length
      }
      has() {
        return this.Fy.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.Fy.clear(), this.pureOps.length = 0
      }
      shift(OO) {
        const DO = new Map;
        for (const [MO, TO] of this.Fy) DO.set(MO + OO, TO);
        this.Fy = DO
      }
    }

    function GD(OO) {
      return 16843009 * ((OO = (858993459 & (OO -= OO >>> 1 & 1431655765)) + (OO >>> 2 & 858993459)) + (OO >>> 4) & 252645135) >>> 24
    }

    function nD(OO) {
      if (void 0 === OO) return 0;
      let DO = 0;
      for (let MO = 0, TO = OO.length; MO < TO; MO++) {
        const TO = OO[MO];
        TO < 32 && (DO |= 1 << TO)
      }
      return DO
    }

    function OM(OO) {
      const DO = OO.constructor;
      if (Object.prototype.hasOwnProperty.call(DO, sO)) return DO[sO];
      const MO = DO[Symbol.metadata],
        TO = oD.isValidInstance(OO),
        SO = (MO?.[eO]?.length ?? 0) > 0,
        HO = function(OO) {
          const DO = [],
            MO = [],
            TO = [],
            SO = [],
            HO = OO?.[RO];
          if (void 0 === HO) return {
            names: DO,
            types: MO,
            tags: TO,
            encoders: SO
          };
          const IO = OO[AO];
          for (let uO = 0; uO <= HO; uO++) {
            const HO = OO[uO];
            void 0 !== HO ? (DO[uO] = HO.name, MO[uO] = HO.type, TO[uO] = HO.tag, SO[uO] = IO?.[uO]) : (DO[uO] = void 0, MO[uO] = void 0, TO[uO] = void 0, SO[uO] = void 0)
          }
          return {
            names: DO,
            types: MO,
            tags: TO,
            encoders: SO
          }
        }(MO),
        IO = TO && !SO ? void 0 : DO[LO],
        uO = {
          encoder: DO[aO],
          filter: IO,
          metadata: MO,
          isSchema: TO,
          filterBitmask: TO ? nD(MO?.[eO]) : 0,
          hasAnyFullStateOnly: (MO?.[fO]?.length ?? 0) > 0,
          hasAnyUnreliable: (MO?.[iO]?.length ?? 0) > 0,
          hasAnyStream: (MO?.[NO]?.length ?? 0) > 0,
          hasAnyView: SO,
          fullStateOnlyBitmask: nD(MO?.[fO]),
          unreliableBitmask: nD(MO?.[iO]),
          streamBitmask: nD(MO?.[NO]),
          names: HO.names,
          types: HO.types,
          tags: HO.tags,
          encoders: HO.encoders
        };
      return Object.defineProperty(DO, sO, {
        value: uO,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), uO
    }

    function DM(OO, DO) {
      if (void 0 !== OO.parentRef && DO(OO.parentRef, OO._parentIndex)) return !0;
      for (let MO = OO.extraParents; void 0 !== MO; MO = MO.next)
        if (DO(MO.ref, MO.index)) return !0;
      return !1
    }
    const MM = (OO, DO) => {
        OO.isFieldUnreliable(DO) ? OO.ensureUnreliableRecorder().record(DO, SO.ADD) : OO.record(DO, SO.ADD)
      },
      TM = (OO, DO) => OO(DO);

    function SM(OO, DO, MO) {
      const TO = OO.refTarget;
      if (void 0 !== TO[xO]) {
        if (OO.isPatchOnly) return;
        if (Array.isArray(TO.items)) {
          const OO = TO.items;
          for (let TO = 0, SO = OO.length; TO < SO; TO++) void 0 !== OO[TO] && MO(DO, TO)
        } else if (void 0 !== TO.journal)
          for (const [OO, SO] of TO.journal.keyByIndex) TO.$items.has(SO) && MO(DO, OO);
        else if (void 0 !== TO.$items)
          for (const OO of TO.$items.keys()) MO(DO, OO)
      } else {
        const SO = OO.metadata;
        if (!SO) return;
        const HO = SO[RO] ?? -1,
          IO = SO[WO],
          uO = OO.encDescriptor.names;
        for (let OO = 0; OO <= HO; OO++) {
          const SO = uO[OO];
          if (void 0 === SO) continue;
          if (IO && IO.includes(OO)) continue;
          const HO = TO[SO];
          void 0 !== HO && null !== HO && MO(DO, OO)
        }
      }
    }

    function HM(OO, DO, MO, TO) {
      ! function(OO, DO, MO) {
        if (!DO) return;
        const TO = DO[PO],
          SO = !TO._isSchema;
        let HO;
        SO ? (DO = TO.parent, MO = TO.parentIndex, HO = DO?.[PO].metadata) : HO = TO.metadata;
        const IO = (HO?.[YO]?.includes(MO) ? sM : 0) | (HO?.[fO]?.includes(MO) ? AM : 0),
          uO = TO.flags & eM | IO,
          kO = OO.flags;
        OO.flags = kO | uO;
        uO & ~kO & AM && (OO.reset(), OO.unreliableRecorder?.reset());
        const aO = OO.root?.types;
        if (!aO?.hasFilters) return;
        const QO = HO?.[eO]?.includes(MO) ?? !1,
          LO = HO?.[NO]?.includes(MO) ?? !1,
          gO = TO.isFiltered || QO || LO;
        if (OO.isFiltered = gO, LO && !SO) {
          OO.isStreamCollection = !0;
          const DO = RD(OO.ref);
          if (void 0 === DO.priority) {
            const OO = oD.getStreamPriority(HO, MO);
            void 0 !== OO && (DO.priority = OO)
          }
          OO.root?.registerStream(OO.ref)
        }
        if (gO) {
          const DO = uM(OO);
          OO.isVisibilitySharedWithParent = TO.isFiltered && DO && !LO && (!QO || SO && HO[MO].tag !== ET)
        }
      }(OO, DO, MO), OO.isFullStateOnly || (OO.has() && OO.root?.enqueueChangeTree(OO), OO.unreliableRecorder?.has() && OO.root?.enqueueUnreliable(OO), OO.has() || OO.unreliableRecorder?.has() || OO.root?.enqueueChangeTree(OO))
    }

    function IM(OO) {
      const DO = OO.pendingFilterRefresh;
      for (let MO = 0; MO < DO.length; MO++) {
        const OO = DO[MO];
        0 !== (OO.flags & jM) && kM(OO)
      }
      DO.length = 0
    }

    function uM(OO) {
      return OO._isSchema || "string" !== typeof OO.refTarget[xO]
    }

    function kM(OO) {
      OO.flags &= ~jM;
      const DO = OO.root;
      if (void 0 === DO || void 0 === OO.parentRef) return;
      const MO = uM(OO);
      let TO = zM(OO, OO.parentRef, OO._parentIndex, MO);
      for (let HO = OO.extraParents; void 0 !== HO && TO !== gM; HO = HO.next) TO |= zM(OO, HO.ref, HO.index, MO);
      if (0 === TO) return;
      OO.isVisibilitySharedWithParent = 0 !== (TO & LM);
      const SO = 0 === (TO & QM);
      SO !== OO.isFiltered && (OO.isFiltered = SO, SO || OO.isFullStateOnly || (OO.forEachLiveWithCtx(OO, MM), OO.has() && DO.enqueueChangeTree(OO), OO.unreliableRecorder?.has() && DO.enqueueUnreliable(OO)), OO.forEachChildWithCtx(OO, EM))
    }
    const aM = 1,
      QM = 2,
      LM = 4,
      gM = aM | QM | LM;

    function zM(OO, DO, MO, TO) {
      const SO = DO[PO];
      if (SO.root !== OO.root || ! function(OO, DO, MO) {
          const TO = DO.refTarget;
          if (DO.isArray) {
            const DO = TO.items,
              SO = DO[MO];
            if (void 0 !== SO && SO[PO] === OO) return !0;
            for (let MO = 0, TO = DO.length; MO < TO; MO++) {
              const TO = DO[MO];
              if (void 0 !== TO && TO[PO] === OO) return !0
            }
            return !1
          }
          const SO = DO.getValue(MO);
          return void 0 !== SO && SO[PO] === OO
        }(OO, SO, MO)) return 0;
      SO.flags & jM && kM(SO);
      let HO = aM;
      if (SO._isSchema) {
        void 0 !== SO.encDescriptor.tags[MO] || SO.isFieldStream(MO) || (SO.isFiltered ? TO && (HO |= LM) : HO |= QM)
      } else if (SO.isFiltered) {
        if (TO && !SO.isStreamCollection) {
          const OO = SO.parent?.[PO];
          (OO?._isSchema ? OO.encDescriptor.tags[SO.parentIndex] : void 0) !== ET && (HO |= LM)
        }
      } else HO |= QM;
      return HO
    }
    const EM = (OO, DO, MO) => {
      kM(DO)
    };

    function PM(OO, DO, MO, TO) {
      if (OO.addParent(DO, TO), !MO) return;
      const SO = MO.add(OO);
      MO !== OO.root && (OO.root = MO, HM(OO, DO, TO));
      const HO = DO?.[PO];
      if (void 0 !== HO && void 0 !== HO.subscribedViews && void 0 !== DO[xO] && function(OO, DO, MO, TO) {
          const SO = OO.subscribedViews;
          if (void 0 === SO) return;
          const HO = OO.isStreamCollection,
            IO = HO ? OO.ref : void 0,
            uO = HO ? void 0 : MO[PO];
          for (let kO = 0, aO = SO.length; kO < aO; kO++) {
            let OO = SO[kO];
            for (; 0 !== OO;) {
              const MO = OO & -OO;
              OO ^= MO;
              const aO = 32 * kO + (31 - Math.clz32(MO)),
                QO = TO.activeViews.get(aO),
                LO = QO?.deref();
              void 0 !== LO ? HO ? YD(IO, aO, DO) : void 0 !== uO && LO.markVisible(uO) : SO[kO] &= ~MO
            }
          }
        }(HO, TO, OO.ref, MO), SO) {
        let DO = wM[CM];
        void 0 === DO && (DO = {
          parentRef: void 0,
          root: void 0
        }, wM[CM] = DO), DO.parentRef = OO.ref, DO.root = MO, CM++, XM(OO, DO, ZM), CM--
      }
    }

    function xM(OO, DO, MO) {
      OO(DO, MO)
    }

    function XM(OO, DO, MO) {
      const TO = OO.refTarget;
      if (TO[xO]) {
        if ("string" !== typeof TO[xO]) {
          const OO = TO.items;
          if (void 0 !== OO)
            for (let TO = 0, SO = OO.length; TO < SO; TO++) {
              const SO = OO[TO];
              SO && MO(DO, SO[PO], TO)
            } else {
              const OO = TO.$items,
                SO = TO._collectionIndexes;
              for (const TO of OO.keys()) {
                const HO = OO.get(TO);
                HO && MO(DO, HO[PO], SO?.[TO] ?? TO)
              }
            }
        }
      } else {
        const SO = OO.metadata,
          HO = SO?.[jO];
        if (!HO) return;
        const IO = OO.encDescriptor.names;
        for (let OO = 0, uO = HO.length; OO < uO; OO++) {
          const SO = HO[OO],
            uO = TO[IO[SO]];
          uO && MO(DO, uO[PO], SO)
        }
      }
    }

    function pM(OO, DO, MO) {
      DO.root !== OO ? DO.setRoot(OO) : OO.add(DO)
    }
    const wM = [];
    let CM = 0;

    function ZM(OO, DO, MO) {
      if (DO.root === OO.root) return OO.root.add(DO), void OO.root.moveNextToParent(DO);
      DO.setParent(OO.parentRef, OO.root, MO)
    }

    function KM(OO, DO, MO) {
      const TO = (3 & MO) << 3;
      return MO < 4 ? OO >>> TO & 255 : DO >>> TO & 255
    }
    const UM = (OO, DO, MO) => OO(DO, MO);
    const sM = 16,
      AM = 32,
      RM = 128,
      jM = 256,
      eM = sM | AM;
    class yM {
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
      set isFiltered(OO) {
        this.flags = OO ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(OO) {
        this.flags = OO ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(OO) {
        this.flags = OO ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(OO) {
        this.flags = OO ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & sM)
      }
      set isPatchOnly(OO) {
        this.flags = OO ? this.flags | sM : this.flags & ~sM
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & AM)
      }
      set isFullStateOnly(OO) {
        this.flags = OO ? this.flags | AM : this.flags & ~AM
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(OO) {
        this.flags = OO ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & RM)
      }
      set needsRestage(OO) {
        this.flags = OO ? this.flags | RM : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new VD(this.metadata?.[RO] ?? 0) : new bD), this.unreliableRecorder
      }
      isFieldUnreliable(OO) {
        const DO = this.encDescriptor;
        return !!DO.hasAnyUnreliable && (OO < 32 ? 0 !== (DO.unreliableBitmask & 1 << OO) : oD.hasUnreliableAtIndex(this.metadata, OO))
      }
      isFieldFullStateOnly(OO) {
        if (this.isFullStateOnly) return !0;
        const DO = this.encDescriptor;
        return !!DO.hasAnyFullStateOnly && (OO < 32 ? 0 !== (DO.fullStateOnlyBitmask & 1 << OO) : oD.hasFullStateOnlyAtIndex(this.metadata, OO))
      }
      isFieldStream(OO) {
        const DO = this.encDescriptor;
        return !!DO.hasAnyStream && (OO < 32 ? 0 !== (DO.streamBitmask & 1 << OO) : oD.hasStreamAtIndex(this.metadata, OO))
      }
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
        this.ref = OO, this.refTarget = DO;
        const MO = OM(OO);
        this.encDescriptor = MO, this.metadata = MO.metadata;
        const TO = MO.isSchema;
        if (this._isSchema = TO, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, TO) {
          const OO = this.metadata?.[RO] ?? 0;
          OO > 7 && (this.ops = new Uint8Array(OO + 1))
        } else this.collDirty = new Map
      }
      _opAt(OO) {
        const DO = this.ops;
        if (void 0 !== DO) return DO[OO];
        const MO = (3 & OO) << 3;
        return OO < 4 ? this.opsLow >>> MO & 255 : this.opsHigh >>> MO & 255
      }
      _opPut(OO, DO) {
        const MO = this.ops;
        if (void 0 !== MO) return void(MO[OO] = DO);
        const TO = (3 & OO) << 3,
          SO = ~(255 << TO);
        OO < 4 ? this.opsLow = this.opsLow & SO | DO << TO : this.opsHigh = this.opsHigh & SO | DO << TO
      }
      _markDirty(OO) {
        OO < 32 ? this.dirtyLow |= 1 << OO : this.dirtyHigh |= 1 << OO - 32
      }
      record(OO, DO) {
        if (this._isSchema) {
          const MO = this._opAt(OO);
          0 === MO ? this._opPut(OO, DO) : (MO === SO.DELETE || MO === SO.ADD && DO === SO.DELETE_AND_ADD) && this._opPut(OO, SO.DELETE_AND_ADD), this._markDirty(OO)
        } else {
          const MO = this.collDirty,
            TO = MO.get(OO);
          let HO;
          HO = void 0 === TO ? DO : TO === SO.DELETE || TO === SO.ADD && DO === SO.DELETE_AND_ADD ? SO.DELETE_AND_ADD : TO, MO.set(OO, HO)
        }
      }
      recordDelete(OO, DO) {
        this._isSchema ? (this._opPut(OO, DO), this._markDirty(OO)) : this.collDirty.set(OO, DO)
      }
      recordRaw(OO, DO) {
        this._isSchema ? (this._opPut(OO, DO), this._markDirty(OO)) : this.collDirty.set(OO, DO)
      }
      recordPure(OO) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, OO])
      }
      operationAt(OO) {
        if (this._isSchema) {
          const DO = this._opAt(OO);
          return 0 === DO ? void 0 : DO
        }
        return this.collDirty.get(OO)
      }
      setOperationAt(OO, DO) {
        if (this._isSchema) this._opPut(OO, DO);
        else {
          const MO = this.collDirty;
          MO.has(OO) && MO.set(OO, DO)
        }
      }
      forEach(OO) {
        this.forEachWithCtx(OO, UM)
      }
      forEachWithCtx(OO, DO) {
        if (this._isSchema) {
          let MO = this.dirtyLow,
            TO = this.dirtyHigh;
          const SO = this.ops;
          if (void 0 !== SO) {
            for (; 0 !== MO;) {
              const TO = MO & -MO,
                HO = 31 - Math.clz32(TO);
              MO ^= TO, DO(OO, HO, SO[HO])
            }
            for (; 0 !== TO;) {
              const MO = TO & -TO,
                HO = 31 - Math.clz32(MO) + 32;
              TO ^= MO, DO(OO, HO, SO[HO])
            }
          } else {
            const TO = this.opsLow,
              SO = this.opsHigh;
            for (; 0 !== MO;) {
              const HO = MO & -MO,
                IO = 31 - Math.clz32(HO);
              MO ^= HO, DO(OO, IO, KM(TO, SO, IO))
            }
          }
          return
        }
        const MO = this.collDirty,
          TO = this.collPureOps;
        if (void 0 !== TO && TO.length > 0) {
          let SO = 0,
            HO = 0;
          for (const [IO, uO] of MO) {
            for (; SO < TO.length && TO[SO][0] <= HO;) {
              const MO = TO[SO++][1];
              DO(OO, -MO, MO)
            }
            DO(OO, IO, uO), HO++
          }
          for (; SO < TO.length;) {
            const MO = TO[SO++][1];
            DO(OO, -MO, MO)
          }
        } else
          for (const [SO, HO] of MO) DO(OO, SO, HO)
      }
      size() {
        return this._isSchema ? GD(this.dirtyLow) + GD(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(OO, DO) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const MO = this.collDirty,
          TO = new Map,
          HO = !this.paused && !this.isFullStateOnly;
        if (OO > 0)
          for (const [SO, IO] of MO) SO < OO && TO.set(SO, IO);
        if (HO)
          for (let IO = 0; IO < DO; IO++) TO.set(OO + IO, SO.ADD);
        for (const [SO, IO] of MO) SO >= OO && TO.set(SO + DO, IO);
        this.collDirty = TO, HO && this.root?.enqueueChangeTree(this)
      }
      removeAt(OO, DO) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const MO = this.collDirty,
          TO = OO + DO;
        let SO = !1;
        for (const IO of MO.keys())
          if (IO >= TO) {
            SO = !0;
            break
          } if (!SO) {
          for (let DO = OO; DO < TO; DO++) MO.delete(DO);
          return
        }
        const HO = new Map;
        for (const [IO, uO] of MO) IO < OO ? HO.set(IO, uO) : IO >= TO && HO.set(IO - DO, uO);
        this.collDirty = HO
      }
      unshift(OO) {
        this.insertAt(0, OO)
      }
      setRoot(OO) {
        ! function(OO, DO) {
          OO.root = DO;
          const MO = DO.add(OO);
          HM(OO, OO.parent, OO.parentIndex), MO && XM(OO, DO, pM)
        }(this, OO)
      }
      setParent(OO, DO, MO) {
        PM(this, OO, DO, MO)
      }
      forEachChild(OO) {
        XM(this, OO, xM)
      }
      forEachChildWithCtx(OO, DO) {
        XM(this, OO, DO)
      }
      forEachLive(OO) {
        SM(this, OO, TM)
      }
      forEachLiveWithCtx(OO, DO) {
        SM(this, OO, DO)
      }
      operation(OO) {
        this.paused || this.isFullStateOnly || (this.recordPure(OO), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(OO, DO, MO) {
        if (!this.paused && !this.isFieldFullStateOnly(OO)) {
          if (this.isFieldUnreliable(OO) && !this.isNew) {
            const TO = this.ensureUnreliableRecorder();
            return MO ? TO.recordRaw(OO, DO) : TO.record(OO, DO), void this.root?.enqueueUnreliable(this)
          }
          MO ? this.recordRaw(OO, DO) : this.record(OO, DO), this.root?.enqueueChangeTree(this)
        }
      }
      change(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO.ADD;
        this._routeAndRecord(OO, DO, !1)
      }
      indexedOperation(OO, DO) {
        this._routeAndRecord(OO, DO, !0)
      }
      getChange(OO) {
        return this.operationAt(OO)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(OO) {
        const DO = this.paused;
        this.paused = !0;
        try {
          return OO()
        } finally {
          this.paused = DO
        }
      }
      markDirty(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SO.ADD;
        const MO = this.paused;
        this.paused = !1;
        try {
          this.change(OO, DO)
        } finally {
          this.paused = MO
        }
      }
      getValue(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[gO](OO, DO)
      }
      delete(OO, DO) {
        if (void 0 === OO) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${OO}'`)
          } catch (HS) {
            console.warn(HS)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(OO)) return this.getValue(OO);
        const MO = this.isFieldUnreliable(OO) && !this.isNew;
        MO ? this.ensureUnreliableRecorder().recordDelete(OO, DO ?? SO.DELETE) : this.recordDelete(OO, DO ?? SO.DELETE);
        const TO = this.getValue(OO);
        return TO && TO[PO] && this.root?.remove(TO[PO]), MO ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), TO
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[pO]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[pO]?.()
      }
      discard() {
        this._isSchema || this.refTarget[pO]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const OO = OO => {
          if (OO < 0) return;
          const DO = this.getValue(OO);
          DO && DO[PO] && DO[PO].discardAll()
        };
        this.forEach(OO), this.unreliableRecorder?.forEach(OO), this.discard()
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
      addParent(OO, DO) {
        ! function(OO, DO, MO) {
          if (OO.parentRef) {
            if (OO.parentRef[PO] === DO[PO]) return void(OO._parentIndex = MO);
            if (DM(OO, ((OO, MO) => OO[PO] === DO[PO]))) return void(OO._parentIndex = MO)
          }
          void 0 === OO.parentRef ? (OO.parentRef = DO, OO._parentIndex = MO) : (OO.extraParents = {
            ref: OO.parentRef,
            index: OO._parentIndex,
            next: OO.extraParents
          }, OO.parentRef = DO, OO._parentIndex = MO)
        }(this, OO, DO)
      }
      setParentIndex(OO, DO) {
        ! function(OO, DO, MO) {
          if (void 0 !== OO.extraParents)
            if (OO.parentRef[PO] !== DO[PO]) {
              for (let TO = OO.extraParents; void 0 !== TO; TO = TO.next)
                if (TO.ref[PO] === DO[PO]) return void(TO.index = MO)
            } else OO._parentIndex = MO;
          else OO._parentIndex = MO
        }(this, OO, DO)
      }
      removeParent() {
        return function(OO, DO) {
          if (OO.parentRef && OO.parentRef[PO] === DO[PO]) return OO.extraParents ? (OO.parentRef = OO.extraParents.ref, OO._parentIndex = OO.extraParents.index, OO.extraParents = OO.extraParents.next) : (OO.parentRef = void 0, OO._parentIndex = void 0), !0;
          let MO = OO.extraParents,
            TO = null;
          for (; MO;) {
            if (MO.ref[PO] === DO[PO]) return TO ? TO.next = MO.next : OO.extraParents = MO.next, !0;
            TO = MO, MO = MO.next
          }
          return void 0 === OO.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(OO) {
        return function(OO, DO) {
          if (void 0 !== OO.parentRef && DO(OO.parentRef, OO._parentIndex)) return {
            ref: OO.parentRef,
            index: OO._parentIndex
          };
          for (let MO = OO.extraParents; void 0 !== MO; MO = MO.next)
            if (DO(MO.ref, MO.index)) return {
              ref: MO.ref,
              index: MO.index
            }
        }(this, OO)
      }
      hasParent(OO) {
        return DM(this, OO)
      }
      indexInParent(OO) {
        return function(OO, DO) {
          if (OO.parentRef && OO.parentRef[PO] === DO[PO]) return OO._parentIndex;
          for (let MO = OO.extraParents; void 0 !== MO; MO = MO.next)
            if (MO.ref[PO] === DO[PO]) return MO.index
        }(this, OO)
      }
      getAllParents() {
        return function(OO) {
          const DO = [];
          OO.parentRef && DO.push({
            ref: OO.parentRef,
            index: OO._parentIndex
          });
          let MO = OO.extraParents;
          for (; MO;) DO.push({
            ref: MO.ref,
            index: MO.index
          }), MO = MO.next;
          return DO
        }(this)
      }
    }
    class iM {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(OO) {
        this.ref = OO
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
      untracked(OO) {
        return OO()
      }
      markDirty() {}
      forEachChild(OO) {
        const DO = this.ref;
        if (DO[xO]) {
          if ("string" !== typeof DO[xO])
            for (const [MO, TO] of DO.entries()) TO && OO(TO[PO], DO._collectionIndexes?.[MO] ?? MO);
          return
        }
        const MO = DO.constructor,
          TO = MO?.[Symbol.metadata];
        if (!TO) return;
        const SO = TO[jO] ?? [];
        for (let HO = 0; HO < SO.length; HO++) {
          const MO = SO[HO],
            IO = DO[TO[MO].name];
          IO && OO(IO[PO], MO)
        }
      }
      forEachChildWithCtx(OO, DO) {
        this.forEachChild(((MO, TO) => DO(OO, MO, TO)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function YM(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO;
      var MO;
      Object.defineProperty(OO, PO, {
        value: (MO = DO, new iM(MO)),
        enumerable: !1,
        writable: !0
      })
    }

    function WM(OO, DO, MO, TO, HO, IO, kO) {
      void 0 !== kO ? kO(DO, TO, IO) : "string" === typeof MO ? DD[MO]?.(DO, TO, IO) : null != MO[Symbol.metadata] ? (DD.number(DO, TO[uO], IO), (HO & SO.ADD) === SO.ADD && OO.tryEncodeTypeId(DO, MO, TO.constructor, IO)) : DD.number(DO, TO[uO], IO)
    }
    const fM = function(OO, DO, MO, TO, HO, IO, uO, kO) {
        if (DO[IO.offset++] = 255 & (TO | HO), HO === SO.DELETE) return;
        const aO = MO.encDescriptor,
          QO = MO.ref,
          LO = QO[ZO][TO] ?? QO[aO.names[TO]];
        WM(OO, DO, aO.types[TO], LO, HO, IO, aO.encoders[TO])
      },
      NM = function(OO, DO, MO, TO, HO, IO) {
        if (DO[IO.offset++] = 255 & HO, DD.number(DO, TO, IO), HO === SO.DELETE) return;
        const uO = MO.ref;
        if ((HO & SO.ADD) === SO.ADD) {
          const OO = uO.$indexes.get(TO);
          DD.string(DO, OO, IO)
        }
        WM(OO, DO, uO[xO], uO[gO](TO), HO, IO)
      },
      lM = function(OO, DO, MO, TO, HO, IO) {
        if (DO[IO.offset++] = 255 & HO, DD.number(DO, TO, IO), HO === SO.DELETE) return;
        const uO = MO.ref;
        WM(OO, DO, uO[xO], uO[gO](TO), HO, IO)
      },
      dM = function(OO, DO, MO, TO, HO, IO) {
        const uO = MO.ref;
        (HO & SO.ADD) === SO.ADD && "function" === typeof uO.set ? NM(OO, DO, MO, TO, HO, IO) : lM(OO, DO, MO, TO, HO, IO)
      },
      qM = function(OO, DO, MO, TO, HO, IO, kO, aO) {
        const QO = MO.refTarget,
          LO = QO[xO],
          zO = "string" !== typeof LO;
        let EO;
        if (aO && MO.isFiltered && zO) {
          const OO = QO.tmpItems[TO];
          if (!OO) return;
          if (EO = OO[uO], HO === SO.DELETE) HO = SO.DELETE_BY_REFID;
          else if ((HO & SO.ADD) === SO.ADD) HO = SO.ADD_BY_REFID;
          else if ((HO & SO.MOVE) === SO.MOVE) return
        } else if (HO === SO.DELETE && zO) {
          const OO = QO.tmpItems[TO];
          if (!OO) return;
          EO = OO[uO], HO = SO.DELETE_BY_REFID
        } else EO = TO;
        if (DO[IO.offset++] = 255 & HO, DD.number(DO, EO, IO), HO === SO.DELETE || HO === SO.DELETE_BY_REFID) return;
        WM(OO, DO, LO, QO[gO](TO, kO), HO, IO)
      };

    function hM(OO, DO, MO, TO, HO, IO, kO) {
      const aO = OO.resyncVisited;
      let QO = aO.get(OO.currentRefId);
      if (void 0 === QO && aO.set(OO.currentRefId, QO = new Set), QO.add(TO), void 0 !== HO && MO === SO.ADD && HO !== IO) {
        const MO = HO[uO];
        void 0 !== MO && (OO.root.removeRef(MO), kO?.push({
          ref: DO,
          refId: OO.currentRefId,
          op: SO.DELETE,
          dynamicIndex: TO,
          value: void 0,
          previousValue: HO
        }))
      }
    }

    function rM(OO, DO, MO, TO) {
      const SO = DO[uO];
      if (void 0 === SO || MO.has(SO)) return;
      MO.add(SO);
      const HO = DO.constructor[Symbol.metadata],
        IO = HO?.[jO];
      if (void 0 === IO) return;
      const kO = HO[YO];
      for (let uO = 0; uO < IO.length; uO++) {
        const SO = IO[uO];
        if (void 0 !== kO && kO.includes(SO)) continue;
        const aO = HO[SO],
          QO = DO[aO.name];
        QO && (eT.is(aO.type) ? rM(OO, QO, MO, TO) : cM(OO, QO, MO, TO))
      }
    }

    function cM(OO, DO, MO, TO) {
      const HO = DO[XO] ?? DO,
        IO = HO[uO];
      if (void 0 === IO || MO.has(IO)) return;
      MO.add(IO);
      const kO = OO.resyncVisited.get(IO);
      if (void 0 === kO) return;
      const aO = OO.root;
      HO[EO](kO, ((OO, MO) => {
        TO?.push({
          ref: DO,
          refId: IO,
          op: SO.DELETE,
          dynamicIndex: MO,
          value: void 0,
          previousValue: OO
        });
        const HO = OO?.[uO];
        void 0 !== HO && aO.removeRef(HO)
      }), (DO => {
        eT.isSchema(DO) && rM(OO, DO, MO, TO)
      }))
    }
    const JM = 1,
      BM = 2,
      mM = 3,
      FM = 4,
      tM = 5;

    function oM(OO, DO, MO, TO, HO, IO, kO, aO, QO) {
      const LO = OO.root;
      let gO;
      if ((DO & SO.DELETE) === SO.DELETE) {
        const OO = HO?.[uO];
        void 0 !== OO && LO.removeRef(OO), DO !== SO.DELETE_AND_ADD && MO[zO](TO), gO = void 0
      }
      if (DO === SO.DELETE);
      else if ("string" === typeof IO) gO = wD[IO](kO, aO);
      else if (lD(IO)) gO = function(OO, DO, MO) {
        return qD(OO, (0, wD[OO.wire])(DO, MO))
      }(IO.quantized, kO, aO);
      else if (eT.is(IO)) {
        const MO = wD.number(kO, aO);
        if (gO = LO.refs.get(MO), (DO & SO.ADD) === SO.ADD) {
          const TO = OO.getInstanceType(kO, aO, IO);
          gO || (gO = OO.createInstanceOfType(TO)), LO.addRef(MO, gO, gO !== HO || DO === SO.DELETE_AND_ADD && gO === HO)
        }
      } else {
        const MO = (EO = Object.keys(IO)[0], CD[EO]),
          TO = wD.number(kO, aO);
        null !== OO.resyncVisited && function(OO, DO) {
          const MO = OO.resyncVisited;
          MO.has(DO) || MO.set(DO, new Set)
        }(OO, TO);
        const zO = LO.refs.has(TO) ? HO || LO.refs.get(TO) : MO.constructor.initializeForDecoder();
        if (gO = zO.clone(!0), gO[xO] = Object.values(IO)[0], HO) {
          let OO = HO[uO];
          if (void 0 !== OO && TO !== OO) {
            (DO & SO.DELETE) !== SO.DELETE && LO.removeRef(OO);
            const MO = HO.entries();
            let TO;
            for (;
              (TO = MO.next()) && !TO.done;) {
              const [DO, MO] = TO.value;
              "object" === typeof MO && (OO = MO[uO]), QO?.push({
                ref: HO,
                refId: OO,
                op: SO.DELETE,
                field: DO,
                value: void 0,
                previousValue: MO
              })
            }
          }
        }
        LO.addRef(TO, gO, zO !== HO || DO === SO.DELETE_AND_ADD && zO === HO)
      }
      var EO;
      return gO
    }
    const vM = function(OO, DO, MO, TO, SO) {
        const HO = DO[MO.offset++],
          IO = TO.constructor[Symbol.metadata],
          uO = HO >> 6 << 6,
          kO = HO % (uO || 255),
          aO = IO[kO];
        if (void 0 === aO) return console.warn("@colyseus/schema: field not defined at", {
          index: kO,
          ref: TO.constructor.name,
          metadata: IO
        }), -1;
        const QO = !0 === aO.deprecated,
          LO = QO ? void 0 : TO[gO](kO),
          zO = oM(OO, uO, TO, kO, LO, aO.type, DO, MO, SO);
        QO || (null !== zO && void 0 !== zO && (TO[aO.name] = zO), LO !== zO && SO?.push({
          ref: TO,
          refId: OO.currentRefId,
          op: uO,
          field: aO.name,
          value: zO,
          previousValue: LO
        }))
      },
      VM = function(OO, DO, MO, TO, HO) {
        const IO = TO[XO] ?? TO,
          uO = DO[MO.offset++];
        if (uO === SO.CLEAR) return OO.removeChildRefs(IO, HO), void IO.clear();
        const kO = wD.number(DO, MO),
          aO = IO[xO],
          QO = IO.constructor.COLLECTION_KIND;
        let LO;
        (uO & SO.ADD) === SO.ADD ? QO === JM ? (LO = wD.string(DO, MO), IO.setIndex(kO, LO)) : LO = kO : LO = IO.getIndex(kO);
        const zO = IO[gO](kO),
          EO = oM(OO, uO, TO, kO, zO, aO, DO, MO, HO);
        if (null !== OO.resyncVisited && hM(OO, TO, uO, LO, zO, EO, HO), null !== EO && void 0 !== EO) switch (QO) {
          case JM:
            IO.$items.set(LO, EO);
            break;
          case BM:
            IO.$setAt(kO, EO, null !== OO.resyncVisited && uO === SO.ADD ? SO.REPLACE : uO);
            break;
          case mM:
          case FM:
          case tM:
            IO.$items.has(kO) || (IO.$items.set(kO, EO), "number" === typeof IO.$refId && kO >= IO.$refId && (IO.$refId = kO + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${IO.constructor?.name} \u2014 item at index ${kO} was not stored.`)
        }
        zO !== EO && HO?.push({
          ref: TO,
          refId: OO.currentRefId,
          op: uO,
          dynamicIndex: LO,
          value: EO,
          previousValue: zO
        })
      },
      bM = function(OO, DO, MO, TO, HO) {
        const IO = TO[XO] ?? TO;
        let uO, kO = DO[MO.offset++];
        if (kO === SO.CLEAR) return OO.removeChildRefs(IO, HO), void IO.clear();
        if (kO === SO.REVERSE) return void IO.items.reverse();
        if (kO === SO.DELETE_BY_REFID) {
          const kO = wD.number(DO, MO),
            aO = OO.root.refs.get(kO);
          if (void 0 === aO) return;
          if (OO.root.removeRef(kO), uO = IO.findIndex((OO => OO === aO)), -1 === uO) return;
          return IO[zO](uO), void HO?.push({
            ref: TO,
            refId: OO.currentRefId,
            op: SO.DELETE,
            dynamicIndex: uO,
            value: void 0,
            previousValue: aO
          })
        }
        if (kO === SO.ADD_BY_REFID) {
          const TO = wD.number(DO, MO),
            SO = OO.root.refs.get(TO);
          SO && (uO = IO.findIndex((OO => OO === SO))), -1 !== uO && void 0 !== uO || (uO = IO.length)
        } else uO = wD.number(DO, MO);
        const aO = IO[xO];
        let QO = uO;
        const LO = IO.items[uO],
          gO = oM(OO, kO, TO, uO, LO, aO, DO, MO, HO);
        null !== OO.resyncVisited && hM(OO, TO, kO, uO, LO, gO, HO), null !== gO && void 0 !== gO && gO !== LO && IO.$setAt(uO, gO, null !== OO.resyncVisited && kO === SO.ADD ? SO.REPLACE : kO), LO !== gO && HO?.push({
          ref: TO,
          refId: OO.currentRefId,
          op: kO,
          dynamicIndex: QO,
          value: gO,
          previousValue: LO
        })
      };
    class GM extends Error {}

    function nM(OO, DO, MO, TO) {
      if (!(OO instanceof DO)) throw new GM(`a '${DO.name}' was expected, but '${OO&&OO.constructor.name}' was provided in ${MO.constructor.name}#${TO}`)
    }
    const OT = (OO, DO) => {
        const MO = OO.toString(),
          TO = DO.toString();
        return MO < TO ? -1 : MO > TO ? 1 : 0
      },
      DT = {
        get: (OO, DO) => "symbol" === typeof DO || isNaN(DO) ? Reflect.get(OO, DO) : OO.items[DO],
        set: (OO, DO, MO) => {
          if ("symbol" !== typeof DO && !isNaN(DO)) {
            if (void 0 === MO || null === MO) OO.$deleteAt(DO);
            else {
              let TO;
              if (MO[PO]) {
                nM(MO, OO[xO], OO, DO);
                const HO = OO.items[DO];
                OO.isMovingItems ? (TO = OO.$wireIndex(Number(DO)), void 0 !== HO ? MO[PO].isNew ? OO[PO].indexedOperation(TO, SO.MOVE_AND_ADD) : (OO[PO].getChange(TO) & SO.DELETE) === SO.DELETE ? OO[PO].indexedOperation(TO, SO.DELETE_AND_MOVE) : OO[PO].indexedOperation(TO, SO.MOVE) : MO[PO].isNew && OO[PO].indexedOperation(TO, SO.ADD), MO[PO].setParent(OO, OO[PO].root, TO)) : TO = OO.$changeAt(Number(DO), MO), void 0 !== HO && HO[PO].root?.remove(HO[PO])
              } else TO = OO.$changeAt(Number(DO), MO);
              OO.items[DO] = MO, void 0 !== TO && (OO.tmpItems[TO] = MO)
            }
            return !0
          }
          return Reflect.set(OO, DO, MO)
        },
        deleteProperty: (OO, DO) => ("number" === typeof DO ? OO.$deleteAt(DO) : delete OO[DO], !0),
        has: (OO, DO) => "symbol" === typeof DO || isNaN(Number(DO)) ? Reflect.has(OO, DO) : Reflect.has(OO.items, DO)
      };
    class MT {
      [PO];
      [uO];
      [XO];
      [xO];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[aO] = qM;
      static[QO] = bM;
      static COLLECTION_KIND = BM;
      static[LO](OO, DO, MO) {
        if (!MO) return !0;
        const TO = OO[XO] ?? OO;
        return "string" === typeof TO[xO] || MO.isChangeTreeVisible(TO.tmpItems[DO]?.[PO])
      }
      static is(OO) {
        return Array.isArray(OO) || void 0 !== OO.array
      }
      static from(OO) {
        return new MT(...Array.from(OO))
      }
      constructor() {
        this[xO] = void 0, this[XO] = this;
        const OO = new Proxy(this, DT);
        return Object.defineProperty(this, PO, {
          value: new yM(OO, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), OO
      }
      static initializeForDecoder() {
        const OO = Object.create(MT.prototype);
        OO.items = [], OO.isMovingItems = !1, OO._needsCompaction = !1, OO[xO] = void 0, OO[XO] = OO;
        const DO = new Proxy(OO, DT);
        return YM(OO, DO), DO
      }
      set length(OO) {
        0 === OO ? this.clear() : OO < this.items.length ? this.splice(OO, this.length - OO) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[PO].pause()
      }
      resumeTracking() {
        this[PO].resume()
      }
      untracked(OO) {
        return this[PO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[PO].paused
      }
      push() {
        const OO = this[XO],
          DO = OO.items,
          MO = OO.tmpItems,
          TO = OO[PO],
          HO = OO[xO];
        let IO = MO.length;
        for (let uO = 0, kO = arguments.length; uO < kO; uO++, IO++) {
          const kO = uO < 0 || arguments.length <= uO ? void 0 : arguments[uO];
          if (void 0 === kO || null === kO) return;
          "object" === typeof kO && HO && nM(kO, HO, OO, uO), TO.indexedOperation(IO, SO.ADD), DO.push(kO), MO.push(kO), kO[PO]?.setParent(this, TO.root, IO)
        }
        return IO
      }
      pop() {
        const OO = this[XO],
          DO = OO.tmpItems,
          MO = OO.deletedIndexes;
        let TO = -1;
        for (let HO = DO.length - 1; HO >= 0; HO--)
          if (!0 !== MO[HO]) {
            TO = HO;
            break
          } if (TO < 0) return;
        const SO = OO.$isUnsentAdd(TO);
        return OO[PO].delete(TO), SO ? OO.$cancelAdd(TO) : MO[TO] = !0, OO.items.pop()
      }
      at(OO) {
        return OO < 0 && (OO += this.length), this.items[OO]
      }
      $wireIndex(OO) {
        const DO = this.deletedIndexes;
        if (0 === DO.length) return OO;
        const MO = this.tmpItems;
        let TO = 0;
        for (let SO = 0; SO < MO.length; SO++)
          if (!0 !== DO[SO]) {
            if (TO === OO) return SO;
            TO++
          } return MO.length + (OO - TO)
      }
      $isUnsentAdd(OO) {
        const DO = this[PO];
        return 0 === (576 & DO.flags) && !DO.paused && "string" !== typeof this[xO] && DO.operationAt(OO) === SO.ADD
      }
      $cancelAdd(OO) {
        let DO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const MO = this[PO],
          TO = this.tmpItems[OO];
        this.tmpItems.splice(OO, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(OO, 1), MO.removeAt(OO, 1);
        const SO = TO?.[PO];
        void 0 !== SO && void 0 === SO.root && SO.removeParent(this), DO && this.$reindexChildren(OO)
      }
      $reindexChildren(OO, DO) {
        if (!this[PO].hasFilteredFields) return;
        if ("string" === typeof this[xO]) return;
        const MO = this.tmpItems,
          TO = MO.length;
        if (void 0 !== DO)
          for (; OO < TO && MO[OO] === DO[OO];) OO++;
        for (let SO = OO; SO < TO; SO++) MO[SO]?.[PO]?.setParentIndex(this, SO)
      }
      $changeAt(OO, DO) {
        if (void 0 === DO || null === DO) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[OO] === DO) return;
        const MO = void 0 !== this.items[OO] ? "object" === typeof DO ? SO.DELETE_AND_ADD : SO.REPLACE : SO.ADD,
          TO = this.$wireIndex(OO),
          HO = this[PO];
        return HO.change(TO, MO), DO[PO]?.setParent(this, HO.root, TO), TO
      }
      $deleteAt(OO, DO) {
        this[PO].delete(this.$wireIndex(OO), DO)
      }
      $setAt(OO, DO, MO) {
        MO === SO.ADD && void 0 !== this.items[OO] ? this.items.splice(OO, 0, DO) : MO === SO.DELETE_AND_MOVE ? (this.items.splice(OO, 1), this.items[OO] = DO) : (OO > this.items.length && (this._needsCompaction = !0), this.items[OO] = DO)
      }
      clear() {
        const OO = this[XO];
        if (0 === OO.items.length) return;
        const DO = OO[PO];
        DO.forEachChild(((OO, MO) => {
          DO.root?.remove(OO)
        })), DO.discard(), DO.operation(SO.CLEAR), OO.items.length = 0, OO.tmpItems.length = 0
      } [wO]() {
        const OO = this[XO] ?? this,
          DO = OO[PO];
        if (DO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const MO = OO.items;
        for (let TO = 0; TO < MO.length; TO++) MO[TO]?.[wO]?.();
        OO.items.length = 0, OO.tmpItems.length = 0, OO.deletedIndexes.length = 0, DO.recycle(), OO[uO] = void 0
      }
      concat() {
        return new MT(...this.items.concat(...arguments))
      }
      join(OO) {
        return this.items.join(OO)
      }
      reverse() {
        const OO = this[XO],
          DO = OO[PO];
        if (DO.has() || OO.deletedIndexes.length > 0) {
          const DO = OO.items.slice().reverse();
          return this.clear(), this.push(...DO), this
        }
        return DO.operation(SO.REVERSE), OO.items.reverse(), OO.tmpItems.reverse(), OO.$reindexChildren(0), this
      }
      shift() {
        const OO = this[XO],
          DO = OO.items;
        if (0 === DO.length) return;
        const MO = OO[PO],
          TO = OO.deletedIndexes;
        let HO = 0;
        for (; !0 === TO[HO];) HO++;
        const IO = OO.$isUnsentAdd(HO);
        return MO.delete(HO, SO.DELETE), IO ? OO.$cancelAdd(HO) : TO[HO] = !0, DO.shift()
      }
      slice(OO, DO) {
        const MO = new MT;
        return MO.push(...this.items.slice(OO, DO)), MO
      }
      sort() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : OT;
        const DO = this[XO];
        DO.isMovingItems = !0;
        const MO = DO[PO];
        return DO.items.sort(OO).forEach(((OO, DO) => MO.change(DO, SO.REPLACE))), DO.tmpItems.sort(OO), DO.$reindexChildren(0), DO.isMovingItems = !1, this
      }
      splice(OO, DO) {
        const MO = this[XO],
          TO = MO[PO],
          HO = MO.items,
          IO = MO.tmpItems,
          uO = MO.deletedIndexes,
          kO = HO.length,
          aO = IO.length;
        for (var QO = arguments.length, LO = new Array(QO > 2 ? QO - 2 : 0), gO = 2; gO < QO; gO++) LO[gO - 2] = arguments[gO];
        const zO = LO.length,
          EO = [];
        for (let SO = 0; SO < aO; SO++) !0 !== uO[SO] && EO.push(SO);
        let xO;
        if (kO > OO) {
          void 0 === DO && (DO = kO - OO);
          for (let HO = OO; HO < OO + DO; HO++) {
            const OO = EO[HO],
              DO = MO.$isUnsentAdd(OO);
            TO.delete(OO, SO.DELETE), DO ? (xO ??= []).push(OO) : uO[OO] = !0
          }
        } else DO = 0;
        if (zO > 0) {
          const HO = EO[OO] ?? kO,
            aO = Math.min(zO, DO);
          for (let OO = 0; OO < aO; OO++) {
            const DO = HO + OO;
            let MO;
            const kO = void 0 !== xO ? xO.indexOf(DO) : -1; - 1 !== kO ? (xO.splice(kO, 1), MO = SO.ADD) : MO = uO[DO] ? SO.DELETE_AND_ADD : SO.ADD, TO.indexedOperation(DO, MO), IO[DO] = LO[OO], uO[DO] = !1, LO[OO][PO]?.setParent(this, TO.root, DO)
          }
          const QO = zO - aO;
          if (QO > 0) {
            const OO = HO + aO;
            TO.insertAt(OO, QO);
            for (let DO = 0; DO < QO; DO++) LO[aO + DO][PO]?.setParent(this, TO.root, OO + DO);
            uO.length > 0 && uO.splice(OO, 0, ...new Array(QO).fill(!1)), IO.splice(OO, 0, ...LO.slice(aO)), MO.$reindexChildren(OO + QO)
          }
        }
        if (void 0 !== xO && xO.length > 0) {
          for (let OO = xO.length - 1; OO >= 0; OO--) MO.$cancelAdd(xO[OO], !1);
          MO.$reindexChildren(xO[0])
        }
        return TO.root?.enqueueChangeTree(TO), HO.splice(OO, DO, ...LO)
      }
      unshift() {
        const OO = this[XO],
          DO = OO[PO];
        DO.unshift(arguments.length);
        for (let TO = 0; TO < arguments.length; TO++)(TO < 0 || arguments.length <= TO ? void 0 : arguments[TO])?.[PO]?.setParent(this, DO.root, TO);
        const MO = OO.deletedIndexes;
        return MO.length > 0 && MO.unshift(...new Array(arguments.length).fill(!1)), OO.tmpItems.unshift(...arguments), OO.$reindexChildren(arguments.length), OO.items.unshift(...arguments)
      }
      indexOf(OO, DO) {
        return this.items.indexOf(OO, DO)
      }
      lastIndexOf(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(OO, DO)
      }
      every(OO, DO) {
        return this.items.every(OO, DO)
      }
      some(OO, DO) {
        return this.items.some(OO, DO)
      }
      forEach(OO, DO) {
        return this.items.forEach(OO, DO)
      }
      map(OO, DO) {
        return this.items.map(OO, DO)
      }
      filter(OO, DO) {
        return this.items.filter(OO, DO)
      }
      reduce(OO, DO) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(OO, DO) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(OO, DO) {
        return this.items.find(OO, DO)
      }
      findIndex(OO, DO) {
        return this.items.findIndex(OO, DO)
      }
      fill(OO, DO, MO) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(OO, DO, MO) {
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
        return MT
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
      includes(OO, DO) {
        return this.items.includes(OO, DO)
      }
      flatMap(OO, DO) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(OO) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(OO, DO) {
        const MO = this.items.slice();
        return OO < 0 && (OO += this.length), MO[OO] = DO, new MT(...MO)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(OO) {
        return this.items.slice().sort(OO)
      }
      toSpliced(OO, DO) {
        for (var MO = arguments.length, TO = new Array(MO > 2 ? MO - 2 : 0), SO = 2; SO < MO; SO++) TO[SO - 2] = arguments[SO];
        const HO = this.items.slice();
        return HO.splice.apply(HO, arguments), HO
      }
      shuffle() {
        return this.move((OO => {
          let DO = this.items.length;
          for (; 0 != DO;) {
            let OO = Math.floor(Math.random() * DO);
            DO--, [this[DO], this[OO]] = [this[OO], this[DO]]
          }
        }))
      }
      move(OO) {
        return this.isMovingItems = !0, OO(this), this.isMovingItems = !1, this
      } [gO](OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = this[XO] ?? this;
        return DO || MO.deletedIndexes[OO] ? MO.items[OO] : MO.tmpItems[OO] || MO.items[OO]
      } [zO](OO) {
        const DO = this[XO] ?? this;
        DO.items[OO] = void 0, DO._needsCompaction = !0
      } [pO]() {
        const OO = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, OO), this.deletedIndexes.length = 0)
      } [CO]() {
        const OO = this[XO] ?? this;
        OO._needsCompaction && (OO._needsCompaction = !1, OO.items = OO.items.filter((OO => void 0 !== OO)))
      } [EO](OO, DO, MO) {
        const TO = this[XO] ?? this,
          SO = TO.items;
        let HO = !1;
        for (let IO = 0; IO < SO.length; IO++) {
          const uO = SO[IO];
          OO.has(IO) ? MO(uO) : (HO = !0, DO(uO, IO), TO[zO](IO))
        }
        HO && TO[CO]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((OO => "function" === typeof OO.toJSON ? OO.toJSON() : OO))
      }
      clone(OO) {
        let DO;
        return OO ? (DO = new MT, DO.push(...this.items)) : DO = new MT(...this.map((OO => OO[PO] ? OO.clone() : OO))), DO
      }
    }
    KD("array", {
      constructor: MT
    });
    class TT {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(OO) {
        const DO = this.indexByKey[OO];
        return void 0 === DO ? void 0 : DO
      }
      assign(OO) {
        const DO = this.nextIndex++;
        return this.indexByKey[OO] = DO, this.keyByIndex.set(DO, OO), DO
      }
      snapshot(OO, DO) {
        (this.snapshots ??= new Map).set(OO, DO)
      }
      forgetSnapshot(OO) {
        this.snapshots?.delete(OO)
      }
      snapshotAt(OO) {
        return this.snapshots?.get(OO)
      }
      setIndex(OO, DO) {
        this.keyByIndex.set(OO, DO), this.indexByKey[DO] = OO
      }
      keyOf(OO) {
        return this.keyByIndex.get(OO)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [OO] of this.snapshots) {
            const DO = this.keyByIndex.get(OO);
            void 0 !== DO && (delete this.indexByKey[DO], this.keyByIndex.delete(OO))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class ST {
      [PO];
      [uO];
      childType;
      [xO];
      $items = new Map;
      journal = new TT;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= AD()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= AD()).priority = OO
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[aO] = NM;
      static[QO] = VM;
      static COLLECTION_KIND = JM;
      static[LO](OO, DO, MO) {
        if (!MO || "string" === typeof OO[xO]) return !0;
        const TO = OO[gO](DO) ?? OO.journal.snapshotAt(DO);
        return MO.isChangeTreeVisible(TO[PO])
      }
      static is(OO) {
        return void 0 !== OO.map
      }
      constructor(OO) {
        if (Object.defineProperty(this, PO, {
            value: new yM(this),
            enumerable: !1,
            writable: !0
          }), this[xO] = void 0, OO)
          if (OO instanceof Map || OO instanceof ST) OO.forEach(((OO, DO) => this.set(DO, OO)));
          else
            for (const DO in OO) this.set(DO, OO[DO])
      }
      static initializeForDecoder() {
        const OO = Object.create(ST.prototype);
        return OO.$items = new Map, OO.journal = new TT, OO[xO] = void 0, YM(OO), OO
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return ST
      }
      set(OO, DO) {
        if (void 0 === DO || null === DO) throw new Error(`MapSchema#set('${OO}', ${DO}): trying to set ${DO} value on '${OO}'.`);
        "object" === typeof DO && this[xO] && nM(DO, this[xO], this, OO), OO = OO.toString();
        const MO = this[PO],
          TO = void 0 !== DO[PO],
          HO = this.journal;
        let IO, uO = HO.indexOf(OO);
        if (void 0 !== uO) {
          IO = SO.REPLACE;
          const MO = this.$items.get(OO);
          if (MO === DO) return;
          TO && (IO = SO.DELETE_AND_ADD, void 0 !== MO && MO[PO].root?.remove(MO[PO])), void 0 !== HO.snapshotAt(uO) && HO.forgetSnapshot(uO)
        } else uO = HO.assign(OO), IO = SO.ADD;
        return this.$items.set(OO, DO), IO === SO.ADD && MO.isStreamCollection ? void 0 !== MO.root && jD(this, MO.root, uO) : MO.change(uO, IO), TO && DO[PO].setParent(this, MO.root, uO), this
      }
      get(OO) {
        return this.$items.get(OO)
      }
      getOrInsert(OO, DO) {
        return this.$items.has(OO) ? this.$items.get(OO) : (this.set(OO, DO), DO)
      }
      getOrInsertComputed(OO, DO) {
        if (this.$items.has(OO)) return this.$items.get(OO);
        const MO = DO(OO);
        return this.set(OO, MO), MO
      }
      delete(OO) {
        if (!this.$items.has(OO)) return !1;
        const DO = this.journal.indexOf(OO),
          MO = this.$items.get(OO),
          TO = this[PO];
        if (TO.isStreamCollection) {
          const SO = TO.root;
          let HO = !1;
          return void 0 !== SO && (HO = eD(this, SO, this[uO], DO)), void 0 !== MO?.[PO] && SO?.remove(MO[PO]), this.$items.delete(OO), HO || this.journal.snapshot(DO, MO), !0
        }
        return this.journal.snapshot(DO, MO), TO.delete(DO), this.$items.delete(OO)
      }
      clear() {
        const OO = this[PO];
        OO.discard(), OO.forEachChild(((DO, MO) => {
          OO.root?.remove(DO)
        })), this.journal.reset(), this.$items.clear(), OO.operation(SO.CLEAR)
      } [wO]() {
        const OO = this[PO];
        if (OO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((OO => OO?.[wO]?.())), this.$items.clear(), this.journal.reset(), OO.recycle(), this[uO] = void 0
      }
      has(OO) {
        return this.$items.has(OO)
      }
      forEach(OO) {
        this.$items.forEach(OO)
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
        this[PO].pause()
      }
      resumeTracking() {
        this[PO].resume()
      }
      untracked(OO) {
        return this[PO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[PO].paused
      }
      setIndex(OO, DO) {
        this.journal.setIndex(OO, DO)
      }
      getIndex(OO) {
        return this.journal.keyOf(OO)
      } [gO](OO) {
        const DO = this.journal.keyOf(OO);
        return void 0 !== DO ? this.$items.get(DO) : void 0
      } [zO](OO) {
        const DO = this.journal.keyOf(OO);
        void 0 !== DO && (this.$items.delete(DO), this.journal.keyByIndex.delete(OO))
      } [EO](OO, DO, MO) {
        let TO = null;
        if (this.$items.forEach(((SO, HO) => {
            OO.has(HO) ? MO(SO) : ((TO ??= new Set).add(HO), DO(SO, HO))
          })), null !== TO) {
          TO.forEach((OO => {
            this.$items.delete(OO), delete this.journal.indexByKey[OO]
          }));
          const OO = [];
          this.journal.keyByIndex.forEach(((DO, MO) => {
            TO.has(DO) && OO.push(MO)
          }));
          for (let DO = 0; DO < OO.length; DO++) this.journal.keyByIndex.delete(OO[DO])
        }
      } [pO]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(OO) {
        WD(this, OO)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (OO => {
          let [DO, MO] = OO;
          return [DO, "function" === typeof MO.toJSON ? MO.toJSON() : MO]
        })))
      }
      clone(OO) {
        let DO;
        return OO ? DO = Object.assign(new ST, this) : (DO = new ST, this.forEach(((OO, MO) => {
          OO[PO] ? DO.set(MO, OO.clone()) : DO.set(MO, OO)
        }))), DO
      }
    }
    KD("map", {
      constructor: ST
    });
    class HT {
      [PO];
      [uO];
      [xO];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= AD()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= AD()).priority = OO
      }
      static[aO] = lM;
      static[QO] = VM;
      static COLLECTION_KIND = FM;
      static[LO](OO, DO, MO) {
        return !MO || "string" === typeof OO[xO] || MO.isChangeTreeVisible((OO[gO](DO) ?? OO.deletedItems[DO])[PO])
      }
      static is(OO) {
        return void 0 !== OO.collection
      }
      constructor(OO) {
        Object.defineProperty(this, PO, {
          value: new yM(this),
          enumerable: !1,
          writable: !0
        }), this[xO] = void 0, OO && OO.forEach((OO => this.add(OO)))
      }
      static initializeForDecoder() {
        const OO = Object.create(HT.prototype);
        return OO.$items = new Map, OO.deletedItems = {}, OO.$refId = 0, OO[xO] = void 0, YM(OO), OO
      }
      add(OO) {
        const DO = this.$refId++,
          MO = this[PO];
        return this.$items.set(DO, OO), MO.isStreamCollection ? void 0 !== MO.root && jD(this, MO.root, DO) : MO.change(DO), void 0 !== OO[PO] && OO[PO].setParent(this, MO.root, DO), DO
      }
      at(OO) {
        const DO = Array.from(this.$items.keys())[OO];
        return this.$items.get(DO)
      }
      entries() {
        return this.$items.entries()
      }
      delete(OO) {
        const DO = this.$items.entries();
        let MO, TO;
        for (;
          (TO = DO.next()) && !TO.done;)
          if (OO === TO.value[1]) {
            MO = TO.value[0];
            break
          } if (void 0 === MO) return !1;
        const SO = this[PO];
        if (SO.isStreamCollection) {
          const OO = SO.root,
            DO = this.$items.get(MO);
          return void 0 !== OO && eD(this, OO, this[uO], MO), void 0 !== DO?.[PO] && OO?.remove(DO[PO]), this.deletedItems[MO] = DO, this.$items.delete(MO)
        }
        return this.deletedItems[MO] = SO.delete(MO), this.$items.delete(MO)
      }
      clear() {
        const OO = this[PO];
        OO.discard(), OO.forEachChild(((DO, MO) => {
          OO.root?.remove(DO)
        })), this.$items.clear(), OO.operation(SO.CLEAR)
      } [wO]() {
        const OO = this[PO];
        if (OO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((OO => OO?.[wO]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, OO.recycle(), this[uO] = void 0
      }
      has(OO) {
        return Array.from(this.$items.values()).some((DO => DO === OO))
      }
      forEach(OO) {
        this.$items.forEach(((DO, MO, TO) => OO(DO, MO, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[PO].pause()
      }
      resumeTracking() {
        this[PO].resume()
      }
      untracked(OO) {
        return this[PO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[PO].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(OO, DO) {}
      getIndex(OO) {
        return OO
      } [gO](OO) {
        return this.$items.get(OO)
      } [zO](OO) {
        this.$items.delete(OO)
      } [EO](OO, DO, MO) {
        let TO = null;
        if (this.$items.forEach(((SO, HO) => {
            OO.has(HO) ? MO(SO) : ((TO ??= []).push(HO), DO(SO, HO))
          })), null !== TO)
          for (let SO = 0; SO < TO.length; SO++) this[zO](TO[SO])
      } [pO]() {
        for (const OO in this.deletedItems) delete this.deletedItems[OO]
      }
      _dropView(OO) {
        WD(this, OO)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const OO = [];
        return this.forEach(((DO, MO) => {
          OO.push("function" === typeof DO.toJSON ? DO.toJSON() : DO)
        })), OO
      }
      clone(OO) {
        let DO;
        return OO ? DO = Object.assign(new HT, this) : (DO = new HT, this.forEach((OO => {
          OO[PO] ? DO.add(OO.clone()) : DO.add(OO)
        }))), DO
      }
    }
    KD("collection", {
      constructor: HT
    });
    class IT {
      [PO];
      [uO];
      [xO];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= AD()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= AD()).priority = OO
      }
      static[aO] = lM;
      static[QO] = VM;
      static COLLECTION_KIND = mM;
      static[LO](OO, DO, MO) {
        return !MO || "string" === typeof OO[xO] || MO.isVisible((OO[gO](DO) ?? OO.deletedItems[DO])[PO])
      }
      static is(OO) {
        return void 0 !== OO.set
      }
      constructor(OO) {
        Object.defineProperty(this, PO, {
          value: new yM(this),
          enumerable: !1,
          writable: !0
        }), this[xO] = void 0, OO && OO.forEach((OO => this.add(OO)))
      }
      static initializeForDecoder() {
        const OO = Object.create(IT.prototype);
        return OO.$items = new Map, OO.deletedItems = {}, OO.$refId = 0, OO[xO] = void 0, YM(OO), OO
      }
      add(OO) {
        if (this.has(OO)) return !1;
        const DO = this.$refId++,
          MO = this[PO];
        return this.$items.set(DO, OO), MO.isStreamCollection ? void 0 !== MO.root && jD(this, MO.root, DO) : MO.change(DO, SO.ADD), void 0 !== OO[PO] && OO[PO].setParent(this, MO.root, DO), DO
      }
      entries() {
        return this.$items.entries()
      }
      delete(OO) {
        const DO = this.$items.entries();
        let MO, TO;
        for (;
          (TO = DO.next()) && !TO.done;)
          if (OO === TO.value[1]) {
            MO = TO.value[0];
            break
          } if (void 0 === MO) return !1;
        const SO = this[PO];
        if (SO.isStreamCollection) {
          const OO = SO.root,
            DO = this.$items.get(MO);
          return void 0 !== OO && eD(this, OO, this[uO], MO), void 0 !== DO?.[PO] && OO?.remove(DO[PO]), this.deletedItems[MO] = DO, this.$items.delete(MO)
        }
        return this.deletedItems[MO] = SO.delete(MO), this.$items.delete(MO)
      }
      clear() {
        const OO = this[PO];
        OO.discard(), this.$items.clear(), OO.operation(SO.CLEAR)
      } [wO]() {
        const OO = this[PO];
        if (OO.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((OO => OO?.[wO]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, OO.recycle(), this[uO] = void 0
      }
      has(OO) {
        const DO = this.$items.values();
        let MO, TO = !1;
        for (;
          (MO = DO.next()) && !MO.done;)
          if (OO === MO.value) {
            TO = !0;
            break
          } return TO
      }
      forEach(OO) {
        this.$items.forEach(((DO, MO, TO) => OO(DO, MO, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[PO].pause()
      }
      resumeTracking() {
        this[PO].resume()
      }
      untracked(OO) {
        return this[PO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[PO].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(OO, DO) {}
      getIndex(OO) {
        return OO
      } [gO](OO) {
        return this.$items.get(OO)
      } [zO](OO) {
        this.$items.delete(OO)
      } [EO](OO, DO, MO) {
        let TO = null;
        if (this.$items.forEach(((SO, HO) => {
            OO.has(HO) ? MO(SO) : ((TO ??= []).push(HO), DO(SO, HO))
          })), null !== TO)
          for (let SO = 0; SO < TO.length; SO++) this[zO](TO[SO])
      } [pO]() {
        for (const OO in this.deletedItems) delete this.deletedItems[OO]
      }
      _dropView(OO) {
        WD(this, OO)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const OO = [];
        return this.forEach(((DO, MO) => {
          OO.push("function" === typeof DO.toJSON ? DO.toJSON() : DO)
        })), OO
      }
      clone(OO) {
        let DO;
        return OO ? DO = Object.assign(new IT, this) : (DO = new IT, this.forEach((OO => {
          OO[PO] ? DO.add(OO.clone()) : DO.add(OO)
        }))), DO
      }
    }
    KD("set", {
      constructor: IT
    });
    class uT {
      [PO];
      [uO];
      [xO];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(OO) {
        (this._stream ??= AD()).maxPerTick = OO
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(OO) {
        (this._stream ??= AD()).priority = OO
      }
      static $isStream = !0;
      static[aO] = lM;
      static[QO] = VM;
      static COLLECTION_KIND = tM;
      static[LO](OO, DO, MO) {
        if (!MO) return !0;
        const TO = OO[gO](DO);
        return void 0 !== TO && MO.isVisible(TO[PO])
      }
      static is(OO) {
        return OO && void 0 !== OO.stream
      }
      constructor() {
        Object.defineProperty(this, PO, {
          value: new yM(this),
          enumerable: !1,
          writable: !0
        }), this[xO] = void 0
      }
      static initializeForDecoder() {
        const OO = Object.create(uT.prototype);
        return OO.$items = new Map, OO.$nextPosition = 0, OO._itemIndex = new Map, OO[xO] = void 0, YM(OO), OO
      }
      add(OO) {
        if (this._itemIndex.has(OO)) return -1;
        const DO = this.$nextPosition++;
        this.$items.set(DO, OO), this._itemIndex.set(OO, DO);
        const MO = this[PO].root;
        return void 0 !== OO[PO] && OO[PO].setParent(this, MO, DO), void 0 !== MO && jD(this, MO, DO), DO
      }
      remove(OO) {
        const DO = this._itemIndex.get(OO);
        if (void 0 === DO) return !1;
        this._itemIndex.delete(OO), this.$items.delete(DO);
        const MO = this[PO].root;
        return void 0 !== MO && (eD(this, MO, this[uO], DO), void 0 !== OO[PO] && MO.remove(OO[PO])), !0
      }
      has(OO) {
        return this._itemIndex.has(OO)
      }
      clear() {
        const OO = this[PO].root;
        if (void 0 !== OO) {
          ! function(OO, DO, MO) {
            const TO = OO._stream;
            if (void 0 !== TO) {
              TO.broadcastPending.clear();
              for (const OO of TO.sentBroadcast) TO.broadcastDeletes.add(OO);
              TO.sentBroadcast.clear(), DO.forEachActiveView((OO => {
                TO.pendingByView.get(OO.id)?.clear();
                const DO = TO.sentByView.get(OO.id);
                if (void 0 !== DO && DO.size > 0) {
                  let TO = OO.changes.get(MO);
                  void 0 === TO && (TO = new Map, OO.changes.set(MO, TO));
                  for (const OO of DO) TO.set(OO, SO.DELETE);
                  DO.clear()
                }
              }))
            }
          }(this, OO, this[uO]);
          for (const DO of this.$items.values()) void 0 !== DO[PO] && OO.remove(DO[PO])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(OO) {
        for (const [DO, MO] of this.$items) OO(MO, DO, this)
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
      setIndex(OO, DO) {}
      getIndex(OO) {
        return OO
      } [gO](OO) {
        return this.$items.get(OO)
      } [zO](OO) {
        const DO = this.$items.get(OO);
        void 0 !== DO && (this._itemIndex.delete(DO), this.$items.delete(OO))
      } [EO]() {} [pO]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const OO = [];
        return this.forEach((DO => {
          OO.push("function" === typeof DO?.toJSON ? DO.toJSON() : DO)
        })), OO
      }
      clone(OO) {
        if (OO) {
          return Object.assign(new uT, this)
        }
        const DO = new uT;
        return DO.maxPerTick = this.maxPerTick, this.forEach((OO => {
          DO.add("function" === typeof OO?.clone ? OO.clone() : OO)
        })), DO
      }
      _dropView(OO) {
        WD(this, OO)
      }
      _unregister() {}
    }
    KD("stream", {
      constructor: uT
    });
    class kT {
      [KO] = !0;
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
      constructor(OO) {
        this._type = OO
      }
      default (OO) {
        return this._default = OO, this._hasDefault = !0, this
      }
      view(OO) {
        return this._view = OO ?? -1, this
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
        const OO = this._type;
        if (OO && "object" === typeof OO && void 0 !== OO.array) throw new Error(sD);
        return this._stream = !0, this
      }
      priority(OO) {
        return this._streamPriority = OO, this
      }
      deprecated() {
        let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = OO, this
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

    function aT(OO) {
      return null != OO && !0 === OO[KO]
    }

    function QT(OO) {
      return () => new kT(OO)
    }

    function LT(OO) {
      if (aT(OO)) {
        const DO = OO._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof DO?`use the type name instead: t.array("${DO}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return OO
    }

    function gT(OO) {
      return new kT({
        quantized: ND(OO)
      })
    }
    const zT = Object.freeze({
        string: QT("string"),
        number: QT("number"),
        boolean: QT("boolean"),
        int8: QT("int8"),
        uint8: QT("uint8"),
        int16: QT("int16"),
        uint16: QT("uint16"),
        int32: QT("int32"),
        uint32: QT("uint32"),
        int64: QT("int64"),
        uint64: QT("uint64"),
        float32: QT("float32"),
        float64: QT("float64"),
        bigint64: QT("bigint64"),
        biguint64: QT("biguint64"),
        ref: OO => new kT(OO),
        array: OO => new kT({
          array: LT(OO)
        }),
        map: OO => new kT({
          map: LT(OO)
        }),
        set: OO => new kT({
          set: LT(OO)
        }),
        collection: OO => new kT({
          collection: LT(OO)
        }),
        stream: OO => {
          const DO = new kT({
            stream: LT(OO)
          });
          return DO._stream = !0, DO
        },
        quantized: gT,
        angle: OO => gT({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: OO?.bits ?? 16
        })
      }),
      ET = -1;

    function PT(OO) {
      return rD.register(OO), OO
    }

    function xT() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ET;
      return function(DO, MO) {
        const TO = oD.initialize(DO.constructor);
        oD.setTag(TO, MO, OO)
      }
    }

    function XT(OO, DO) {
      const MO = oD.initialize(OO.constructor);
      oD.setUnreliable(MO, DO)
    }

    function pT(OO, DO) {
      const MO = oD.initialize(OO.constructor);
      oD.setPatchOnly(MO, DO)
    }

    function wT(OO, DO) {
      const MO = oD.initialize(OO.constructor);
      oD.setFullStateOnly(MO, DO)
    }

    function CT(OO, DO) {
      return function(MO, TO) {
        const SO = MO.constructor;
        if (!OO) throw new Error(`${SO.name}: @type() reference provided for "${TO}" is undefined. Make sure you don't have any circular dependencies.`);
        OO = JD(OO, `${SO.name}.${TO}`), rD.register(SO);
        const HO = Object.getPrototypeOf(SO)[Symbol.metadata],
          IO = oD.initialize(SO);
        let uO = IO[TO];
        if (void 0 !== IO[uO]) {
          if (IO[uO].deprecated) return;
          if (void 0 !== IO[uO].type) {
            const OO = new Error(`@colyseus/schema: Duplicate '${TO}' definition on '${SO.name}'.\nCheck @type() annotation`);
            throw new Error(`${OO.message} ${OO.stack.split("\n")[4].trim()}`)
          }
        } else uO = IO[RO] ?? (HO && HO[RO]) ?? -1, uO++;
        if (DO && DO.manual) oD.addField(IO, uO, TO, OO, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: DO,
            childType: MO
          } = cD(OO);
          oD.addField(IO, uO, TO, OO, KT(TO, uO, MO, DO))
        }
        IO[UO][TO] && Object.defineProperty(MO, TO, IO[UO][TO]), ("string" === typeof OO || lD(OO)) && (IO[AO] || Object.defineProperty(IO, AO, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), IO[AO][uO] = "string" === typeof OO ? DD[OO] : hD(OO.quantized))
      }
    }
    const ZT = {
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

    function KT(OO, DO, MO, TO) {
      let HO;
      return HO = TO ? function(OO, DO, MO, TO) {
        const HO = TO.constructor === MT,
          IO = TO.constructor === ST;
        return function(OO) {
          const TO = this[ZO],
            uO = TO[DO];
          if (OO !== uO) {
            if (void 0 !== OO && null !== OO) {
              if (!HO || OO instanceof MT)
                if (!IO || OO instanceof ST) OO[xO] = MO;
                else {
                  const DO = new ST;
                  if (DO[xO] = MO, OO instanceof Map) OO.forEach(((OO, MO) => DO.set(MO, OO)));
                  else
                    for (const MO in OO) DO.set(MO, OO[MO]);
                  OO = DO
                }
              else {
                const DO = new MT;
                DO[xO] = MO, DO.push(...OO), OO = DO
              }
              const TO = this[PO],
                aO = this.constructor;
              void 0 !== uO && null !== uO && uO[PO] ? (TO.root?.remove(uO[PO]), aO[kO](TO, DO, SO.DELETE_AND_ADD)) : aO[kO](TO, DO, SO.ADD), OO[PO]?.setParent(this, TO.root, DO)
            } else void 0 !== uO && null !== uO && this[PO].delete(DO);
            TO[DO] = OO
          }
        }
      }(0, DO, MO, TO) : "string" === typeof MO ? function(OO, DO, MO) {
        const TO = ZT[MO],
          HO = "string" === MO,
          IO = "boolean" === MO;
        return function(MO) {
          const uO = this[ZO],
            aO = uO[DO];
          if (MO !== aO) {
            if (void 0 !== MO && null !== MO) {
              if (!IO && void 0 !== TO && typeof MO !== TO && (!HO || null !== MO)) {
                const DO = MO && MO.constructor ? ` (${MO.constructor.name})` : "";
                throw new GM(`a '${TO}' was expected, but '${JSON.stringify(MO)}'${DO} was provided in ${this.constructor.name}#${OO}`)
              }
              this.constructor[kO](this[PO], DO, SO.ADD)
            } else void 0 !== aO && null !== aO && this[PO].delete(DO);
            uO[DO] = MO
          }
        }
      }(OO, DO, MO) : lD(MO) ? function(OO, DO, MO) {
        return function(TO) {
          const HO = this[ZO],
            IO = HO[DO];
          if (void 0 !== TO && null !== TO) {
            if ("number" !== typeof TO) throw new GM(`a 'number' was expected, but '${JSON.stringify(TO)}' was provided in ${this.constructor.name}#${OO}`);
            if ((TO = qD(MO, dD(MO, TO))) === IO) return;
            this.constructor[kO](this[PO], DO, SO.ADD)
          } else {
            if (TO === IO) return;
            void 0 !== IO && null !== IO && this[PO].delete(DO)
          }
          HO[DO] = TO
        }
      }(OO, DO, MO.quantized) : function(OO, DO, MO) {
        return function(TO) {
          const HO = this[ZO],
            IO = HO[DO];
          if (TO !== IO) {
            if (void 0 !== TO && null !== TO) {
              nM(TO, MO, this, OO);
              const HO = this[PO],
                uO = this.constructor;
              void 0 !== IO && null !== IO && IO[PO] ? (HO.root?.remove(IO[PO]), uO[kO](HO, DO, SO.DELETE_AND_ADD)) : uO[kO](HO, DO, SO.ADD), TO[PO]?.setParent(this, HO.root, DO)
            } else void 0 !== IO && null !== IO && this[PO].delete(DO);
            HO[DO] = TO
          }
        }
      }(OO, DO, MO), {
        get: function() {
          return this[ZO][DO]
        },
        set: HO,
        enumerable: !0,
        configurable: !0
      }
    }

    function UT() {
      let OO = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(DO, MO) {
        const TO = oD.initialize(DO.constructor);
        oD.setDeprecated(TO, MO), OO && (TO[UO] ??= {}, TO[UO][MO] = {
          get: function() {
            throw new Error(`${MO} is deprecated.`)
          },
          set: function(OO) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(DO, MO, TO[UO][MO]))
      }
    }
    let sT = !1;

    function AT(OO, DO, MO) {
      sT || (sT = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let TO in DO) CT(DO[TO], MO)(OO.prototype, TO);
      return OO
    }

    function RT(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eT;
      if (null == OO || "object" !== typeof OO) throw new Error(`schema(): first argument must be a fields object (got ${typeof OO}).`);
      const TO = {},
        SO = {},
        HO = {},
        IO = {},
        uO = (OO, DO) => {
          if (DO.hasDefault)((OO, DO) => {
            "function" === typeof DO ? IO[OO] = DO : DO && "function" === typeof DO.clone ? IO[OO] = () => DO.clone() : HO[OO] = DO
          })(OO, DO.default);
          else if (!DO.optional) {
            const MO = function(OO) {
              if (OO && "object" === typeof OO) {
                if (void 0 !== OO.array) return () => new MT;
                if (void 0 !== OO.map) return () => new ST;
                if (void 0 !== OO.set) return () => new IT;
                if (void 0 !== OO.collection) return () => new HT;
                if (void 0 !== OO.stream) return () => new uT
              } else if ("function" === typeof OO && eT.is(OO) && (!OO.prototype.initialize || 0 === OO.prototype.initialize.length)) return () => new OO
            }(DO.type);
            MO && (IO[OO] = MO)
          }
        },
        kO = {},
        aO = [],
        QO = [],
        LO = {},
        gO = [],
        zO = [],
        EO = {},
        PO = [];
      for (const ZO in OO) {
        const MO = OO[ZO],
          HO = `schema(${DO?`'${DO}'`:""}): field '${ZO}'`;
        if (aT(MO)) {
          const OO = MO.toDefinition();
          if (OO.noSync) {
            if (void 0 !== OO.view || OO.unreliable || OO.patchOnly || OO.fullStateOnly || OO.stream) throw new Error(`${HO} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            uO(ZO, OO);
            continue
          }
          if (OO.patchOnly && OO.fullStateOnly) throw new Error(`${HO} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const DO = JD(OO.type, HO);
          if ("function" === typeof DO && !eT.is(DO)) throw new Error(`${HO} is a synced ref to non-Schema class '${DO.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          TO[ZO] = DO, void 0 !== OO.view && (kO[ZO] = OO.view), OO.unreliable && aO.push(ZO), OO.patchOnly && QO.push(ZO), OO.deprecated && (LO[ZO] = OO.deprecatedThrows), OO.fullStateOnly && gO.push(ZO), OO.stream && zO.push(ZO), void 0 !== OO.streamPriority && (EO[ZO] = OO.streamPriority), OO.optional && PO.push(ZO), uO(ZO, OO)
        } else {
          if ("function" !== typeof MO) throw new Error(`${HO} must be a t.* builder, Schema subclass, or method (got ${typeof MO}).`);
          eT.is(MO) ? (TO[ZO] = MO, MO.prototype.initialize && 0 !== MO.prototype.initialize.length || (IO[ZO] = () => new MO)) : SO[ZO] = MO
        }
      }
      const xO = OO => {
          for (const DO in HO) OO[DO] = HO[DO];
          for (const DO in IO) OO[DO] = IO[DO]()
        },
        XO = () => {
          const OO = {};
          return xO(OO), OO
        },
        pO = "function" === typeof SO.initialize,
        wO = SO.initialize ?? MO._initialize,
        CO = class extends MO {
          constructor() {
            for (var OO = arguments.length, DO = new Array(OO), MO = 0; MO < OO; MO++) DO[MO] = arguments[MO];
            const SO = DO[0];
            void 0 === SO ? (super(), xO(this)) : super(Object.assign(XO(), pO ? (OO => {
              const DO = Object.keys(TO),
                MO = {};
              for (const TO in OO) DO.includes(TO) || (MO[TO] = OO[TO]);
              return MO
            })(SO) : SO)), wO && new.target === CO && wO.apply(this, DO)
          }
        };
      DO && Object.defineProperty(CO, "name", {
        value: DO
      }), oD.setFields(CO, TO), CO._getDefaultValues = XO, CO._initialize = wO, Object.assign(CO.prototype, SO);
      for (const ZO in kO) xT(kO[ZO])(CO.prototype, ZO);
      for (const ZO of aO) XT(CO.prototype, ZO);
      for (const ZO of QO) pT(CO.prototype, ZO);
      for (const ZO in LO) UT(LO[ZO])(CO.prototype, ZO);
      if (gO.length > 0 || zO.length > 0) {
        const OO = CO[Symbol.metadata];
        for (const DO of gO) oD.setFullStateOnly(OO, DO);
        for (const DO of zO) oD.setStream(OO, DO);
        for (const DO in EO) oD.setStreamPriority(OO, DO, EO[DO])
      }
      if (PO.length > 0) {
        const OO = CO[Symbol.metadata];
        for (const DO of PO) OO[OO[DO]].optional = !0
      }
      return CO.extend = (OO, DO) => RT(OO, DO, CO), CO
    }

    function jT(OO) {
      const DO = OO[PO].root,
        MO = {
          ops: {},
          refs: []
        };
      let TO = DO.changes.next;
      for (; TO;) {
        const OO = TO.changeTree;
        void 0 !== OO ? (MO.refs.push(`refId#${OO.ref[uO]}`), OO.forEach(((OO, DO) => {
          if (OO < 0 || !DO) return;
          const TO = SO[DO];
          MO.ops[TO] || (MO.ops[TO] = 0), MO.ops[TO]++
        })), TO = TO.next) : TO = TO.next
      }
      return MO
    }
    class eT {
      static[aO] = fM;
      static[QO] = vM;
      [uO];
      [ZO];
      static initialize(OO) {
        Object.defineProperty(OO, PO, {
          value: new yM(OO),
          enumerable: !1,
          writable: !0
        }), OO[ZO] = []
      }
      static initializeForDecoder() {
        const OO = Object.create(this.prototype);
        return YM(OO), OO[ZO] = [], OO
      }
      static reset(OO) {
        const DO = OO?.[PO];
        if (void 0 === DO || "function" !== typeof DO.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== DO.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${OO.constructor.name}) with multiple parents.`);
        OO[wO]()
      } [wO]() {
        const OO = this.constructor[Symbol.metadata],
          DO = OO?.[jO] ?? [],
          MO = this[ZO];
        for (let TO = 0; TO < DO.length; TO++) {
          const OO = MO[DO[TO]];
          OO?.[wO]?.()
        }
        this[PO].recycle(), this[uO] = void 0
      }
      static is(OO) {
        const DO = OO[Symbol.metadata];
        return "object" === typeof DO && null !== DO
      }
      static isSchema(OO) {
        return "function" === typeof OO?.assign
      }
      static[kO](OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : SO.ADD;
        OO.change(DO, MO)
      }
      static[LO](OO, DO, MO) {
        const TO = OO.constructor[Symbol.metadata],
          SO = TO[DO]?.tag;
        return void 0 === MO ? void 0 === SO : void 0 === SO || (SO === ET ? MO.isChangeTreeVisible(OO[PO]) : MO.hasTagOnTree(OO[PO], SO))
      }
      constructor(OO) {
        eT.initialize(this), OO && eT.assignProps(this, OO)
      }
      assign(OO) {
        return eT.assignProps(this, OO), this
      }
      static assignProps(OO, DO) {
        const MO = OO.constructor[Symbol.metadata];
        if (MO && void 0 !== MO[RO])
          for (let SO = 0; SO <= MO[RO]; SO++) {
            const TO = MO[SO];
            if (!TO) continue;
            const HO = DO[TO.name];
            void 0 !== HO && (OO[TO.name] = HO)
          }
        const TO = Object.keys(DO);
        for (let SO = 0; SO < TO.length; SO++) {
          const HO = TO[SO];
          MO && void 0 !== MO[HO] || (OO[HO] = DO[HO])
        }
      }
      restore(OO) {
        const DO = this.constructor[Symbol.metadata];
        for (const MO in DO) {
          const TO = DO[MO],
            SO = TO.name,
            HO = TO.type,
            IO = OO[SO];
          if (void 0 !== IO && null !== IO)
            if ("string" === typeof HO) this[SO] = IO;
            else if (eT.is(HO)) {
            const OO = new HO;
            OO.restore(IO), this[SO] = OO
          } else if ("object" === typeof HO) {
            const OO = Object.keys(HO)[0],
              DO = HO[OO];
            if ("map" === OO) {
              const OO = this[SO];
              for (const MO in IO)
                if (eT.is(DO)) {
                  const TO = new DO;
                  TO.restore(IO[MO]), OO.set(MO, TO)
                } else OO.set(MO, IO[MO])
            } else if ("array" === OO) {
              const OO = this[SO];
              for (let MO = 0; MO < IO.length; MO++)
                if (eT.is(DO)) {
                  const TO = new DO;
                  TO.restore(IO[MO]), OO.push(TO)
                } else OO.push(IO[MO])
            }
          }
        }
        return this
      }
      setDirty(OO, DO) {
        const MO = this.constructor[Symbol.metadata];
        this[PO].change(MO[MO[OO]].index, DO)
      }
      pauseTracking() {
        this[PO].pause()
      }
      resumeTracking() {
        this[PO].resume()
      }
      untracked(OO) {
        return this[PO].untracked(OO)
      }
      get isTrackingPaused() {
        return this[PO].paused
      }
      clone() {
        const OO = Object.create(this.constructor.prototype);
        eT.initialize(OO);
        const DO = this.constructor[Symbol.metadata];
        for (const MO in DO) {
          const TO = DO[MO].name;
          "object" === typeof this[TO] && "function" === typeof this[TO]?.clone ? OO[TO] = this[TO].clone() : OO[TO] = this[TO]
        }
        return OO
      }
      toJSON() {
        const OO = {},
          DO = this.constructor[Symbol.metadata];
        for (const MO in DO) {
          const TO = DO[MO],
            SO = TO.name;
          TO.deprecated || null === this[SO] || "undefined" === typeof this[SO] || (OO[SO] = "function" === typeof this[SO].toJSON ? this[SO].toJSON() : this[SO])
        }
        return OO
      }
      discardAllChanges() {
        this[PO].discardAll()
      } [gO](OO) {
        return this[this.constructor[Symbol.metadata][OO].name]
      } [zO](OO) {
        this[this.constructor[Symbol.metadata][OO].name] = void 0
      }
      static debugRefIds(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          TO = arguments.length > 3 ? arguments[3] : void 0,
          SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const HO = DO ? ` - ${JSON.stringify(OO.toJSON())}` : "",
          IO = OO[PO],
          kO = OO[uO],
          aO = TO ? TO.root.refCount[kO] : IO.refCount,
          QO = aO > 1 ? ` [\xd7${aO}]` : "";
        let LO = `${function(OO){return new Array(OO).fill(0).map(((DO,MO)=>MO===OO-1?"\u2514\u2500 ":"   ")).join("")}(MO)}${SO}${OO.constructor.name} (refId: ${kO})${QO}${HO}\n`;
        return IO.forEachChild(((SO, HO) => {
          let IO = HO;
          "number" === typeof HO && OO.$indexes && (IO = OO.$indexes.get(HO) ?? HO);
          const uO = void 0 !== OO.forEach && void 0 !== IO ? `["${IO}"]: ` : "";
          LO += this.debugRefIds(SO.ref, DO, MO + 1, TO, uO)
        })), LO
      }
      static debugRefIdEncodingOrder(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const MO = [],
          TO = OO[PO];
        if ("changes" === DO) {
          let OO = TO.root.changes?.next;
          for (; OO;) OO.changeTree && MO.push(OO.changeTree.ref[uO]), OO = OO.next;
          return MO
        }
        const SO = "allFilteredChanges" === DO,
          HO = new Set,
          IO = OO => {
            HO.has(OO) || (HO.add(OO), OO.isFiltered === SO && MO.push(OO.ref[uO]), OO.forEachChild(((OO, DO) => IO(OO))))
          };
        return IO(TO), MO
      }
      static debugRefIdsFromDecoder(OO) {
        return this.debugRefIds(OO.state, !1, 0, OO)
      }
      static debugChanges(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const MO = OO[PO],
          TO = DO ? "allChanges" : "changes";
        let HO = `${OO.constructor.name} (${OO[uO]}) -> .${TO}:\n`;
        return DO ? MO.forEachLive((OO => {
          HO += `- [${OO}]: ADD (${JSON.stringify(MO.getValue(Number(OO),!0))})\n`
        })) : MO.forEach(((OO, DO) => {
          OO < 0 || !DO || (HO += `- [${OO}]: ${SO[DO]} (${JSON.stringify(MO.getValue(Number(OO),!1))})\n`)
        })), HO
      }
    }
    HO(eT);
    const yT = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class iT {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const OO = {};
        for (const DO in this.changeTrees) OO[DO] = this.changeTrees[DO].refCount;
        return OO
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
      enqueueFilterRefresh(OO) {
        this.types.hasFilters && (OO.flags & jM || (OO.flags |= jM, this.pendingFilterRefresh.push(OO)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(OO) {
        this._freeViewIds.push(OO)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(OO) {
        this.activeViews.set(OO.id, new WeakRef(OO))
      }
      unregisterView(OO) {
        this.activeViews.delete(OO.id);
        const DO = OO.id;
        for (const MO of this.streamTrees) MO._dropView(DO)
      }
      forEachActiveView(OO) {
        for (const [DO, MO] of this.activeViews) {
          const TO = MO.deref();
          if (void 0 !== TO) OO(TO);
          else {
            this.activeViews.delete(DO);
            for (const OO of this.streamTrees) OO._dropView(DO)
          }
        }
      }
      registerStream(OO) {
        this.streamTrees.add(OO)
      }
      unregisterStream(OO) {
        this.streamTrees.delete(OO)
      }
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = OO, this.nextUniqueId = DO
      }
      add(OO) {
        const DO = OO.ref;
        void 0 === DO[uO] && (yT.value = this.nextUniqueId++, Object.defineProperty(DO, uO, yT));
        const MO = DO[uO],
          TO = void 0 === this.changeTrees[MO];
        TO && (this.changeTrees[MO] = OO), OO.needsRestage && (OO.needsRestage = !1, OO.forEachLiveWithCtx(OO, MM));
        const SO = TO ? 0 : OO.refCount;
        return OO.refCount = SO + 1, SO > 0 && this.enqueueFilterRefresh(OO), TO
      }
      remove(OO) {
        const DO = OO.refCount - 1;
        if (DO <= 0) {
          if (OO.root = void 0, delete this.changeTrees[OO.ref[uO]], OO.isStreamCollection) {
            const DO = OO.ref;
            DO._unregister?.(), this.unregisterStream(DO)
          }
          this.removeFromQueue(OO), this.removeFromUnreliableQueue(OO), OO.refCount = 0, OO.needsRestage = !0, OO.forEachChild(((DO, MO) => {
            DO.removeParent(OO.ref) && (void 0 === DO.parentRef || DO.refCount > 0 ? this.remove(DO) : this.moveNextToParent(DO))
          }))
        } else OO.refCount = DO, this.enqueueFilterRefresh(OO), this.recursivelyMoveNextToParent(OO);
        return DO
      }
      recursivelyMoveNextToParent(OO) {
        this.moveNextToParent(OO), OO.forEachChild(((OO, DO) => this.recursivelyMoveNextToParent(OO)))
      }
      moveNextToParent(OO) {
        OO.changesNode && this._moveNextToParentInList(this.changes, OO, OO.changesNode, "changesNode"), OO.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, OO, OO.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(OO, DO, MO, TO) {
        const SO = DO.parent;
        if (!SO || !SO[PO]) return;
        const HO = SO[PO][TO];
        HO && HO !== MO && (MO.position > HO.position || (MO.prev ? MO.prev.next = MO.next : OO.next = MO.next, MO.next ? MO.next.prev = MO.prev : OO.tail = MO.prev, MO.prev = OO.tail, MO.next = void 0, OO.tail.next = MO, OO.tail = MO, MO.position = OO.nextPosition++))
      }
      enqueueChangeTree(OO) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.changesNode) || (OO.changesNode = this._appendToList(this.changes, OO))
      }
      enqueueUnreliable(OO) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO.unreliableChangesNode) || (OO.unreliableChangesNode = this._appendToList(this.unreliableChanges, OO))
      }
      _appendToList(OO, DO) {
        const MO = this._nodePool;
        let TO;
        return MO.length > 0 ? (TO = MO.pop(), TO.changeTree = DO, TO.next = void 0, TO.prev = void 0) : TO = {
          changeTree: DO,
          next: void 0,
          prev: void 0,
          position: 0
        }, OO.next ? (TO.prev = OO.tail, OO.tail.next = TO, OO.tail = TO) : (OO.nextPosition = 0, OO.next = TO, OO.tail = TO), TO.position = OO.nextPosition++, TO
      }
      releaseNode(OO) {
        OO.changeTree = void 0, OO.prev = void 0, OO.next = void 0, this._nodePool.push(OO)
      }
      removeFromQueue(OO) {
        return this._removeNode(this.changes, OO, OO.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(OO) {
        return this._removeNode(this.unreliableChanges, OO, OO.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(OO, DO, MO, TO) {
        return !(!MO || MO.changeTree !== DO) && (MO.prev ? MO.prev.next = MO.next : OO.next = MO.next, MO.next ? MO.next.prev = MO.prev : OO.tail = MO.prev, DO[TO] = void 0, this.releaseNode(MO), !0)
      }
    }

    function YT(OO, DO) {
      if (-1 === DO || DO >= OO.length) return !1;
      const MO = OO.length - 1;
      for (let TO = DO; TO < MO; TO++) OO[TO] = OO[TO + 1];
      return OO.length = MO, !0
    }

    function WT(OO, DO, MO) {
      const TO = ~MO,
        SO = OO.changeTrees;
      for (const HO in SO) {
        const OO = SO[HO],
          MO = OO.visibleViews;
        void 0 !== MO && DO < MO.length && (MO[DO] &= TO);
        const IO = OO.subscribedViews;
        void 0 !== IO && DO < IO.length && (IO[DO] &= TO);
        const uO = OO.tagViews;
        void 0 !== uO && uO.forEach((OO => {
          DO < OO.length && (OO[DO] &= TO)
        }))
      }
    }
    const fT = new FinalizationRegistry((OO => {
      let {
        root: DO,
        id: MO,
        slot: TO,
        bit: SO
      } = OO;
      WT(DO, TO, SO), DO.activeViews.delete(MO);
      for (const HO of DO.streamTrees) HO._dropView(MO);
      DO.releaseViewId(MO)
    }));

    function NT(OO) {
      if (void 0 === OO) return "undefined";
      if (null === OO) return "null";
      const DO = typeof OO;
      return "string" === DO ? JSON.stringify(OO.length > 30 ? `${OO.slice(0,30)}\u2026` : OO) : "object" !== DO && "function" !== DO ? `${DO} ${String(OO)}` : Array.isArray(OO) ? `Array(${OO.length})` : OO.constructor?.name ?? "Object"
    }
    class lT {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = OO, OO && (this.items = [])
      }
      _bindRoot(OO) {
        void 0 === this._root && (this._root = OO, this.id = OO.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), OO.registerView(this), fT.register(this, {
          root: OO,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), WT(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), fT.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(OO) {
        const DO = OO.visibleViews,
          MO = this._slot;
        return void 0 !== DO && MO < DO.length && 0 !== (DO[MO] & this._bit)
      }
      markVisible(OO) {
        const DO = this._slot;
        let MO = OO.visibleViews;
        for (void 0 === MO && (MO = OO.visibleViews = []); MO.length <= DO;) MO.push(0);
        MO[DO] |= this._bit
      }
      unmarkVisible(OO) {
        const DO = OO.visibleViews;
        if (void 0 === DO) return;
        const MO = this._slot;
        MO < DO.length && (DO[MO] &= ~this._bit)
      }
      isSubscribed(OO) {
        const DO = OO.subscribedViews,
          MO = this._slot;
        return void 0 !== DO && MO < DO.length && 0 !== (DO[MO] & this._bit)
      }
      _setSubscribed(OO) {
        const DO = this._slot;
        let MO = OO.subscribedViews;
        for (void 0 === MO && (MO = OO.subscribedViews = []); MO.length <= DO;) MO.push(0);
        MO[DO] |= this._bit
      }
      _clearSubscribed(OO) {
        const DO = OO.subscribedViews;
        if (void 0 === DO) return;
        const MO = this._slot;
        MO < DO.length && (DO[MO] &= ~this._bit)
      }
      hasTagOnTree(OO, DO) {
        const MO = OO.tagViews;
        if (void 0 === MO) return !1;
        const TO = this._slot,
          SO = this._bit;
        for (let HO = DO; 0 !== HO; HO &= HO - 1) {
          const OO = MO.get(HO & -HO);
          if (void 0 !== OO && TO < OO.length && 0 !== (OO[TO] & SO)) return !0
        }
        return !1
      }
      addTag(OO, DO) {
        if (DO === ET) return;
        let MO = OO.tagViews;
        void 0 === MO && (MO = OO.tagViews = new Map);
        const TO = this._slot,
          SO = this._bit;
        for (let HO = DO; HO > 0; HO &= HO - 1) {
          const OO = HO & -HO;
          let DO = MO.get(OO);
          for (void 0 === DO && (DO = [], MO.set(OO, DO)); DO.length <= TO;) DO.push(0);
          DO[TO] |= SO
        }
      }
      removeTag(OO, DO) {
        if (DO === ET) return;
        const MO = OO.tagViews;
        if (void 0 === MO) return;
        const TO = this._slot,
          SO = ~this._bit;
        for (let HO = DO; HO > 0; HO &= HO - 1) {
          const OO = MO.get(HO & -HO);
          void 0 !== OO && TO < OO.length && (OO[TO] &= SO)
        }
      }
      removeAllTagsOnTree(OO) {
        const DO = OO.tagViews;
        if (void 0 === DO) return;
        const MO = this._slot,
          TO = ~this._bit;
        DO.forEach((OO => {
          MO < OO.length && (OO[MO] &= TO)
        }))
      }
      add(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ET,
          MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(OO, DO, MO, !1)
      }
      _addImmediate(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ET;
        this._add(OO, DO, !0, !0)
      }
      _add(OO, DO, MO, TO) {
        const HO = OO?.[PO];
        if (!HO) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${NT(OO)}`), !1;
        const IO = HO.parent;
        if (!IO && 0 !== OO[uO]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${HO.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== HO.root && this._bindRoot(HO.root);
        const kO = IO?.[PO];
        if (!TO && kO?.isStreamCollection) return YD(IO, this.id, HO.parentIndex), !0;
        const aO = OO.constructor[Symbol.metadata],
          QO = this.isVisible(HO);
        if (!this.iterable || !MO || QO && -1 !== this.items.indexOf(OO) || this.items.push(OO), this.markVisible(HO), MO && IO && this.addParentOf(HO, DO), !TO && HO.isStreamCollection) return !0;
        if (DO === ET && HO.isNew) return this._markSubtreeVisible(HO, DO), !1;
        let LO = this.changes.get(OO[uO]);
        void 0 === LO && (LO = new Map, this.changes.set(OO[uO], LO));
        let gO = !1;
        const zO = HO.encDescriptor.tags;
        if (HO.forEachChild(((OO, MO) => {
            const TO = zO[MO];
            if (void 0 !== TO) {
              if (!(TO === ET || DO !== ET && 0 !== (TO & DO))) return
            }
            this.add(OO.ref, DO, !1) && (gO = !0)
          })), DO !== ET) {
          this.addTag(HO, DO);
          const OO = aO?.[yO];
          if (void 0 !== OO)
            for (let MO = DO; MO > 0; MO &= MO - 1) OO[MO & -MO]?.forEach((OO => {
              HO.getChange(OO) !== SO.DELETE && LO.set(OO, SO.ADD)
            }))
        }
        if ((DO === ET || !QO) && (!HO.isNew || gO))
          if (HO.isArray && "string" !== typeof HO.refTarget[xO]) HO.refTarget.items.length > 0 && (LO.set(-1, SO.ADD), gO = !0);
          else {
            const OO = HO.encDescriptor.tags;
            HO.forEachLive((MO => {
              const TO = OO[MO];
              (void 0 === TO || TO === ET || DO !== ET && 0 !== (TO & DO)) && (LO.set(MO, SO.ADD), gO = !0)
            }))
          } return gO
      }
      _markSubtreeVisible(OO, DO) {
        const MO = OO.encDescriptor.tags;
        OO.forEachChild(((OO, TO) => {
          const SO = MO[TO];
          if (void 0 !== SO) {
            if (!(SO === ET || DO !== ET && 0 !== (SO & DO))) return
          }
          OO.isNew ? (this.markVisible(OO), this._markSubtreeVisible(OO, DO)) : this._add(OO.ref, DO, !1, !1)
        }))
      }
      addParentOf(OO, DO) {
        const MO = OO.parent[PO],
          TO = OO.parentIndex;
        this.isVisible(MO) || this.markVisible(MO);
        const HO = MO.parent?.[PO];
        if (HO && this.addParentOf(MO, DO), MO.hasFilteredFields && MO.getChange(TO) !== SO.DELETE) {
          let HO = this.changes.get(MO.ref[uO]);
          void 0 === HO && (HO = new Map, this.changes.set(MO.ref[uO], HO));
          const IO = MO.encDescriptor.tags[TO];
          void 0 !== IO && IO !== ET && 0 !== (IO & DO) && this.addTag(MO, DO), HO.set(MO.isArray ? OO : TO, SO.ADD)
        }
      }
      _touchAncestorsOf(OO) {
        let DO = OO.parent?.[PO];
        if (void 0 === DO) return;
        const MO = [];
        for (; void 0 !== DO;) {
          if (DO.hasFilteredFields) {
            const OO = DO.ref[uO];
            if (this.changes.has(OO)) break;
            MO.push(DO)
          }
          DO = DO.parent?.[PO]
        }
        for (let TO = MO.length - 1; TO >= 0; TO--) this.changes.set(MO[TO].ref[uO], new Map)
      }
      remove(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ET,
          MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const TO = OO?.[PO];
        if (!TO) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${NT(OO)}`), this;
        const HO = TO.parent?.[PO];
        if (HO?.isStreamCollection) return this.unmarkVisible(TO), this.iterable && !MO && YT(this.items, this.items.indexOf(OO)),
          function(OO, DO, MO, TO, HO) {
            const IO = OO._stream;
            if (void 0 === IO) return !1;
            const uO = IO.pendingByView.get(DO);
            if (uO?.has(TO)) return uO.delete(TO), !1;
            const kO = IO.sentByView.get(DO);
            if (kO?.has(TO)) {
              kO.delete(TO);
              let OO = HO.get(MO);
              return void 0 === OO && (OO = new Map, HO.set(MO, OO)), OO.set(TO, SO.DELETE), !0
            }
          }(TO.parent, this.id, TO.parent[uO], TO.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(TO), this;
        if (TO.isStreamCollection) {
          this.unmarkVisible(TO), this.iterable && !MO && YT(this.items, this.items.indexOf(OO));
          const DO = TO.ref,
            HO = DO._stream;
          if (void 0 !== HO) {
            HO.pendingByView.get(this.id)?.clear();
            const OO = HO.sentByView.get(this.id);
            if (void 0 !== OO && OO.size > 0) {
              const MO = DO[uO];
              let TO = this.changes.get(MO);
              void 0 === TO && (TO = new Map, this.changes.set(MO, TO));
              for (const DO of OO) TO.set(DO, SO.DELETE);
              OO.clear()
            }
          }
          return this
        }
        this.unmarkVisible(TO), this.iterable && !MO && YT(this.items, this.items.indexOf(OO));
        const IO = TO.ref,
          kO = IO.constructor[Symbol.metadata],
          aO = IO[uO];
        this._touchAncestorsOf(TO);
        let QO = this.changes.get(aO);
        if (void 0 === QO && (QO = new Map, this.changes.set(aO, QO)), DO === ET) {
          const OO = TO.parent;
          if (OO && !oD.isValidInstance(OO) && TO.isFiltered) {
            const DO = HO.isArray ? TO : TO.parentIndex,
              MO = OO[uO];
            let IO = this.changes.get(MO);
            void 0 === IO ? (IO = new Map, this.changes.set(MO, IO)) : IO.get(DO) === SO.ADD && this._dropPendingEntries(TO), IO.set(DO, SO.DELETE), this._recursiveDeleteVisibleChangeTree(TO)
          } else kO?.[eO]?.forEach((OO => this._removeViewField(TO, QO, OO)))
        } else {
          const OO = kO?.[yO];
          if (void 0 !== OO)
            for (let MO = DO; MO > 0; MO &= MO - 1) OO[MO & -MO]?.forEach((OO => this._removeViewField(TO, QO, OO)))
        }
        return void 0 === DO ? this.removeAllTagsOnTree(TO) : this.removeTag(TO, DO), this
      }
      has(OO) {
        return this.isVisible(OO[PO])
      }
      hasTag(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ET;
        return this.hasTagOnTree(OO[PO], DO)
      }
      subscribe(OO, DO) {
        const MO = OO?.[PO];
        if (!MO) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${NT(OO)}`), this;
        if (void 0 === this._root && void 0 !== MO.root && this._bindRoot(MO.root), void 0 !== DO)
          if (MO.isStreamCollection) {
            const MO = RD(OO);
            null === DO ? MO.priorityByView?.delete(this.id) : (MO.priorityByView ??= new Map).set(this.id, DO)
          } else {
            const DO = OO?.constructor?.name ?? "collection",
              TO = MO.parent;
            if (void 0 === TO) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${DO} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const OO = TO?.constructor?.[Symbol.metadata]?.[MO.parentIndex]?.name,
                SO = OO ? `${TO.constructor.name}#${OO}` : DO;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${SO} is a ${DO}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(MO)) return this;
        const TO = void 0 !== MO.parent && !this.isVisible(MO);
        if (TO ? (this.addParentOf(MO, ET), this._add(OO, ET, !1, !1)) : this.markVisible(MO), this._setSubscribed(MO), MO.isStreamCollection) {
          const DO = OO;
          MO.forEachChild(((OO, MO) => {
            YD(DO, this.id, MO)
          }))
        } else TO || MO.forEachChild((OO => {
          this.markVisible(OO)
        }));
        return this
      }
      unsubscribe(OO) {
        const DO = OO?.[PO];
        if (!DO) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${NT(OO)}`), this;
        if (!this.isSubscribed(DO)) return this;
        this._clearSubscribed(DO);
        const MO = DO.ref[uO];
        if (DO.isStreamCollection) {
          const DO = OO._stream;
          if (void 0 !== DO) {
            DO.pendingByView.get(this.id)?.clear();
            const OO = DO.sentByView.get(this.id);
            if (void 0 !== OO && OO.size > 0) {
              let DO = this.changes.get(MO);
              void 0 === DO && (DO = new Map, this.changes.set(MO, DO));
              for (const MO of OO) DO.set(MO, SO.DELETE);
              OO.clear()
            }
          }
        } else {
          const OO = DO.isArray;
          let TO = this.changes.get(MO);
          DO.forEachChild(((DO, HO) => {
            void 0 === TO && (TO = new Map, this.changes.set(MO, TO)), TO.set(OO ? DO : HO, SO.DELETE), this.unmarkVisible(DO)
          }))
        }
        return this.unmarkVisible(DO), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let OO = 0, DO = this.items.length; OO < DO; OO++) this.remove(this.items[OO], ET, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(OO) {
        let DO = this.isVisible(OO);
        if (!DO && OO.isVisibilitySharedWithParent)
          if (this.isVisible(OO.parent[PO])) this.markVisible(OO), DO = !0;
          else
            for (let MO = OO.extraParents; void 0 !== MO; MO = MO.next) {
              const TO = MO.ref[PO];
              if (TO.isFiltered && this.isVisible(TO)) {
                this.markVisible(OO), DO = !0;
                break
              }
            }
        return DO
      }
      _recursiveDeleteVisibleChangeTree(OO) {
        OO.forEachChild((OO => {
          this.unmarkVisible(OO), this._recursiveDeleteVisibleChangeTree(OO)
        }))
      }
      _dropPendingEntries(OO) {
        this.changes.delete(OO.ref[uO]), OO.forEachChild((OO => this._dropPendingEntries(OO)))
      }
      _removeViewField(OO, DO, MO) {
        const TO = DO.get(MO) === SO.ADD;
        DO.set(MO, SO.DELETE);
        const HO = OO.ref[OO.encDescriptor.names[MO]],
          IO = HO?.[PO];
        IO && (this.unmarkVisible(IO), this._recursiveDeleteVisibleChangeTree(IO), TO && this._dropPendingEntries(IO))
      }
    }

    function dT(OO) {
      OO.structSwitchEmitted || (OO.shouldEmitSwitch && (OO.buffer[OO.it.offset++] = 255, DD.number(OO.buffer, OO.ref[uO], OO.it)), OO.structSwitchEmitted = !0)
    }

    function qT(OO, DO) {
      cT(OO, DO, SO.ADD)
    }

    function hT(OO, DO) {
      if (DO._fullSyncGen === OO.gen) return;
      DO._fullSyncGen = OO.gen;
      if (!OO.hasView || OO.view.isChangeTreeVisible(DO)) {
        const MO = DO.encDescriptor;
        OO.changeTree = DO, OO.ref = DO.ref, OO.encoder = MO.encoder, OO.filter = MO.filter, OO.metadata = MO.metadata, OO.treeIsFiltered = DO.isFiltered, OO.isSchema = MO.isSchema, OO.filterBitmask = MO.filterBitmask, OO.tags = MO.tags, OO.structSwitchEmitted = !1, OO.shouldEmitSwitch = OO.hasView || OO.it.offset > OO.initialOffset || DO !== OO.rootChangeTree, DO.isArray && DO.collDirty.size > 0 && (DO.flags |= 512), SM(DO, OO, qT)
      }
      XM(DO, OO, rT)
    }

    function rT(OO, DO, MO) {
      hT(OO, DO)
    }

    function cT(OO, DO, MO) {
      if (DO < 0) {
        if (OO.treeIsFiltered !== OO.emitFiltered) return;
        return dT(OO), void(OO.buffer[OO.it.offset++] = 255 & Math.abs(DO))
      }
      if ((OO.isSchema ? OO.treeIsFiltered || (DO < 32 ? 0 !== (OO.filterBitmask & 1 << DO) : void 0 !== OO.tags[DO]) : OO.treeIsFiltered) !== OO.emitFiltered) return;
      const TO = OO.isEncodeAll ? SO.ADD : MO;
      void 0 !== TO && (void 0 === OO.filter || OO.filter(OO.ref, DO, OO.view)) && (dT(OO), OO.encoder(OO.self, OO.buffer, OO.changeTree, DO, TO, OO.it, OO.isEncodeAll, OO.hasView, OO.metadata))
    }

    function JT(OO, DO) {
      const MO = new Uint8Array(OO.length + DO.length);
      return MO.set(OO, 0), MO.set(DO, OO.length), MO
    }
    class BT {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(BT.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(OO, DO) {
        this.context = rD.cache(OO.constructor), this.root = DO ?? new iT(this.context), this.setState(OO)
      }
      setState(OO) {
        this.state = OO, this.state[PO].setRoot(this.root)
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
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          DO = arguments.length > 1 ? arguments[1] : void 0,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.offset;
        return this._encodeChannel(OO, DO, MO, TO, !1)
      }
      encodeUnreliable() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          DO = arguments.length > 1 ? arguments[1] : void 0,
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : OO.offset;
        return this._encodeChannel(OO, DO, MO, TO, !0)
      }
      _encodeChannel(OO, DO, MO, TO, SO) {
        this.root.pendingFilterRefresh.length > 0 && IM(this.root);
        const HO = void 0 !== DO,
          IO = this.state[PO],
          uO = this._encodeCtx;
        uO.self = this, uO.buffer = MO, uO.it = OO, uO.view = DO, uO.isEncodeAll = !1, uO.hasView = HO, uO.emitFiltered = HO;
        let kO = SO ? this.root.unreliableChanges : this.root.changes;
        for (; kO = kO.next;) {
          const MO = kO.changeTree;
          if (HO && !DO.isChangeTreeVisible(MO)) continue;
          const aO = SO ? MO.unreliableRecorder : MO;
          if (!aO || !aO.has()) continue;
          const QO = MO.encDescriptor;
          uO.changeTree = MO, uO.ref = MO.ref, uO.encoder = QO.encoder, uO.filter = QO.filter, uO.metadata = QO.metadata, uO.treeIsFiltered = MO.isFiltered, uO.isSchema = QO.isSchema, uO.filterBitmask = QO.filterBitmask, uO.tags = QO.tags, uO.structSwitchEmitted = !1, uO.isRootTree = MO === IO, uO.shouldEmitSwitch = HO || OO.offset > TO || !uO.isRootTree, aO.forEachWithCtx(uO, cT)
        }
        return SO || HO || !this._isStreamBroadcastMode || this._emitStreamBroadcast(MO, OO), OO.offset > MO.byteLength ? (MO = this._resizeBuffer(MO, OO.offset), OO.offset = TO, this._encodeChannel(OO, DO, MO, TO, SO)) : MO.subarray(0, OO.offset)
      }
      encodeFullSync(OO, DO, MO, TO) {
        let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : OO.offset;
        this.root.pendingFilterRefresh.length > 0 && IM(this.root);
        const HO = void 0 !== TO,
          IO = this.state[PO],
          uO = this._encodeCtx;
        return uO.self = this, uO.buffer = DO, uO.it = OO, uO.view = TO, uO.isEncodeAll = !0, uO.hasView = HO, uO.emitFiltered = MO, uO.gen = ++this._fullSyncGen, uO.initialOffset = SO, uO.rootChangeTree = IO, hT(uO, IO), OO.offset > DO.byteLength ? (DO = this._resizeBuffer(DO, OO.offset), OO.offset = SO, this.encodeFullSync(OO, DO, MO, TO, SO)) : DO.subarray(0, OO.offset)
      }
      _resizeBuffer(OO, DO) {
        const MO = Math.ceil(DO / BT.BUFFER_SIZE) * BT.BUFFER_SIZE,
          TO = new Uint8Array(MO);
        return TO.set(OO), OO === this.sharedBuffer && (this.sharedBuffer = TO), TO
      }
      encodeAll() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(OO, DO, !1)
      }
      encodeAllView(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const SO = MO.offset;
        return TO = this.encodeFullSync(MO, TO, !0, OO, SO), JT(TO.subarray(0, DO), TO.subarray(SO, MO.offset))
      }
      ensureCapacity(OO, DO) {
        if (DO + BT.BUFFER_SIZE <= OO.byteLength) return OO;
        const MO = Math.ceil((DO + BT.BUFFER_SIZE) / BT.BUFFER_SIZE) * BT.BUFFER_SIZE,
          TO = new Uint8Array(MO);
        return TO.set(OO.subarray(0, DO)), OO === this.sharedBuffer && (this.sharedBuffer = TO), TO
      }
      encodeView(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          HO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const IO = MO.offset;
        this._emitStreamPriority(OO);
        for (const kO of OO.changes.keys()) {
          const DO = OO.changes.get(kO),
            HO = this.root.changeTrees[kO];
          if (void 0 === HO) {
            OO.changes.delete(kO);
            continue
          }
          if (0 === DO.size) continue;
          const IO = HO.encDescriptor,
            aO = IO.encoder,
            QO = IO.metadata,
            LO = HO.ref,
            zO = HO.refTarget;
          TO = this.ensureCapacity(TO, MO.offset), TO[MO.offset++] = 255, DD.number(TO, LO[uO], MO);
          for (const [kO, EO] of DO) {
            let DO;
            if (-1 === kO) {
              const OO = zO.tmpItems,
                DO = zO.deletedIndexes;
              for (let IO = 0; IO < OO.length; IO++) void 0 !== OO[IO] && !0 !== DO[IO] && aO(this, TO, HO, IO, SO.ADD, MO, !1, !0, QO);
              continue
            }
            if ("number" === typeof kO) DO = kO;
            else {
              const MO = kO.indexInParent(LO);
              if (void 0 === MO) continue;
              if (DO = MO, EO === SO.ADD && HO.getChange(DO) === SO.DELETE) {
                OO.changes.delete(kO.ref[uO]);
                continue
              }
            }
            aO(this, TO, HO, DO, void 0 !== zO[gO](DO) && EO || SO.DELETE, MO, !1, !0, QO)
          }
        }
        return OO.changes.clear(), TO = this.encode(MO, OO, TO), HO ? JT(TO.subarray(0, DO), TO.subarray(IO, MO.offset)) : TO.subarray(IO, MO.offset)
      }
      encodeUnreliableView(OO, DO, MO) {
        let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const SO = MO.offset;
        return TO = this.encodeUnreliable(MO, OO, TO, SO), JT(TO.subarray(0, DO), TO.subarray(SO, MO.offset))
      }
      _emitStreamBroadcast(OO, DO) {
        const MO = this.root.streamTrees;
        for (const TO of MO) {
          const MO = TO,
            HO = MO[PO],
            IO = MO[uO];
          if (void 0 === IO) continue;
          const kO = MO._stream,
            aO = kO.broadcastDeletes,
            QO = kO.broadcastPending,
            LO = kO.sentBroadcast,
            zO = aO.size > 0,
            EO = QO.size > 0,
            xO = HO.encDescriptor,
            XO = xO.encoder,
            pO = xO.metadata;
          if (zO || EO) {
            if (OO[DO.offset++] = 255, DD.number(OO, IO, DO), zO) {
              for (const MO of aO) XO(this, OO, HO, MO, SO.DELETE, DO, !1, !1, pO);
              aO.clear()
            }
            const TO = kO.maxPerTick,
              EO = [];
            let xO = 0;
            const wO = [];
            for (const IO of QO) {
              if (xO >= TO) break;
              const uO = MO[gO](IO);
              void 0 !== uO ? (XO(this, OO, HO, IO, SO.ADD, DO, !1, !1, pO), LO.add(IO), EO.push(uO), wO.push(IO), xO++) : wO.push(IO)
            }
            for (const OO of wO) QO.delete(OO);
            for (const MO of EO) {
              const TO = MO[PO];
              if (void 0 === TO) continue;
              const HO = MO[uO];
              if (void 0 === HO) continue;
              OO[DO.offset++] = 255, DD.number(OO, HO, DO);
              const IO = TO.encDescriptor,
                kO = IO.encoder,
                aO = IO.metadata;
              TO.forEachLive((MO => {
                oD.hasUnreliableAtIndex(aO, MO) || kO(this, OO, TO, MO, SO.ADD, DO, !1, !1, aO)
              }))
            }
          }
          for (const TO of LO) {
            const SO = MO[gO](TO);
            if (void 0 === SO) continue;
            const HO = SO[PO];
            if (void 0 === HO || !HO.has()) continue;
            const IO = SO[uO];
            if (void 0 === IO) continue;
            OO[DO.offset++] = 255, DD.number(OO, IO, DO);
            const kO = HO.encDescriptor,
              aO = kO.encoder,
              QO = kO.metadata;
            HO.forEach(((MO, TO) => {
              MO < 0 || oD.hasUnreliableAtIndex(QO, MO) || aO(this, OO, HO, MO, TO, DO, !1, !1, QO)
            }))
          }
        }
      }
      _emitStreamPriority(OO) {
        const DO = this.root.streamTrees;
        if (0 === DO.size) return;
        const MO = OO.id;
        for (const TO of DO) {
          const DO = TO,
            HO = DO._stream,
            IO = HO.pendingByView.get(MO);
          if (void 0 === IO || 0 === IO.size) continue;
          const kO = HO.priorityByView?.get(MO),
            aO = void 0 !== kO,
            QO = HO.priority,
            LO = HO.maxPerTick,
            zO = [],
            EO = [];
          if (aO || void 0 !== QO) {
            const MO = [],
              TO = [];
            let SO = 0;
            for (const HO of IO) {
              const IO = DO[gO](HO);
              if (void 0 === IO) {
                EO.push(HO);
                continue
              }
              const uO = aO ? kO(IO) : QO(OO, IO);
              if (SO < LO) {
                let OO = SO++;
                for (; OO > 0 && TO[OO - 1] < uO;) TO[OO] = TO[OO - 1], MO[OO] = MO[OO - 1], OO--;
                TO[OO] = uO, MO[OO] = HO
              } else if (uO > TO[LO - 1]) {
                let OO = LO - 1;
                for (; OO > 0 && TO[OO - 1] < uO;) TO[OO] = TO[OO - 1], MO[OO] = MO[OO - 1], OO--;
                TO[OO] = uO, MO[OO] = HO
              }
            }
            for (let OO = 0; OO < SO; OO++) zO.push(MO[OO])
          } else
            for (const OO of IO) {
              if (zO.length >= LO) break;
              zO.push(OO)
            }
          for (const OO of EO) IO.delete(OO);
          const xO = zO.length;
          let XO = HO.sentByView.get(MO);
          void 0 === XO && (XO = new Set, HO.sentByView.set(MO, XO));
          for (let MO = 0; MO < xO; MO++) {
            const TO = zO[MO],
              HO = DO[gO](TO);
            if (void 0 === HO) {
              IO.delete(TO);
              continue
            }
            OO._addImmediate(HO);
            const kO = HO[PO];
            if (void 0 !== kO) {
              const DO = HO[uO];
              let MO = OO.changes.get(DO);
              void 0 === MO && (MO = new Map, OO.changes.set(DO, MO));
              const TO = kO.metadata;
              kO.forEachLive((OO => {
                oD.hasUnreliableAtIndex(TO, OO) || MO.set(OO, SO.ADD)
              }))
            }
            IO.delete(TO), XO.add(TO)
          }
        }
      }
      discardChanges() {
        const OO = this.root.changes;
        let DO = OO.next;
        const MO = this.root;
        for (; DO;) {
          const OO = DO.next;
          DO.changeTree.endEncode(), MO.releaseNode(DO), DO = OO
        }
        OO.next = void 0, OO.tail = void 0
      }
      discardUnreliableChanges() {
        const OO = this.root.unreliableChanges;
        let DO = OO.next;
        const MO = this.root;
        for (; DO;) {
          const OO = DO.next;
          DO.changeTree.endEncodeUnreliable(), MO.releaseNode(DO), DO = OO
        }
        OO.next = void 0, OO.tail = void 0
      }
      tryEncodeTypeId(OO, DO, MO, TO) {
        const SO = this.context.getTypeId(DO),
          HO = this.context.getTypeId(MO);
        void 0 !== HO ? SO !== HO && (OO[TO.offset++] = 213, DD.number(OO, HO, TO)) : console.warn(`@colyseus/schema WARNING: Class "${MO.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const OO = this.root;
        if (0 === OO.streamTrees.size) return !1;
        const DO = 0 === OO.activeViews.size;
        for (const MO of OO.streamTrees)
          if (DO ? iD(MO) : yD(MO, OO)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class mT extends Error {
      constructor(OO) {
        super(OO), this.name = "DecodingWarning"
      }
    }
    const FT = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class tT {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(OO, DO) {
        let MO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(OO, DO), void 0 === DO[uO] ? (FT.value = OO, Object.defineProperty(DO, uO, FT)) : DO[uO] !== OO && (DO[uO] = OO), MO && (this.refCount[OO] = (this.refCount[OO] || 0) + 1), this.deletedRefs.has(OO) && this.deletedRefs.delete(OO)
      }
      removeRef(OO) {
        const DO = this.refCount[OO];
        if (void 0 !== DO)
          if (0 !== DO)(this.refCount[OO] = DO - 1) <= 0 && this.deletedRefs.add(OO);
          else try {
            const DO = this.refs.get(OO);
            throw new mT(`trying to remove refId '${OO}' with 0 refCount (${DO.constructor.name}: ${JSON.stringify(DO)})`)
          } catch (HS) {
            console.warn(HS)
          } else try {
            throw new mT("trying to remove refId that doesn't exist: " + OO)
          } catch (HS) {
            console.warn(HS)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((OO => {
          if (this.refCount[OO] > 0) return;
          const DO = this.refs.get(OO),
            MO = DO.constructor[Symbol.metadata];
          if (null != MO)
            for (const TO in MO) {
              const OO = DO[MO[TO].name];
              if ("object" === typeof OO && OO) {
                const DO = OO[uO];
                void 0 === DO || this.deletedRefs.has(DO) || this.removeRef(DO)
              }
            } else "function" === typeof DO[xO] && Array.from(DO.values()).forEach((OO => {
              const DO = OO[uO];
              void 0 === DO || this.deletedRefs.has(DO) || this.removeRef(DO)
            }));
          this.refs.delete(OO), delete this.refCount[OO], delete this.callbacks[OO]
        })), this.deletedRefs.clear()
      }
      addCallback(OO, DO, MO) {
        if (void 0 === OO) {
          const OO = "number" === typeof DO ? SO[DO] : DO;
          throw new Error(`Can't addCallback on '${OO}' (refId is undefined)`)
        }
        return this.callbacks[OO] || (this.callbacks[OO] = {}), this.callbacks[OO][DO] || (this.callbacks[OO][DO] = []), this.callbacks[OO][DO].push(MO), () => this.removeCallback(OO, DO, MO)
      }
      removeCallback(OO, DO, MO) {
        const TO = this.callbacks?.[OO]?.[DO]?.indexOf(MO);
        void 0 !== TO && -1 !== TO && YT(this.callbacks[OO][DO], TO)
      }
    }
    class oT {
      context;
      state;
      root;
      currentRefId = 0;
      zW;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(OO, DO) {
        this.setState(OO), this.context = DO || new rD(OO.constructor)
      }
      setState(OO) {
        this.state = OO, this.root = new tT, this.root.addRef(0, OO)
      }
      decode(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const SO = void 0 !== this.zW ? [] : null,
          HO = this.root,
          IO = OO.byteLength;
        let uO = MO.constructor[QO];
        for (this.currentRefId = 0; DO.offset < IO;) {
          if (OO[DO.offset] == TO) {
            DO.offset++, MO[CO]?.();
            const TO = wD.number(OO, DO),
              SO = HO.refs.get(TO);
            SO ? (MO = SO, uO = MO.constructor[QO], this.currentRefId = TO) : (console.error(`"refId" not found: ${TO}`, {
              previousRef: MO,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(OO, DO, IO));
            continue
          } - 1 !== uO(this, OO, DO, MO, SO) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(OO, DO, IO))
        }
        return MO[CO]?.(), null !== this.resyncVisited && function(OO, DO) {
          OO.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : rM(OO, OO.state, new Set, DO)
        }(this, SO), null !== SO && this.zW?.(SO), HO.garbageCollectDeletedRefs(), SO
      }
      decodeResync(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(OO, DO)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(OO, DO, MO) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const SO = {
          offset: DO.offset
        };
        for (; DO.offset < MO && (OO[DO.offset] !== TO || (SO.offset = DO.offset + 1, !this.root.refs.has(wD.number(OO, SO))));) DO.offset++
      }
      getInstanceType(OO, DO, MO) {
        let TO;
        if (213 === OO[DO.offset]) {
          DO.offset++;
          const MO = wD.number(OO, DO);
          TO = this.context.get(MO)
        }
        return TO || MO
      }
      createInstanceOfType(OO) {
        return OO.initializeForDecoder()
      }
      removeChildRefs(OO, DO) {
        const MO = "string" !== typeof OO[xO],
          TO = OO[uO];
        OO.forEach(((HO, IO) => {
          DO?.push({
            ref: OO,
            refId: TO,
            op: SO.DELETE,
            field: IO,
            value: void 0,
            previousValue: HO
          }), MO && this.root.removeRef(HO[uO])
        }))
      }
    }
    const vT = RT({
        min: zT.float64(),
        max: zT.float64(),
        bits: zT.uint8(),
        mode: zT.uint8()
      }, "QuantizedDescriptor"),
      VT = RT({
        name: zT.string(),
        type: zT.string(),
        referencedType: zT.number(),
        childPrimitive: zT.string(),
        quantized: zT.ref(vT).optional()
      }, "ReflectionField"),
      bT = RT({
        id: zT.number(),
        extendsId: zT.number(),
        fields: zT.array(VT)
      }, "ReflectionType"),
      GT = RT({
        types: zT.array(bT),
        rootType: zT.number()
      }, "Reflection");

    function nT(OO) {
      const DO = OO.root,
        MO = DO.callbacks,
        TO = new WeakMap;
      let HO;

      function IO(OO, MO) {
        let aO = MO.instance?.constructor[Symbol.metadata] || OO,
          QO = MO.instance && "function" === typeof MO.instance.forEach || OO && !eT.is(OO);
        if (aO && !QO) {
          const OO = function(OO, SO, IO, kO) {
            return kO && void 0 !== MO.instance[SO] && !TO.has(HO) && IO(MO.instance[SO], void 0), DO.addCallback(OO[uO], SO, IO)
          };
          return new Proxy({
            listen: function(DO, SO) {
              let IO = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (MO.instance) return OO(MO.instance, DO, SO, IO);
              {
                let uO = () => {};
                return MO.onInstanceAvailable(((MO, kO) => {
                  uO = OO(MO, DO, SO, IO && kO && !TO.has(HO))
                })), () => uO()
              }
            },
            onChange: function(OO) {
              return DO.addCallback(MO.instance[uO], SO.REPLACE, OO)
            },
            bindTo: function(OO, TO) {
              return TO || (TO = Object.keys(aO).map((OO => aO[OO].name))), DO.addCallback(MO.instance[uO], SO.REPLACE, (() => {
                TO.forEach((DO => OO[DO] = MO.instance[DO]))
              }))
            }
          }, {
            get(OO, DO) {
              const TO = aO[aO[DO]];
              if (TO) {
                const OO = MO.instance?.[DO],
                  SO = TO => {
                    const SO = kO(MO.instance).listen(DO, ((OO, DO) => {
                      TO(OO, !1), SO?.()
                    }), !1);
                    void 0 !== OO?.[uO] && TO(OO, !0)
                  };
                return IO(TO.type, {
                  instance: void 0 !== OO?.[uO] && OO,
                  parentInstance: MO.instance,
                  onInstanceAvailable: SO
                })
              }
              return OO[DO]
            },
            has: (OO, DO) => void 0 !== aO[DO],
            set(OO, DO, MO) {
              throw new Error("not allowed")
            },
            deleteProperty(OO, DO) {
              throw new Error("not allowed")
            }
          })
        } {
          const OO = function(OO, MO, IO) {
              return IO && OO.forEach(((OO, DO) => MO(OO, DO))), DO.addCallback(OO[uO], SO.ADD, ((OO, DO) => {
                TO.set(MO, !0), HO = MO, MO(OO, DO), TO.delete(MO), HO = void 0
              }))
            },
            IO = function(OO, MO) {
              return DO.addCallback(OO[uO], SO.DELETE, MO)
            },
            kO = function(OO, MO) {
              return DO.addCallback(OO[uO], SO.REPLACE, MO)
            };
          return new Proxy({
            GK: function(DO) {
              let SO = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (MO.instance) return OO(MO.instance, DO, SO && !TO.has(HO));
              if (MO.onInstanceAvailable) {
                let IO = () => {};
                return MO.onInstanceAvailable(((MO, uO) => {
                  IO = OO(MO, DO, SO && uO && !TO.has(HO))
                })), () => IO()
              }
            },
            pY: function(OO) {
              if (MO.instance) return IO(MO.instance, OO);
              if (MO.onInstanceAvailable) {
                let DO = () => {};
                return MO.onInstanceAvailable((MO => {
                  DO = IO(MO, OO)
                })), () => DO()
              }
            },
            onChange: function(OO) {
              if (MO.instance) return kO(MO.instance, OO);
              if (MO.onInstanceAvailable) {
                let DO = () => {};
                return MO.onInstanceAvailable((MO => {
                  DO = kO(MO, OO)
                })), () => DO()
              }
            }
          }, {
            get(OO, DO) {
              if (!OO[DO]) throw new Error(`Can't access '${DO}' through callback proxy. access the instance directly.`);
              return OO[DO]
            },
            has: (OO, DO) => void 0 !== OO[DO],
            set(OO, DO, MO) {
              throw new Error("not allowed")
            },
            deleteProperty(OO, DO) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function kO(OO) {
        return IO(void 0, {
          instance: OO
        })
      }
      return OO.zW = function(OO) {
        const DO = new Set;
        for (let TO = 0, HO = OO.length; TO < HO; TO++) {
          const HO = OO[TO],
            IO = HO.refId,
            kO = HO.ref,
            aO = MO[IO];
          if (aO) {
            if ((HO.op & SO.DELETE) === SO.DELETE && eT.isSchema(HO.previousValue)) {
              const OO = MO[HO.previousValue[uO]]?.[SO.DELETE];
              for (let DO = OO?.length - 1; DO >= 0; DO--) OO[DO]()
            }
            if (eT.isSchema(kO)) {
              if (!DO.has(IO)) {
                const OO = aO?.[SO.REPLACE];
                for (let DO = OO?.length - 1; DO >= 0; DO--) OO[DO]()
              }
              if (aO.hasOwnProperty(HO.field)) {
                const OO = aO[HO.field];
                for (let DO = OO?.length - 1; DO >= 0; DO--) OO[DO](HO.value, HO.previousValue)
              }
            } else {
              if ((HO.op & SO.DELETE) === SO.DELETE) {
                if (void 0 !== HO.previousValue) {
                  const OO = aO[SO.DELETE];
                  for (let DO = OO?.length - 1; DO >= 0; DO--) OO[DO](HO.previousValue, HO.dynamicIndex ?? HO.field)
                }
                if ((HO.op & SO.ADD) === SO.ADD) {
                  const OO = aO[SO.ADD];
                  for (let DO = OO?.length - 1; DO >= 0; DO--) OO[DO](HO.value, HO.dynamicIndex ?? HO.field)
                }
              } else if ((HO.op & SO.ADD) === SO.ADD && HO.previousValue !== HO.value) {
                const OO = aO[SO.ADD];
                for (let DO = OO?.length - 1; DO >= 0; DO--) OO[DO](HO.value, HO.dynamicIndex ?? HO.field)
              }
              if (HO.value !== HO.previousValue && (void 0 !== HO.value || void 0 !== HO.previousValue)) {
                const OO = aO[SO.REPLACE];
                for (let DO = OO?.length - 1; DO >= 0; DO--) OO[DO](HO.value, HO.dynamicIndex ?? HO.field)
              }
            }
            DO.add(IO)
          }
        }
      }, kO
    }

    function OS(OO, DO) {
      OO.zW = DO
    }
    GT.encode = function(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const MO = OO.context,
        TO = new GT,
        SO = new BT(TO),
        HO = MO.schemas.get(OO.state.constructor);
      HO > 0 && (TO.rootType = HO);
      const IO = new Set,
        uO = {},
        kO = OO => {
          if (void 0 === OO.extendsId || IO.has(OO.extendsId)) {
            IO.add(OO.id), TO.types.push(OO);
            const DO = uO[OO.id];
            void 0 !== DO && (delete uO[OO.id], DO.forEach((OO => kO(OO))))
          } else void 0 === uO[OO.extendsId] && (uO[OO.extendsId] = []), uO[OO.extendsId].push(OO)
        };
      MO.schemas.forEach(((OO, DO) => {
        const TO = new bT;
        TO.id = Number(OO);
        const SO = Object.getPrototypeOf(DO);
        SO !== eT && (TO.extendsId = MO.schemas.get(SO));
        const HO = DO[Symbol.metadata];
        if (HO !== SO[Symbol.metadata]) {
          const OO = HO[RO] ?? -1;
          for (let DO = 0; DO <= OO; DO++) {
            const OO = HO[DO];
            if (void 0 === OO) continue;
            const SO = OO.name;
            if (!Object.prototype.hasOwnProperty.call(HO, SO)) continue;
            const IO = new VT;
            let uO;
            if (IO.name = SO, "string" === typeof OO.type) uO = OO.type;
            else if (lD(OO.type)) {
              const DO = OO.type.quantized;
              uO = "quantized";
              const MO = new vT;
              MO.min = DO.min, MO.max = DO.max, MO.bits = DO.bits, MO.mode = DO.wrap ? 1 : 0, IO.quantized = MO
            } else {
              let DO;
              eT.is(OO.type) ? (uO = "ref", DO = OO.type) : (uO = Object.keys(OO.type)[0], "string" === typeof OO.type[uO] ? IO.childPrimitive = OO.type[uO] : DO = OO.type[uO]), IO.referencedType = DO ? MO.getTypeId(DO) : -1
            }
            IO.type = uO, TO.fields.push(IO)
          }
        }
        kO(TO)
      }));
      for (const aO in uO) uO[aO].forEach((OO => TO.types.push(OO)));
      return SO.encodeAll(DO).slice(0, DO.offset)
    }, GT.decode = function(OO, DO) {
      const MO = new GT;
      new oT(MO).decode(OO, DO);
      const TO = new rD;
      MO.types.forEach((OO => {
        const DO = TO.get(OO.extendsId) ?? eT,
          MO = class extends DO {};
        rD.register(MO), TO.add(MO, OO.id)
      }), {});
      MO.types.forEach((OO => {
        const DO = TO.get(OO.id),
          SO = oD.initialize(DO),
          HO = [];
        let IO = OO;
        do {
          HO.push(IO), IO = MO.types.find((OO => OO.id === IO.extendsId))
        } while (IO);
        let uO = 0;
        HO.reverse().forEach((OO => {
          ((OO, DO, MO) => {
            DO.fields.forEach(((DO, SO) => {
              const HO = MO + SO;
              if (void 0 !== DO.quantized) {
                const MO = DO.quantized;
                oD.addField(OO, HO, DO.name, {
                  quantized: ND({
                    min: MO.min,
                    max: MO.max,
                    bits: MO.bits,
                    mode: 1 === MO.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== DO.referencedType) {
                const MO = DO.type,
                  SO = TO.get(DO.referencedType) ?? DO.childPrimitive;
                "ref" === MO ? oD.addField(OO, HO, DO.name, SO) : oD.addField(OO, HO, DO.name, {
                  [MO]: SO
                })
              } else oD.addField(OO, HO, DO.name, DO.type)
            }))
          })(SO, OO, uO), uO += OO.fields.length
        }))
      }));
      const SO = new(TO.get(MO.rootType || 0));
      return new oT(SO, TO)
    }, GT.makeEncodable = function(OO) {
      const DO = OO[Symbol.metadata];
      if (!DO) return OO;
      const MO = DO[RO];
      if (void 0 === MO) return OO;
      for (let TO = 0; TO <= MO; TO++) {
        const MO = DO[TO];
        MO && oD.defineField(OO, DO, TO, MO.name, MO.type)
      }
      return Object.prototype.hasOwnProperty.call(OO, sO) && delete OO[sO], OO
    };
    class DS {
      XL;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(OO) {
        this.XL = OO, this.XL.zW = this.zW.bind(this)
      }
      get callbacks() {
        return this.XL.root.callbacks
      }
      get state() {
        return this.XL.state
      }
      addCallback(OO, DO, MO) {
        return this.XL.root.addCallback(OO, DO, MO)
      }
      addCallbackOrWaitCollectionAvailable(OO, DO, MO, TO) {
        let HO = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          IO = () => {};
        const kO = () => IO(),
          aO = OO[DO];
        if (aO && void 0 !== aO[uO]) return HO = HO && !1 === this.isTriggering, MO === SO.ADD && HO && aO.forEach(((OO, DO) => {
          TO(OO, DO)
        })), this.addCallback(aO[uO], MO, TO);
        {
          let SO;
          return SO = this.addCallback(OO[uO], DO, ((OO, DO) => {
            null !== OO && void 0 !== OO && (SO(), IO = this.addCallback(OO[uO], MO, TO))
          })), IO = SO, kO
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(OO, DO, MO) {
        let TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        TO = TO && !1 === this.isTriggering;
        const SO = OO[DO];
        return TO && null !== SO && void 0 !== SO && MO(SO, void 0), this.addCallback(OO[uO], DO, MO)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const OO = arguments.length <= 0 ? void 0 : arguments[0],
            DO = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(OO[uO], SO.REPLACE, DO)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], SO.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], SO.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      GK() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], SO.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], SO.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      pY() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], SO.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], SO.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(OO, DO, MO) {
        let TO = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const HO = OO.constructor[Symbol.metadata];
        MO || (MO = Object.keys(HO).filter((OO => !isNaN(Number(OO)))).map((OO => HO[OO].name)));
        const IO = () => {
          for (const TO of MO) {
            const MO = OO[TO];
            void 0 !== MO && (DO[TO] = MO)
          }
        };
        return TO && IO(), this.addCallback(OO[uO], SO.REPLACE, IO)
      }
      zW(OO) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let DO = 0, MO = OO.length; DO < MO; DO++) {
          const MO = OO[DO],
            TO = MO.refId,
            HO = MO.ref,
            IO = this.callbacks[TO];
          if (IO) {
            if ((MO.op & SO.DELETE) === SO.DELETE && eT.isSchema(MO.previousValue)) {
              const OO = MO.previousValue[uO],
                DO = this.callbacks[OO]?.[SO.DELETE];
              if (DO)
                for (let MO = DO.length - 1; MO >= 0; MO--) try {
                  DO[MO]()
                } catch (HS) {
                  console.error(HS)
                }
            }
            if (eT.isSchema(HO)) {
              if (!this.uniqueRefIds.has(TO)) {
                const OO = IO[SO.REPLACE];
                if (OO)
                  for (let DO = OO.length - 1; DO >= 0; DO--) try {
                    OO[DO]()
                  } catch (HS) {
                    console.error(HS)
                  }
              }
              const OO = IO[MO.field];
              if (OO)
                for (let DO = OO.length - 1; DO >= 0; DO--) try {
                  OO[DO](MO.value, MO.previousValue)
                } catch (HS) {
                  console.error(HS)
                }
            } else {
              const OO = MO.dynamicIndex ?? MO.field;
              if ((MO.op & SO.DELETE) === SO.DELETE) {
                if (void 0 !== MO.previousValue) {
                  const DO = IO[SO.DELETE];
                  if (DO)
                    for (let TO = DO.length - 1; TO >= 0; TO--) try {
                      DO[TO](MO.previousValue, OO)
                    } catch (HS) {
                      console.error(HS)
                    }
                }
                if ((MO.op & SO.ADD) === SO.ADD) {
                  const DO = IO[SO.ADD];
                  if (DO)
                    for (let TO = DO.length - 1; TO >= 0; TO--) try {
                      DO[TO](MO.value, OO)
                    } catch (HS) {
                      console.error(HS)
                    }
                }
              } else if ((MO.op & SO.ADD) === SO.ADD && MO.previousValue !== MO.value) {
                const DO = IO[SO.ADD];
                if (DO)
                  for (let TO = DO.length - 1; TO >= 0; TO--) try {
                    DO[TO](MO.value, OO)
                  } catch (HS) {
                    console.error(HS)
                  }
              }
              if (MO.value !== MO.previousValue) {
                const DO = IO[SO.REPLACE];
                if (DO)
                  for (let TO = DO.length - 1; TO >= 0; TO--) try {
                    DO[TO](OO, MO.value)
                  } catch (HS) {
                    console.error(HS)
                  }
              }
            }
            this.uniqueRefIds.add(TO)
          }
        }
        this.isTriggering = !1
      }
    }
    const MS = {
      get(OO) {
        if (OO instanceof oT) return new DS(OO);
        if ("XL" in OO.FX) return new DS(OO.FX.XL);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(OO) {
        if (OO instanceof oT) return nT(OO);
        if ("XL" in OO.FX) return nT(OO.FX.XL);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (OO, DO) => OS(OO, DO)
    };
    class TS {
      _free = [];
      _factory;
      _maxSize;
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = OO, this._maxSize = DO.maxSize ?? 1 / 0;
        const MO = DO.preallocate ?? 0;
        for (let TO = 0; TO < MO; TO++) this._free.push(OO())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(OO) {
        eT.reset(OO), this._free.length < this._maxSize && this._free.push(OO)
      }
      get size() {
        return this._free.length
      }
    }

    function SS(OO) {
      return new TS((() => new OO), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    KD("map", {
      constructor: ST
    }), KD("array", {
      constructor: MT
    }), KD("set", {
      constructor: IT
    }), KD("collection", {
      constructor: HT
    })
  },
  13127: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      __addDisposableResource: () => lO,
      __assign: () => HO,
      __asyncDelegator: () => AO,
      __asyncGenerator: () => sO,
      __asyncValues: () => RO,
      __await: () => UO,
      __awaiter: () => EO,
      __classPrivateFieldGet: () => WO,
      __classPrivateFieldIn: () => NO,
      __classPrivateFieldSet: () => fO,
      __createBinding: () => xO,
      __decorate: () => uO,
      __disposeResources: () => qO,
      __esDecorate: () => aO,
      __exportStar: () => XO,
      __extends: () => SO,
      __generator: () => PO,
      __importDefault: () => YO,
      __importStar: () => iO,
      __makeTemplateObject: () => jO,
      __metadata: () => zO,
      __param: () => kO,
      __propKey: () => LO,
      __read: () => wO,
      __rest: () => IO,
      __rewriteRelativeImportExtension: () => hO,
      __runInitializers: () => QO,
      __setFunctionName: () => gO,
      __spread: () => CO,
      __spreadArray: () => KO,
      __spreadArrays: () => ZO,
      __values: () => pO,
      default: () => rO
    });
    var TO = function(OO, DO) {
      return TO = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(OO, DO) {
        OO.__proto__ = DO
      } || function(OO, DO) {
        for (var MO in DO) Object.prototype.hasOwnProperty.call(DO, MO) && (OO[MO] = DO[MO])
      }, TO(OO, DO)
    };

    function SO(OO, DO) {
      if ("function" !== typeof DO && null !== DO) throw new TypeError("Class extends value " + String(DO) + " is not a constructor or null");

      function MO() {
        this.constructor = OO
      }
      TO(OO, DO), OO.prototype = null === DO ? Object.create(DO) : (MO.prototype = DO.prototype, new MO)
    }
    var HO = function() {
      return HO = Object.assign || function(OO) {
        for (var DO, MO = 1, TO = arguments.length; MO < TO; MO++)
          for (var SO in DO = arguments[MO]) Object.prototype.hasOwnProperty.call(DO, SO) && (OO[SO] = DO[SO]);
        return OO
      }, HO.apply(this, arguments)
    };

    function IO(OO, DO) {
      var MO = {};
      for (var TO in OO) Object.prototype.hasOwnProperty.call(OO, TO) && DO.indexOf(TO) < 0 && (MO[TO] = OO[TO]);
      if (null != OO && "function" === typeof Object.getOwnPropertySymbols) {
        var SO = 0;
        for (TO = Object.getOwnPropertySymbols(OO); SO < TO.length; SO++) DO.indexOf(TO[SO]) < 0 && Object.prototype.propertyIsEnumerable.call(OO, TO[SO]) && (MO[TO[SO]] = OO[TO[SO]])
      }
      return MO
    }

    function uO(OO, DO, MO, TO) {
      var SO, HO = arguments.length,
        IO = HO < 3 ? DO : null === TO ? TO = Object.getOwnPropertyDescriptor(DO, MO) : TO;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) IO = Reflect.decorate(OO, DO, MO, TO);
      else
        for (var uO = OO.length - 1; uO >= 0; uO--)(SO = OO[uO]) && (IO = (HO < 3 ? SO(IO) : HO > 3 ? SO(DO, MO, IO) : SO(DO, MO)) || IO);
      return HO > 3 && IO && Object.defineProperty(DO, MO, IO), IO
    }

    function kO(OO, DO) {
      return function(MO, TO) {
        DO(MO, TO, OO)
      }
    }

    function aO(OO, DO, MO, TO, SO, HO) {
      function IO(OO) {
        if (void 0 !== OO && "function" !== typeof OO) throw new TypeError("Function expected");
        return OO
      }
      for (var uO, kO = TO.kind, aO = "getter" === kO ? "get" : "setter" === kO ? "set" : "value", QO = !DO && OO ? TO.static ? OO : OO.prototype : null, LO = DO || (QO ? Object.getOwnPropertyDescriptor(QO, TO.name) : {}), gO = !1, zO = MO.length - 1; zO >= 0; zO--) {
        var EO = {};
        for (var PO in TO) EO[PO] = "access" === PO ? {} : TO[PO];
        for (var PO in TO.access) EO.access[PO] = TO.access[PO];
        EO.addInitializer = function(OO) {
          if (gO) throw new TypeError("Cannot add initializers after decoration has completed");
          HO.push(IO(OO || null))
        };
        var xO = (0, MO[zO])("accessor" === kO ? {
          get: LO.get,
          set: LO.set
        } : LO[aO], EO);
        if ("accessor" === kO) {
          if (void 0 === xO) continue;
          if (null === xO || "object" !== typeof xO) throw new TypeError("Object expected");
          (uO = IO(xO.get)) && (LO.get = uO), (uO = IO(xO.set)) && (LO.set = uO), (uO = IO(xO.init)) && SO.unshift(uO)
        } else(uO = IO(xO)) && ("field" === kO ? SO.unshift(uO) : LO[aO] = uO)
      }
      QO && Object.defineProperty(QO, TO.name, LO), gO = !0
    }

    function QO(OO, DO, MO) {
      for (var TO = arguments.length > 2, SO = 0; SO < DO.length; SO++) MO = TO ? DO[SO].call(OO, MO) : DO[SO].call(OO);
      return TO ? MO : void 0
    }

    function LO(OO) {
      return "symbol" === typeof OO ? OO : "".concat(OO)
    }

    function gO(OO, DO, MO) {
      return "symbol" === typeof DO && (DO = DO.description ? "[".concat(DO.description, "]") : ""), Object.defineProperty(OO, "name", {
        configurable: !0,
        value: MO ? "".concat(MO, " ", DO) : DO
      })
    }

    function zO(OO, DO) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(OO, DO)
    }

    function EO(OO, DO, MO, TO) {
      return new(MO || (MO = Promise))((function(SO, HO) {
        function IO(OO) {
          try {
            kO(TO.next(OO))
          } catch (DO) {
            HO(DO)
          }
        }

        function uO(OO) {
          try {
            kO(TO.throw(OO))
          } catch (DO) {
            HO(DO)
          }
        }

        function kO(OO) {
          var DO;
          OO.done ? SO(OO.value) : (DO = OO.value, DO instanceof MO ? DO : new MO((function(OO) {
            OO(DO)
          }))).then(IO, uO)
        }
        kO((TO = TO.apply(OO, DO || [])).next())
      }))
    }

    function PO(OO, DO) {
      var MO, TO, SO, HO = {
          label: 0,
          sent: function() {
            if (1 & SO[0]) throw SO[1];
            return SO[1]
          },
          trys: [],
          ops: []
        },
        IO = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return IO.next = uO(0), IO.throw = uO(1), IO.return = uO(2), "function" === typeof Symbol && (IO[Symbol.iterator] = function() {
        return this
      }), IO;

      function uO(uO) {
        return function(kO) {
          return function(uO) {
            if (MO) throw new TypeError("Generator is already executing.");
            for (; IO && (IO = 0, uO[0] && (HO = 0)), HO;) try {
              if (MO = 1, TO && (SO = 2 & uO[0] ? TO.return : uO[0] ? TO.throw || ((SO = TO.return) && SO.call(TO), 0) : TO.next) && !(SO = SO.call(TO, uO[1])).done) return SO;
              switch (TO = 0, SO && (uO = [2 & uO[0], SO.value]), uO[0]) {
                case 0:
                case 1:
                  SO = uO;
                  break;
                case 4:
                  return HO.label++, {
                    value: uO[1],
                    done: !1
                  };
                case 5:
                  HO.label++, TO = uO[1], uO = [0];
                  continue;
                case 7:
                  uO = HO.ops.pop(), HO.trys.pop();
                  continue;
                default:
                  if (!(SO = (SO = HO.trys).length > 0 && SO[SO.length - 1]) && (6 === uO[0] || 2 === uO[0])) {
                    HO = 0;
                    continue
                  }
                  if (3 === uO[0] && (!SO || uO[1] > SO[0] && uO[1] < SO[3])) {
                    HO.label = uO[1];
                    break
                  }
                  if (6 === uO[0] && HO.label < SO[1]) {
                    HO.label = SO[1], SO = uO;
                    break
                  }
                  if (SO && HO.label < SO[2]) {
                    HO.label = SO[2], HO.ops.push(uO);
                    break
                  }
                  SO[2] && HO.ops.pop(), HO.trys.pop();
                  continue
              }
              uO = DO.call(OO, HO)
            } catch (kO) {
              uO = [6, kO], TO = 0
            } finally {
              MO = SO = 0
            }
            if (5 & uO[0]) throw uO[1];
            return {
              value: uO[0] ? uO[1] : void 0,
              done: !0
            }
          }([uO, kO])
        }
      }
    }
    var xO = Object.create ? function(OO, DO, MO, TO) {
      void 0 === TO && (TO = MO);
      var SO = Object.getOwnPropertyDescriptor(DO, MO);
      SO && !("get" in SO ? !DO.__esModule : SO.writable || SO.configurable) || (SO = {
        enumerable: !0,
        get: function() {
          return DO[MO]
        }
      }), Object.defineProperty(OO, TO, SO)
    } : function(OO, DO, MO, TO) {
      void 0 === TO && (TO = MO), OO[TO] = DO[MO]
    };

    function XO(OO, DO) {
      for (var MO in OO) "default" === MO || Object.prototype.hasOwnProperty.call(DO, MO) || xO(DO, OO, MO)
    }

    function pO(OO) {
      var DO = "function" === typeof Symbol && Symbol.iterator,
        MO = DO && OO[DO],
        TO = 0;
      if (MO) return MO.call(OO);
      if (OO && "number" === typeof OO.length) return {
        next: function() {
          return OO && TO >= OO.length && (OO = void 0), {
            value: OO && OO[TO++],
            done: !OO
          }
        }
      };
      throw new TypeError(DO ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function wO(OO, DO) {
      var MO = "function" === typeof Symbol && OO[Symbol.iterator];
      if (!MO) return OO;
      var TO, SO, HO = MO.call(OO),
        IO = [];
      try {
        for (;
          (void 0 === DO || DO-- > 0) && !(TO = HO.next()).done;) IO.push(TO.value)
      } catch (uO) {
        SO = {
          error: uO
        }
      } finally {
        try {
          TO && !TO.done && (MO = HO.return) && MO.call(HO)
        } finally {
          if (SO) throw SO.error
        }
      }
      return IO
    }

    function CO() {
      for (var OO = [], DO = 0; DO < arguments.length; DO++) OO = OO.concat(wO(arguments[DO]));
      return OO
    }

    function ZO() {
      for (var OO = 0, DO = 0, MO = arguments.length; DO < MO; DO++) OO += arguments[DO].length;
      var TO = Array(OO),
        SO = 0;
      for (DO = 0; DO < MO; DO++)
        for (var HO = arguments[DO], IO = 0, uO = HO.length; IO < uO; IO++, SO++) TO[SO] = HO[IO];
      return TO
    }

    function KO(OO, DO, MO) {
      if (MO || 2 === arguments.length)
        for (var TO, SO = 0, HO = DO.length; SO < HO; SO++) !TO && SO in DO || (TO || (TO = Array.prototype.slice.call(DO, 0, SO)), TO[SO] = DO[SO]);
      return OO.concat(TO || Array.prototype.slice.call(DO))
    }

    function UO(OO) {
      return this instanceof UO ? (this.v = OO, this) : new UO(OO)
    }

    function sO(OO, DO, MO) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var TO, SO = MO.apply(OO, DO || []),
        HO = [];
      return TO = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), IO("next"), IO("throw"), IO("return", (function(OO) {
        return function(DO) {
          return Promise.resolve(DO).then(OO, aO)
        }
      })), TO[Symbol.asyncIterator] = function() {
        return this
      }, TO;

      function IO(OO, DO) {
        SO[OO] && (TO[OO] = function(DO) {
          return new Promise((function(MO, TO) {
            HO.push([OO, DO, MO, TO]) > 1 || uO(OO, DO)
          }))
        }, DO && (TO[OO] = DO(TO[OO])))
      }

      function uO(OO, DO) {
        try {
          (MO = SO[OO](DO)).value instanceof UO ? Promise.resolve(MO.value.v).then(kO, aO) : QO(HO[0][2], MO)
        } catch (TO) {
          QO(HO[0][3], TO)
        }
        var MO
      }

      function kO(OO) {
        uO("next", OO)
      }

      function aO(OO) {
        uO("throw", OO)
      }

      function QO(OO, DO) {
        OO(DO), HO.shift(), HO.length && uO(HO[0][0], HO[0][1])
      }
    }

    function AO(OO) {
      var DO, MO;
      return DO = {}, TO("next"), TO("throw", (function(OO) {
        throw OO
      })), TO("return"), DO[Symbol.iterator] = function() {
        return this
      }, DO;

      function TO(TO, SO) {
        DO[TO] = OO[TO] ? function(DO) {
          return (MO = !MO) ? {
            value: UO(OO[TO](DO)),
            done: !1
          } : SO ? SO(DO) : DO
        } : SO
      }
    }

    function RO(OO) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var DO, MO = OO[Symbol.asyncIterator];
      return MO ? MO.call(OO) : (OO = pO(OO), DO = {}, TO("next"), TO("throw"), TO("return"), DO[Symbol.asyncIterator] = function() {
        return this
      }, DO);

      function TO(MO) {
        DO[MO] = OO[MO] && function(DO) {
          return new Promise((function(TO, SO) {
            (function(OO, DO, MO, TO) {
              Promise.resolve(TO).then((function(DO) {
                OO({
                  value: DO,
                  done: MO
                })
              }), DO)
            })(TO, SO, (DO = OO[MO](DO)).done, DO.value)
          }))
        }
      }
    }

    function jO(OO, DO) {
      return Object.defineProperty ? Object.defineProperty(OO, "raw", {
        value: DO
      }) : OO.raw = DO, OO
    }
    var eO = Object.create ? function(OO, DO) {
        Object.defineProperty(OO, "default", {
          enumerable: !0,
          value: DO
        })
      } : function(OO, DO) {
        OO.default = DO
      },
      yO = function(OO) {
        return yO = Object.getOwnPropertyNames || function(OO) {
          var DO = [];
          for (var MO in OO) Object.prototype.hasOwnProperty.call(OO, MO) && (DO[DO.length] = MO);
          return DO
        }, yO(OO)
      };

    function iO(OO) {
      if (OO && OO.__esModule) return OO;
      var DO = {};
      if (null != OO)
        for (var MO = yO(OO), TO = 0; TO < MO.length; TO++) "default" !== MO[TO] && xO(DO, OO, MO[TO]);
      return eO(DO, OO), DO
    }

    function YO(OO) {
      return OO && OO.__esModule ? OO : {
        default: OO
      }
    }

    function WO(OO, DO, MO, TO) {
      if ("a" === MO && !TO) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof DO ? OO !== DO || !TO : !DO.has(OO)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === MO ? TO : "a" === MO ? TO.call(OO) : TO ? TO.value : DO.get(OO)
    }

    function fO(OO, DO, MO, TO, SO) {
      if ("m" === TO) throw new TypeError("Private method is not writable");
      if ("a" === TO && !SO) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof DO ? OO !== DO || !SO : !DO.has(OO)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === TO ? SO.call(OO, MO) : SO ? SO.value = MO : DO.set(OO, MO), MO
    }

    function NO(OO, DO) {
      if (null === DO || "object" !== typeof DO && "function" !== typeof DO) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof OO ? DO === OO : OO.has(DO)
    }

    function lO(OO, DO, MO) {
      if (null !== DO && void 0 !== DO) {
        if ("object" !== typeof DO && "function" !== typeof DO) throw new TypeError("Object expected.");
        var TO, SO;
        if (MO) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          TO = DO[Symbol.asyncDispose]
        }
        if (void 0 === TO) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          TO = DO[Symbol.dispose], MO && (SO = TO)
        }
        if ("function" !== typeof TO) throw new TypeError("Object not disposable.");
        SO && (TO = function() {
          try {
            SO.call(this)
          } catch (OO) {
            return Promise.reject(OO)
          }
        }), OO.stack.push({
          value: DO,
          dispose: TO,
          async: MO
        })
      } else MO && OO.stack.push({
        async: !0
      });
      return DO
    }
    var dO = "function" === typeof SuppressedError ? SuppressedError : function(OO, DO, MO) {
      var TO = new Error(MO);
      return TO.name = "SuppressedError", TO.error = OO, TO.suppressed = DO, TO
    };

    function qO(OO) {
      function DO(DO) {
        OO.error = OO.hasError ? new dO(DO, OO.error, "An error was suppressed during disposal.") : DO, OO.hasError = !0
      }
      var MO, TO = 0;
      return function SO() {
        for (; MO = OO.stack.pop();) try {
          if (!MO.async && 1 === TO) return TO = 0, OO.stack.push(MO), Promise.resolve().then(SO);
          if (MO.dispose) {
            var HO = MO.dispose.call(MO.value);
            if (MO.async) return TO |= 2, Promise.resolve(HO).then(SO, (function(OO) {
              return DO(OO), SO()
            }))
          } else TO |= 1
        } catch (IO) {
          DO(IO)
        }
        if (1 === TO) return OO.hasError ? Promise.reject(OO.error) : Promise.resolve();
        if (OO.hasError) throw OO.error
      }()
    }

    function hO(OO, DO) {
      return "string" === typeof OO && /^\.\.?\//.test(OO) ? OO.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(OO, MO, TO, SO, HO) {
        return MO ? DO ? ".jsx" : ".js" : !TO || SO && HO ? TO + SO + "." + HO.toLowerCase() + "js" : OO
      })) : OO
    }
    const rO = {
      __extends: SO,
      __assign: HO,
      __rest: IO,
      __decorate: uO,
      __param: kO,
      __esDecorate: aO,
      __runInitializers: QO,
      __propKey: LO,
      __setFunctionName: gO,
      __metadata: zO,
      __awaiter: EO,
      __generator: PO,
      __createBinding: xO,
      __exportStar: XO,
      __values: pO,
      __read: wO,
      __spread: CO,
      __spreadArrays: ZO,
      __spreadArray: KO,
      __await: UO,
      __asyncGenerator: sO,
      __asyncDelegator: AO,
      __asyncValues: RO,
      __makeTemplateObject: jO,
      __importStar: iO,
      __importDefault: YO,
      __classPrivateFieldGet: WO,
      __classPrivateFieldSet: fO,
      __classPrivateFieldIn: NO,
      __addDisposableResource: lO,
      __disposeResources: qO,
      __rewriteRelativeImportExtension: hO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);