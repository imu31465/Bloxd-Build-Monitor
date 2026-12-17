export const id = 260;
export const ids = [260];
export const modules = {
  13532: (UU, jU) => {
    jU.discordURLBuilder = function(UU) {
      var jU;
      const eU = (null === (jU = null === window || void 0 === window ? void 0 : window.location) || void 0 === jU ? void 0 : jU.hostname) || "localhost",
        nU = UU.hostname.split("."),
        FU = !UU.hostname.includes("trycloudflare.com") && !UU.hostname.includes("discordsays.com") && nU.length > 2 ? `/${nU[0]}` : "";
      return UU.pathname.startsWith("/.proxy") ? `${UU.protocol}//${eU}${FU}${UU.pathname}${UU.search}` : `${UU.protocol}//${eU}/.proxy/colyseus${FU}${UU.pathname}${UU.search}`
    }
  },
  13523: (UU, jU, eU) => {
    var nU, FU, OU, pU, KU = eU(13432),
      TU = eU(13526),
      wU = eU(13490);
    nU = new WeakMap, FU = new WeakMap, OU = new WeakMap, pU = new WeakMap, jU.Auth = class {
      constructor(UU) {
        this.http = UU, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, nU.set(this, !1), FU.set(this, void 0), OU.set(this, void 0), pU.set(this, wU.createNanoEvents()), TU.getItem(this.settings.key, (UU => this.token = UU))
      }
      set token(UU) {
        this.http.authToken = UU
      }
      get token() {
        return this.http.authToken
      }
      onChange(UU) {
        const jU = KU.__classPrivateFieldGet(this, pU, "f").on("change", UU);
        return KU.__classPrivateFieldGet(this, nU, "f") || KU.__classPrivateFieldSet(this, FU, new Promise(((UU, jU) => {
          this.getUserData().then((UU => {
            this.emitChange(Object.assign(Object.assign({}, UU), {
              token: this.token
            }))
          })).catch((UU => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            UU()
          }))
        })), "f"), KU.__classPrivateFieldSet(this, nU, !0, "f"), jU
      }
      getUserData() {
        return KU.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(UU, jU, eU) {
        return KU.__awaiter(this, void 0, void 0, (function*() {
          const nU = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: UU,
              password: jU,
              options: eU
            }
          })).data;
          return this.emitChange(nU), nU
        }))
      }
      signInWithEmailAndPassword(UU, jU) {
        return KU.__awaiter(this, void 0, void 0, (function*() {
          const eU = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: UU,
              password: jU
            }
          })).data;
          return this.emitChange(eU), eU
        }))
      }
      signInAnonymously(UU) {
        return KU.__awaiter(this, void 0, void 0, (function*() {
          const jU = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: UU
            }
          })).data;
          return this.emitChange(jU), jU
        }))
      }
      sendPasswordResetEmail(UU) {
        return KU.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: UU
            }
          })).data
        }))
      }
      signInWithProvider(UU) {
        return KU.__awaiter(this, arguments, void 0, (function*(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((eU, nU) => {
            const FU = jU.width || 480,
              pU = jU.height || 768,
              TU = this.token ? `?token=${this.token}` : "",
              wU = `Login with ${UU[0].toUpperCase()+UU.substring(1)}`,
              qU = this.http.client.getHttpEndpoint(`${jU.prefix||`${this.settings.path}/provider`}/${UU}${TU}`),
              uU = screen.width / 2 - FU / 2,
              AU = screen.height / 2 - pU / 2;
            KU.__classPrivateFieldSet(this, OU, window.open(qU, wU, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + FU + ", height=" + pU + ", top=" + AU + ", left=" + uU), "f");
            const lU = UU => {
                void 0 === UU.data.user && void 0 === UU.data.token || (clearInterval(JU), KU.__classPrivateFieldGet(this, OU, "f").close(), KU.__classPrivateFieldSet(this, OU, void 0, "f"), window.removeEventListener("message", lU), void 0 !== UU.data.error ? nU(UU.data.error) : (eU(UU.data), this.emitChange(UU.data)))
              },
              JU = setInterval((() => {
                KU.__classPrivateFieldGet(this, OU, "f") && !KU.__classPrivateFieldGet(this, OU, "f").closed || (KU.__classPrivateFieldSet(this, OU, void 0, "f"), nU("ZU"), window.removeEventListener("message", lU))
              }), 200);
            window.addEventListener("message", lU)
          }))
        }))
      }
      signOut() {
        return KU.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(UU) {
        void 0 !== UU.token && (this.token = UU.token, null === UU.token ? TU.removeItem(this.settings.key) : TU.setItem(this.settings.key, UU.token)), KU.__classPrivateFieldGet(this, pU, "f").emit("change", UU)
      }
    }
  },
  13425: (UU, jU, eU) => {
    var nU, FU = eU(13432),
      OU = eU(13439),
      pU = eU(13445),
      KU = eU(13514),
      TU = eU(13523),
      wU = eU(13532);
    class qU extends Error {
      constructor(UU, jU) {
        super(UU), this.code = jU, this.name = "MatchMakeError", Object.setPrototypeOf(this, qU.prototype)
      }
    }
    const uU = "undefined" !== typeof window && "undefined" !== typeof(null === (nU = null === window || void 0 === window ? void 0 : window.location) || void 0 === nU ? void 0 : nU.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class AU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : uU,
          jU = arguments.length > 1 ? arguments[1] : void 0;
        var eU, nU;
        if ("string" === typeof UU) {
          const jU = UU.startsWith("/") ? new URL(UU, uU) : new URL(UU),
            eU = "https:" === jU.protocol || "wss:" === jU.protocol,
            nU = Number(jU.port || (eU ? 443 : 80));
          this.settings = {
            hostname: jU.hostname,
            pathname: jU.pathname,
            port: nU,
            secure: eU,
            searchParams: jU.searchParams.toString() || void 0
          }
        } else void 0 === UU.port && (UU.port = UU.secure ? 443 : 80), void 0 === UU.pathname && (UU.pathname = ""), this.settings = UU;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new KU.HTTP(this, (null === jU || void 0 === jU ? void 0 : jU.headers) || {}), this.auth = new TU.Auth(this.http), this.urlBuilder = null === jU || void 0 === jU ? void 0 : jU.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (nU = null === (eU = null === window || void 0 === window ? void 0 : window.location) || void 0 === eU ? void 0 : eU.hostname) || void 0 === nU ? void 0 : nU.includes("discordsays.com")) && (this.urlBuilder = wU.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(UU) {
        return FU.__awaiter(this, arguments, void 0, (function*(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", UU, jU, eU)
        }))
      }
      create(UU) {
        return FU.__awaiter(this, arguments, void 0, (function*(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", UU, jU, eU)
        }))
      }
      join(UU) {
        return FU.__awaiter(this, arguments, void 0, (function*(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", UU, jU, eU)
        }))
      }
      joinById(UU) {
        return FU.__awaiter(this, arguments, void 0, (function*(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            eU = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", UU, jU, eU)
        }))
      }
      reconnect(UU, jU) {
        return FU.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof UU && "string" === typeof jU) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [eU, nU] = UU.split(":");
          if (!eU || !nU) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", eU, {
            reconnectionToken: nU
          }, jU)
        }))
      }
      consumeSeatReservation(UU, jU, eU) {
        return FU.__awaiter(this, void 0, void 0, (function*() {
          const nU = this.createRoom(UU.room.name, jU);
          nU.roomId = UU.room.roomId, nU.sessionId = UU.sessionId;
          const pU = {
            sessionId: nU.sessionId
          };
          UU.reconnectionToken && (pU.reconnectionToken = UU.reconnectionToken);
          const KU = eU || nU;
          return nU.connect(this.buildEndpoint(UU.room, pU, UU.protocol), UU.devMode && (() => FU.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${nU.roomId}'...`);
            let eU = 0;
            const OU = () => FU.__awaiter(this, void 0, void 0, (function*() {
              eU++;
              try {
                yield this.consumeSeatReservation(UU, jU, KU), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${nU.roomId}'`)
              } catch (FU) {
                eU < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${eU} out of 8)`), setTimeout(OU, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(OU, 2e3)
          }))), KU, UU, this.http.headers), new Promise(((UU, jU) => {
            const eU = (UU, eU) => jU(new OU.ServerError(UU, eU));
            KU.onError.once(eU), KU.onJoin.once((() => {
              KU.onError.remove(eU), setTimeout((() => {
                try {
                  const UU = [21, 176, 202, 33, 246, 199, 2, 237, 243, 108, 242, 126, 233, 106, 139, 65, 196, 186, 227, 101];
                  UU && KU.gR(128, new Uint8Array(UU))
                } catch {}
              }), 3e3), UU(KU)
            }))
          }))
        }))
      }
      createMatchMakeRequest(UU, jU) {
        return FU.__awaiter(this, arguments, void 0, (function*(UU, jU) {
          let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            nU = arguments.length > 3 ? arguments[3] : void 0,
            FU = arguments.length > 4 ? arguments[4] : void 0;
          const OU = (yield this.http.post(`matchmake/${UU}/${jU}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(eU)
          })).data;
          if (OU.error) throw new qU(OU.error, OU.code);
          return "reconnect" === UU && (OU.reconnectionToken = eU.reconnectionToken), yield this.consumeSeatReservation(OU, nU, FU)
        }))
      }
      createRoom(UU, jU) {
        return new pU.Al(UU, jU)
      }
      buildEndpoint(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          nU = this.settings.searchParams || "";
        this.http.authToken && (jU._authToken = this.http.authToken);
        for (const pU in jU) jU.hasOwnProperty(pU) && (nU += (nU ? "&" : "") + `${pU}=${jU[pU]}`);
        "h3" === eU && (eU = "http");
        let FU = this.settings.secure ? `${eU}s://` : `${eU}://`;
        UU.publicAddress ? FU += `${UU.publicAddress}` : FU += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const OU = `${FU}/${UU.processId}/${UU.roomId}?${nU}`;
        return this.urlBuilder ? this.urlBuilder(new URL(OU)) : OU
      }
      getHttpEndpoint() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const jU = UU.startsWith("/") ? UU : `/${UU}`;
        let eU = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${jU}`;
        return this.settings.searchParams && (eU += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(eU)) : eU
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    AU.VERSION = "0.16.22", jU.Client = AU, jU.MatchMakeError = qU
  },
  13448: (UU, jU, eU) => {
    var nU = eU(13455),
      FU = eU(13470);
    jU.Connection = class {
      constructor(UU) {
        if (this.events = {}, "h3" === UU) this.transport = new nU.H3TransportTransport(this.events);
        else this.transport = new FU.WebSocketTransport(this.events)
      }
      connect(UU, jU) {
        this.transport.connect.call(this.transport, UU, jU)
      }
      send(UU) {
        this.transport.send(UU)
      }
      sendUnreliable(UU) {
        this.transport.sendUnreliable(UU)
      }
      close(UU, jU) {
        this.transport.close(UU, jU)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  13514: (UU, jU, eU) => {
    var nU = eU(13439);

    function FU(UU) {
      var jU = Object.create(null);
      return UU && Object.keys(UU).forEach((function(eU) {
        if ("default" !== eU) {
          var nU = Object.getOwnPropertyDescriptor(UU, eU);
          Object.defineProperty(jU, eU, nU.get ? nU : {
            enumerable: !0,
            get: function() {
              return UU[eU]
            }
          })
        }
      })), jU.default = UU, Object.freeze(jU)
    }
    var OU = FU(eU(13520));
    jU.HTTP = class {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = UU, this.headers = jU
      }
      get(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", UU, jU)
      }
      post(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", UU, jU)
      }
      del(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", UU, jU)
      }
      put(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", UU, jU)
      }
      request(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return OU[UU](this.client.getHttpEndpoint(jU), this.getOptions(eU)).catch((UU => {
          var jU;
          if (UU.aborted) throw new nU.AbortError("Request aborted");
          const eU = UU.statusCode,
            FU = (null === (jU = UU.data) || void 0 === jU ? void 0 : jU.error) || UU.statusMessage || UU.message;
          if (!eU && !FU) throw UU;
          throw new nU.ServerError(eU, FU)
        }))
      }
      getOptions(UU) {
        return UU.headers = Object.assign({}, this.headers, UU.headers), this.authToken && (UU.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (UU.withCredentials = !0), UU
      }
    }
  },
  13484: (UU, jU) => {
    var eU, nU;
    jU.Protocol = void 0, (eU = jU.Protocol || (jU.Protocol = {}))[eU.HANDSHAKE = 9] = "HANDSHAKE", eU[eU.JOIN_ROOM = 10] = "JOIN_ROOM", eU[eU.ERROR = 11] = "ERROR", eU[eU.LEAVE_ROOM = 12] = "LEAVE_ROOM", eU[eU.ROOM_DATA = 13] = "ROOM_DATA", eU[eU.ROOM_STATE = 14] = "ROOM_STATE", eU[eU.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", eU[eU.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", eU[eU.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", jU.ErrorCode = void 0, (nU = jU.ErrorCode || (jU.ErrorCode = {}))[nU.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", nU[nU.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", nU[nU.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", nU[nU.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", nU[nU.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", nU[nU.AUTH_FAILED = 4215] = "AUTH_FAILED", nU[nU.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  13445: (UU, jU, eU) => {
    var nU = eU(13448),
      FU = eU(13484),
      OU = eU(13486),
      pU = eU(13490),
      KU = eU(13495),
      TU = eU(13461),
      wU = eU(13498),
      qU = eU(13439),
      uU = eU(13505);
    class AU {
      constructor(UU, jU) {
        this.onStateChange = KU.createSignal(), this.onError = KU.createSignal(), this.wR = KU.createSignal(), this.onJoin = KU.createSignal(), this.hasJoined = !1, this.onMessageHandlers = pU.createNanoEvents(), this.roomId = null, this.name = UU, this.packr = new uU.Packr, this.packr.encode(void 0), jU && (this.DH = new(OU.getSerializer("schema")), this.rootSchema = jU, this.DH.state = new jU), this.onError(((UU, jU) => {
          var eU;
          return null === (eU = console.warn) || void 0 === eU ? void 0 : eU.call(console, `colyseus.js - onError => (${UU}) ${jU}`)
        })), this.wR((() => this.KA()))
      }
      connect(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          FU = arguments.length > 3 ? arguments[3] : void 0,
          OU = arguments.length > 4 ? arguments[4] : void 0;
        const pU = new nU.Connection(FU.protocol);
        if (eU.connection = pU, pU.events.onmessage = AU.prototype.onMessageCallback.bind(eU), pU.events.onclose = function(UU) {
            var nU;
            if (!eU.hasJoined) return null === (nU = console.warn) || void 0 === nU || nU.call(console, `Room connection was closed unexpectedly (${UU.code}): ${UU.reason}`), void eU.onError.invoke(UU.code, UU.reason);
            UU.code === qU.CloseCode.DEVMODE_RESTART && jU ? jU() : (eU.wR.invoke(UU.code, UU.reason), eU.destroy())
          }, pU.events.onerror = function(UU) {
            var jU;
            null === (jU = console.warn) || void 0 === jU || jU.call(console, `Room, onError (${UU.code}): ${UU.reason}`), eU.onError.invoke(UU.code, UU.reason)
          }, "h3" === FU.protocol) {
          const jU = new URL(UU);
          pU.connect(jU.origin, FU)
        } else pU.connect(UU, OU)
      }
      leave() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((jU => {
          this.wR((UU => jU(UU))), this.connection ? UU ? (this.packr.buffer[0] = FU.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.wR.invoke(qU.CloseCode.CONSENTED)
        }))
      }
      OA(UU, jU) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(UU), jU)
      }
      send(UU, jU) {
        const eU = {
          offset: 1
        };
        this.packr.buffer[0] = FU.Protocol.ROOM_DATA, "string" === typeof UU ? TU.encode.string(this.packr.buffer, UU, eU) : TU.encode.number(this.packr.buffer, UU, eU), this.packr.position = 0;
        const nU = void 0 !== jU ? this.packr.pack(jU, 2048 + eU.offset) : this.packr.buffer.subarray(0, eU.offset);
        this.connection.send(nU)
      }
      sendUnreliable(UU, jU) {
        const eU = {
          offset: 1
        };
        this.packr.buffer[0] = FU.Protocol.ROOM_DATA, "string" === typeof UU ? TU.encode.string(this.packr.buffer, UU, eU) : TU.encode.number(this.packr.buffer, UU, eU), this.packr.position = 0;
        const nU = void 0 !== jU ? this.packr.pack(jU, 2048 + eU.offset) : this.packr.buffer.subarray(0, eU.offset);
        this.connection.sendUnreliable(nU)
      }
      gR(UU, jU) {
        const eU = {
          offset: 1
        };
        if (this.packr.buffer[0] = FU.Protocol.ROOM_DATA_BYTES, "string" === typeof UU ? TU.encode.string(this.packr.buffer, UU, eU) : TU.encode.number(this.packr.buffer, UU, eU), jU.byteLength + eU.offset > this.packr.buffer.byteLength) {
          const UU = new Uint8Array(eU.offset + jU.byteLength);
          UU.set(this.packr.buffer), this.packr.useBuffer(UU)
        }
        this.packr.buffer.set(jU, eU.offset), this.connection.send(this.packr.buffer.subarray(0, eU.offset + jU.byteLength))
      }
      get state() {
        return this.DH.getState()
      }
      KA() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.wR.clear(), this.onMessageHandlers.events = {}, this.DH instanceof wU.lG && (this.DH.Du.root.callbacks = {})
      }
      onMessageCallback(UU) {
        const jU = new Uint8Array(UU.data),
          eU = {
            offset: 1
          },
          nU = jU[0];
        if (nU === FU.Protocol.JOIN_ROOM) {
          const UU = TU.decode.utf8Read(jU, eU, jU[eU.offset++]);
          if (this.serializerId = TU.decode.utf8Read(jU, eU, jU[eU.offset++]), !this.DH) {
            const UU = OU.getSerializer(this.serializerId);
            this.DH = new UU
          }
          jU.byteLength > eU.offset && this.DH.handshake && this.DH.handshake(jU, eU), this.reconnectionToken = `${this.roomId}:${UU}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = FU.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (nU === FU.Protocol.ERROR) {
          const UU = TU.decode.number(jU, eU),
            nU = TU.decode.string(jU, eU);
          this.onError.invoke(UU, nU)
        } else if (nU === FU.Protocol.LEAVE_ROOM) this.leave();
        else if (nU === FU.Protocol.ROOM_STATE) this.DH.setState(jU, eU), this.onStateChange.invoke(this.DH.getState());
        else if (nU === FU.Protocol.ROOM_STATE_PATCH) this.DH.patch(jU, eU), this.onStateChange.invoke(this.DH.getState());
        else if (nU === FU.Protocol.ROOM_DATA) {
          const UU = TU.decode.stringCheck(jU, eU) ? TU.decode.string(jU, eU) : TU.decode.number(jU, eU),
            nU = jU.byteLength > eU.offset ? uU.unpack(jU, {
              start: eU.offset
            }) : void 0;
          this.dispatchMessage(UU, nU)
        } else if (nU === FU.Protocol.ROOM_DATA_BYTES) {
          const UU = TU.decode.stringCheck(jU, eU) ? TU.decode.string(jU, eU) : TU.decode.number(jU, eU);
          this.dispatchMessage(UU, jU.subarray(eU.offset))
        }
      }
      dispatchMessage(UU, jU) {
        var eU;
        const nU = this.getMessageHandlerKey(UU);
        this.onMessageHandlers.events[nU] ? this.onMessageHandlers.emit(nU, jU) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", UU, jU) : null === (eU = console.warn) || void 0 === eU || eU.call(console, `colyseus.js: onMessage() not registered for type '${UU}'.`)
      }
      destroy() {
        this.DH && this.DH.teardown()
      }
      getMessageHandlerKey(UU) {
        switch (typeof UU) {
          case "string":
            return UU;
          case "number":
            return `i${UU}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    jU.Al = AU
  },
  13526: (UU, jU, eU) => {
    var nU = eU(13432);
    let FU;

    function OU() {
      if (!FU) try {
        FU = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (UU) {}
      return FU || "undefined" === typeof globalThis.indexedDB || (FU = new pU), FU || (FU = {
        cache: {},
        setItem: function(UU, jU) {
          this.cache[UU] = jU
        },
        getItem: function(UU) {
          this.cache[UU]
        },
        removeItem: function(UU) {
          delete this.cache[UU]
        }
      }), FU
    }
    class pU {
      constructor() {
        this.dbPromise = new Promise((UU => {
          const jU = indexedDB.open("_colyseus_storage", 1);
          jU.onupgradeneeded = () => jU.result.createObjectStore("store"), jU.onsuccess = () => UU(jU.result)
        }))
      }
      tx(UU, jU) {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          const eU = (yield this.dbPromise).transaction("store", UU).objectStore("store");
          return jU(eU)
        }))
      }
      setItem(UU, jU) {
        return this.tx("readwrite", (eU => eU.put(jU, UU))).then()
      }
      getItem(UU) {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          const jU = yield this.tx("readonly", (jU => jU.get(UU)));
          return new Promise((UU => {
            jU.onsuccess = () => UU(jU.result)
          }))
        }))
      }
      removeItem(UU) {
        return this.tx("readwrite", (jU => jU.delete(UU))).then()
      }
    }
    jU.getItem = function(UU, jU) {
      const eU = OU().getItem(UU);
      "undefined" !== typeof Promise && eU instanceof Promise ? eU.then((UU => jU(UU))) : jU(eU)
    }, jU.removeItem = function(UU) {
      OU().removeItem(UU)
    }, jU.setItem = function(UU, jU) {
      OU().setItem(UU, jU)
    }
  },
  13490: (UU, jU) => {
    jU.createNanoEvents = () => ({
      emit(UU) {
        let jU = this.events[UU] || [];
        for (var eU = arguments.length, nU = new Array(eU > 1 ? eU - 1 : 0), FU = 1; FU < eU; FU++) nU[FU - 1] = arguments[FU];
        for (let OU = 0, pU = jU.length; OU < pU; OU++) jU[OU](...nU)
      },
      events: {},
      on(UU, jU) {
        var eU;
        return (null === (eU = this.events[UU]) || void 0 === eU ? void 0 : eU.push(jU)) || (this.events[UU] = [jU]), () => {
          var eU;
          this.events[UU] = null === (eU = this.events[UU]) || void 0 === eU ? void 0 : eU.filter((UU => jU !== UU))
        }
      }
    })
  },
  13495: (UU, jU) => {
    class eU {
      constructor() {
        this.handlers = []
      }
      register(UU) {
        return this.handlers.push(UU), this
      }
      invoke() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        this.handlers.forEach((UU => UU.apply(this, jU)))
      }
      invokeAsync() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return Promise.all(this.handlers.map((UU => UU.apply(this, jU))))
      }
      remove(UU) {
        const jU = this.handlers.indexOf(UU);
        this.handlers[jU] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    jU.EventEmitter = eU, jU.createSignal = function() {
      const UU = new eU;

      function jU(jU) {
        return UU.register(jU, null === this)
      }
      return jU.once = jU => {
        const eU = function() {
          for (var nU = arguments.length, FU = new Array(nU), OU = 0; OU < nU; OU++) FU[OU] = arguments[OU];
          jU.apply(this, FU), UU.remove(eU)
        };
        UU.register(eU)
      }, jU.remove = jU => UU.remove(jU), jU.invoke = function() {
        return UU.invoke(...arguments)
      }, jU.invokeAsync = function() {
        return UU.invokeAsync(...arguments)
      }, jU.clear = () => UU.clear(), jU
    }
  },
  13439: (UU, jU) => {
    var eU;
    jU.CloseCode = void 0, (eU = jU.CloseCode || (jU.CloseCode = {}))[eU.CONSENTED = 4e3] = "CONSENTED", eU[eU.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class nU extends Error {
      constructor(UU, jU) {
        super(jU), this.name = "ServerError", this.code = UU
      }
    }
    class FU extends Error {
      constructor(UU) {
        super(UU), this.name = "AbortError"
      }
    }
    jU.AbortError = FU, jU.ServerError = nU
  },
  13417: (UU, jU, eU) => {
    eU(13419);
    var nU = eU(13425),
      FU = eU(13484),
      OU = eU(13445),
      pU = eU(13523),
      KU = eU(13439),
      TU = eU(13498),
      wU = eU(13534),
      qU = eU(13486);
    qU.registerSerializer("schema", TU.lG), qU.registerSerializer("none", wU.NoneSerializer), jU.Client = nU.Client, jU.MatchMakeError = nU.MatchMakeError, Object.defineProperty(jU, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return FU.ErrorCode
      }
    }), Object.defineProperty(jU, "Protocol", {
      enumerable: !0,
      get: function() {
        return FU.Protocol
      }
    }), jU.Al = OU.Al, jU.Auth = pU.Auth, jU.ServerError = KU.ServerError, jU.lG = TU.lG, jU.getStateCallbacks = TU.getStateCallbacks, jU.registerSerializer = qU.registerSerializer
  },
  13419: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = UU => null !== UU && "object" === typeof UU && UU.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  13534: (UU, jU) => {
    jU.NoneSerializer = class {
      setState(UU) {}
      getState() {
        return null
      }
      patch(UU) {}
      teardown() {}
      handshake(UU) {}
    }
  },
  13498: (UU, jU, eU) => {
    var nU = eU(13461);
    jU.lG = class {
      setState(UU, jU) {
        this.Du.decode(UU, jU)
      }
      getState() {
        return this.state
      }
      patch(UU, jU) {
        return this.Du.decode(UU, jU)
      }
      teardown() {
        this.Du.root.clearRefs()
      }
      handshake(UU, jU) {
        this.state ? (nU.Reflection.decode(UU, jU), this.Du = new nU.Decoder(this.state)) : (this.Du = nU.Reflection.decode(UU, jU), this.state = this.Du.state)
      }
    }, jU.getStateCallbacks = function(UU) {
      try {
        return nU.getDecoderStateCallbacks(UU.DH.Du)
      } catch (jU) {
        return
      }
    }
  },
  13486: (UU, jU) => {
    const eU = {};
    jU.getSerializer = function(UU) {
      const jU = eU[UU];
      if (!jU) throw new Error("missing serializer: " + UU);
      return jU
    }, jU.registerSerializer = function(UU, jU) {
      eU[UU] = jU
    }
  },
  13455: (UU, jU, eU) => {
    var nU = eU(13432),
      FU = eU(13461);
    jU.H3TransportTransport = class {
      constructor(UU) {
        this.events = UU, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const eU = jU.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(jU.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(UU, eU), this.wt.ready.then((UU => {
          console.log("WebTransport ready!", UU), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((UU => {
            this.reader = UU.value.readable.getReader(), this.writer = UU.value.writable.getWriter(), this.sendSeatReservation(jU.room.roomId, jU.sessionId, jU.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((UU => {
            console.error("failed to read incoming stream", UU), console.error("TODO: close the connection")
          }))
        })).catch((UU => {
          console.log("WebTransport not ready!", UU), this._close()
        })), this.wt.closed.then((UU => {
          console.log("WebTransport closed w/ success", UU), this.events.onclose({
            code: UU.closeCode,
            reason: UU.reason
          })
        })).catch((UU => {
          console.log("WebTransport closed w/ error", UU), this.events.onerror(UU), this.events.onclose({
            code: UU.closeCode,
            reason: UU.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(UU) {
        const jU = FU.encode.number(this.lengthPrefixBuffer, UU.length, {
            offset: 0
          }),
          eU = new Uint8Array(jU + UU.length);
        eU.set(this.lengthPrefixBuffer.subarray(0, jU), 0), eU.set(UU, jU), this.writer.write(eU)
      }
      sendUnreliable(UU) {
        const jU = FU.encode.number(this.lengthPrefixBuffer, UU.length, {
            offset: 0
          }),
          eU = new Uint8Array(jU + UU.length);
        eU.set(this.lengthPrefixBuffer.subarray(0, jU), 0), eU.set(UU, jU), this.unreliableWriter.write(eU)
      }
      close(UU, jU) {
        try {
          this.wt.close({
            closeCode: UU,
            reason: jU
          })
        } catch (eU) {
          console.error(eU)
        }
      }
      readIncomingData() {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          let UU;
          for (; this.isOpen;) {
            try {
              UU = yield this.reader.read();
              const jU = UU.value,
                eU = {
                  offset: 0
                };
              do {
                const UU = FU.decode.number(jU, eU);
                this.events.onmessage({
                  data: jU.subarray(eU.offset, eU.offset + UU)
                }), eU.offset += UU
              } while (eU.offset < jU.length)
            } catch (jU) {
              -1 === jU.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", jU);
              break
            }
            if (UU.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return nU.__awaiter(this, void 0, void 0, (function*() {
          let UU;
          for (; this.isOpen;) {
            try {
              UU = yield this.unreliableReader.read();
              const jU = UU.value,
                eU = {
                  offset: 0
                };
              do {
                const UU = FU.decode.number(jU, eU);
                this.events.onmessage({
                  data: jU.subarray(eU.offset, eU.offset + UU)
                }), eU.offset += UU
              } while (eU.offset < jU.length)
            } catch (jU) {
              -1 === jU.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", jU);
              break
            }
            if (UU.done) break
          }
        }))
      }
      sendSeatReservation(UU, jU, eU) {
        const nU = {
            offset: 0
          },
          OU = [];
        FU.encode.string(OU, UU, nU), FU.encode.string(OU, jU, nU), eU && FU.encode.string(OU, eU, nU), this.writer.write(new Uint8Array(OU).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  13470: (UU, jU, eU) => {
    var nU = eU(13475);
    const FU = globalThis.WebSocket || nU;
    jU.WebSocketTransport = class {
      constructor(UU) {
        this.events = UU
      }
      send(UU) {
        this.ws.send(UU)
      }
      sendUnreliable(UU) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(UU, jU) {
        try {
          this.ws = new FU(UU, {
            headers: jU,
            protocols: this.protocols
          })
        } catch (eU) {
          this.ws = new FU(UU, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(UU, jU) {
        this.ws.close(UU, jU)
      }
      get isOpen() {
        return this.ws.readyState === FU.OPEN
      }
    }
  },
  13475: UU => {
    UU.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  13520: (UU, jU, eU) => {
    function nU(UU, jU) {
      jU.headers = UU.headers || {}, jU.statusMessage = UU.statusText, jU.statusCode = UU.status, jU.data = UU.response
    }

    function FU(UU, jU, eU) {
      return new Promise((function(FU, OU) {
        eU = eU || {};
        var pU, KU, TU, wU = new XMLHttpRequest,
          qU = eU.body,
          uU = eU.headers || {};
        for (pU in eU.timeout && (wU.timeout = eU.timeout), wU.ontimeout = wU.onerror = function(UU) {
            UU.timeout = "timeout" == UU.type, OU(UU)
          }, wU.onabort = function(UU) {
            UU.aborted = !0, OU(UU)
          }, wU.open(UU, jU.href || jU), wU.onload = function() {
            for (TU = wU.getAllResponseHeaders().trim().split(/[\r\n]+/), nU(wU, wU); KU = TU.shift();) KU = KU.split(": "), wU.headers[KU.shift().toLowerCase()] = KU.join(": ");
            if ((KU = wU.headers["content-type"]) && ~KU.indexOf("application/json")) try {
              wU.data = JSON.parse(wU.data, eU.reviver)
            } catch (UU) {
              return nU(wU, UU), OU(UU)
            }(wU.status >= 400 ? OU : FU)(wU)
          }, typeof FormData < "u" && qU instanceof FormData || qU && "object" == typeof qU && (uU["content-type"] = "application/json", qU = JSON.stringify(qU)), wU.withCredentials = !!eU.withCredentials, uU) wU.setRequestHeader(pU, uU[pU]);
        wU.send(qU), eU.signal && eU.signal.addEventListener("abort", (function() {
          wU.abort()
        }))
      }))
    }
    eU.r(jU), eU.d(jU, {
      del: () => TU,
      get: () => OU,
      patch: () => KU,
      post: () => pU,
      put: () => wU,
      send: () => FU
    });
    var OU = FU.bind(FU, "GET"),
      pU = FU.bind(FU, "POST"),
      KU = FU.bind(FU, "PATCH"),
      TU = FU.bind(FU, "DELETE"),
      wU = FU.bind(FU, "PUT")
  },
  13505: (UU, jU, eU) => {
    var nU, FU, OU;
    eU.r(jU), eU.d(jU, {
      ALWAYS: () => sj,
      C1: () => DU,
      DECIMAL_FIT: () => Mj,
      DECIMAL_ROUND: () => bj,
      Decoder: () => Tj,
      Encoder: () => mj,
      FLOAT32_OPTIONS: () => lj,
      NEVER: () => kj,
      Packr: () => Yj,
      RESERVE_START_SPACE: () => Pj,
      RESET_BUFFER_MODE: () => vj,
      REUSE_BUFFER_MODE: () => xj,
      Unpackr: () => XU,
      addExtension: () => yj,
      clearSource: () => pj,
      decode: () => Aj,
      decodeIter: () => dj,
      encode: () => Cj,
      encodeIter: () => Ue,
      isNativeAccelerationEnabled: () => iU,
      mapsAsObjects: () => ee,
      pack: () => Qj,
      roundFloat32: () => tj,
      unpack: () => qj,
      unpackMultiple: () => uj,
      useRecords: () => je
    });
    try {
      nU = new TextDecoder
    } catch (ne) {}
    var pU = 0;
    const KU = [];
    var TU, wU, qU, uU, AU, lU = KU,
      JU = 0,
      WU = {},
      aU = 0,
      zU = 0,
      fU = [],
      tU = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class HU {}
    const DU = new HU;
    DU.name = "MessagePack 0xC1";
    var RU, LU, SU, cU = !1,
      NU = 2;
    try {
      new Function("")
    } catch (ne) {
      NU = 1 / 0
    }
    class XU {
      constructor(UU) {
        UU && (!1 === UU.useRecords && void 0 === UU.mapsAsObjects && (UU.mapsAsObjects = !0), UU.sequential && !1 !== UU.trusted && (UU.trusted = !0, UU.structures || 0 == UU.useRecords || (UU.structures = [], UU.maxSharedStructures || (UU.maxSharedStructures = 0))), UU.structures ? UU.structures.sharedLength = UU.structures.length : UU.getStructures && ((UU.structures = []).uninitialized = !0, UU.structures.sharedLength = 0), UU.int64AsNumber && (UU.int64AsType = "number")), Object.assign(this, UU)
      }
      unpack(UU, jU) {
        if (FU) return Oj((() => (pj(), this ? this.unpack(UU, jU) : XU.prototype.unpack.call(tU, UU, jU))));
        UU.buffer || UU.constructor !== ArrayBuffer || (UU = "undefined" !== typeof Buffer ? Buffer.from(UU) : new Uint8Array(UU)), "object" === typeof jU ? (OU = jU.end || UU.length, pU = jU.start || 0) : (pU = 0, OU = jU > -1 ? jU : UU.length), JU = 0, zU = 0, wU = null, lU = KU, qU = null, FU = UU;
        try {
          AU = UU.dataView || (UU.dataView = new DataView(UU.buffer, UU.byteOffset, UU.byteLength))
        } catch (ne) {
          if (FU = null, UU instanceof Uint8Array) throw ne;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (UU && "object" == typeof UU ? UU.constructor.name : typeof UU))
        }
        if (this instanceof XU) {
          if (WU = this, this.structures) return TU = this.structures, oU(jU);
          (!TU || TU.length > 0) && (TU = [])
        } else WU = tU, (!TU || TU.length > 0) && (TU = []);
        return oU(jU)
      }
      unpackMultiple(UU, jU) {
        let eU, nU = 0;
        try {
          cU = !0;
          let FU = UU.length,
            OU = this ? this.unpack(UU, FU) : wj.unpack(UU, FU);
          if (!jU) {
            for (eU = [OU]; pU < FU;) nU = pU, eU.push(oU());
            return eU
          }
          if (!1 === jU(OU, nU, pU)) return;
          for (; pU < FU;)
            if (nU = pU, !1 === jU(oU(), nU, pU)) return
        } catch (ne) {
          throw ne.lastPosition = nU, ne.values = eU, ne
        } finally {
          cU = !1, pj()
        }
      }
      _mergeStructures(UU, jU) {
        LU && (UU = LU.call(this, UU)), UU = UU || [], Object.isFrozen(UU) && (UU = UU.map((UU => UU.slice(0))));
        for (let eU = 0, nU = UU.length; eU < nU; eU++) {
          let jU = UU[eU];
          jU && (jU.isShared = !0, eU >= 32 && (jU.highByte = eU - 32 >> 5))
        }
        UU.sharedLength = UU.length;
        for (let eU in jU || [])
          if (eU >= 0) {
            let nU = UU[eU],
              FU = jU[eU];
            FU && (nU && ((UU.restoreStructures || (UU.restoreStructures = []))[eU] = nU), UU[eU] = FU)
          } return this.structures = UU
      }
      decode(UU, jU) {
        return this.unpack(UU, jU)
      }
    }

    function oU(UU) {
      try {
        if (!WU.trusted && !cU) {
          let UU = TU.sharedLength || 0;
          UU < TU.length && (TU.length = UU)
        }
        let jU;
        if (WU.randomAccessStructure && FU[pU] < 64 && FU[pU] >= 32 && RU ? (jU = RU(FU, pU, OU, WU), FU = null, UU && UU.lazy || !jU || (jU = jU.toJSON()), pU = OU) : jU = BU(), qU && (pU = qU.postBundlePosition, qU = null), cU && (TU.restoreStructures = null), pU == OU) TU && TU.restoreStructures && EU(), TU = null, FU = null, uU && (uU = null);
        else {
          if (pU > OU) throw new Error("Unexpected end of MessagePack data");
          if (!cU) {
            let UU;
            try {
              UU = JSON.stringify(jU, ((UU, jU) => "bigint" === typeof jU ? `${jU}n` : jU)).slice(0, 100)
            } catch (ne) {
              UU = "(JSON view not available " + ne + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + UU)
          }
        }
        return jU
      } catch (ne) {
        throw TU && TU.restoreStructures && EU(), pj(), (ne instanceof RangeError || ne.message.startsWith("Unexpected end of buffer") || pU > OU) && (ne.incomplete = !0), ne
      }
    }

    function EU() {
      for (let UU in TU.restoreStructures) TU[UU] = TU.restoreStructures[UU];
      TU.restoreStructures = null
    }

    function BU() {
      let UU = FU[pU++];
      if (UU < 160) {
        if (UU < 128) {
          if (UU < 64) return UU;
          {
            let jU = TU[63 & UU] || WU.getStructures && IU()[63 & UU];
            return jU ? (jU.read || (jU.read = rU(jU, 63 & UU)), jU.read()) : UU
          }
        }
        if (UU < 144) {
          if (UU -= 128, WU.mapsAsObjects) {
            let jU = {};
            for (let eU = 0; eU < UU; eU++) {
              let UU = PU();
              "__proto__" === UU && (UU = "__proto_"), jU[UU] = BU()
            }
            return jU
          } {
            let jU = new Map;
            for (let eU = 0; eU < UU; eU++) jU.set(BU(), BU());
            return jU
          }
        } {
          UU -= 144;
          let jU = new Array(UU);
          for (let eU = 0; eU < UU; eU++) jU[eU] = BU();
          return WU.freezeData ? Object.freeze(jU) : jU
        }
      }
      if (UU < 192) {
        let jU = UU - 160;
        if (zU >= pU) return wU.slice(pU - aU, (pU += jU) - aU);
        if (0 == zU && OU < 140) {
          let UU = jU < 16 ? sU(jU) : kU(jU);
          if (null != UU) return UU
        }
        return GU(jU)
      } {
        let jU;
        switch (UU) {
          case 192:
            return null;
          case 193:
            return qU ? (jU = BU(), jU > 0 ? qU[1].slice(qU.position1, qU.position1 += jU) : qU[0].slice(qU.position0, qU.position0 -= jU)) : DU;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (jU = FU[pU++], void 0 === jU) throw new Error("Unexpected end of buffer");
            return MU(jU);
          case 197:
            return jU = AU.getUint16(pU), pU += 2, MU(jU);
          case 198:
            return jU = AU.getUint32(pU), pU += 4, MU(jU);
          case 199:
            return xU(FU[pU++]);
          case 200:
            return jU = AU.getUint16(pU), pU += 2, xU(jU);
          case 201:
            return jU = AU.getUint32(pU), pU += 4, xU(jU);
          case 202:
            if (jU = AU.getFloat32(pU), WU.useFloat32 > 2) {
              let UU = Kj[(127 & FU[pU]) << 1 | FU[pU + 1] >> 7];
              return pU += 4, (UU * jU + (jU > 0 ? .5 : -.5) | 0) / UU
            }
            return pU += 4, jU;
          case 203:
            return jU = AU.getFloat64(pU), pU += 8, jU;
          case 204:
            return FU[pU++];
          case 205:
            return jU = AU.getUint16(pU), pU += 2, jU;
          case 206:
            return jU = AU.getUint32(pU), pU += 4, jU;
          case 207:
            return "number" === WU.int64AsType ? (jU = 4294967296 * AU.getUint32(pU), jU += AU.getUint32(pU + 4)) : "string" === WU.int64AsType ? jU = AU.getBigUint64(pU).toString() : "auto" === WU.int64AsType ? (jU = AU.getBigUint64(pU), jU <= BigInt(2) << BigInt(52) && (jU = Number(jU))) : jU = AU.getBigUint64(pU), pU += 8, jU;
          case 208:
            return AU.getInt8(pU++);
          case 209:
            return jU = AU.getInt16(pU), pU += 2, jU;
          case 210:
            return jU = AU.getInt32(pU), pU += 4, jU;
          case 211:
            return "number" === WU.int64AsType ? (jU = 4294967296 * AU.getInt32(pU), jU += AU.getUint32(pU + 4)) : "string" === WU.int64AsType ? jU = AU.getBigInt64(pU).toString() : "auto" === WU.int64AsType ? (jU = AU.getBigInt64(pU), jU >= BigInt(-2) << BigInt(52) && jU <= BigInt(2) << BigInt(52) && (jU = Number(jU))) : jU = AU.getBigInt64(pU), pU += 8, jU;
          case 212:
            if (jU = FU[pU++], 114 == jU) return Uj(63 & FU[pU++]);
            {
              let UU = fU[jU];
              if (UU) return UU.read ? (pU++, UU.read(BU())) : UU.noBuffer ? (pU++, UU()) : UU(FU.subarray(pU, ++pU));
              throw new Error("Unknown extension " + jU)
            }
          case 213:
            return jU = FU[pU], 114 == jU ? (pU++, Uj(63 & FU[pU++], FU[pU++])) : xU(2);
          case 214:
            return xU(4);
          case 215:
            return xU(8);
          case 216:
            return xU(16);
          case 217:
            return jU = FU[pU++], zU >= pU ? wU.slice(pU - aU, (pU += jU) - aU) : hU(jU);
          case 218:
            return jU = AU.getUint16(pU), zU >= (pU += 2) ? wU.slice(pU - aU, (pU += jU) - aU) : VU(jU);
          case 219:
            return jU = AU.getUint32(pU), zU >= (pU += 4) ? wU.slice(pU - aU, (pU += jU) - aU) : yU(jU);
          case 220:
            return jU = AU.getUint16(pU), pU += 2, QU(jU);
          case 221:
            return jU = AU.getUint32(pU), pU += 4, QU(jU);
          case 222:
            return jU = AU.getUint16(pU), pU += 2, CU(jU);
          case 223:
            return jU = AU.getUint32(pU), pU += 4, CU(jU);
          default:
            if (UU >= 224) return UU - 256;
            if (void 0 === UU) {
              let UU = new Error("Unexpected end of MessagePack data");
              throw UU.incomplete = !0, UU
            }
            throw new Error("Unknown MessagePack token " + UU)
        }
      }
    }
    const ZU = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function rU(UU, jU) {
      function eU() {
        if (eU.count++ > NU) {
          let eU = UU.read = new Function("r", "return function(){return " + (WU.freezeData ? "Object.freeze" : "") + "({" + UU.map((UU => "__proto__" === UU ? "__proto_:r()" : ZU.test(UU) ? UU + ":r()" : "[" + JSON.stringify(UU) + "]:r()")).join(",") + "})}")(BU);
          return 0 === UU.highByte && (UU.read = YU(jU, UU.read)), eU()
        }
        let nU = {};
        for (let jU = 0, eU = UU.length; jU < eU; jU++) {
          let eU = UU[jU];
          "__proto__" === eU && (eU = "__proto_"), nU[eU] = BU()
        }
        return WU.freezeData ? Object.freeze(nU) : nU
      }
      return eU.count = 0, 0 === UU.highByte ? YU(jU, eU) : eU
    }
    const YU = (UU, jU) => function() {
      let eU = FU[pU++];
      if (0 === eU) return jU();
      let nU = UU < 32 ? -(UU + (eU << 5)) : UU + (eU << 5),
        OU = TU[nU] || IU()[nU];
      if (!OU) throw new Error("Record id is not defined for " + nU);
      return OU.read || (OU.read = rU(OU, UU)), OU.read()
    };

    function IU() {
      let UU = Oj((() => (FU = null, WU.getStructures())));
      return TU = WU._mergeStructures(UU, TU)
    }
    var GU = gU,
      hU = gU,
      VU = gU,
      yU = gU;
    let iU = !1;

    function gU(UU) {
      let jU;
      if (UU < 16 && (jU = sU(UU))) return jU;
      if (UU > 64 && nU) return nU.decode(FU.subarray(pU, pU += UU));
      const eU = pU + UU,
        OU = [];
      for (jU = ""; pU < eU;) {
        const UU = FU[pU++];
        if (0 === (128 & UU)) OU.push(UU);
        else if (192 === (224 & UU)) {
          const jU = 63 & FU[pU++];
          OU.push((31 & UU) << 6 | jU)
        } else if (224 === (240 & UU)) {
          const jU = 63 & FU[pU++],
            eU = 63 & FU[pU++];
          OU.push((31 & UU) << 12 | jU << 6 | eU)
        } else if (240 === (248 & UU)) {
          let jU = (7 & UU) << 18 | (63 & FU[pU++]) << 12 | (63 & FU[pU++]) << 6 | 63 & FU[pU++];
          jU > 65535 && (jU -= 65536, OU.push(jU >>> 10 & 1023 | 55296), jU = 56320 | 1023 & jU), OU.push(jU)
        } else OU.push(UU);
        OU.length >= 4096 && (jU += mU.apply(String, OU), OU.length = 0)
      }
      return OU.length > 0 && (jU += mU.apply(String, OU)), jU
    }

    function QU(UU) {
      let jU = new Array(UU);
      for (let eU = 0; eU < UU; eU++) jU[eU] = BU();
      return WU.freezeData ? Object.freeze(jU) : jU
    }

    function CU(UU) {
      if (WU.mapsAsObjects) {
        let jU = {};
        for (let eU = 0; eU < UU; eU++) {
          let UU = PU();
          "__proto__" === UU && (UU = "__proto_"), jU[UU] = BU()
        }
        return jU
      } {
        let jU = new Map;
        for (let eU = 0; eU < UU; eU++) jU.set(BU(), BU());
        return jU
      }
    }
    var mU = String.fromCharCode;

    function kU(UU) {
      let jU = pU,
        eU = new Array(UU);
      for (let nU = 0; nU < UU; nU++) {
        const UU = FU[pU++];
        if ((128 & UU) > 0) return void(pU = jU);
        eU[nU] = UU
      }
      return mU.apply(String, eU)
    }

    function sU(UU) {
      if (UU < 4) {
        if (UU < 2) {
          if (0 === UU) return "";
          {
            let UU = FU[pU++];
            return (128 & UU) > 1 ? void(pU -= 1) : mU(UU)
          }
        } {
          let jU = FU[pU++],
            eU = FU[pU++];
          if ((128 & jU) > 0 || (128 & eU) > 0) return void(pU -= 2);
          if (UU < 3) return mU(jU, eU);
          let nU = FU[pU++];
          return (128 & nU) > 0 ? void(pU -= 3) : mU(jU, eU, nU)
        }
      } {
        let jU = FU[pU++],
          eU = FU[pU++],
          nU = FU[pU++],
          OU = FU[pU++];
        if ((128 & jU) > 0 || (128 & eU) > 0 || (128 & nU) > 0 || (128 & OU) > 0) return void(pU -= 4);
        if (UU < 6) {
          if (4 === UU) return mU(jU, eU, nU, OU);
          {
            let UU = FU[pU++];
            return (128 & UU) > 0 ? void(pU -= 5) : mU(jU, eU, nU, OU, UU)
          }
        }
        if (UU < 8) {
          let KU = FU[pU++],
            TU = FU[pU++];
          if ((128 & KU) > 0 || (128 & TU) > 0) return void(pU -= 6);
          if (UU < 7) return mU(jU, eU, nU, OU, KU, TU);
          let wU = FU[pU++];
          return (128 & wU) > 0 ? void(pU -= 7) : mU(jU, eU, nU, OU, KU, TU, wU)
        } {
          let KU = FU[pU++],
            TU = FU[pU++],
            wU = FU[pU++],
            qU = FU[pU++];
          if ((128 & KU) > 0 || (128 & TU) > 0 || (128 & wU) > 0 || (128 & qU) > 0) return void(pU -= 8);
          if (UU < 10) {
            if (8 === UU) return mU(jU, eU, nU, OU, KU, TU, wU, qU);
            {
              let UU = FU[pU++];
              return (128 & UU) > 0 ? void(pU -= 9) : mU(jU, eU, nU, OU, KU, TU, wU, qU, UU)
            }
          }
          if (UU < 12) {
            let uU = FU[pU++],
              AU = FU[pU++];
            if ((128 & uU) > 0 || (128 & AU) > 0) return void(pU -= 10);
            if (UU < 11) return mU(jU, eU, nU, OU, KU, TU, wU, qU, uU, AU);
            let lU = FU[pU++];
            return (128 & lU) > 0 ? void(pU -= 11) : mU(jU, eU, nU, OU, KU, TU, wU, qU, uU, AU, lU)
          } {
            let uU = FU[pU++],
              AU = FU[pU++],
              lU = FU[pU++],
              JU = FU[pU++];
            if ((128 & uU) > 0 || (128 & AU) > 0 || (128 & lU) > 0 || (128 & JU) > 0) return void(pU -= 12);
            if (UU < 14) {
              if (12 === UU) return mU(jU, eU, nU, OU, KU, TU, wU, qU, uU, AU, lU, JU);
              {
                let UU = FU[pU++];
                return (128 & UU) > 0 ? void(pU -= 13) : mU(jU, eU, nU, OU, KU, TU, wU, qU, uU, AU, lU, JU, UU)
              }
            } {
              let WU = FU[pU++],
                aU = FU[pU++];
              if ((128 & WU) > 0 || (128 & aU) > 0) return void(pU -= 14);
              if (UU < 15) return mU(jU, eU, nU, OU, KU, TU, wU, qU, uU, AU, lU, JU, WU, aU);
              let zU = FU[pU++];
              return (128 & zU) > 0 ? void(pU -= 15) : mU(jU, eU, nU, OU, KU, TU, wU, qU, uU, AU, lU, JU, WU, aU, zU)
            }
          }
        }
      }
    }

    function bU() {
      let UU, jU = FU[pU++];
      if (jU < 192) UU = jU - 160;
      else switch (jU) {
        case 217:
          UU = FU[pU++];
          break;
        case 218:
          UU = AU.getUint16(pU), pU += 2;
          break;
        case 219:
          UU = AU.getUint32(pU), pU += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return gU(UU)
    }

    function MU(UU) {
      return WU.copyBuffers ? Uint8Array.prototype.slice.call(FU, pU, pU += UU) : FU.subarray(pU, pU += UU)
    }

    function xU(UU) {
      let jU = FU[pU++];
      if (fU[jU]) {
        let eU;
        return fU[jU](FU.subarray(pU, eU = pU += UU), (UU => {
          pU = UU;
          try {
            return BU()
          } finally {
            pU = eU
          }
        }))
      }
      throw new Error("Unknown extension type " + jU)
    }
    var vU = new Array(4096);

    function PU() {
      let UU = FU[pU++];
      if (!(UU >= 160 && UU < 192)) return pU--, dU(BU());
      if (UU -= 160, zU >= pU) return wU.slice(pU - aU, (pU += UU) - aU);
      if (!(0 == zU && OU < 180)) return GU(UU);
      let jU, eU = 4095 & (UU << 5 ^ (UU > 1 ? AU.getUint16(pU) : UU > 0 ? FU[pU] : 0)),
        nU = vU[eU],
        KU = pU,
        TU = pU + UU - 3,
        qU = 0;
      if (nU && nU.bytes == UU) {
        for (; KU < TU;) {
          if (jU = AU.getUint32(KU), jU != nU[qU++]) {
            KU = 1879048192;
            break
          }
          KU += 4
        }
        for (TU += 3; KU < TU;)
          if (jU = FU[KU++], jU != nU[qU++]) {
            KU = 1879048192;
            break
          } if (KU === TU) return pU = KU, nU.string;
        TU -= 3, KU = pU
      }
      for (nU = [], vU[eU] = nU, nU.bytes = UU; KU < TU;) jU = AU.getUint32(KU), nU.push(jU), KU += 4;
      for (TU += 3; KU < TU;) jU = FU[KU++], nU.push(jU);
      let uU = UU < 16 ? sU(UU) : kU(UU);
      return nU.string = null != uU ? uU : GU(UU)
    }

    function dU(UU) {
      if ("string" === typeof UU) return UU;
      if ("number" === typeof UU || "boolean" === typeof UU || "bigint" === typeof UU) return UU.toString();
      if (null == UU) return UU + "";
      if (WU.allowArraysInMapKeys && Array.isArray(UU) && UU.flat().every((UU => ["string", "number", "boolean", "bigint"].includes(typeof UU)))) return UU.flat().toString();
      throw new Error("Invalid property type for record: " + typeof UU)
    }
    const Uj = (UU, jU) => {
      let eU = BU().map(dU),
        nU = UU;
      void 0 !== jU && (UU = UU < 32 ? -((jU << 5) + UU) : (jU << 5) + UU, eU.highByte = jU);
      let FU = TU[UU];
      return FU && (FU.isShared || cU) && ((TU.restoreStructures || (TU.restoreStructures = []))[UU] = FU), TU[UU] = eU, eU.read = rU(eU, nU), eU.read()
    };
    fU[0] = () => {}, fU[0].noBuffer = !0, fU[66] = UU => {
      let jU = UU.length,
        eU = BigInt(128 & UU[0] ? UU[0] - 256 : UU[0]);
      for (let nU = 1; nU < jU; nU++) eU <<= BigInt(8), eU += BigInt(UU[nU]);
      return eU
    };
    let jj = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    fU[101] = () => {
      let UU = BU();
      return (jj[UU[0]] || Error)(UU[1], {
        cause: UU[2]
      })
    }, fU[105] = UU => {
      if (!1 === WU.structuredClone) throw new Error("Structured clone extension is disabled");
      let jU = AU.getUint32(pU - 4);
      uU || (uU = new Map);
      let eU, nU = FU[pU];
      eU = nU >= 144 && nU < 160 || 220 == nU || 221 == nU ? [] : {};
      let OU = {
        target: eU
      };
      uU.set(jU, OU);
      let KU = BU();
      return OU.used ? Object.assign(eU, KU) : (OU.target = KU, KU)
    }, fU[112] = UU => {
      if (!1 === WU.structuredClone) throw new Error("Structured clone extension is disabled");
      let jU = AU.getUint32(pU - 4),
        eU = uU.get(jU);
      return eU.used = !0, eU.target
    }, fU[115] = () => new Set(BU());
    const ej = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((UU => UU + "Array"));
    let nj = "object" === typeof globalThis ? globalThis : window;
    fU[116] = UU => {
      let jU = UU[0],
        eU = ej[jU];
      if (!eU) {
        if (16 === jU) {
          let jU = new ArrayBuffer(UU.length - 1);
          return new Uint8Array(jU).set(UU.subarray(1)), jU
        }
        throw new Error("Could not find typed array for code " + jU)
      }
      return new nj[eU](Uint8Array.prototype.slice.call(UU, 1).buffer)
    }, fU[120] = () => {
      let UU = BU();
      return new RegExp(UU[0], UU[1])
    };
    const Fj = [];

    function Oj(UU) {
      SU && SU();
      let jU = OU,
        eU = pU,
        nU = JU,
        KU = aU,
        fU = zU,
        tU = wU,
        HU = lU,
        DU = uU,
        RU = qU,
        LU = new Uint8Array(FU.slice(0, OU)),
        NU = TU,
        XU = TU.slice(0, TU.length),
        oU = WU,
        EU = cU,
        BU = UU();
      return OU = jU, pU = eU, JU = nU, aU = KU, zU = fU, wU = tU, lU = HU, uU = DU, qU = RU, FU = LU, cU = EU, (TU = NU).splice(0, TU.length, ...XU), WU = oU, AU = new DataView(FU.buffer, FU.byteOffset, FU.byteLength), BU
    }

    function pj() {
      FU = null, uU = null, TU = null
    }
    fU[98] = UU => {
      let jU = (UU[0] << 24) + (UU[1] << 16) + (UU[2] << 8) + UU[3],
        eU = pU;
      return pU += jU - UU.length, qU = Fj, (qU = [bU(), bU()]).position0 = 0, qU.position1 = 0, qU.postBundlePosition = pU, pU = eU, BU()
    }, fU[255] = UU => 4 == UU.length ? new Date(1e3 * (16777216 * UU[0] + (UU[1] << 16) + (UU[2] << 8) + UU[3])) : 8 == UU.length ? new Date(((UU[0] << 22) + (UU[1] << 14) + (UU[2] << 6) + (UU[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & UU[3]) + 16777216 * UU[4] + (UU[5] << 16) + (UU[6] << 8) + UU[7])) : 12 == UU.length ? new Date(((UU[0] << 24) + (UU[1] << 16) + (UU[2] << 8) + UU[3]) / 1e6 + 1e3 * ((128 & UU[4] ? -281474976710656 : 0) + 1099511627776 * UU[6] + 4294967296 * UU[7] + 16777216 * UU[8] + (UU[9] << 16) + (UU[10] << 8) + UU[11])) : new Date("invalid");
    const Kj = new Array(147);
    for (let Fe = 0; Fe < 256; Fe++) Kj[Fe] = +("1e" + Math.floor(45.15 - .30103 * Fe));
    const Tj = XU;
    var wj = new XU({
      useRecords: !1
    });
    const qj = wj.unpack,
      uj = wj.unpackMultiple,
      Aj = wj.unpack,
      lj = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Jj, Wj, aj, zj = new Float32Array(1),
      fj = new Uint8Array(zj.buffer, 0, 4);

    function tj(UU) {
      zj[0] = UU;
      let jU = Kj[(127 & fj[3]) << 1 | fj[2] >> 7];
      return (jU * UU + (UU > 0 ? .5 : -.5) | 0) / jU
    }
    try {
      Jj = new TextEncoder
    } catch (ne) {}
    const Hj = "undefined" !== typeof Buffer,
      Dj = Hj ? function(UU) {
        return Buffer.allocUnsafeSlow(UU)
      } : Uint8Array,
      Rj = Hj ? Buffer : Uint8Array,
      Lj = Hj ? 4294967296 : 2144337920;
    let Sj, cj, Nj, Xj, oj, Ej = 0,
      Bj = null;
    const Zj = /[\u0080-\uFFFF]/,
      rj = Symbol("record-id");
    class Yj extends XU {
      constructor(UU) {
        let jU, eU, nU, FU;
        super(UU), this.offset = 0;
        let OU = Rj.prototype.utf8Write ? function(UU, jU) {
            return Sj.utf8Write(UU, jU, Sj.byteLength - jU)
          } : !(!Jj || !Jj.encodeInto) && function(UU, jU) {
            return Jj.encodeInto(UU, Sj.subarray(jU)).written
          },
          pU = this;
        UU || (UU = {});
        let KU = UU && UU.sequential,
          TU = UU.structures || UU.saveStructures,
          wU = UU.maxSharedStructures;
        if (null == wU && (wU = TU ? 32 : 0), wU > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        UU.structuredClone && void 0 == UU.moreTypes && (this.moreTypes = !0);
        let qU = UU.maxOwnStructures;
        null == qU && (qU = TU ? 32 : 64), this.structures || 0 == UU.useRecords || (this.structures = []);
        let uU = wU > 32 || qU + wU > 64,
          AU = wU + 64,
          lU = wU + qU + 64;
        if (lU > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let JU = [],
          WU = 0,
          aU = 0;
        this.pack = this.encode = function(UU, OU) {
          if (Sj || (Sj = new Dj(8192), Nj = Sj.dataView || (Sj.dataView = new DataView(Sj.buffer, 0, 8192)), Ej = 0), Xj = Sj.length - 10, Xj - Ej < 2048 ? (Sj = new Dj(Sj.length), Nj = Sj.dataView || (Sj.dataView = new DataView(Sj.buffer, 0, Sj.length)), Xj = Sj.length - 10, Ej = 0) : Ej = Ej + 7 & 2147483640, jU = Ej, OU & Pj && (Ej += 255 & OU), FU = pU.structuredClone ? new Map : null, pU.bundleStrings && "string" !== typeof UU ? (Bj = [], Bj.size = 1 / 0) : Bj = null, nU = pU.structures, nU) {
            nU.uninitialized && (nU = pU._mergeStructures(pU.getStructures()));
            let UU = nU.sharedLength || 0;
            if (UU > wU) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + nU.sharedLength);
            if (!nU.transitions) {
              nU.transitions = Object.create(null);
              for (let jU = 0; jU < UU; jU++) {
                let UU = nU[jU];
                if (!UU) continue;
                let eU, FU = nU.transitions;
                for (let jU = 0, nU = UU.length; jU < nU; jU++) {
                  let nU = UU[jU];
                  eU = FU[nU], eU || (eU = FU[nU] = Object.create(null)), FU = eU
                }
                FU[rj] = jU + 64
              }
              this.lastNamedStructuresLength = UU
            }
            KU || (nU.nextId = UU + 64)
          }
          let TU;
          eU && (eU = !1);
          try {
            pU.randomAccessStructure && UU && UU.constructor && UU.constructor === Object ? XU(UU) : tU(UU);
            let eU = Bj;
            if (Bj && Vj(jU, tU, 0), FU && FU.idsToInsert) {
              let UU = FU.idsToInsert.sort(((UU, jU) => UU.offset > jU.offset ? 1 : -1)),
                nU = UU.length,
                OU = -1;
              for (; eU && nU > 0;) {
                let FU = UU[--nU].offset + jU;
                FU < eU.stringsPosition + jU && -1 === OU && (OU = 0), FU > eU.position + jU ? OU >= 0 && (OU += 6) : (OU >= 0 && (Nj.setUint32(eU.position + jU, Nj.getUint32(eU.position + jU) + OU), OU = -1), eU = eU.previous, nU++)
              }
              OU >= 0 && eU && Nj.setUint32(eU.position + jU, Nj.getUint32(eU.position + jU) + OU), Ej += 6 * UU.length, Ej > Xj && SU(Ej), pU.offset = Ej;
              let KU = function(UU, jU) {
                let eU, nU = 6 * jU.length,
                  FU = UU.length - nU;
                for (; eU = jU.pop();) {
                  let jU = eU.offset,
                    OU = eU.id;
                  UU.copyWithin(jU + nU, jU, FU), nU -= 6;
                  let pU = jU + nU;
                  UU[pU++] = 214, UU[pU++] = 105, UU[pU++] = OU >> 24, UU[pU++] = OU >> 16 & 255, UU[pU++] = OU >> 8 & 255, UU[pU++] = 255 & OU, FU = jU
                }
                return UU
              }(Sj.subarray(jU, Ej), UU);
              return FU = null, KU
            }
            return pU.offset = Ej, OU & xj ? (Sj.start = jU, Sj.end = Ej, Sj) : Sj.subarray(jU, Ej)
          } catch (ne) {
            throw TU = ne, ne
          } finally {
            if (nU && (zU(), eU && pU.saveStructures)) {
              let eU = nU.sharedLength || 0,
                FU = Sj.subarray(jU, Ej),
                KU = ij(nU, pU);
              if (!TU) return !1 === pU.saveStructures(KU, KU.isCompatible) ? pU.pack(UU, OU) : (pU.lastNamedStructuresLength = eU, Sj.length > 1073741824 && (Sj = null), FU)
            }
            Sj.length > 1073741824 && (Sj = null), OU & vj && (Ej = jU)
          }
        };
        const zU = () => {
            aU < 10 && aU++;
            let UU = nU.sharedLength || 0;
            if (nU.length > UU && !KU && (nU.length = UU), WU > 1e4) nU.transitions = null, aU = 0, WU = 0, JU.length > 0 && (JU = []);
            else if (JU.length > 0 && !KU) {
              for (let UU = 0, jU = JU.length; UU < jU; UU++) JU[UU][rj] = 0;
              JU = []
            }
          },
          fU = UU => {
            var jU = UU.length;
            jU < 16 ? Sj[Ej++] = 144 | jU : jU < 65536 ? (Sj[Ej++] = 220, Sj[Ej++] = jU >> 8, Sj[Ej++] = 255 & jU) : (Sj[Ej++] = 221, Nj.setUint32(Ej, jU), Ej += 4);
            for (let eU = 0; eU < jU; eU++) tU(UU[eU])
          },
          tU = UU => {
            Ej > Xj && (Sj = SU(Ej));
            var eU, nU = typeof UU;
            if ("string" === nU) {
              let nU, FU = UU.length;
              if (Bj && FU >= 4 && FU < 4096) {
                if ((Bj.size += FU) > 21760) {
                  let UU, eU, nU = (Bj[0] ? 3 * Bj[0].length + Bj[1].length : 0) + 10;
                  Ej + nU > Xj && (Sj = SU(Ej + nU)), Bj.position ? (eU = Bj, Sj[Ej] = 200, Ej += 3, Sj[Ej++] = 98, UU = Ej - jU, Ej += 4, Vj(jU, tU, 0), Nj.setUint16(UU + jU - 3, Ej - jU - UU)) : (Sj[Ej++] = 214, Sj[Ej++] = 98, UU = Ej - jU, Ej += 4), Bj = ["", ""], Bj.previous = eU, Bj.size = 0, Bj.position = UU
                }
                let eU = Zj.test(UU);
                return Bj[eU ? 0 : 1] += UU, Sj[Ej++] = 193, void tU(eU ? -FU : FU)
              }
              nU = FU < 32 ? 1 : FU < 256 ? 2 : FU < 65536 ? 3 : 5;
              let pU = 3 * FU;
              if (Ej + pU > Xj && (Sj = SU(Ej + pU)), FU < 64 || !OU) {
                let jU, OU, pU, KU = Ej + nU;
                for (jU = 0; jU < FU; jU++) OU = UU.charCodeAt(jU), OU < 128 ? Sj[KU++] = OU : OU < 2048 ? (Sj[KU++] = OU >> 6 | 192, Sj[KU++] = 63 & OU | 128) : 55296 === (64512 & OU) && 56320 === (64512 & (pU = UU.charCodeAt(jU + 1))) ? (OU = 65536 + ((1023 & OU) << 10) + (1023 & pU), jU++, Sj[KU++] = OU >> 18 | 240, Sj[KU++] = OU >> 12 & 63 | 128, Sj[KU++] = OU >> 6 & 63 | 128, Sj[KU++] = 63 & OU | 128) : (Sj[KU++] = OU >> 12 | 224, Sj[KU++] = OU >> 6 & 63 | 128, Sj[KU++] = 63 & OU | 128);
                eU = KU - Ej - nU
              } else eU = OU(UU, Ej + nU);
              eU < 32 ? Sj[Ej++] = 160 | eU : eU < 256 ? (nU < 2 && Sj.copyWithin(Ej + 2, Ej + 1, Ej + 1 + eU), Sj[Ej++] = 217, Sj[Ej++] = eU) : eU < 65536 ? (nU < 3 && Sj.copyWithin(Ej + 3, Ej + 2, Ej + 2 + eU), Sj[Ej++] = 218, Sj[Ej++] = eU >> 8, Sj[Ej++] = 255 & eU) : (nU < 5 && Sj.copyWithin(Ej + 5, Ej + 3, Ej + 3 + eU), Sj[Ej++] = 219, Nj.setUint32(Ej, eU), Ej += 4), Ej += eU
            } else if ("number" === nU)
              if (UU >>> 0 === UU) UU < 32 || UU < 128 && !1 === this.useRecords || UU < 64 && !this.randomAccessStructure ? Sj[Ej++] = UU : UU < 256 ? (Sj[Ej++] = 204, Sj[Ej++] = UU) : UU < 65536 ? (Sj[Ej++] = 205, Sj[Ej++] = UU >> 8, Sj[Ej++] = 255 & UU) : (Sj[Ej++] = 206, Nj.setUint32(Ej, UU), Ej += 4);
              else if ((UU | 0) === UU) UU >= -32 ? Sj[Ej++] = 256 + UU : UU >= -128 ? (Sj[Ej++] = 208, Sj[Ej++] = UU + 256) : UU >= -32768 ? (Sj[Ej++] = 209, Nj.setInt16(Ej, UU), Ej += 2) : (Sj[Ej++] = 210, Nj.setInt32(Ej, UU), Ej += 4);
            else {
              let jU;
              if ((jU = this.useFloat32) > 0 && UU < 4294967296 && UU >= -2147483648) {
                let eU;
                if (Sj[Ej++] = 202, Nj.setFloat32(Ej, UU), jU < 4 || ((eU = UU * Kj[(127 & Sj[Ej]) << 1 | Sj[Ej + 1] >> 7]) | 0) === eU) return void(Ej += 4);
                Ej--
              }
              Sj[Ej++] = 203, Nj.setFloat64(Ej, UU), Ej += 8
            } else if ("object" === nU || "function" === nU)
              if (UU) {
                if (FU) {
                  let eU = FU.get(UU);
                  if (eU) {
                    if (!eU.id) {
                      let UU = FU.idsToInsert || (FU.idsToInsert = []);
                      eU.id = UU.push(eU)
                    }
                    return Sj[Ej++] = 214, Sj[Ej++] = 112, Nj.setUint32(Ej, eU.id), void(Ej += 4)
                  }
                  FU.set(UU, {
                    offset: Ej - jU
                  })
                }
                let OU = UU.constructor;
                if (OU === Object) LU(UU);
                else if (OU === Array) fU(UU);
                else if (OU === Map)
                  if (this.mapAsEmptyObject) Sj[Ej++] = 128;
                  else {
                    (eU = UU.size) < 16 ? Sj[Ej++] = 128 | eU : eU < 65536 ? (Sj[Ej++] = 222, Sj[Ej++] = eU >> 8, Sj[Ej++] = 255 & eU) : (Sj[Ej++] = 223, Nj.setUint32(Ej, eU), Ej += 4);
                    for (let [jU, eU] of UU) tU(jU), tU(eU)
                  }
                else {
                  for (let jU = 0, eU = Wj.length; jU < eU; jU++) {
                    if (UU instanceof aj[jU]) {
                      let eU = Wj[jU];
                      if (eU.write) {
                        eU.type && (Sj[Ej++] = 212, Sj[Ej++] = eU.type, Sj[Ej++] = 0);
                        let jU = eU.write.call(this, UU);
                        return void(jU === UU ? Array.isArray(UU) ? fU(UU) : LU(UU) : tU(jU))
                      }
                      let nU, FU = Sj,
                        OU = Nj,
                        pU = Ej;
                      Sj = null;
                      try {
                        nU = eU.pack.call(this, UU, (UU => (Sj = FU, FU = null, Ej += UU, Ej > Xj && SU(Ej), {
                          target: Sj,
                          targetView: Nj,
                          position: Ej - UU
                        })), tU)
                      } finally {
                        FU && (Sj = FU, Nj = OU, Ej = pU, Xj = Sj.length - 10)
                      }
                      return void(nU && (nU.length + Ej > Xj && SU(nU.length + Ej), Ej = hj(nU, Sj, Ej, eU.type)))
                    }
                  }
                  if (Array.isArray(UU)) fU(UU);
                  else {
                    if (UU.toJSON) {
                      const jU = UU.toJSON();
                      if (jU !== UU) return tU(jU)
                    }
                    if ("function" === nU) return tU(this.writeFunction && this.writeFunction(UU));
                    LU(UU)
                  }
                }
              } else Sj[Ej++] = 192;
            else if ("boolean" === nU) Sj[Ej++] = UU ? 195 : 194;
            else if ("bigint" === nU) {
              if (UU < BigInt(1) << BigInt(63) && UU >= -(BigInt(1) << BigInt(63))) Sj[Ej++] = 211, Nj.setBigInt64(Ej, UU);
              else if (UU < BigInt(1) << BigInt(64) && UU > 0) Sj[Ej++] = 207, Nj.setBigUint64(Ej, UU);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return tU(UU.toString());
                  if (this.useBigIntExtension && UU < BigInt(2) ** BigInt(1023) && UU > -(BigInt(2) ** BigInt(1023))) {
                    Sj[Ej++] = 199, Ej++, Sj[Ej++] = 66;
                    let jU, eU = [];
                    do {
                      let nU = UU & BigInt(255);
                      jU = (nU & BigInt(128)) === (UU < BigInt(0) ? BigInt(128) : BigInt(0)), eU.push(nU), UU >>= BigInt(8)
                    } while (UU !== BigInt(0) && UU !== BigInt(-1) || !jU);
                    Sj[Ej - 2] = eU.length;
                    for (let UU = eU.length; UU > 0;) Sj[Ej++] = Number(eU[--UU]);
                    return
                  }
                  throw new RangeError(UU + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Sj[Ej++] = 203, Nj.setFloat64(Ej, Number(UU))
              }
              Ej += 8
            } else {
              if ("undefined" !== nU) throw new Error("Unknown type: " + nU);
              this.encodeUndefinedAsNil ? Sj[Ej++] = 192 : (Sj[Ej++] = 212, Sj[Ej++] = 0, Sj[Ej++] = 0)
            }
          },
          HU = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? UU => {
            let jU;
            if (this.skipValues) {
              jU = [];
              for (let eU in UU) "function" === typeof UU.hasOwnProperty && !UU.hasOwnProperty(eU) || this.skipValues.includes(UU[eU]) || jU.push(eU)
            } else jU = Object.keys(UU);
            let eU, nU = jU.length;
            if (nU < 16 ? Sj[Ej++] = 128 | nU : nU < 65536 ? (Sj[Ej++] = 222, Sj[Ej++] = nU >> 8, Sj[Ej++] = 255 & nU) : (Sj[Ej++] = 223, Nj.setUint32(Ej, nU), Ej += 4), this.coercibleKeyAsNumber)
              for (let FU = 0; FU < nU; FU++) {
                eU = jU[FU];
                let nU = Number(eU);
                tU(isNaN(nU) ? eU : nU), tU(UU[eU])
              } else
                for (let FU = 0; FU < nU; FU++) tU(eU = jU[FU]), tU(UU[eU])
          } : UU => {
            Sj[Ej++] = 222;
            let eU = Ej - jU;
            Ej += 2;
            let nU = 0;
            for (let jU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(jU)) && (tU(jU), tU(UU[jU]), nU++);
            if (nU > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Sj[eU++ + jU] = nU >> 8, Sj[eU + jU] = 255 & nU
          },
          DU = !1 === this.useRecords ? HU : UU.progressiveRecords && !uU ? UU => {
            let eU, FU, OU = nU.transitions || (nU.transitions = Object.create(null)),
              pU = Ej++ - jU;
            for (let KU in UU)
              if ("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(KU)) {
                if (eU = OU[KU], eU) OU = eU;
                else {
                  let TU = Object.keys(UU),
                    wU = OU;
                  OU = nU.transitions;
                  let qU = 0;
                  for (let UU = 0, jU = TU.length; UU < jU; UU++) {
                    let jU = TU[UU];
                    eU = OU[jU], eU || (eU = OU[jU] = Object.create(null), qU++), OU = eU
                  }
                  pU + jU + 1 == Ej ? (Ej--, cU(OU, TU, qU)) : NU(OU, TU, pU, qU), FU = !0, OU = wU[KU]
                }
                tU(UU[KU])
              } if (!FU) {
              let eU = OU[rj];
              eU ? Sj[pU + jU] = eU : NU(OU, Object.keys(UU), pU, 0)
            }
          } : UU => {
            let jU, eU = nU.transitions || (nU.transitions = Object.create(null)),
              FU = 0;
            for (let nU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(nU)) && (jU = eU[nU], jU || (jU = eU[nU] = Object.create(null), FU++), eU = jU);
            let OU = eU[rj];
            OU ? OU >= 96 && uU ? (Sj[Ej++] = 96 + (31 & (OU -= 96)), Sj[Ej++] = OU >> 5) : Sj[Ej++] = OU : cU(eU, eU.__keys__ || Object.keys(UU), FU);
            for (let nU in UU)("function" !== typeof UU.hasOwnProperty || UU.hasOwnProperty(nU)) && tU(UU[nU])
          },
          RU = "function" == typeof this.useRecords && this.useRecords,
          LU = RU ? UU => {
            RU(UU) ? DU(UU) : HU(UU)
          } : DU,
          SU = UU => {
            let eU;
            if (UU > 16777216) {
              if (UU - jU > Lj) throw new Error("Packed buffer would be larger than maximum buffer size");
              eU = Math.min(Lj, 4096 * Math.round(Math.max((UU - jU) * (UU > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else eU = 1 + (Math.max(UU - jU << 2, Sj.length - 1) >> 12) << 12;
            let nU = new Dj(eU);
            return Nj = nU.dataView || (nU.dataView = new DataView(nU.buffer, 0, eU)), UU = Math.min(UU, Sj.length), Sj.copy ? Sj.copy(nU, 0, jU, UU) : nU.set(Sj.slice(jU, UU)), Ej -= jU, jU = 0, Xj = nU.length - 10, Sj = nU
          },
          cU = (UU, jU, FU) => {
            let OU = nU.nextId;
            OU || (OU = 64), OU < AU && this.shouldShareStructure && !this.shouldShareStructure(jU) ? (OU = nU.nextOwnId, OU < lU || (OU = AU), nU.nextOwnId = OU + 1) : (OU >= lU && (OU = AU), nU.nextId = OU + 1);
            let pU = jU.highByte = OU >= 96 && uU ? OU - 96 >> 5 : -1;
            UU[rj] = OU, UU.__keys__ = jU, nU[OU - 64] = jU, OU < AU ? (jU.isShared = !0, nU.sharedLength = OU - 63, eU = !0, pU >= 0 ? (Sj[Ej++] = 96 + (31 & OU), Sj[Ej++] = pU) : Sj[Ej++] = OU) : (pU >= 0 ? (Sj[Ej++] = 213, Sj[Ej++] = 114, Sj[Ej++] = 96 + (31 & OU), Sj[Ej++] = pU) : (Sj[Ej++] = 212, Sj[Ej++] = 114, Sj[Ej++] = OU), FU && (WU += aU * FU), JU.length >= qU && (JU.shift()[rj] = 0), JU.push(UU), tU(jU))
          },
          NU = (UU, eU, nU, FU) => {
            let OU = Sj,
              pU = Ej,
              KU = Xj,
              TU = jU;
            Sj = cj, Ej = 0, jU = 0, Sj || (cj = Sj = new Dj(8192)), Xj = Sj.length - 10, cU(UU, eU, FU), cj = Sj;
            let wU = Ej;
            if (Sj = OU, Ej = pU, Xj = KU, jU = TU, wU > 1) {
              let UU = Ej + wU - 1;
              UU > Xj && SU(UU);
              let eU = nU + jU;
              Sj.copyWithin(eU + wU, eU + 1, Ej), Sj.set(cj.slice(0, wU), eU), Ej = UU
            } else Sj[nU + jU] = cj[0]
          },
          XU = UU => {
            let FU = oj(UU, Sj, jU, Ej, nU, SU, ((UU, jU, nU) => {
              if (nU) return eU = !0;
              Ej = jU;
              let FU = Sj;
              return tU(UU), zU(), FU !== Sj ? {
                position: Ej,
                targetView: Nj,
                target: Sj
              } : Ej
            }), this);
            if (0 === FU) return LU(UU);
            Ej = FU
          }
      }
      useBuffer(UU) {
        Sj = UU, Nj = Sj.dataView || (Sj.dataView = new DataView(Sj.buffer, Sj.byteOffset, Sj.byteLength)), Ej = 0
      }
      set position(UU) {
        Ej = UU
      }
      get position() {
        return Ej
      }
      set buffer(UU) {
        Sj = UU
      }
      get buffer() {
        return Sj
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function Ij(UU, jU, eU, nU) {
      let FU = UU.byteLength;
      if (FU + 1 < 256) {
        var {
          target: OU,
          position: pU
        } = eU(4 + FU);
        OU[pU++] = 199, OU[pU++] = FU + 1
      } else if (FU + 1 < 65536) {
        var {
          target: OU,
          position: pU
        } = eU(5 + FU);
        OU[pU++] = 200, OU[pU++] = FU + 1 >> 8, OU[pU++] = FU + 1 & 255
      } else {
        var {
          target: OU,
          position: pU,
          targetView: KU
        } = eU(7 + FU);
        OU[pU++] = 201, KU.setUint32(pU, FU + 1), pU += 4
      }
      OU[pU++] = 116, OU[pU++] = jU, UU.buffer || (UU = new Uint8Array(UU)), OU.set(new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength), pU)
    }

    function Gj(UU, jU) {
      let eU = UU.byteLength;
      var nU, FU;
      if (eU < 256) {
        var {
          target: nU,
          position: FU
        } = jU(eU + 2);
        nU[FU++] = 196, nU[FU++] = eU
      } else if (eU < 65536) {
        var {
          target: nU,
          position: FU
        } = jU(eU + 3);
        nU[FU++] = 197, nU[FU++] = eU >> 8, nU[FU++] = 255 & eU
      } else {
        var {
          target: nU,
          position: FU,
          targetView: OU
        } = jU(eU + 5);
        nU[FU++] = 198, OU.setUint32(FU, eU), FU += 4
      }
      nU.set(UU, FU)
    }

    function hj(UU, jU, eU, nU) {
      let FU = UU.length;
      switch (FU) {
        case 1:
          jU[eU++] = 212;
          break;
        case 2:
          jU[eU++] = 213;
          break;
        case 4:
          jU[eU++] = 214;
          break;
        case 8:
          jU[eU++] = 215;
          break;
        case 16:
          jU[eU++] = 216;
          break;
        default:
          FU < 256 ? (jU[eU++] = 199, jU[eU++] = FU) : FU < 65536 ? (jU[eU++] = 200, jU[eU++] = FU >> 8, jU[eU++] = 255 & FU) : (jU[eU++] = 201, jU[eU++] = FU >> 24, jU[eU++] = FU >> 16 & 255, jU[eU++] = FU >> 8 & 255, jU[eU++] = 255 & FU)
      }
      return jU[eU++] = nU, jU.set(UU, eU), eU += FU
    }

    function Vj(UU, jU, eU) {
      if (Bj.length > 0) {
        Nj.setUint32(Bj.position + UU, Ej + eU - Bj.position - UU), Bj.stringsPosition = Ej - UU;
        let nU = Bj;
        Bj = null, jU(nU[0]), jU(nU[1])
      }
    }

    function yj(UU) {
      if (UU.Class) {
        if (!UU.pack && !UU.write) throw new Error("Extension has no pack or write function");
        if (UU.pack && !UU.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        aj.unshift(UU.Class), Wj.unshift(UU)
      }! function(UU) {
        UU.unpack ? fU[UU.type] = UU.unpack : fU[UU.type] = UU
      }(UU)
    }

    function ij(UU, jU) {
      return UU.isCompatible = UU => {
        let eU = !UU || (jU.lastNamedStructuresLength || 0) === UU.length;
        return eU || jU._mergeStructures(UU), eU
      }, UU
    }
    aj = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, HU], Wj = [{
      pack(UU, jU, eU) {
        let nU = UU.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === UU.getMilliseconds()) && nU >= 0 && nU < 4294967296) {
          let {
            target: UU,
            targetView: eU,
            position: FU
          } = jU(6);
          UU[FU++] = 214, UU[FU++] = 255, eU.setUint32(FU, nU)
        } else if (nU > 0 && nU < 4294967296) {
          let {
            target: eU,
            targetView: FU,
            position: OU
          } = jU(10);
          eU[OU++] = 215, eU[OU++] = 255, FU.setUint32(OU, 4e6 * UU.getMilliseconds() + (nU / 1e3 / 4294967296 | 0)), FU.setUint32(OU + 4, nU)
        } else if (isNaN(nU)) {
          if (this.onInvalidDate) return jU(0), eU(this.onInvalidDate());
          let {
            target: UU,
            targetView: nU,
            position: FU
          } = jU(3);
          UU[FU++] = 212, UU[FU++] = 255, UU[FU++] = 255
        } else {
          let {
            target: eU,
            targetView: FU,
            position: OU
          } = jU(15);
          eU[OU++] = 199, eU[OU++] = 12, eU[OU++] = 255, FU.setUint32(OU, 1e6 * UU.getMilliseconds()), FU.setBigInt64(OU + 4, BigInt(Math.floor(nU)))
        }
      }
    }, {
      pack(UU, jU, eU) {
        if (this.setAsEmptyObject) return jU(0), eU({});
        let nU = Array.from(UU),
          {
            target: FU,
            position: OU
          } = jU(this.moreTypes ? 3 : 0);
        this.moreTypes && (FU[OU++] = 212, FU[OU++] = 115, FU[OU++] = 0), eU(nU)
      }
    }, {
      pack(UU, jU, eU) {
        let {
          target: nU,
          position: FU
        } = jU(this.moreTypes ? 3 : 0);
        this.moreTypes && (nU[FU++] = 212, nU[FU++] = 101, nU[FU++] = 0), eU([UU.name, UU.message, UU.cause])
      }
    }, {
      pack(UU, jU, eU) {
        let {
          target: nU,
          position: FU
        } = jU(this.moreTypes ? 3 : 0);
        this.moreTypes && (nU[FU++] = 212, nU[FU++] = 120, nU[FU++] = 0), eU([UU.source, UU.flags])
      }
    }, {
      pack(UU, jU) {
        this.moreTypes ? Ij(UU, 16, jU) : Gj(Hj ? Buffer.from(UU) : new Uint8Array(UU), jU)
      }
    }, {
      pack(UU, jU) {
        let eU = UU.constructor;
        eU !== Rj && this.moreTypes ? Ij(UU, ej.indexOf(eU.name), jU) : Gj(UU, jU)
      }
    }, {
      pack(UU, jU) {
        let {
          target: eU,
          position: nU
        } = jU(1);
        eU[nU] = 193
      }
    }];
    let gj = new Yj({
      useRecords: !1
    });
    const Qj = gj.pack,
      Cj = gj.pack,
      mj = Yj,
      {
        NEVER: kj,
        ALWAYS: sj,
        DECIMAL_ROUND: bj,
        DECIMAL_FIT: Mj
      } = lj,
      xj = 512,
      vj = 1024,
      Pj = 2048;
    const dj = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!UU || "object" !== typeof UU) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const eU = new XU(jU);
        let nU;
        const FU = UU => {
          let jU;
          nU && (UU = Buffer.concat([nU, UU]), nU = void 0);
          try {
            jU = eU.unpackMultiple(UU)
          } catch (FU) {
            if (!FU.incomplete) throw FU;
            nU = UU.slice(FU.lastPosition), jU = FU.values
          }
          return jU
        };
        return "function" === typeof UU[Symbol.iterator] ? function*() {
          for (const jU of UU) yield* FU(jU)
        }() : "function" === typeof UU[Symbol.asyncIterator] ? async function*() {
          for await (const jU of UU) yield* FU(jU)
        }(): void 0
      },
      Ue = function(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (UU && "object" === typeof UU) {
          if ("function" === typeof UU[Symbol.iterator]) return function*(UU, jU) {
            const eU = new Yj(jU);
            for (const nU of UU) yield eU.pack(nU)
          }(UU, jU);
          if ("function" === typeof UU.then || "function" === typeof UU[Symbol.asyncIterator]) return async function*(UU, jU) {
            const eU = new Yj(jU);
            for await (const nU of UU) yield eU.pack(nU)
          }(UU, jU);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      je = !1,
      ee = !0
  },
  13461: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      $changes: () => WU,
      $childType: () => aU,
      $decoder: () => qU,
      $deleteByIndex: () => lU,
      $encoder: () => wU,
      $filter: () => uU,
      $getByIndex: () => AU,
      $numFields: () => NU,
      $refId: () => KU,
      $track: () => TU,
      $values: () => DU,
      ArraySchema: () => en,
      Callbacks: () => OF,
      ChangeTree: () => Ee,
      CollectionSchema: () => On,
      Decoder: () => vn,
      Encoder: () => sn,
      FieldBuilder: () => Tn,
      MapSchema: () => Fn,
      Metadata: () => bj,
      OPERATION: () => FU,
      Reflection: () => jF,
      ReflectionField: () => dn,
      ReflectionType: () => UF,
      Root: () => rn,
      Schema: () => Bn,
      SetSchema: () => pn,
      StateCallbackStrategy: () => FF,
      StateView: () => Vn,
      StreamSchema: () => Kn,
      TypeContext: () => ij,
      createPool: () => KF,
      decode: () => tj,
      decodeKeyValueOperation: () => xe,
      decodeSchemaOperation: () => Me,
      defineCustomTypes: () => Lj,
      defineTypes: () => Nn,
      deprecated: () => Sn,
      dumpChanges: () => En,
      encode: () => jj,
      encodeArray: () => Ve,
      encodeIndexedEntry: () => Ge,
      encodeKeyValueOperation: () => he,
      encodeMapEntry: () => Ie,
      encodeSchemaOperation: () => Ye,
      TA: () => an,
      fullStateOnly: () => Hn,
      getDecoderStateCallbacks: () => eF,
      getEncodeDescriptor: () => Ue,
      getRawChangesCallback: () => nF,
      isBuilder: () => wn,
      patchOnly: () => tn,
      registerType: () => Rj,
      schema: () => Xn,
      t: () => Jn,
      type: () => Dn,
      unreliable: () => fn,
      view: () => zn
    });
    const nU = 255;
    var FU;

    function OU(UU) {
      Object.defineProperty(UU, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(UU) {
      UU[UU.ADD = 128] = "ADD", UU[UU.REPLACE = 0] = "REPLACE", UU[UU.DELETE = 64] = "DELETE", UU[UU.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", UU[UU.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", UU[UU.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", UU[UU.CLEAR = 10] = "CLEAR", UU[UU.REVERSE = 15] = "REVERSE", UU[UU.MOVE = 32] = "MOVE", UU[UU.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", UU[UU.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(FU || (FU = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const pU = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const UU = "colyseus.symbolRegistry",
        jU = pU[UU] || (pU[UU] = Object.create(null));
      Symbol.for = function(UU) {
        return jU[UU] || (jU[UU] = Symbol(UU))
      }, Symbol.keyFor = function(UU) {
        for (const eU in jU)
          if (jU[eU] === UU) return eU
      }
    }
    const KU = Symbol.for("$refId"),
      TU = "~track",
      wU = "~encoder",
      qU = "~decoder",
      uU = "~filter",
      AU = "~getByIndex",
      lU = "~deleteByIndex",
      JU = "~resyncPrune",
      WU = Symbol.for("$changes"),
      aU = Symbol.for("$childType"),
      zU = Symbol.for("$proxyTarget"),
      fU = "~onEncodeEnd",
      tU = "~reset",
      HU = "~onDecodeEnd",
      DU = Symbol.for("$values"),
      RU = "~builder",
      LU = "~descriptors",
      SU = "~__encodeDescriptor",
      cU = "~encoders",
      NU = "~__numFields",
      XU = "~__refTypeFieldIndexes",
      oU = "~__viewFieldIndexes",
      EU = "$__fieldIndexesByViewTag",
      BU = "~__unreliableFieldIndexes",
      ZU = "~__patchOnlyFieldIndexes",
      rU = "~__fullSyncSkipIndexes",
      YU = "~__fullStateOnlyFieldIndexes",
      IU = "~__streamFieldIndexes",
      GU = "~__streamPriorities";
    let hU;
    try {
      hU = new TextEncoder
    } catch (TF) {}
    const VU = new ArrayBuffer(8),
      yU = new Int32Array(VU),
      iU = new Float32Array(VU),
      gU = new Float64Array(VU),
      QU = new BigInt64Array(VU),
      CU = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(UU, jU) {
        for (var eU = 0, nU = 0, FU = 0, OU = UU.length; FU < OU; FU++)(eU = UU.charCodeAt(FU)) < 128 ? nU += 1 : eU < 2048 ? nU += 2 : eU < 55296 || eU >= 57344 ? nU += 3 : (FU++, nU += 4);
        return nU
      };

    function mU(UU, jU, eU) {
      for (var nU = 0, FU = 0, OU = jU.length; FU < OU; FU++)(nU = jU.charCodeAt(FU)) < 128 ? UU[eU.offset++] = nU : nU < 2048 ? (UU[eU.offset] = 192 | nU >> 6, UU[eU.offset + 1] = 128 | 63 & nU, eU.offset += 2) : nU < 55296 || nU >= 57344 ? (UU[eU.offset] = 224 | nU >> 12, UU[eU.offset + 1] = 128 | nU >> 6 & 63, UU[eU.offset + 2] = 128 | 63 & nU, eU.offset += 3) : (FU++, nU = 65536 + ((1023 & nU) << 10 | 1023 & jU.charCodeAt(FU)), UU[eU.offset] = 240 | nU >> 18, UU[eU.offset + 1] = 128 | nU >> 12 & 63, UU[eU.offset + 2] = 128 | nU >> 6 & 63, UU[eU.offset + 3] = 128 | 63 & nU, eU.offset += 4)
    }

    function kU(UU, jU, eU) {
      UU[eU.offset++] = 255 & jU
    }

    function sU(UU, jU, eU) {
      UU[eU.offset++] = 255 & jU, UU[eU.offset++] = jU >> 8 & 255
    }

    function bU(UU, jU, eU) {
      UU[eU.offset++] = 255 & jU, UU[eU.offset++] = jU >> 8 & 255
    }

    function MU(UU, jU, eU) {
      UU[eU.offset++] = 255 & jU, UU[eU.offset++] = jU >> 8 & 255, UU[eU.offset++] = jU >> 16 & 255, UU[eU.offset++] = jU >> 24 & 255
    }

    function xU(UU, jU, eU) {
      const nU = jU >> 24,
        FU = jU >> 16,
        OU = jU >> 8,
        pU = jU;
      UU[eU.offset++] = 255 & pU, UU[eU.offset++] = 255 & OU, UU[eU.offset++] = 255 & FU, UU[eU.offset++] = 255 & nU
    }

    function vU(UU, jU, eU) {
      const nU = Math.floor(jU / Math.pow(2, 32));
      xU(UU, jU >>> 0, eU), xU(UU, nU, eU)
    }

    function PU(UU, jU, eU) {
      const nU = jU / Math.pow(2, 32) | 0;
      xU(UU, jU >>> 0, eU), xU(UU, nU, eU)
    }

    function dU(UU, jU, eU) {
      iU[0] = jU, MU(UU, yU[0], eU)
    }

    function Uj(UU, jU, eU) {
      gU[0] = jU, MU(UU, yU[0], eU), MU(UU, yU[1], eU)
    }
    const jj = {
        int8: kU,
        uint8: function(UU, jU, eU) {
          UU[eU.offset++] = 255 & jU
        },
        int16: sU,
        uint16: bU,
        int32: MU,
        uint32: xU,
        int64: vU,
        uint64: PU,
        bigint64: function(UU, jU, eU) {
          QU[0] = BigInt.asIntN(64, jU), MU(UU, yU[0], eU), MU(UU, yU[1], eU)
        },
        biguint64: function(UU, jU, eU) {
          QU[0] = BigInt.asIntN(64, jU), MU(UU, yU[0], eU), MU(UU, yU[1], eU)
        },
        float32: dU,
        float64: Uj,
        boolean: function(UU, jU, eU) {
          UU[eU.offset++] = jU ? 1 : 0
        },
        string: function(UU, jU, eU) {
          jU || (jU = "");
          let nU = CU(jU, "utf8"),
            FU = 0;
          if (nU < 32) UU[eU.offset++] = 160 | nU, FU = 1;
          else if (nU < 256) UU[eU.offset++] = 217, UU[eU.offset++] = nU, FU = 2;
          else if (nU < 65536) UU[eU.offset++] = 218, bU(UU, nU, eU), FU = 3;
          else {
            if (!(nU < 4294967296)) throw new Error("String too long");
            UU[eU.offset++] = 219, xU(UU, nU, eU), FU = 5
          }
          return mU(UU, jU, eU), FU + nU
        },
        number: function UU(jU, eU, nU) {
          return isNaN(eU) ? UU(jU, 0, nU) : isFinite(eU) ? eU !== (0 | eU) ? Math.abs(eU) <= 34028235e31 && (iU[0] = eU, Math.abs(Math.abs(iU[0]) - Math.abs(eU)) < 1e-4) ? (jU[nU.offset++] = 202, dU(jU, eU, nU), 5) : (jU[nU.offset++] = 203, Uj(jU, eU, nU), 9) : eU >= 0 ? eU < 128 ? (jU[nU.offset++] = 255 & eU, 1) : eU < 256 ? (jU[nU.offset++] = 204, jU[nU.offset++] = 255 & eU, 2) : eU < 65536 ? (jU[nU.offset++] = 205, bU(jU, eU, nU), 3) : eU < 4294967296 ? (jU[nU.offset++] = 206, xU(jU, eU, nU), 5) : (jU[nU.offset++] = 207, PU(jU, eU, nU), 9) : eU >= -32 ? (jU[nU.offset++] = 224 | eU + 32, 1) : eU >= -128 ? (jU[nU.offset++] = 208, kU(jU, eU, nU), 2) : eU >= -32768 ? (jU[nU.offset++] = 209, sU(jU, eU, nU), 3) : eU >= -2147483648 ? (jU[nU.offset++] = 210, MU(jU, eU, nU), 5) : (jU[nU.offset++] = 211, vU(jU, eU, nU), 9) : UU(jU, eU > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, nU)
        },
        utf8Write: mU,
        utf8Length: CU
      },
      ej = new ArrayBuffer(8),
      nj = new Int32Array(ej),
      Fj = new Float32Array(ej),
      Oj = new Float64Array(ej),
      pj = new BigUint64Array(ej),
      Kj = new BigInt64Array(ej);

    function Tj(UU, jU, eU) {
      eU > UU.length - jU.offset && (eU = UU.length - jU.offset);
      for (var nU = "", FU = 0, OU = jU.offset, pU = jU.offset + eU; OU < pU; OU++) {
        var KU = UU[OU];
        if (0 !== (128 & KU))
          if (192 !== (224 & KU))
            if (224 !== (240 & KU)) {
              if (240 !== (248 & KU)) {
                console.error("decode.utf8Read(): Invalid byte " + KU + " at offset " + OU + ". Skip to end of string: " + (jU.offset + eU));
                break
              }(FU = (7 & KU) << 18 | (63 & UU[++OU]) << 12 | (63 & UU[++OU]) << 6 | 63 & UU[++OU]) >= 65536 ? (FU -= 65536, nU += String.fromCharCode(55296 + (FU >>> 10), 56320 + (1023 & FU))) : nU += String.fromCharCode(FU)
            } else nU += String.fromCharCode((15 & KU) << 12 | (63 & UU[++OU]) << 6 | 63 & UU[++OU]);
        else nU += String.fromCharCode((31 & KU) << 6 | 63 & UU[++OU]);
        else nU += String.fromCharCode(KU)
      }
      return jU.offset += eU, nU
    }

    function wj(UU, jU) {
      return qj(UU, jU) << 24 >> 24
    }

    function qj(UU, jU) {
      return UU[jU.offset++]
    }

    function uj(UU, jU) {
      return Aj(UU, jU) << 16 >> 16
    }

    function Aj(UU, jU) {
      return UU[jU.offset++] | UU[jU.offset++] << 8
    }

    function lj(UU, jU) {
      return UU[jU.offset++] | UU[jU.offset++] << 8 | UU[jU.offset++] << 16 | UU[jU.offset++] << 24
    }

    function Jj(UU, jU) {
      return lj(UU, jU) >>> 0
    }

    function Wj(UU, jU) {
      return nj[0] = lj(UU, jU), Fj[0]
    }

    function aj(UU, jU) {
      return nj[0] = lj(UU, jU), nj[1] = lj(UU, jU), Oj[0]
    }

    function zj(UU, jU) {
      const eU = Jj(UU, jU);
      return lj(UU, jU) * Math.pow(2, 32) + eU
    }

    function fj(UU, jU) {
      const eU = Jj(UU, jU);
      return Jj(UU, jU) * Math.pow(2, 32) + eU
    }
    const tj = {
        utf8Read: Tj,
        int8: wj,
        uint8: qj,
        int16: uj,
        uint16: Aj,
        int32: lj,
        uint32: Jj,
        float32: Wj,
        float64: aj,
        int64: zj,
        uint64: fj,
        bigint64: function(UU, jU) {
          return nj[0] = lj(UU, jU), nj[1] = lj(UU, jU), Kj[0]
        },
        biguint64: function(UU, jU) {
          return nj[0] = lj(UU, jU), nj[1] = lj(UU, jU), pj[0]
        },
        boolean: function(UU, jU) {
          return qj(UU, jU) > 0
        },
        string: function(UU, jU) {
          const eU = UU[jU.offset++];
          let nU;
          return eU < 192 ? nU = 31 & eU : 217 === eU ? nU = qj(UU, jU) : 218 === eU ? nU = Aj(UU, jU) : 219 === eU && (nU = Jj(UU, jU)), Tj(UU, jU, nU)
        },
        number: function(UU, jU) {
          const eU = UU[jU.offset++];
          return eU < 128 ? eU : 202 === eU ? Wj(UU, jU) : 203 === eU ? aj(UU, jU) : 204 === eU ? qj(UU, jU) : 205 === eU ? Aj(UU, jU) : 206 === eU ? Jj(UU, jU) : 207 === eU ? fj(UU, jU) : 208 === eU ? wj(UU, jU) : 209 === eU ? uj(UU, jU) : 210 === eU ? lj(UU, jU) : 211 === eU ? zj(UU, jU) : eU > 223 ? -1 * (255 - eU + 1) : void 0
        },
        stringCheck: function(UU, jU) {
          const eU = UU[jU.offset];
          return eU < 192 && eU > 160 || 217 === eU || 218 === eU || 219 === eU
        }
      },
      Hj = {},
      Dj = new Map;

    function Rj(UU, jU) {
      jU.constructor && (Object.prototype.hasOwnProperty.call(jU, "constructor") && null == jU.constructor[Symbol.metadata] && OU(jU.constructor), Dj.set(jU.constructor, UU), Hj[UU] = jU), jU.encode && (jj[UU] = jU.encode), jU.decode && (tj[UU] = jU.decode)
    }

    function Lj(UU) {
      for (const jU in UU) Rj(jU, UU[jU]);
      return UU => Dn(UU)
    }
    const Sj = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function cj() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Nj(UU) {
      return UU._stream ??= cj()
    }

    function Xj(UU, jU, eU) {
      0 === jU.activeViews.size && Nj(UU).broadcastPending.add(eU)
    }

    function oj(UU, jU, eU, nU) {
      const OU = UU._stream;
      if (void 0 === OU) return !0;
      let pU = !1;
      return OU.broadcastPending.delete(nU) ? pU = !0 : OU.sentBroadcast.delete(nU) && OU.broadcastDeletes.add(nU), jU.forEachActiveView((UU => {
        const jU = OU.pendingByView.get(UU.id);
        if (jU?.has(nU)) return jU.delete(nU), void(pU = !0);
        const KU = OU.sentByView.get(UU.id);
        if (KU?.has(nU)) {
          KU.delete(nU);
          let jU = UU.changes.get(eU);
          void 0 === jU && (jU = new Map, UU.changes.set(eU, jU)), jU.set(nU, FU.DELETE)
        }
      })), pU
    }

    function Ej(UU, jU) {
      const eU = UU._stream?.pendingByView;
      if (void 0 === eU) return !1;
      for (const [nU, FU] of eU)
        if (FU.size > 0 && void 0 !== jU.activeViews.get(nU)?.deref()) return !0;
      return !1
    }

    function Bj(UU) {
      const jU = UU._stream;
      return void 0 !== jU && (jU.broadcastPending.size > 0 || jU.broadcastDeletes.size > 0)
    }

    function Zj(UU, jU, eU) {
      const nU = Nj(UU);
      let FU = nU.pendingByView.get(jU);
      void 0 === FU && (FU = new Set, nU.pendingByView.set(jU, FU)), FU.add(eU)
    }

    function rj(UU, jU) {
      const eU = UU._stream;
      void 0 !== eU && (eU.pendingByView.delete(jU), eU.sentByView.delete(jU), eU.priorityByView?.delete(jU))
    }
    const Yj = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function Ij(UU) {
      if (null == UU || "object" !== typeof UU) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: jU,
        max: eU
      } = UU;
      if ("number" !== typeof jU || "number" !== typeof eU || !(eU > jU) || !Number.isFinite(jU) || !Number.isFinite(eU)) throw new Error(`t.quantized(): require finite min < max (got min=${jU}, max=${eU}).`);
      const nU = UU.bits ?? 16;
      if (8 !== nU && 16 !== nU && 32 !== nU) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${nU}).`);
      const FU = UU.mode ?? "clamp";
      if ("clamp" !== FU && "wrap" !== FU) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(FU)}).`);
      const OU = "wrap" === FU,
        pU = Math.pow(2, nU);
      return {
        min: jU,
        max: eU,
        bits: nU,
        wrap: OU,
        wire: Yj[nU],
        range: eU - jU,
        span: OU ? pU : jU === -eU ? pU - 2 : pU - 1
      }
    }

    function Gj(UU) {
      return null !== UU && "object" === typeof UU && void 0 !== UU.quantized
    }

    function hj(UU, jU) {
      if (UU.wrap) {
        if (!Number.isFinite(jU)) return 0;
        const eU = UU.range;
        let nU = (jU - UU.min) % eU;
        nU < 0 && (nU += eU);
        const FU = UU.span;
        return Math.floor(nU / eU * FU + .5) % FU
      }
      if (jU !== jU) return 0;
      const eU = jU < UU.min ? UU.min : jU > UU.max ? UU.max : jU;
      return Math.floor((eU - UU.min) / UU.range * UU.span + .5)
    }

    function Vj(UU, jU) {
      return UU.min + jU / UU.span * UU.range
    }

    function yj(UU) {
      const jU = jj[UU.wire];
      return (eU, nU, FU) => jU(eU, hj(UU, nU), FU)
    }
    class ij {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(UU) {
        const jU = Object.getPrototypeOf(UU);
        if (jU !== Bn) {
          let eU = ij.inheritedTypes.get(jU);
          eU || (eU = new Set, ij.inheritedTypes.set(jU, eU)), eU.add(UU)
        }
      }
      static cache(UU) {
        let jU = ij.cachedContexts.get(UU);
        return jU || (jU = new ij(UU), ij.cachedContexts.set(UU, jU)), jU
      }
      constructor(UU) {
        UU && this.discoverTypes(UU)
      }
      has(UU) {
        return this.schemas.has(UU)
      }
      get(UU) {
        return this.types[UU]
      }
      add(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(UU) && (this.types[jU] = UU, null == UU[Symbol.metadata] && bj.initialize(UU), this.schemas.set(UU, jU), !0)
      }
      getTypeId(UU) {
        return this.schemas.get(UU)
      }
      discoverTypes(UU) {
        if (!this.add(UU)) return;
        ij.inheritedTypes.get(UU)?.forEach((UU => {
          this.discoverTypes(UU)
        }));
        let jU = UU;
        for (;
          (jU = Object.getPrototypeOf(jU)) && jU !== Bn && jU !== Function.prototype;) this.discoverTypes(jU);
        const eU = UU[Symbol.metadata];
        (eU[oU] || eU[IU]) && (this.hasFilters = !0);
        for (const nU in eU) {
          const UU = eU[nU].type;
          if ("string" !== typeof UU && !Gj(UU))
            if ("function" === typeof UU) this.discoverTypes(UU);
            else {
              const jU = Object.values(UU)[0];
              if ("string" === typeof jU) continue;
              this.discoverTypes(jU)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function gj(UU) {
      const jU = Cj(UU);
      return jU ? {
        complexTypeKlass: Hj[jU],
        childType: UU[jU]
      } : {
        complexTypeKlass: !1,
        childType: UU
      }
    }

    function Qj(UU, jU) {
      const eU = mj(UU),
        nU = Cj(eU),
        FU = nU && Cj(eU[nU]);
      if (FU) throw new Error(`${jU?`${jU}: `:""}@colyseus/schema: nested collections are not supported ("${nU}" of "${FU}"). Collections can only hold primitive types or Schema classes, wrap the inner ${FU} in a Schema class.`);
      return eU
    }

    function Cj(UU) {
      return "object" === typeof UU && null !== UU ? Object.keys(UU).find((UU => void 0 !== Hj[UU])) : void 0
    }

    function mj(UU) {
      if ("object" !== typeof UU || null === UU) return UU;
      if (Array.isArray(UU)) return {
        array: mj(UU[0])
      };
      const jU = function(UU) {
        const jU = Object.keys(UU),
          eU = jU.filter((UU => /\d+/.test(UU)));
        if (eU.length > 0 && eU.length === jU.length / 2 && UU[UU[eU[0]]] == eU[0]) return "number";
        if (jU.length > 0 && jU.every((jU => UU[jU] === jU))) return "string"
      }(UU);
      if (jU) return jU;
      if (Gj(UU)) return "string" === typeof UU.quantized.wire ? UU : {
        quantized: Ij(UU.quantized)
      };
      if (void 0 !== UU.type) return mj(UU.type);
      const eU = Cj(UU);
      return eU && (UU[eU] = mj(UU[eU])), UU
    }
    const kj = [XU, BU, ZU, rU, YU, IU, cU];

    function sj(UU, jU, eU) {
      UU[jU] || Object.defineProperty(UU, jU, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), UU[jU].push(eU)
    }
    const bj = {
        addField(UU, jU, eU, nU, FU) {
          if (jU >= 63) throw new Error(`Can't define field '${eU}'.\nSchema instances may only have up to 63 fields.`);
          UU[jU] = Object.assign(UU[jU] || {}, {
            type: nU,
            index: jU,
            name: eU
          }), Object.defineProperty(UU, LU, {
            value: UU[LU] || {},
            enumerable: !1,
            configurable: !0
          }), UU[LU][eU] = FU || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(UU, NU, {
            value: jU,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(UU, eU, {
            value: jU,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof UU[jU].type || Gj(UU[jU].type) || (void 0 === UU[XU] && Object.defineProperty(UU, XU, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), UU[XU].push(jU));
          const OU = UU[jU].type;
          if (OU && "object" === typeof OU && void 0 !== OU.stream) {
            if (void 0 !== OU.array) throw new Error(Sj);
            UU[jU].stream = !0, UU[IU] || Object.defineProperty(UU, IU, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), UU[IU].includes(jU) || UU[IU].push(jU);
            const FU = nU?.priority;
            "function" === typeof FU && bj.setStreamPriority(UU, eU, FU)
          }
        },
        setTag(UU, jU, eU) {
          const nU = UU[jU];
          if (UU[nU].tag = eU, UU[oU] || (Object.defineProperty(UU, oU, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(UU, EU, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), UU[oU].push(nU), eU < 0) UU[EU][eU] || (UU[EU][eU] = []), UU[EU][eU].push(nU);
          else
            for (let FU = eU; FU > 0; FU &= FU - 1) {
              const jU = FU & -FU;
              UU[EU][jU] || (UU[EU][jU] = []), UU[EU][jU].push(nU)
            }
        },
        setUnreliable(UU, jU) {
          const eU = UU[jU];
          if ("string" !== typeof UU[eU].type) throw new Error(`@unreliable cannot be applied to ref-type field "${jU}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          UU[eU].unreliable = !0, UU[BU] || Object.defineProperty(UU, BU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[BU].push(eU)
        },
        setPatchOnly(UU, jU) {
          const eU = UU[jU];
          if (UU[eU].fullStateOnly) throw new Error(`field "${jU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          UU[eU].patchOnly = !0, sj(UU, ZU, eU), sj(UU, rU, eU)
        },
        setDeprecated(UU, jU) {
          const eU = UU[jU];
          UU[eU].deprecated = !0, sj(UU, rU, eU), Object.defineProperty(UU, eU, {
            value: UU[eU],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(UU, jU) {
          const eU = UU[jU];
          if (UU[eU].patchOnly) throw new Error(`field "${jU}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          UU[eU].fullStateOnly = !0, sj(UU, YU, eU)
        },
        setStream(UU, jU) {
          const eU = UU[jU];
          UU[eU].stream = !0, UU[IU] || Object.defineProperty(UU, IU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[IU].push(eU)
        },
        setStreamPriority(UU, jU, eU) {
          const nU = UU[jU];
          UU[GU] || Object.defineProperty(UU, GU, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), UU[GU][nU] = eU
        },
        getStreamPriority: (UU, jU) => UU?.[GU]?.[jU],
        defineField(UU, jU, eU, nU, FU) {
          const OU = Qj(FU, `${UU.name}.${nU}`),
            {
              complexTypeKlass: pU,
              childType: KU
            } = gj(OU);
          bj.addField(jU, eU, nU, OU, Ln(nU, eU, KU, pU)), jU[LU][nU] && Object.defineProperty(UU.prototype, nU, jU[LU][nU]), ("string" === typeof OU || Gj(OU)) && (jU[cU] || Object.defineProperty(jU, cU, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), jU[cU][eU] = "string" === typeof OU ? jj[OU] : yj(OU.quantized))
        },
        setFields(UU, jU) {
          const eU = UU.prototype.constructor;
          ij.register(eU);
          const nU = Object.getPrototypeOf(eU),
            FU = nU && nU[Symbol.metadata],
            OU = bj.initialize(eU);
          eU[TU] || (eU[TU] = Bn[TU]), eU[wU] || (eU[wU] = Bn[wU]), eU[qU] || (eU[qU] = Bn[qU]), eU.prototype.toJSON || (eU.prototype.toJSON = Bn.prototype.toJSON);
          let pU = OU[NU] ?? (FU && FU[NU]) ?? -1;
          pU++, OU[cU] || Object.defineProperty(OU, cU, {
            value: FU?.[cU] ? [...FU[cU]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const KU in jU) {
            if (void 0 !== OU[KU]) throw new Error(`@colyseus/schema: Duplicate '${KU}' definition on '${eU.name||"(anonymous)"}'.`);
            bj.defineField(eU, OU, pU, KU, jU[KU]), pU++
          }
          return UU
        },
        isDeprecated: (UU, jU) => !0 === UU[jU].deprecated,
        initialize(UU) {
          const jU = Object.getPrototypeOf(UU),
            eU = jU[Symbol.metadata];
          let nU = UU[Symbol.metadata] ?? Object.create(null);
          if (jU !== Bn && nU === eU && (nU = Object.create(null), eU)) {
            Object.setPrototypeOf(nU, eU), Object.defineProperty(nU, NU, {
              value: eU[NU],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== eU[oU] && (Object.defineProperty(nU, oU, {
              value: [...eU[oU]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(nU, EU, {
              value: {
                ...eU[EU]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const UU of kj) {
              const jU = eU[UU];
              void 0 !== jU && Object.defineProperty(nU, UU, {
                value: [...jU],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(nU, LU, {
              value: {
                ...eU[LU]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(UU, Symbol.metadata, {
            value: nU,
            writable: !1,
            configurable: !0
          }), nU
        },
        isValidInstance: UU => UU.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(UU.constructor[Symbol.metadata], NU),
        getFields(UU) {
          const jU = UU[Symbol.metadata],
            eU = {};
          for (let nU = 0; nU <= jU[NU]; nU++) eU[jU[nU].name] = jU[nU].type;
          return eU
        },
        hasViewTagAtIndex: (UU, jU) => UU?.[oU]?.includes(jU),
        hasUnreliableAtIndex: (UU, jU) => UU?.[BU]?.includes(jU),
        hasPatchOnlyAtIndex: (UU, jU) => UU?.[ZU]?.includes(jU),
        hasFullStateOnlyAtIndex: (UU, jU) => UU?.[YU]?.includes(jU),
        hasStreamAtIndex: (UU, jU) => UU?.[IU]?.includes(jU)
      },
      Mj = (UU, jU, eU) => UU(jU, eU);
    class xj {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(UU) {
        this.ops = new Uint8Array(Math.max(UU + 1, 1))
      }
      record(UU, jU) {
        const eU = this.ops[UU];
        0 === eU ? this.ops[UU] = jU : (eU === FU.DELETE || eU === FU.ADD && jU === FU.DELETE_AND_ADD) && (this.ops[UU] = FU.DELETE_AND_ADD), UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      recordDelete(UU, jU) {
        this.ops[UU] = jU, UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      recordRaw(UU, jU) {
        this.record(UU, jU)
      }
      operationAt(UU) {
        const jU = this.ops[UU];
        return 0 === jU ? void 0 : jU
      }
      setOperationAt(UU, jU) {
        this.ops[UU] = jU
      }
      forEach(UU) {
        this.forEachWithCtx(UU, Mj)
      }
      forEachWithCtx(UU, jU) {
        let eU = this.dirtyLow,
          nU = this.dirtyHigh;
        const FU = this.ops;
        for (; 0 !== eU;) {
          const nU = eU & -eU,
            OU = 31 - Math.clz32(nU);
          eU ^= nU, jU(UU, OU, FU[OU])
        }
        for (; 0 !== nU;) {
          const eU = nU & -nU,
            OU = 31 - Math.clz32(eU) + 32;
          nU ^= eU, jU(UU, OU, FU[OU])
        }
      }
      size() {
        return Pj(this.dirtyLow) + Pj(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class vj {
      aY = new Map;
      pureOps = [];
      record(UU, jU) {
        const eU = this.aY.get(UU);
        void 0 === eU ? this.aY.set(UU, jU) : (eU === FU.DELETE || eU === FU.ADD && jU === FU.DELETE_AND_ADD) && this.aY.set(UU, FU.DELETE_AND_ADD)
      }
      recordDelete(UU, jU) {
        this.aY.set(UU, jU)
      }
      recordRaw(UU, jU) {
        this.aY.set(UU, jU)
      }
      recordPure(UU) {
        this.pureOps.push([this.aY.size, UU])
      }
      operationAt(UU) {
        return this.aY.get(UU)
      }
      setOperationAt(UU, jU) {
        this.aY.has(UU) && this.aY.set(UU, jU)
      }
      forEach(UU) {
        this.forEachWithCtx(UU, Mj)
      }
      forEachWithCtx(UU, jU) {
        const eU = this.pureOps;
        if (eU.length > 0) {
          let nU = 0,
            FU = 0;
          for (const [OU, pU] of this.aY) {
            for (; nU < eU.length && eU[nU][0] <= FU;) {
              const FU = eU[nU++][1];
              jU(UU, -FU, FU)
            }
            jU(UU, OU, pU), FU++
          }
          for (; nU < eU.length;) {
            const FU = eU[nU++][1];
            jU(UU, -FU, FU)
          }
        } else
          for (const [nU, FU] of this.aY) jU(UU, nU, FU)
      }
      size() {
        return this.aY.size + this.pureOps.length
      }
      has() {
        return this.aY.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.aY.clear(), this.pureOps.length = 0
      }
      shift(UU) {
        const jU = new Map;
        for (const [eU, nU] of this.aY) jU.set(eU + UU, nU);
        this.aY = jU
      }
    }

    function Pj(UU) {
      return 16843009 * ((UU = (858993459 & (UU -= UU >>> 1 & 1431655765)) + (UU >>> 2 & 858993459)) + (UU >>> 4) & 252645135) >>> 24
    }

    function dj(UU) {
      if (void 0 === UU) return 0;
      let jU = 0;
      for (let eU = 0, nU = UU.length; eU < nU; eU++) {
        const nU = UU[eU];
        nU < 32 && (jU |= 1 << nU)
      }
      return jU
    }

    function Ue(UU) {
      const jU = UU.constructor;
      if (Object.prototype.hasOwnProperty.call(jU, SU)) return jU[SU];
      const eU = jU[Symbol.metadata],
        nU = bj.isValidInstance(UU),
        FU = (eU?.[oU]?.length ?? 0) > 0,
        OU = function(UU) {
          const jU = [],
            eU = [],
            nU = [],
            FU = [],
            OU = UU?.[NU];
          if (void 0 === OU) return {
            names: jU,
            types: eU,
            tags: nU,
            encoders: FU
          };
          const pU = UU[cU];
          for (let KU = 0; KU <= OU; KU++) {
            const OU = UU[KU];
            void 0 !== OU ? (jU[KU] = OU.name, eU[KU] = OU.type, nU[KU] = OU.tag, FU[KU] = pU?.[KU]) : (jU[KU] = void 0, eU[KU] = void 0, nU[KU] = void 0, FU[KU] = void 0)
          }
          return {
            names: jU,
            types: eU,
            tags: nU,
            encoders: FU
          }
        }(eU),
        pU = nU && !FU ? void 0 : jU[uU],
        KU = {
          encoder: jU[wU],
          filter: pU,
          metadata: eU,
          isSchema: nU,
          filterBitmask: nU ? dj(eU?.[oU]) : 0,
          hasAnyFullStateOnly: (eU?.[YU]?.length ?? 0) > 0,
          hasAnyUnreliable: (eU?.[BU]?.length ?? 0) > 0,
          hasAnyStream: (eU?.[IU]?.length ?? 0) > 0,
          hasAnyView: FU,
          fullStateOnlyBitmask: dj(eU?.[YU]),
          unreliableBitmask: dj(eU?.[BU]),
          streamBitmask: dj(eU?.[IU]),
          names: OU.names,
          types: OU.types,
          tags: OU.tags,
          encoders: OU.encoders
        };
      return Object.defineProperty(jU, SU, {
        value: KU,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), KU
    }

    function je(UU, jU) {
      if (void 0 !== UU.parentRef && jU(UU.parentRef, UU._parentIndex)) return !0;
      for (let eU = UU.extraParents; void 0 !== eU; eU = eU.next)
        if (jU(eU.ref, eU.index)) return !0;
      return !1
    }
    const ee = (UU, jU) => {
        UU.isFieldUnreliable(jU) ? UU.ensureUnreliableRecorder().record(jU, FU.ADD) : UU.record(jU, FU.ADD)
      },
      ne = (UU, jU) => UU(jU);

    function Fe(UU, jU, eU) {
      const nU = UU.refTarget;
      if (void 0 !== nU[aU]) {
        if (UU.isPatchOnly) return;
        if (Array.isArray(nU.items)) {
          const UU = nU.items;
          for (let nU = 0, FU = UU.length; nU < FU; nU++) void 0 !== UU[nU] && eU(jU, nU)
        } else if (void 0 !== nU.journal)
          for (const [UU, FU] of nU.journal.keyByIndex) nU.$items.has(FU) && eU(jU, UU);
        else if (void 0 !== nU.$items)
          for (const UU of nU.$items.keys()) eU(jU, UU)
      } else {
        const FU = UU.metadata;
        if (!FU) return;
        const OU = FU[NU] ?? -1,
          pU = FU[rU],
          KU = UU.encDescriptor.names;
        for (let UU = 0; UU <= OU; UU++) {
          const FU = KU[UU];
          if (void 0 === FU) continue;
          if (pU && pU.includes(UU)) continue;
          const OU = nU[FU];
          void 0 !== OU && null !== OU && eU(jU, UU)
        }
      }
    }

    function Oe(UU, jU, eU, nU) {
      ! function(UU, jU, eU) {
        if (!jU) return;
        const nU = jU[WU],
          FU = !nU._isSchema;
        let OU;
        FU ? (jU = nU.parent, eU = nU.parentIndex, OU = jU?.[WU].metadata) : OU = nU.metadata;
        const pU = (OU?.[ZU]?.includes(eU) ? Se : 0) | (OU?.[YU]?.includes(eU) ? ce : 0),
          KU = nU.flags & oe | pU,
          TU = UU.flags;
        UU.flags = TU | KU;
        KU & ~TU & ce && (UU.reset(), UU.unreliableRecorder?.reset());
        const wU = UU.root?.types;
        if (!wU?.hasFilters) return;
        const qU = OU?.[oU]?.includes(eU) ?? !1,
          uU = OU?.[IU]?.includes(eU) ?? !1,
          AU = nU.isFiltered || qU || uU;
        if (UU.isFiltered = AU, uU && !FU) {
          UU.isStreamCollection = !0;
          const jU = Nj(UU.ref);
          if (void 0 === jU.priority) {
            const UU = bj.getStreamPriority(OU, eU);
            void 0 !== UU && (jU.priority = UU)
          }
          UU.root?.registerStream(UU.ref)
        }
        if (AU) {
          const jU = Ke(UU);
          UU.isVisibilitySharedWithParent = nU.isFiltered && jU && !uU && (!qU || FU && OU[eU].tag !== Wn)
        }
      }(UU, jU, eU), UU.isFullStateOnly || (UU.has() && UU.root?.enqueueChangeTree(UU), UU.unreliableRecorder?.has() && UU.root?.enqueueUnreliable(UU), UU.has() || UU.unreliableRecorder?.has() || UU.root?.enqueueChangeTree(UU))
    }

    function pe(UU) {
      const jU = UU.pendingFilterRefresh;
      for (let eU = 0; eU < jU.length; eU++) {
        const UU = jU[eU];
        0 !== (UU.flags & Xe) && Te(UU)
      }
      jU.length = 0
    }

    function Ke(UU) {
      return UU._isSchema || "string" !== typeof UU.refTarget[aU]
    }

    function Te(UU) {
      UU.flags &= ~Xe;
      const jU = UU.root;
      if (void 0 === jU || void 0 === UU.parentRef) return;
      const eU = Ke(UU);
      let nU = le(UU, UU.parentRef, UU._parentIndex, eU);
      for (let OU = UU.extraParents; void 0 !== OU && nU !== Ae; OU = OU.next) nU |= le(UU, OU.ref, OU.index, eU);
      if (0 === nU) return;
      UU.isVisibilitySharedWithParent = 0 !== (nU & ue);
      const FU = 0 === (nU & qe);
      FU !== UU.isFiltered && (UU.isFiltered = FU, FU || UU.isFullStateOnly || (UU.forEachLiveWithCtx(UU, ee), UU.has() && jU.enqueueChangeTree(UU), UU.unreliableRecorder?.has() && jU.enqueueUnreliable(UU)), UU.forEachChildWithCtx(UU, Je))
    }
    const we = 1,
      qe = 2,
      ue = 4,
      Ae = we | qe | ue;

    function le(UU, jU, eU, nU) {
      const FU = jU[WU];
      if (FU.root !== UU.root || ! function(UU, jU, eU) {
          const nU = jU.refTarget;
          if (jU.isArray) {
            const jU = nU.items,
              FU = jU[eU];
            if (void 0 !== FU && FU[WU] === UU) return !0;
            for (let eU = 0, nU = jU.length; eU < nU; eU++) {
              const nU = jU[eU];
              if (void 0 !== nU && nU[WU] === UU) return !0
            }
            return !1
          }
          const FU = jU.getValue(eU);
          return void 0 !== FU && FU[WU] === UU
        }(UU, FU, eU)) return 0;
      FU.flags & Xe && Te(FU);
      let OU = we;
      if (FU._isSchema) {
        void 0 !== FU.encDescriptor.tags[eU] || FU.isFieldStream(eU) || (FU.isFiltered ? nU && (OU |= ue) : OU |= qe)
      } else if (FU.isFiltered) {
        if (nU && !FU.isStreamCollection) {
          const UU = FU.parent?.[WU];
          (UU?._isSchema ? UU.encDescriptor.tags[FU.parentIndex] : void 0) !== Wn && (OU |= ue)
        }
      } else OU |= qe;
      return OU
    }
    const Je = (UU, jU, eU) => {
      Te(jU)
    };

    function We(UU, jU, eU, nU) {
      if (UU.addParent(jU, nU), !eU) return;
      const FU = eU.add(UU);
      eU !== UU.root && (UU.root = eU, Oe(UU, jU, nU));
      const OU = jU?.[WU];
      if (void 0 !== OU && void 0 !== OU.subscribedViews && void 0 !== jU[aU] && function(UU, jU, eU, nU) {
          const FU = UU.subscribedViews;
          if (void 0 === FU) return;
          const OU = UU.isStreamCollection,
            pU = OU ? UU.ref : void 0,
            KU = OU ? void 0 : eU[WU];
          for (let TU = 0, wU = FU.length; TU < wU; TU++) {
            let UU = FU[TU];
            for (; 0 !== UU;) {
              const eU = UU & -UU;
              UU ^= eU;
              const wU = 32 * TU + (31 - Math.clz32(eU)),
                qU = nU.activeViews.get(wU),
                uU = qU?.deref();
              void 0 !== uU ? OU ? Zj(pU, wU, jU) : void 0 !== KU && uU.markVisible(KU) : FU[TU] &= ~eU
            }
          }
        }(OU, nU, UU.ref, eU), FU) {
        let jU = te[He];
        void 0 === jU && (jU = {
          parentRef: void 0,
          root: void 0
        }, te[He] = jU), jU.parentRef = UU.ref, jU.root = eU, He++, ze(UU, jU, De), He--
      }
    }

    function ae(UU, jU, eU) {
      UU(jU, eU)
    }

    function ze(UU, jU, eU) {
      const nU = UU.refTarget;
      if (nU[aU]) {
        if ("string" !== typeof nU[aU]) {
          const UU = nU.items;
          if (void 0 !== UU)
            for (let nU = 0, FU = UU.length; nU < FU; nU++) {
              const FU = UU[nU];
              FU && eU(jU, FU[WU], nU)
            } else {
              const UU = nU.$items,
                FU = nU._collectionIndexes;
              for (const nU of UU.keys()) {
                const OU = UU.get(nU);
                OU && eU(jU, OU[WU], FU?.[nU] ?? nU)
              }
            }
        }
      } else {
        const FU = UU.metadata,
          OU = FU?.[XU];
        if (!OU) return;
        const pU = UU.encDescriptor.names;
        for (let UU = 0, KU = OU.length; UU < KU; UU++) {
          const FU = OU[UU],
            KU = nU[pU[FU]];
          KU && eU(jU, KU[WU], FU)
        }
      }
    }

    function fe(UU, jU, eU) {
      jU.root !== UU ? jU.setRoot(UU) : UU.add(jU)
    }
    const te = [];
    let He = 0;

    function De(UU, jU, eU) {
      if (jU.root === UU.root) return UU.root.add(jU), void UU.root.moveNextToParent(jU);
      jU.setParent(UU.parentRef, UU.root, eU)
    }

    function Re(UU, jU, eU) {
      const nU = (3 & eU) << 3;
      return eU < 4 ? UU >>> nU & 255 : jU >>> nU & 255
    }
    const Le = (UU, jU, eU) => UU(jU, eU);
    const Se = 16,
      ce = 32,
      Ne = 128,
      Xe = 256,
      oe = Se | ce;
    class Ee {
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
      set isFiltered(UU) {
        this.flags = UU ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(UU) {
        this.flags = UU ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(UU) {
        this.flags = UU ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(UU) {
        this.flags = UU ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & Se)
      }
      set isPatchOnly(UU) {
        this.flags = UU ? this.flags | Se : this.flags & ~Se
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & ce)
      }
      set isFullStateOnly(UU) {
        this.flags = UU ? this.flags | ce : this.flags & ~ce
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(UU) {
        this.flags = UU ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & Ne)
      }
      set needsRestage(UU) {
        this.flags = UU ? this.flags | Ne : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new xj(this.metadata?.[NU] ?? 0) : new vj), this.unreliableRecorder
      }
      isFieldUnreliable(UU) {
        const jU = this.encDescriptor;
        return !!jU.hasAnyUnreliable && (UU < 32 ? 0 !== (jU.unreliableBitmask & 1 << UU) : bj.hasUnreliableAtIndex(this.metadata, UU))
      }
      isFieldFullStateOnly(UU) {
        if (this.isFullStateOnly) return !0;
        const jU = this.encDescriptor;
        return !!jU.hasAnyFullStateOnly && (UU < 32 ? 0 !== (jU.fullStateOnlyBitmask & 1 << UU) : bj.hasFullStateOnlyAtIndex(this.metadata, UU))
      }
      isFieldStream(UU) {
        const jU = this.encDescriptor;
        return !!jU.hasAnyStream && (UU < 32 ? 0 !== (jU.streamBitmask & 1 << UU) : bj.hasStreamAtIndex(this.metadata, UU))
      }
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
        this.ref = UU, this.refTarget = jU;
        const eU = Ue(UU);
        this.encDescriptor = eU, this.metadata = eU.metadata;
        const nU = eU.isSchema;
        if (this._isSchema = nU, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, nU) {
          const UU = this.metadata?.[NU] ?? 0;
          UU > 7 && (this.ops = new Uint8Array(UU + 1))
        } else this.collDirty = new Map
      }
      _opAt(UU) {
        const jU = this.ops;
        if (void 0 !== jU) return jU[UU];
        const eU = (3 & UU) << 3;
        return UU < 4 ? this.opsLow >>> eU & 255 : this.opsHigh >>> eU & 255
      }
      _opPut(UU, jU) {
        const eU = this.ops;
        if (void 0 !== eU) return void(eU[UU] = jU);
        const nU = (3 & UU) << 3,
          FU = ~(255 << nU);
        UU < 4 ? this.opsLow = this.opsLow & FU | jU << nU : this.opsHigh = this.opsHigh & FU | jU << nU
      }
      _markDirty(UU) {
        UU < 32 ? this.dirtyLow |= 1 << UU : this.dirtyHigh |= 1 << UU - 32
      }
      record(UU, jU) {
        if (this._isSchema) {
          const eU = this._opAt(UU);
          0 === eU ? this._opPut(UU, jU) : (eU === FU.DELETE || eU === FU.ADD && jU === FU.DELETE_AND_ADD) && this._opPut(UU, FU.DELETE_AND_ADD), this._markDirty(UU)
        } else {
          const eU = this.collDirty,
            nU = eU.get(UU);
          let OU;
          OU = void 0 === nU ? jU : nU === FU.DELETE || nU === FU.ADD && jU === FU.DELETE_AND_ADD ? FU.DELETE_AND_ADD : nU, eU.set(UU, OU)
        }
      }
      recordDelete(UU, jU) {
        this._isSchema ? (this._opPut(UU, jU), this._markDirty(UU)) : this.collDirty.set(UU, jU)
      }
      recordRaw(UU, jU) {
        this._isSchema ? (this._opPut(UU, jU), this._markDirty(UU)) : this.collDirty.set(UU, jU)
      }
      recordPure(UU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, UU])
      }
      operationAt(UU) {
        if (this._isSchema) {
          const jU = this._opAt(UU);
          return 0 === jU ? void 0 : jU
        }
        return this.collDirty.get(UU)
      }
      setOperationAt(UU, jU) {
        if (this._isSchema) this._opPut(UU, jU);
        else {
          const eU = this.collDirty;
          eU.has(UU) && eU.set(UU, jU)
        }
      }
      forEach(UU) {
        this.forEachWithCtx(UU, Le)
      }
      forEachWithCtx(UU, jU) {
        if (this._isSchema) {
          let eU = this.dirtyLow,
            nU = this.dirtyHigh;
          const FU = this.ops;
          if (void 0 !== FU) {
            for (; 0 !== eU;) {
              const nU = eU & -eU,
                OU = 31 - Math.clz32(nU);
              eU ^= nU, jU(UU, OU, FU[OU])
            }
            for (; 0 !== nU;) {
              const eU = nU & -nU,
                OU = 31 - Math.clz32(eU) + 32;
              nU ^= eU, jU(UU, OU, FU[OU])
            }
          } else {
            const nU = this.opsLow,
              FU = this.opsHigh;
            for (; 0 !== eU;) {
              const OU = eU & -eU,
                pU = 31 - Math.clz32(OU);
              eU ^= OU, jU(UU, pU, Re(nU, FU, pU))
            }
          }
          return
        }
        const eU = this.collDirty,
          nU = this.collPureOps;
        if (void 0 !== nU && nU.length > 0) {
          let FU = 0,
            OU = 0;
          for (const [pU, KU] of eU) {
            for (; FU < nU.length && nU[FU][0] <= OU;) {
              const eU = nU[FU++][1];
              jU(UU, -eU, eU)
            }
            jU(UU, pU, KU), OU++
          }
          for (; FU < nU.length;) {
            const eU = nU[FU++][1];
            jU(UU, -eU, eU)
          }
        } else
          for (const [FU, OU] of eU) jU(UU, FU, OU)
      }
      size() {
        return this._isSchema ? Pj(this.dirtyLow) + Pj(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(UU, jU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const eU = this.collDirty,
          nU = new Map,
          OU = !this.paused && !this.isFullStateOnly;
        if (UU > 0)
          for (const [FU, pU] of eU) FU < UU && nU.set(FU, pU);
        if (OU)
          for (let pU = 0; pU < jU; pU++) nU.set(UU + pU, FU.ADD);
        for (const [FU, pU] of eU) FU >= UU && nU.set(FU + jU, pU);
        this.collDirty = nU, OU && this.root?.enqueueChangeTree(this)
      }
      removeAt(UU, jU) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const eU = this.collDirty,
          nU = UU + jU;
        let FU = !1;
        for (const pU of eU.keys())
          if (pU >= nU) {
            FU = !0;
            break
          } if (!FU) {
          for (let jU = UU; jU < nU; jU++) eU.delete(jU);
          return
        }
        const OU = new Map;
        for (const [pU, KU] of eU) pU < UU ? OU.set(pU, KU) : pU >= nU && OU.set(pU - jU, KU);
        this.collDirty = OU
      }
      unshift(UU) {
        this.insertAt(0, UU)
      }
      setRoot(UU) {
        ! function(UU, jU) {
          UU.root = jU;
          const eU = jU.add(UU);
          Oe(UU, UU.parent, UU.parentIndex), eU && ze(UU, jU, fe)
        }(this, UU)
      }
      setParent(UU, jU, eU) {
        We(this, UU, jU, eU)
      }
      forEachChild(UU) {
        ze(this, UU, ae)
      }
      forEachChildWithCtx(UU, jU) {
        ze(this, UU, jU)
      }
      forEachLive(UU) {
        Fe(this, UU, ne)
      }
      forEachLiveWithCtx(UU, jU) {
        Fe(this, UU, jU)
      }
      operation(UU) {
        this.paused || this.isFullStateOnly || (this.recordPure(UU), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(UU, jU, eU) {
        if (!this.paused && !this.isFieldFullStateOnly(UU)) {
          if (this.isFieldUnreliable(UU) && !this.isNew) {
            const nU = this.ensureUnreliableRecorder();
            return eU ? nU.recordRaw(UU, jU) : nU.record(UU, jU), void this.root?.enqueueUnreliable(this)
          }
          eU ? this.recordRaw(UU, jU) : this.record(UU, jU), this.root?.enqueueChangeTree(this)
        }
      }
      change(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU.ADD;
        this._routeAndRecord(UU, jU, !1)
      }
      indexedOperation(UU, jU) {
        this._routeAndRecord(UU, jU, !0)
      }
      getChange(UU) {
        return this.operationAt(UU)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(UU) {
        const jU = this.paused;
        this.paused = !0;
        try {
          return UU()
        } finally {
          this.paused = jU
        }
      }
      markDirty(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU.ADD;
        const eU = this.paused;
        this.paused = !1;
        try {
          this.change(UU, jU)
        } finally {
          this.paused = eU
        }
      }
      getValue(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[AU](UU, jU)
      }
      delete(UU, jU) {
        if (void 0 === UU) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${UU}'`)
          } catch (TF) {
            console.warn(TF)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(UU)) return this.getValue(UU);
        const eU = this.isFieldUnreliable(UU) && !this.isNew;
        eU ? this.ensureUnreliableRecorder().recordDelete(UU, jU ?? FU.DELETE) : this.recordDelete(UU, jU ?? FU.DELETE);
        const nU = this.getValue(UU);
        return nU && nU[WU] && this.root?.remove(nU[WU]), eU ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), nU
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[fU]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[fU]?.()
      }
      discard() {
        this._isSchema || this.refTarget[fU]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const UU = UU => {
          if (UU < 0) return;
          const jU = this.getValue(UU);
          jU && jU[WU] && jU[WU].discardAll()
        };
        this.forEach(UU), this.unreliableRecorder?.forEach(UU), this.discard()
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
      addParent(UU, jU) {
        ! function(UU, jU, eU) {
          if (UU.parentRef) {
            if (UU.parentRef[WU] === jU[WU]) return void(UU._parentIndex = eU);
            if (je(UU, ((UU, eU) => UU[WU] === jU[WU]))) return void(UU._parentIndex = eU)
          }
          void 0 === UU.parentRef ? (UU.parentRef = jU, UU._parentIndex = eU) : (UU.extraParents = {
            ref: UU.parentRef,
            index: UU._parentIndex,
            next: UU.extraParents
          }, UU.parentRef = jU, UU._parentIndex = eU)
        }(this, UU, jU)
      }
      setParentIndex(UU, jU) {
        ! function(UU, jU, eU) {
          if (void 0 !== UU.extraParents)
            if (UU.parentRef[WU] !== jU[WU]) {
              for (let nU = UU.extraParents; void 0 !== nU; nU = nU.next)
                if (nU.ref[WU] === jU[WU]) return void(nU.index = eU)
            } else UU._parentIndex = eU;
          else UU._parentIndex = eU
        }(this, UU, jU)
      }
      removeParent() {
        return function(UU, jU) {
          if (UU.parentRef && UU.parentRef[WU] === jU[WU]) return UU.extraParents ? (UU.parentRef = UU.extraParents.ref, UU._parentIndex = UU.extraParents.index, UU.extraParents = UU.extraParents.next) : (UU.parentRef = void 0, UU._parentIndex = void 0), !0;
          let eU = UU.extraParents,
            nU = null;
          for (; eU;) {
            if (eU.ref[WU] === jU[WU]) return nU ? nU.next = eU.next : UU.extraParents = eU.next, !0;
            nU = eU, eU = eU.next
          }
          return void 0 === UU.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(UU) {
        return function(UU, jU) {
          if (void 0 !== UU.parentRef && jU(UU.parentRef, UU._parentIndex)) return {
            ref: UU.parentRef,
            index: UU._parentIndex
          };
          for (let eU = UU.extraParents; void 0 !== eU; eU = eU.next)
            if (jU(eU.ref, eU.index)) return {
              ref: eU.ref,
              index: eU.index
            }
        }(this, UU)
      }
      hasParent(UU) {
        return je(this, UU)
      }
      indexInParent(UU) {
        return function(UU, jU) {
          if (UU.parentRef && UU.parentRef[WU] === jU[WU]) return UU._parentIndex;
          for (let eU = UU.extraParents; void 0 !== eU; eU = eU.next)
            if (eU.ref[WU] === jU[WU]) return eU.index
        }(this, UU)
      }
      getAllParents() {
        return function(UU) {
          const jU = [];
          UU.parentRef && jU.push({
            ref: UU.parentRef,
            index: UU._parentIndex
          });
          let eU = UU.extraParents;
          for (; eU;) jU.push({
            ref: eU.ref,
            index: eU.index
          }), eU = eU.next;
          return jU
        }(this)
      }
    }
    class Be {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(UU) {
        this.ref = UU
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
      untracked(UU) {
        return UU()
      }
      markDirty() {}
      forEachChild(UU) {
        const jU = this.ref;
        if (jU[aU]) {
          if ("string" !== typeof jU[aU])
            for (const [eU, nU] of jU.entries()) nU && UU(nU[WU], jU._collectionIndexes?.[eU] ?? eU);
          return
        }
        const eU = jU.constructor,
          nU = eU?.[Symbol.metadata];
        if (!nU) return;
        const FU = nU[XU] ?? [];
        for (let OU = 0; OU < FU.length; OU++) {
          const eU = FU[OU],
            pU = jU[nU[eU].name];
          pU && UU(pU[WU], eU)
        }
      }
      forEachChildWithCtx(UU, jU) {
        this.forEachChild(((eU, nU) => jU(UU, eU, nU)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function Ze(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU;
      var eU;
      Object.defineProperty(UU, WU, {
        value: (eU = jU, new Be(eU)),
        enumerable: !1,
        writable: !0
      })
    }

    function re(UU, jU, eU, nU, OU, pU, TU) {
      void 0 !== TU ? TU(jU, nU, pU) : "string" === typeof eU ? jj[eU]?.(jU, nU, pU) : null != eU[Symbol.metadata] ? (jj.number(jU, nU[KU], pU), (OU & FU.ADD) === FU.ADD && UU.tryEncodeTypeId(jU, eU, nU.constructor, pU)) : jj.number(jU, nU[KU], pU)
    }
    const Ye = function(UU, jU, eU, nU, OU, pU, KU, TU) {
        if (jU[pU.offset++] = 255 & (nU | OU), OU === FU.DELETE) return;
        const wU = eU.encDescriptor,
          qU = eU.ref,
          uU = qU[DU][nU] ?? qU[wU.names[nU]];
        re(UU, jU, wU.types[nU], uU, OU, pU, wU.encoders[nU])
      },
      Ie = function(UU, jU, eU, nU, OU, pU) {
        if (jU[pU.offset++] = 255 & OU, jj.number(jU, nU, pU), OU === FU.DELETE) return;
        const KU = eU.ref;
        if ((OU & FU.ADD) === FU.ADD) {
          const UU = KU.$indexes.get(nU);
          jj.string(jU, UU, pU)
        }
        re(UU, jU, KU[aU], KU[AU](nU), OU, pU)
      },
      Ge = function(UU, jU, eU, nU, OU, pU) {
        if (jU[pU.offset++] = 255 & OU, jj.number(jU, nU, pU), OU === FU.DELETE) return;
        const KU = eU.ref;
        re(UU, jU, KU[aU], KU[AU](nU), OU, pU)
      },
      he = function(UU, jU, eU, nU, OU, pU) {
        const KU = eU.ref;
        (OU & FU.ADD) === FU.ADD && "function" === typeof KU.set ? Ie(UU, jU, eU, nU, OU, pU) : Ge(UU, jU, eU, nU, OU, pU)
      },
      Ve = function(UU, jU, eU, nU, OU, pU, TU, wU) {
        const qU = eU.refTarget,
          uU = qU[aU],
          lU = "string" !== typeof uU;
        let JU;
        if (wU && eU.isFiltered && lU) {
          const UU = qU.tmpItems[nU];
          if (!UU) return;
          if (JU = UU[KU], OU === FU.DELETE) OU = FU.DELETE_BY_REFID;
          else if ((OU & FU.ADD) === FU.ADD) OU = FU.ADD_BY_REFID;
          else if ((OU & FU.MOVE) === FU.MOVE) return
        } else if (OU === FU.DELETE && lU) {
          const UU = qU.tmpItems[nU];
          if (!UU) return;
          JU = UU[KU], OU = FU.DELETE_BY_REFID
        } else JU = nU;
        if (jU[pU.offset++] = 255 & OU, jj.number(jU, JU, pU), OU === FU.DELETE || OU === FU.DELETE_BY_REFID) return;
        re(UU, jU, uU, qU[AU](nU, TU), OU, pU)
      };

    function ye(UU, jU, eU, nU, OU, pU, TU) {
      const wU = UU.resyncVisited;
      let qU = wU.get(UU.currentRefId);
      if (void 0 === qU && wU.set(UU.currentRefId, qU = new Set), qU.add(nU), void 0 !== OU && eU === FU.ADD && OU !== pU) {
        const eU = OU[KU];
        void 0 !== eU && (UU.root.removeRef(eU), TU?.push({
          ref: jU,
          refId: UU.currentRefId,
          op: FU.DELETE,
          dynamicIndex: nU,
          value: void 0,
          previousValue: OU
        }))
      }
    }

    function ie(UU, jU, eU, nU) {
      const FU = jU[KU];
      if (void 0 === FU || eU.has(FU)) return;
      eU.add(FU);
      const OU = jU.constructor[Symbol.metadata],
        pU = OU?.[XU];
      if (void 0 === pU) return;
      const TU = OU[ZU];
      for (let KU = 0; KU < pU.length; KU++) {
        const FU = pU[KU];
        if (void 0 !== TU && TU.includes(FU)) continue;
        const wU = OU[FU],
          qU = jU[wU.name];
        qU && (Bn.is(wU.type) ? ie(UU, qU, eU, nU) : ge(UU, qU, eU, nU))
      }
    }

    function ge(UU, jU, eU, nU) {
      const OU = jU[zU] ?? jU,
        pU = OU[KU];
      if (void 0 === pU || eU.has(pU)) return;
      eU.add(pU);
      const TU = UU.resyncVisited.get(pU);
      if (void 0 === TU) return;
      const wU = UU.root;
      OU[JU](TU, ((UU, eU) => {
        nU?.push({
          ref: jU,
          refId: pU,
          op: FU.DELETE,
          dynamicIndex: eU,
          value: void 0,
          previousValue: UU
        });
        const OU = UU?.[KU];
        void 0 !== OU && wU.removeRef(OU)
      }), (jU => {
        Bn.isSchema(jU) && ie(UU, jU, eU, nU)
      }))
    }
    const Qe = 1,
      Ce = 2,
      me = 3,
      ke = 4,
      se = 5;

    function be(UU, jU, eU, nU, OU, pU, TU, wU, qU) {
      const uU = UU.root;
      let AU;
      if ((jU & FU.DELETE) === FU.DELETE) {
        const UU = OU?.[KU];
        void 0 !== UU && uU.removeRef(UU), jU !== FU.DELETE_AND_ADD && eU[lU](nU), AU = void 0
      }
      if (jU === FU.DELETE);
      else if ("string" === typeof pU) AU = tj[pU](TU, wU);
      else if (Gj(pU)) AU = function(UU, jU, eU) {
        return Vj(UU, (0, tj[UU.wire])(jU, eU))
      }(pU.quantized, TU, wU);
      else if (Bn.is(pU)) {
        const eU = tj.number(TU, wU);
        if (AU = uU.refs.get(eU), (jU & FU.ADD) === FU.ADD) {
          const nU = UU.getInstanceType(TU, wU, pU);
          AU || (AU = UU.createInstanceOfType(nU)), uU.addRef(eU, AU, AU !== OU || jU === FU.DELETE_AND_ADD && AU === OU)
        }
      } else {
        const eU = (JU = Object.keys(pU)[0], Hj[JU]),
          nU = tj.number(TU, wU);
        null !== UU.resyncVisited && function(UU, jU) {
          const eU = UU.resyncVisited;
          eU.has(jU) || eU.set(jU, new Set)
        }(UU, nU);
        const lU = uU.refs.has(nU) ? OU || uU.refs.get(nU) : eU.constructor.initializeForDecoder();
        if (AU = lU.clone(!0), AU[aU] = Object.values(pU)[0], OU) {
          let UU = OU[KU];
          if (void 0 !== UU && nU !== UU) {
            (jU & FU.DELETE) !== FU.DELETE && uU.removeRef(UU);
            const eU = OU.entries();
            let nU;
            for (;
              (nU = eU.next()) && !nU.done;) {
              const [jU, eU] = nU.value;
              "object" === typeof eU && (UU = eU[KU]), qU?.push({
                ref: OU,
                refId: UU,
                op: FU.DELETE,
                field: jU,
                value: void 0,
                previousValue: eU
              })
            }
          }
        }
        uU.addRef(nU, AU, lU !== OU || jU === FU.DELETE_AND_ADD && lU === OU)
      }
      var JU;
      return AU
    }
    const Me = function(UU, jU, eU, nU, FU) {
        const OU = jU[eU.offset++],
          pU = nU.constructor[Symbol.metadata],
          KU = OU >> 6 << 6,
          TU = OU % (KU || 255),
          wU = pU[TU];
        if (void 0 === wU) return console.warn("@colyseus/schema: field not defined at", {
          index: TU,
          ref: nU.constructor.name,
          metadata: pU
        }), -1;
        const qU = !0 === wU.deprecated,
          uU = qU ? void 0 : nU[AU](TU),
          lU = be(UU, KU, nU, TU, uU, wU.type, jU, eU, FU);
        qU || (null !== lU && void 0 !== lU && (nU[wU.name] = lU), uU !== lU && FU?.push({
          ref: nU,
          refId: UU.currentRefId,
          op: KU,
          field: wU.name,
          value: lU,
          previousValue: uU
        }))
      },
      xe = function(UU, jU, eU, nU, OU) {
        const pU = nU[zU] ?? nU,
          KU = jU[eU.offset++];
        if (KU === FU.CLEAR) return UU.removeChildRefs(pU, OU), void pU.clear();
        const TU = tj.number(jU, eU),
          wU = pU[aU],
          qU = pU.constructor.COLLECTION_KIND;
        let uU;
        (KU & FU.ADD) === FU.ADD ? qU === Qe ? (uU = tj.string(jU, eU), pU.setIndex(TU, uU)) : uU = TU : uU = pU.getIndex(TU);
        const lU = pU[AU](TU),
          JU = be(UU, KU, nU, TU, lU, wU, jU, eU, OU);
        if (null !== UU.resyncVisited && ye(UU, nU, KU, uU, lU, JU, OU), null !== JU && void 0 !== JU) switch (qU) {
          case Qe:
            pU.$items.set(uU, JU);
            break;
          case Ce:
            pU.$setAt(TU, JU, null !== UU.resyncVisited && KU === FU.ADD ? FU.REPLACE : KU);
            break;
          case me:
          case ke:
          case se:
            pU.$items.has(TU) || (pU.$items.set(TU, JU), "number" === typeof pU.$refId && TU >= pU.$refId && (pU.$refId = TU + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${pU.constructor?.name} \u2014 item at index ${TU} was not stored.`)
        }
        lU !== JU && OU?.push({
          ref: nU,
          refId: UU.currentRefId,
          op: KU,
          dynamicIndex: uU,
          value: JU,
          previousValue: lU
        })
      },
      ve = function(UU, jU, eU, nU, OU) {
        const pU = nU[zU] ?? nU;
        let KU, TU = jU[eU.offset++];
        if (TU === FU.CLEAR) return UU.removeChildRefs(pU, OU), void pU.clear();
        if (TU === FU.REVERSE) return void pU.items.reverse();
        if (TU === FU.DELETE_BY_REFID) {
          const TU = tj.number(jU, eU),
            wU = UU.root.refs.get(TU);
          if (void 0 === wU) return;
          if (UU.root.removeRef(TU), KU = pU.findIndex((UU => UU === wU)), -1 === KU) return;
          return pU[lU](KU), void OU?.push({
            ref: nU,
            refId: UU.currentRefId,
            op: FU.DELETE,
            dynamicIndex: KU,
            value: void 0,
            previousValue: wU
          })
        }
        if (TU === FU.ADD_BY_REFID) {
          const nU = tj.number(jU, eU),
            FU = UU.root.refs.get(nU);
          FU && (KU = pU.findIndex((UU => UU === FU))), -1 !== KU && void 0 !== KU || (KU = pU.length)
        } else KU = tj.number(jU, eU);
        const wU = pU[aU];
        let qU = KU;
        const uU = pU.items[KU],
          AU = be(UU, TU, nU, KU, uU, wU, jU, eU, OU);
        null !== UU.resyncVisited && ye(UU, nU, TU, KU, uU, AU, OU), null !== AU && void 0 !== AU && AU !== uU && pU.$setAt(KU, AU, null !== UU.resyncVisited && TU === FU.ADD ? FU.REPLACE : TU), uU !== AU && OU?.push({
          ref: nU,
          refId: UU.currentRefId,
          op: TU,
          dynamicIndex: qU,
          value: AU,
          previousValue: uU
        })
      };
    class Pe extends Error {}

    function de(UU, jU, eU, nU) {
      if (!(UU instanceof jU)) throw new Pe(`a '${jU.name}' was expected, but '${UU&&UU.constructor.name}' was provided in ${eU.constructor.name}#${nU}`)
    }
    const Un = (UU, jU) => {
        const eU = UU.toString(),
          nU = jU.toString();
        return eU < nU ? -1 : eU > nU ? 1 : 0
      },
      jn = {
        get: (UU, jU) => "symbol" === typeof jU || isNaN(jU) ? Reflect.get(UU, jU) : UU.items[jU],
        set: (UU, jU, eU) => {
          if ("symbol" !== typeof jU && !isNaN(jU)) {
            if (void 0 === eU || null === eU) UU.$deleteAt(jU);
            else {
              let nU;
              if (eU[WU]) {
                de(eU, UU[aU], UU, jU);
                const OU = UU.items[jU];
                UU.isMovingItems ? (nU = UU.$wireIndex(Number(jU)), void 0 !== OU ? eU[WU].isNew ? UU[WU].indexedOperation(nU, FU.MOVE_AND_ADD) : (UU[WU].getChange(nU) & FU.DELETE) === FU.DELETE ? UU[WU].indexedOperation(nU, FU.DELETE_AND_MOVE) : UU[WU].indexedOperation(nU, FU.MOVE) : eU[WU].isNew && UU[WU].indexedOperation(nU, FU.ADD), eU[WU].setParent(UU, UU[WU].root, nU)) : nU = UU.$changeAt(Number(jU), eU), void 0 !== OU && OU[WU].root?.remove(OU[WU])
              } else nU = UU.$changeAt(Number(jU), eU);
              UU.items[jU] = eU, void 0 !== nU && (UU.tmpItems[nU] = eU)
            }
            return !0
          }
          return Reflect.set(UU, jU, eU)
        },
        deleteProperty: (UU, jU) => ("number" === typeof jU ? UU.$deleteAt(jU) : delete UU[jU], !0),
        has: (UU, jU) => "symbol" === typeof jU || isNaN(Number(jU)) ? Reflect.has(UU, jU) : Reflect.has(UU.items, jU)
      };
    class en {
      [WU];
      [KU];
      [zU];
      [aU];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[wU] = Ve;
      static[qU] = ve;
      static COLLECTION_KIND = Ce;
      static[uU](UU, jU, eU) {
        if (!eU) return !0;
        const nU = UU[zU] ?? UU;
        return "string" === typeof nU[aU] || eU.isChangeTreeVisible(nU.tmpItems[jU]?.[WU])
      }
      static is(UU) {
        return Array.isArray(UU) || void 0 !== UU.array
      }
      static from(UU) {
        return new en(...Array.from(UU))
      }
      constructor() {
        this[aU] = void 0, this[zU] = this;
        const UU = new Proxy(this, jn);
        return Object.defineProperty(this, WU, {
          value: new Ee(UU, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), UU
      }
      static initializeForDecoder() {
        const UU = Object.create(en.prototype);
        UU.items = [], UU.isMovingItems = !1, UU._needsCompaction = !1, UU[aU] = void 0, UU[zU] = UU;
        const jU = new Proxy(UU, jn);
        return Ze(UU, jU), jU
      }
      set length(UU) {
        0 === UU ? this.clear() : UU < this.items.length ? this.splice(UU, this.length - UU) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[WU].pause()
      }
      resumeTracking() {
        this[WU].resume()
      }
      untracked(UU) {
        return this[WU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[WU].paused
      }
      push() {
        const UU = this[zU],
          jU = UU.items,
          eU = UU.tmpItems,
          nU = UU[WU],
          OU = UU[aU];
        let pU = eU.length;
        for (let KU = 0, TU = arguments.length; KU < TU; KU++, pU++) {
          const TU = KU < 0 || arguments.length <= KU ? void 0 : arguments[KU];
          if (void 0 === TU || null === TU) return;
          "object" === typeof TU && OU && de(TU, OU, UU, KU), nU.indexedOperation(pU, FU.ADD), jU.push(TU), eU.push(TU), TU[WU]?.setParent(this, nU.root, pU)
        }
        return pU
      }
      pop() {
        const UU = this[zU],
          jU = UU.tmpItems,
          eU = UU.deletedIndexes;
        let nU = -1;
        for (let OU = jU.length - 1; OU >= 0; OU--)
          if (!0 !== eU[OU]) {
            nU = OU;
            break
          } if (nU < 0) return;
        const FU = UU.$isUnsentAdd(nU);
        return UU[WU].delete(nU), FU ? UU.$cancelAdd(nU) : eU[nU] = !0, UU.items.pop()
      }
      at(UU) {
        return UU < 0 && (UU += this.length), this.items[UU]
      }
      $wireIndex(UU) {
        const jU = this.deletedIndexes;
        if (0 === jU.length) return UU;
        const eU = this.tmpItems;
        let nU = 0;
        for (let FU = 0; FU < eU.length; FU++)
          if (!0 !== jU[FU]) {
            if (nU === UU) return FU;
            nU++
          } return eU.length + (UU - nU)
      }
      $isUnsentAdd(UU) {
        const jU = this[WU];
        return 0 === (576 & jU.flags) && !jU.paused && "string" !== typeof this[aU] && jU.operationAt(UU) === FU.ADD
      }
      $cancelAdd(UU) {
        let jU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const eU = this[WU],
          nU = this.tmpItems[UU];
        this.tmpItems.splice(UU, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(UU, 1), eU.removeAt(UU, 1);
        const FU = nU?.[WU];
        void 0 !== FU && void 0 === FU.root && FU.removeParent(this), jU && this.$reindexChildren(UU)
      }
      $reindexChildren(UU, jU) {
        if (!this[WU].hasFilteredFields) return;
        if ("string" === typeof this[aU]) return;
        const eU = this.tmpItems,
          nU = eU.length;
        if (void 0 !== jU)
          for (; UU < nU && eU[UU] === jU[UU];) UU++;
        for (let FU = UU; FU < nU; FU++) eU[FU]?.[WU]?.setParentIndex(this, FU)
      }
      $changeAt(UU, jU) {
        if (void 0 === jU || null === jU) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[UU] === jU) return;
        const eU = void 0 !== this.items[UU] ? "object" === typeof jU ? FU.DELETE_AND_ADD : FU.REPLACE : FU.ADD,
          nU = this.$wireIndex(UU),
          OU = this[WU];
        return OU.change(nU, eU), jU[WU]?.setParent(this, OU.root, nU), nU
      }
      $deleteAt(UU, jU) {
        this[WU].delete(this.$wireIndex(UU), jU)
      }
      $setAt(UU, jU, eU) {
        eU === FU.ADD && void 0 !== this.items[UU] ? this.items.splice(UU, 0, jU) : eU === FU.DELETE_AND_MOVE ? (this.items.splice(UU, 1), this.items[UU] = jU) : (UU > this.items.length && (this._needsCompaction = !0), this.items[UU] = jU)
      }
      clear() {
        const UU = this[zU];
        if (0 === UU.items.length) return;
        const jU = UU[WU];
        jU.forEachChild(((UU, eU) => {
          jU.root?.remove(UU)
        })), jU.discard(), jU.operation(FU.CLEAR), UU.items.length = 0, UU.tmpItems.length = 0
      } [tU]() {
        const UU = this[zU] ?? this,
          jU = UU[WU];
        if (jU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const eU = UU.items;
        for (let nU = 0; nU < eU.length; nU++) eU[nU]?.[tU]?.();
        UU.items.length = 0, UU.tmpItems.length = 0, UU.deletedIndexes.length = 0, jU.recycle(), UU[KU] = void 0
      }
      concat() {
        return new en(...this.items.concat(...arguments))
      }
      join(UU) {
        return this.items.join(UU)
      }
      reverse() {
        const UU = this[zU],
          jU = UU[WU];
        if (jU.has() || UU.deletedIndexes.length > 0) {
          const jU = UU.items.slice().reverse();
          return this.clear(), this.push(...jU), this
        }
        return jU.operation(FU.REVERSE), UU.items.reverse(), UU.tmpItems.reverse(), UU.$reindexChildren(0), this
      }
      shift() {
        const UU = this[zU],
          jU = UU.items;
        if (0 === jU.length) return;
        const eU = UU[WU],
          nU = UU.deletedIndexes;
        let OU = 0;
        for (; !0 === nU[OU];) OU++;
        const pU = UU.$isUnsentAdd(OU);
        return eU.delete(OU, FU.DELETE), pU ? UU.$cancelAdd(OU) : nU[OU] = !0, jU.shift()
      }
      slice(UU, jU) {
        const eU = new en;
        return eU.push(...this.items.slice(UU, jU)), eU
      }
      sort() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Un;
        const jU = this[zU];
        jU.isMovingItems = !0;
        const eU = jU[WU];
        return jU.items.sort(UU).forEach(((UU, jU) => eU.change(jU, FU.REPLACE))), jU.tmpItems.sort(UU), jU.$reindexChildren(0), jU.isMovingItems = !1, this
      }
      splice(UU, jU) {
        const eU = this[zU],
          nU = eU[WU],
          OU = eU.items,
          pU = eU.tmpItems,
          KU = eU.deletedIndexes,
          TU = OU.length,
          wU = pU.length;
        for (var qU = arguments.length, uU = new Array(qU > 2 ? qU - 2 : 0), AU = 2; AU < qU; AU++) uU[AU - 2] = arguments[AU];
        const lU = uU.length,
          JU = [];
        for (let FU = 0; FU < wU; FU++) !0 !== KU[FU] && JU.push(FU);
        let aU;
        if (TU > UU) {
          void 0 === jU && (jU = TU - UU);
          for (let OU = UU; OU < UU + jU; OU++) {
            const UU = JU[OU],
              jU = eU.$isUnsentAdd(UU);
            nU.delete(UU, FU.DELETE), jU ? (aU ??= []).push(UU) : KU[UU] = !0
          }
        } else jU = 0;
        if (lU > 0) {
          const OU = JU[UU] ?? TU,
            wU = Math.min(lU, jU);
          for (let UU = 0; UU < wU; UU++) {
            const jU = OU + UU;
            let eU;
            const TU = void 0 !== aU ? aU.indexOf(jU) : -1; - 1 !== TU ? (aU.splice(TU, 1), eU = FU.ADD) : eU = KU[jU] ? FU.DELETE_AND_ADD : FU.ADD, nU.indexedOperation(jU, eU), pU[jU] = uU[UU], KU[jU] = !1, uU[UU][WU]?.setParent(this, nU.root, jU)
          }
          const qU = lU - wU;
          if (qU > 0) {
            const UU = OU + wU;
            nU.insertAt(UU, qU);
            for (let jU = 0; jU < qU; jU++) uU[wU + jU][WU]?.setParent(this, nU.root, UU + jU);
            KU.length > 0 && KU.splice(UU, 0, ...new Array(qU).fill(!1)), pU.splice(UU, 0, ...uU.slice(wU)), eU.$reindexChildren(UU + qU)
          }
        }
        if (void 0 !== aU && aU.length > 0) {
          for (let UU = aU.length - 1; UU >= 0; UU--) eU.$cancelAdd(aU[UU], !1);
          eU.$reindexChildren(aU[0])
        }
        return nU.root?.enqueueChangeTree(nU), OU.splice(UU, jU, ...uU)
      }
      unshift() {
        const UU = this[zU],
          jU = UU[WU];
        jU.unshift(arguments.length);
        for (let nU = 0; nU < arguments.length; nU++)(nU < 0 || arguments.length <= nU ? void 0 : arguments[nU])?.[WU]?.setParent(this, jU.root, nU);
        const eU = UU.deletedIndexes;
        return eU.length > 0 && eU.unshift(...new Array(arguments.length).fill(!1)), UU.tmpItems.unshift(...arguments), UU.$reindexChildren(arguments.length), UU.items.unshift(...arguments)
      }
      indexOf(UU, jU) {
        return this.items.indexOf(UU, jU)
      }
      lastIndexOf(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(UU, jU)
      }
      every(UU, jU) {
        return this.items.every(UU, jU)
      }
      some(UU, jU) {
        return this.items.some(UU, jU)
      }
      forEach(UU, jU) {
        return this.items.forEach(UU, jU)
      }
      map(UU, jU) {
        return this.items.map(UU, jU)
      }
      filter(UU, jU) {
        return this.items.filter(UU, jU)
      }
      reduce(UU, jU) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(UU, jU) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(UU, jU) {
        return this.items.find(UU, jU)
      }
      findIndex(UU, jU) {
        return this.items.findIndex(UU, jU)
      }
      fill(UU, jU, eU) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(UU, jU, eU) {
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
        return en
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
      includes(UU, jU) {
        return this.items.includes(UU, jU)
      }
      flatMap(UU, jU) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(UU) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(UU, jU) {
        const eU = this.items.slice();
        return UU < 0 && (UU += this.length), eU[UU] = jU, new en(...eU)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(UU) {
        return this.items.slice().sort(UU)
      }
      toSpliced(UU, jU) {
        for (var eU = arguments.length, nU = new Array(eU > 2 ? eU - 2 : 0), FU = 2; FU < eU; FU++) nU[FU - 2] = arguments[FU];
        const OU = this.items.slice();
        return OU.splice.apply(OU, arguments), OU
      }
      shuffle() {
        return this.move((UU => {
          let jU = this.items.length;
          for (; 0 != jU;) {
            let UU = Math.floor(Math.random() * jU);
            jU--, [this[jU], this[UU]] = [this[UU], this[jU]]
          }
        }))
      }
      move(UU) {
        return this.isMovingItems = !0, UU(this), this.isMovingItems = !1, this
      } [AU](UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = this[zU] ?? this;
        return jU || eU.deletedIndexes[UU] ? eU.items[UU] : eU.tmpItems[UU] || eU.items[UU]
      } [lU](UU) {
        const jU = this[zU] ?? this;
        jU.items[UU] = void 0, jU._needsCompaction = !0
      } [fU]() {
        const UU = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, UU), this.deletedIndexes.length = 0)
      } [HU]() {
        const UU = this[zU] ?? this;
        UU._needsCompaction && (UU._needsCompaction = !1, UU.items = UU.items.filter((UU => void 0 !== UU)))
      } [JU](UU, jU, eU) {
        const nU = this[zU] ?? this,
          FU = nU.items;
        let OU = !1;
        for (let pU = 0; pU < FU.length; pU++) {
          const KU = FU[pU];
          UU.has(pU) ? eU(KU) : (OU = !0, jU(KU, pU), nU[lU](pU))
        }
        OU && nU[HU]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((UU => "function" === typeof UU.toJSON ? UU.toJSON() : UU))
      }
      clone(UU) {
        let jU;
        return UU ? (jU = new en, jU.push(...this.items)) : jU = new en(...this.map((UU => UU[WU] ? UU.clone() : UU))), jU
      }
    }
    Rj("array", {
      constructor: en
    });
    class nn {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(UU) {
        const jU = this.indexByKey[UU];
        return void 0 === jU ? void 0 : jU
      }
      assign(UU) {
        const jU = this.nextIndex++;
        return this.indexByKey[UU] = jU, this.keyByIndex.set(jU, UU), jU
      }
      snapshot(UU, jU) {
        (this.snapshots ??= new Map).set(UU, jU)
      }
      forgetSnapshot(UU) {
        this.snapshots?.delete(UU)
      }
      snapshotAt(UU) {
        return this.snapshots?.get(UU)
      }
      setIndex(UU, jU) {
        this.keyByIndex.set(UU, jU), this.indexByKey[jU] = UU
      }
      keyOf(UU) {
        return this.keyByIndex.get(UU)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [UU] of this.snapshots) {
            const jU = this.keyByIndex.get(UU);
            void 0 !== jU && (delete this.indexByKey[jU], this.keyByIndex.delete(UU))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Fn {
      [WU];
      [KU];
      childType;
      [aU];
      $items = new Map;
      journal = new nn;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= cj()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= cj()).priority = UU
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[wU] = Ie;
      static[qU] = xe;
      static COLLECTION_KIND = Qe;
      static[uU](UU, jU, eU) {
        if (!eU || "string" === typeof UU[aU]) return !0;
        const nU = UU[AU](jU) ?? UU.journal.snapshotAt(jU);
        return eU.isChangeTreeVisible(nU[WU])
      }
      static is(UU) {
        return void 0 !== UU.map
      }
      constructor(UU) {
        if (Object.defineProperty(this, WU, {
            value: new Ee(this),
            enumerable: !1,
            writable: !0
          }), this[aU] = void 0, UU)
          if (UU instanceof Map || UU instanceof Fn) UU.forEach(((UU, jU) => this.set(jU, UU)));
          else
            for (const jU in UU) this.set(jU, UU[jU])
      }
      static initializeForDecoder() {
        const UU = Object.create(Fn.prototype);
        return UU.$items = new Map, UU.journal = new nn, UU[aU] = void 0, Ze(UU), UU
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Fn
      }
      set(UU, jU) {
        if (void 0 === jU || null === jU) throw new Error(`MapSchema#set('${UU}', ${jU}): trying to set ${jU} value on '${UU}'.`);
        "object" === typeof jU && this[aU] && de(jU, this[aU], this, UU), UU = UU.toString();
        const eU = this[WU],
          nU = void 0 !== jU[WU],
          OU = this.journal;
        let pU, KU = OU.indexOf(UU);
        if (void 0 !== KU) {
          pU = FU.REPLACE;
          const eU = this.$items.get(UU);
          if (eU === jU) return;
          nU && (pU = FU.DELETE_AND_ADD, void 0 !== eU && eU[WU].root?.remove(eU[WU])), void 0 !== OU.snapshotAt(KU) && OU.forgetSnapshot(KU)
        } else KU = OU.assign(UU), pU = FU.ADD;
        return this.$items.set(UU, jU), pU === FU.ADD && eU.isStreamCollection ? void 0 !== eU.root && Xj(this, eU.root, KU) : eU.change(KU, pU), nU && jU[WU].setParent(this, eU.root, KU), this
      }
      get(UU) {
        return this.$items.get(UU)
      }
      getOrInsert(UU, jU) {
        return this.$items.has(UU) ? this.$items.get(UU) : (this.set(UU, jU), jU)
      }
      getOrInsertComputed(UU, jU) {
        if (this.$items.has(UU)) return this.$items.get(UU);
        const eU = jU(UU);
        return this.set(UU, eU), eU
      }
      delete(UU) {
        if (!this.$items.has(UU)) return !1;
        const jU = this.journal.indexOf(UU),
          eU = this.$items.get(UU),
          nU = this[WU];
        if (nU.isStreamCollection) {
          const FU = nU.root;
          let OU = !1;
          return void 0 !== FU && (OU = oj(this, FU, this[KU], jU)), void 0 !== eU?.[WU] && FU?.remove(eU[WU]), this.$items.delete(UU), OU || this.journal.snapshot(jU, eU), !0
        }
        return this.journal.snapshot(jU, eU), nU.delete(jU), this.$items.delete(UU)
      }
      clear() {
        const UU = this[WU];
        UU.discard(), UU.forEachChild(((jU, eU) => {
          UU.root?.remove(jU)
        })), this.journal.reset(), this.$items.clear(), UU.operation(FU.CLEAR)
      } [tU]() {
        const UU = this[WU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[tU]?.())), this.$items.clear(), this.journal.reset(), UU.recycle(), this[KU] = void 0
      }
      has(UU) {
        return this.$items.has(UU)
      }
      forEach(UU) {
        this.$items.forEach(UU)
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
        this[WU].pause()
      }
      resumeTracking() {
        this[WU].resume()
      }
      untracked(UU) {
        return this[WU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[WU].paused
      }
      setIndex(UU, jU) {
        this.journal.setIndex(UU, jU)
      }
      getIndex(UU) {
        return this.journal.keyOf(UU)
      } [AU](UU) {
        const jU = this.journal.keyOf(UU);
        return void 0 !== jU ? this.$items.get(jU) : void 0
      } [lU](UU) {
        const jU = this.journal.keyOf(UU);
        void 0 !== jU && (this.$items.delete(jU), this.journal.keyByIndex.delete(UU))
      } [JU](UU, jU, eU) {
        let nU = null;
        if (this.$items.forEach(((FU, OU) => {
            UU.has(OU) ? eU(FU) : ((nU ??= new Set).add(OU), jU(FU, OU))
          })), null !== nU) {
          nU.forEach((UU => {
            this.$items.delete(UU), delete this.journal.indexByKey[UU]
          }));
          const UU = [];
          this.journal.keyByIndex.forEach(((jU, eU) => {
            nU.has(jU) && UU.push(eU)
          }));
          for (let jU = 0; jU < UU.length; jU++) this.journal.keyByIndex.delete(UU[jU])
        }
      } [fU]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(UU) {
        rj(this, UU)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (UU => {
          let [jU, eU] = UU;
          return [jU, "function" === typeof eU.toJSON ? eU.toJSON() : eU]
        })))
      }
      clone(UU) {
        let jU;
        return UU ? jU = Object.assign(new Fn, this) : (jU = new Fn, this.forEach(((UU, eU) => {
          UU[WU] ? jU.set(eU, UU.clone()) : jU.set(eU, UU)
        }))), jU
      }
    }
    Rj("map", {
      constructor: Fn
    });
    class On {
      [WU];
      [KU];
      [aU];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= cj()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= cj()).priority = UU
      }
      static[wU] = Ge;
      static[qU] = xe;
      static COLLECTION_KIND = ke;
      static[uU](UU, jU, eU) {
        return !eU || "string" === typeof UU[aU] || eU.isChangeTreeVisible((UU[AU](jU) ?? UU.deletedItems[jU])[WU])
      }
      static is(UU) {
        return void 0 !== UU.collection
      }
      constructor(UU) {
        Object.defineProperty(this, WU, {
          value: new Ee(this),
          enumerable: !1,
          writable: !0
        }), this[aU] = void 0, UU && UU.forEach((UU => this.add(UU)))
      }
      static initializeForDecoder() {
        const UU = Object.create(On.prototype);
        return UU.$items = new Map, UU.deletedItems = {}, UU.$refId = 0, UU[aU] = void 0, Ze(UU), UU
      }
      add(UU) {
        const jU = this.$refId++,
          eU = this[WU];
        return this.$items.set(jU, UU), eU.isStreamCollection ? void 0 !== eU.root && Xj(this, eU.root, jU) : eU.change(jU), void 0 !== UU[WU] && UU[WU].setParent(this, eU.root, jU), jU
      }
      at(UU) {
        const jU = Array.from(this.$items.keys())[UU];
        return this.$items.get(jU)
      }
      entries() {
        return this.$items.entries()
      }
      delete(UU) {
        const jU = this.$items.entries();
        let eU, nU;
        for (;
          (nU = jU.next()) && !nU.done;)
          if (UU === nU.value[1]) {
            eU = nU.value[0];
            break
          } if (void 0 === eU) return !1;
        const FU = this[WU];
        if (FU.isStreamCollection) {
          const UU = FU.root,
            jU = this.$items.get(eU);
          return void 0 !== UU && oj(this, UU, this[KU], eU), void 0 !== jU?.[WU] && UU?.remove(jU[WU]), this.deletedItems[eU] = jU, this.$items.delete(eU)
        }
        return this.deletedItems[eU] = FU.delete(eU), this.$items.delete(eU)
      }
      clear() {
        const UU = this[WU];
        UU.discard(), UU.forEachChild(((jU, eU) => {
          UU.root?.remove(jU)
        })), this.$items.clear(), UU.operation(FU.CLEAR)
      } [tU]() {
        const UU = this[WU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[tU]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, UU.recycle(), this[KU] = void 0
      }
      has(UU) {
        return Array.from(this.$items.values()).some((jU => jU === UU))
      }
      forEach(UU) {
        this.$items.forEach(((jU, eU, nU) => UU(jU, eU, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[WU].pause()
      }
      resumeTracking() {
        this[WU].resume()
      }
      untracked(UU) {
        return this[WU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[WU].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(UU, jU) {}
      getIndex(UU) {
        return UU
      } [AU](UU) {
        return this.$items.get(UU)
      } [lU](UU) {
        this.$items.delete(UU)
      } [JU](UU, jU, eU) {
        let nU = null;
        if (this.$items.forEach(((FU, OU) => {
            UU.has(OU) ? eU(FU) : ((nU ??= []).push(OU), jU(FU, OU))
          })), null !== nU)
          for (let FU = 0; FU < nU.length; FU++) this[lU](nU[FU])
      } [fU]() {
        for (const UU in this.deletedItems) delete this.deletedItems[UU]
      }
      _dropView(UU) {
        rj(this, UU)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach(((jU, eU) => {
          UU.push("function" === typeof jU.toJSON ? jU.toJSON() : jU)
        })), UU
      }
      clone(UU) {
        let jU;
        return UU ? jU = Object.assign(new On, this) : (jU = new On, this.forEach((UU => {
          UU[WU] ? jU.add(UU.clone()) : jU.add(UU)
        }))), jU
      }
    }
    Rj("collection", {
      constructor: On
    });
    class pn {
      [WU];
      [KU];
      [aU];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= cj()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= cj()).priority = UU
      }
      static[wU] = Ge;
      static[qU] = xe;
      static COLLECTION_KIND = me;
      static[uU](UU, jU, eU) {
        return !eU || "string" === typeof UU[aU] || eU.isVisible((UU[AU](jU) ?? UU.deletedItems[jU])[WU])
      }
      static is(UU) {
        return void 0 !== UU.set
      }
      constructor(UU) {
        Object.defineProperty(this, WU, {
          value: new Ee(this),
          enumerable: !1,
          writable: !0
        }), this[aU] = void 0, UU && UU.forEach((UU => this.add(UU)))
      }
      static initializeForDecoder() {
        const UU = Object.create(pn.prototype);
        return UU.$items = new Map, UU.deletedItems = {}, UU.$refId = 0, UU[aU] = void 0, Ze(UU), UU
      }
      add(UU) {
        if (this.has(UU)) return !1;
        const jU = this.$refId++,
          eU = this[WU];
        return this.$items.set(jU, UU), eU.isStreamCollection ? void 0 !== eU.root && Xj(this, eU.root, jU) : eU.change(jU, FU.ADD), void 0 !== UU[WU] && UU[WU].setParent(this, eU.root, jU), jU
      }
      entries() {
        return this.$items.entries()
      }
      delete(UU) {
        const jU = this.$items.entries();
        let eU, nU;
        for (;
          (nU = jU.next()) && !nU.done;)
          if (UU === nU.value[1]) {
            eU = nU.value[0];
            break
          } if (void 0 === eU) return !1;
        const FU = this[WU];
        if (FU.isStreamCollection) {
          const UU = FU.root,
            jU = this.$items.get(eU);
          return void 0 !== UU && oj(this, UU, this[KU], eU), void 0 !== jU?.[WU] && UU?.remove(jU[WU]), this.deletedItems[eU] = jU, this.$items.delete(eU)
        }
        return this.deletedItems[eU] = FU.delete(eU), this.$items.delete(eU)
      }
      clear() {
        const UU = this[WU];
        UU.discard(), this.$items.clear(), UU.operation(FU.CLEAR)
      } [tU]() {
        const UU = this[WU];
        if (UU.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((UU => UU?.[tU]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, UU.recycle(), this[KU] = void 0
      }
      has(UU) {
        const jU = this.$items.values();
        let eU, nU = !1;
        for (;
          (eU = jU.next()) && !eU.done;)
          if (UU === eU.value) {
            nU = !0;
            break
          } return nU
      }
      forEach(UU) {
        this.$items.forEach(((jU, eU, nU) => UU(jU, eU, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[WU].pause()
      }
      resumeTracking() {
        this[WU].resume()
      }
      untracked(UU) {
        return this[WU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[WU].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(UU, jU) {}
      getIndex(UU) {
        return UU
      } [AU](UU) {
        return this.$items.get(UU)
      } [lU](UU) {
        this.$items.delete(UU)
      } [JU](UU, jU, eU) {
        let nU = null;
        if (this.$items.forEach(((FU, OU) => {
            UU.has(OU) ? eU(FU) : ((nU ??= []).push(OU), jU(FU, OU))
          })), null !== nU)
          for (let FU = 0; FU < nU.length; FU++) this[lU](nU[FU])
      } [fU]() {
        for (const UU in this.deletedItems) delete this.deletedItems[UU]
      }
      _dropView(UU) {
        rj(this, UU)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach(((jU, eU) => {
          UU.push("function" === typeof jU.toJSON ? jU.toJSON() : jU)
        })), UU
      }
      clone(UU) {
        let jU;
        return UU ? jU = Object.assign(new pn, this) : (jU = new pn, this.forEach((UU => {
          UU[WU] ? jU.add(UU.clone()) : jU.add(UU)
        }))), jU
      }
    }
    Rj("set", {
      constructor: pn
    });
    class Kn {
      [WU];
      [KU];
      [aU];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(UU) {
        (this._stream ??= cj()).maxPerTick = UU
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(UU) {
        (this._stream ??= cj()).priority = UU
      }
      static $isStream = !0;
      static[wU] = Ge;
      static[qU] = xe;
      static COLLECTION_KIND = se;
      static[uU](UU, jU, eU) {
        if (!eU) return !0;
        const nU = UU[AU](jU);
        return void 0 !== nU && eU.isVisible(nU[WU])
      }
      static is(UU) {
        return UU && void 0 !== UU.stream
      }
      constructor() {
        Object.defineProperty(this, WU, {
          value: new Ee(this),
          enumerable: !1,
          writable: !0
        }), this[aU] = void 0
      }
      static initializeForDecoder() {
        const UU = Object.create(Kn.prototype);
        return UU.$items = new Map, UU.$nextPosition = 0, UU._itemIndex = new Map, UU[aU] = void 0, Ze(UU), UU
      }
      add(UU) {
        if (this._itemIndex.has(UU)) return -1;
        const jU = this.$nextPosition++;
        this.$items.set(jU, UU), this._itemIndex.set(UU, jU);
        const eU = this[WU].root;
        return void 0 !== UU[WU] && UU[WU].setParent(this, eU, jU), void 0 !== eU && Xj(this, eU, jU), jU
      }
      remove(UU) {
        const jU = this._itemIndex.get(UU);
        if (void 0 === jU) return !1;
        this._itemIndex.delete(UU), this.$items.delete(jU);
        const eU = this[WU].root;
        return void 0 !== eU && (oj(this, eU, this[KU], jU), void 0 !== UU[WU] && eU.remove(UU[WU])), !0
      }
      has(UU) {
        return this._itemIndex.has(UU)
      }
      clear() {
        const UU = this[WU].root;
        if (void 0 !== UU) {
          ! function(UU, jU, eU) {
            const nU = UU._stream;
            if (void 0 !== nU) {
              nU.broadcastPending.clear();
              for (const UU of nU.sentBroadcast) nU.broadcastDeletes.add(UU);
              nU.sentBroadcast.clear(), jU.forEachActiveView((UU => {
                nU.pendingByView.get(UU.id)?.clear();
                const jU = nU.sentByView.get(UU.id);
                if (void 0 !== jU && jU.size > 0) {
                  let nU = UU.changes.get(eU);
                  void 0 === nU && (nU = new Map, UU.changes.set(eU, nU));
                  for (const UU of jU) nU.set(UU, FU.DELETE);
                  jU.clear()
                }
              }))
            }
          }(this, UU, this[KU]);
          for (const jU of this.$items.values()) void 0 !== jU[WU] && UU.remove(jU[WU])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(UU) {
        for (const [jU, eU] of this.$items) UU(eU, jU, this)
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
      setIndex(UU, jU) {}
      getIndex(UU) {
        return UU
      } [AU](UU) {
        return this.$items.get(UU)
      } [lU](UU) {
        const jU = this.$items.get(UU);
        void 0 !== jU && (this._itemIndex.delete(jU), this.$items.delete(UU))
      } [JU]() {} [fU]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const UU = [];
        return this.forEach((jU => {
          UU.push("function" === typeof jU?.toJSON ? jU.toJSON() : jU)
        })), UU
      }
      clone(UU) {
        if (UU) {
          return Object.assign(new Kn, this)
        }
        const jU = new Kn;
        return jU.maxPerTick = this.maxPerTick, this.forEach((UU => {
          jU.add("function" === typeof UU?.clone ? UU.clone() : UU)
        })), jU
      }
      _dropView(UU) {
        rj(this, UU)
      }
      _unregister() {}
    }
    Rj("stream", {
      constructor: Kn
    });
    class Tn {
      [RU] = !0;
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
      constructor(UU) {
        this._type = UU
      }
      default (UU) {
        return this._default = UU, this._hasDefault = !0, this
      }
      view(UU) {
        return this._view = UU ?? -1, this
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
        const UU = this._type;
        if (UU && "object" === typeof UU && void 0 !== UU.array) throw new Error(Sj);
        return this._stream = !0, this
      }
      priority(UU) {
        return this._streamPriority = UU, this
      }
      deprecated() {
        let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = UU, this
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

    function wn(UU) {
      return null != UU && !0 === UU[RU]
    }

    function qn(UU) {
      return () => new Tn(UU)
    }

    function un(UU) {
      if (wn(UU)) {
        const jU = UU._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof jU?`use the type name instead: t.array("${jU}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return UU
    }

    function An(UU) {
      return new Tn({
        quantized: Ij(UU)
      })
    }
    const Jn = Object.freeze({
        string: qn("string"),
        number: qn("number"),
        boolean: qn("boolean"),
        int8: qn("int8"),
        uint8: qn("uint8"),
        int16: qn("int16"),
        uint16: qn("uint16"),
        int32: qn("int32"),
        uint32: qn("uint32"),
        int64: qn("int64"),
        uint64: qn("uint64"),
        float32: qn("float32"),
        float64: qn("float64"),
        bigint64: qn("bigint64"),
        biguint64: qn("biguint64"),
        ref: UU => new Tn(UU),
        array: UU => new Tn({
          array: un(UU)
        }),
        map: UU => new Tn({
          map: un(UU)
        }),
        set: UU => new Tn({
          set: un(UU)
        }),
        collection: UU => new Tn({
          collection: un(UU)
        }),
        stream: UU => {
          const jU = new Tn({
            stream: un(UU)
          });
          return jU._stream = !0, jU
        },
        quantized: An,
        angle: UU => An({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: UU?.bits ?? 16
        })
      }),
      Wn = -1;

    function an(UU) {
      return ij.register(UU), UU
    }

    function zn() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wn;
      return function(jU, eU) {
        const nU = bj.initialize(jU.constructor);
        bj.setTag(nU, eU, UU)
      }
    }

    function fn(UU, jU) {
      const eU = bj.initialize(UU.constructor);
      bj.setUnreliable(eU, jU)
    }

    function tn(UU, jU) {
      const eU = bj.initialize(UU.constructor);
      bj.setPatchOnly(eU, jU)
    }

    function Hn(UU, jU) {
      const eU = bj.initialize(UU.constructor);
      bj.setFullStateOnly(eU, jU)
    }

    function Dn(UU, jU) {
      return function(eU, nU) {
        const FU = eU.constructor;
        if (!UU) throw new Error(`${FU.name}: @type() reference provided for "${nU}" is undefined. Make sure you don't have any circular dependencies.`);
        UU = Qj(UU, `${FU.name}.${nU}`), ij.register(FU);
        const OU = Object.getPrototypeOf(FU)[Symbol.metadata],
          pU = bj.initialize(FU);
        let KU = pU[nU];
        if (void 0 !== pU[KU]) {
          if (pU[KU].deprecated) return;
          if (void 0 !== pU[KU].type) {
            const UU = new Error(`@colyseus/schema: Duplicate '${nU}' definition on '${FU.name}'.\nCheck @type() annotation`);
            throw new Error(`${UU.message} ${UU.stack.split("\n")[4].trim()}`)
          }
        } else KU = pU[NU] ?? (OU && OU[NU]) ?? -1, KU++;
        if (jU && jU.manual) bj.addField(pU, KU, nU, UU, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: jU,
            childType: eU
          } = gj(UU);
          bj.addField(pU, KU, nU, UU, Ln(nU, KU, eU, jU))
        }
        pU[LU][nU] && Object.defineProperty(eU, nU, pU[LU][nU]), ("string" === typeof UU || Gj(UU)) && (pU[cU] || Object.defineProperty(pU, cU, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), pU[cU][KU] = "string" === typeof UU ? jj[UU] : yj(UU.quantized))
      }
    }
    const Rn = {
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

    function Ln(UU, jU, eU, nU) {
      let OU;
      return OU = nU ? function(UU, jU, eU, nU) {
        const OU = nU.constructor === en,
          pU = nU.constructor === Fn;
        return function(UU) {
          const nU = this[DU],
            KU = nU[jU];
          if (UU !== KU) {
            if (void 0 !== UU && null !== UU) {
              if (!OU || UU instanceof en)
                if (!pU || UU instanceof Fn) UU[aU] = eU;
                else {
                  const jU = new Fn;
                  if (jU[aU] = eU, UU instanceof Map) UU.forEach(((UU, eU) => jU.set(eU, UU)));
                  else
                    for (const eU in UU) jU.set(eU, UU[eU]);
                  UU = jU
                }
              else {
                const jU = new en;
                jU[aU] = eU, jU.push(...UU), UU = jU
              }
              const nU = this[WU],
                wU = this.constructor;
              void 0 !== KU && null !== KU && KU[WU] ? (nU.root?.remove(KU[WU]), wU[TU](nU, jU, FU.DELETE_AND_ADD)) : wU[TU](nU, jU, FU.ADD), UU[WU]?.setParent(this, nU.root, jU)
            } else void 0 !== KU && null !== KU && this[WU].delete(jU);
            nU[jU] = UU
          }
        }
      }(0, jU, eU, nU) : "string" === typeof eU ? function(UU, jU, eU) {
        const nU = Rn[eU],
          OU = "string" === eU,
          pU = "boolean" === eU;
        return function(eU) {
          const KU = this[DU],
            wU = KU[jU];
          if (eU !== wU) {
            if (void 0 !== eU && null !== eU) {
              if (!pU && void 0 !== nU && typeof eU !== nU && (!OU || null !== eU)) {
                const jU = eU && eU.constructor ? ` (${eU.constructor.name})` : "";
                throw new Pe(`a '${nU}' was expected, but '${JSON.stringify(eU)}'${jU} was provided in ${this.constructor.name}#${UU}`)
              }
              this.constructor[TU](this[WU], jU, FU.ADD)
            } else void 0 !== wU && null !== wU && this[WU].delete(jU);
            KU[jU] = eU
          }
        }
      }(UU, jU, eU) : Gj(eU) ? function(UU, jU, eU) {
        return function(nU) {
          const OU = this[DU],
            pU = OU[jU];
          if (void 0 !== nU && null !== nU) {
            if ("number" !== typeof nU) throw new Pe(`a 'number' was expected, but '${JSON.stringify(nU)}' was provided in ${this.constructor.name}#${UU}`);
            if ((nU = Vj(eU, hj(eU, nU))) === pU) return;
            this.constructor[TU](this[WU], jU, FU.ADD)
          } else {
            if (nU === pU) return;
            void 0 !== pU && null !== pU && this[WU].delete(jU)
          }
          OU[jU] = nU
        }
      }(UU, jU, eU.quantized) : function(UU, jU, eU) {
        return function(nU) {
          const OU = this[DU],
            pU = OU[jU];
          if (nU !== pU) {
            if (void 0 !== nU && null !== nU) {
              de(nU, eU, this, UU);
              const OU = this[WU],
                KU = this.constructor;
              void 0 !== pU && null !== pU && pU[WU] ? (OU.root?.remove(pU[WU]), KU[TU](OU, jU, FU.DELETE_AND_ADD)) : KU[TU](OU, jU, FU.ADD), nU[WU]?.setParent(this, OU.root, jU)
            } else void 0 !== pU && null !== pU && this[WU].delete(jU);
            OU[jU] = nU
          }
        }
      }(UU, jU, eU), {
        get: function() {
          return this[DU][jU]
        },
        set: OU,
        enumerable: !0,
        configurable: !0
      }
    }

    function Sn() {
      let UU = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(jU, eU) {
        const nU = bj.initialize(jU.constructor);
        bj.setDeprecated(nU, eU), UU && (nU[LU] ??= {}, nU[LU][eU] = {
          get: function() {
            throw new Error(`${eU} is deprecated.`)
          },
          set: function(UU) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(jU, eU, nU[LU][eU]))
      }
    }
    let cn = !1;

    function Nn(UU, jU, eU) {
      cn || (cn = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let nU in jU) Dn(jU[nU], eU)(UU.prototype, nU);
      return UU
    }

    function Xn(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bn;
      if (null == UU || "object" !== typeof UU) throw new Error(`schema(): first argument must be a fields object (got ${typeof UU}).`);
      const nU = {},
        FU = {},
        OU = {},
        pU = {},
        KU = (UU, jU) => {
          if (jU.hasDefault)((UU, jU) => {
            "function" === typeof jU ? pU[UU] = jU : jU && "function" === typeof jU.clone ? pU[UU] = () => jU.clone() : OU[UU] = jU
          })(UU, jU.default);
          else if (!jU.optional) {
            const eU = function(UU) {
              if (UU && "object" === typeof UU) {
                if (void 0 !== UU.array) return () => new en;
                if (void 0 !== UU.map) return () => new Fn;
                if (void 0 !== UU.set) return () => new pn;
                if (void 0 !== UU.collection) return () => new On;
                if (void 0 !== UU.stream) return () => new Kn
              } else if ("function" === typeof UU && Bn.is(UU) && (!UU.prototype.initialize || 0 === UU.prototype.initialize.length)) return () => new UU
            }(jU.type);
            eU && (pU[UU] = eU)
          }
        },
        TU = {},
        wU = [],
        qU = [],
        uU = {},
        AU = [],
        lU = [],
        JU = {},
        WU = [];
      for (const DU in UU) {
        const eU = UU[DU],
          OU = `schema(${jU?`'${jU}'`:""}): field '${DU}'`;
        if (wn(eU)) {
          const UU = eU.toDefinition();
          if (UU.noSync) {
            if (void 0 !== UU.view || UU.unreliable || UU.patchOnly || UU.fullStateOnly || UU.stream) throw new Error(`${OU} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            KU(DU, UU);
            continue
          }
          if (UU.patchOnly && UU.fullStateOnly) throw new Error(`${OU} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const jU = Qj(UU.type, OU);
          if ("function" === typeof jU && !Bn.is(jU)) throw new Error(`${OU} is a synced ref to non-Schema class '${jU.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          nU[DU] = jU, void 0 !== UU.view && (TU[DU] = UU.view), UU.unreliable && wU.push(DU), UU.patchOnly && qU.push(DU), UU.deprecated && (uU[DU] = UU.deprecatedThrows), UU.fullStateOnly && AU.push(DU), UU.stream && lU.push(DU), void 0 !== UU.streamPriority && (JU[DU] = UU.streamPriority), UU.optional && WU.push(DU), KU(DU, UU)
        } else {
          if ("function" !== typeof eU) throw new Error(`${OU} must be a t.* builder, Schema subclass, or method (got ${typeof eU}).`);
          Bn.is(eU) ? (nU[DU] = eU, eU.prototype.initialize && 0 !== eU.prototype.initialize.length || (pU[DU] = () => new eU)) : FU[DU] = eU
        }
      }
      const aU = UU => {
          for (const jU in OU) UU[jU] = OU[jU];
          for (const jU in pU) UU[jU] = pU[jU]()
        },
        zU = () => {
          const UU = {};
          return aU(UU), UU
        },
        fU = "function" === typeof FU.initialize,
        tU = FU.initialize ?? eU._initialize,
        HU = class extends eU {
          constructor() {
            for (var UU = arguments.length, jU = new Array(UU), eU = 0; eU < UU; eU++) jU[eU] = arguments[eU];
            const FU = jU[0];
            void 0 === FU ? (super(), aU(this)) : super(Object.assign(zU(), fU ? (UU => {
              const jU = Object.keys(nU),
                eU = {};
              for (const nU in UU) jU.includes(nU) || (eU[nU] = UU[nU]);
              return eU
            })(FU) : FU)), tU && new.target === HU && tU.apply(this, jU)
          }
        };
      jU && Object.defineProperty(HU, "name", {
        value: jU
      }), bj.setFields(HU, nU), HU._getDefaultValues = zU, HU._initialize = tU, Object.assign(HU.prototype, FU);
      for (const DU in TU) zn(TU[DU])(HU.prototype, DU);
      for (const DU of wU) fn(HU.prototype, DU);
      for (const DU of qU) tn(HU.prototype, DU);
      for (const DU in uU) Sn(uU[DU])(HU.prototype, DU);
      if (AU.length > 0 || lU.length > 0) {
        const UU = HU[Symbol.metadata];
        for (const jU of AU) bj.setFullStateOnly(UU, jU);
        for (const jU of lU) bj.setStream(UU, jU);
        for (const jU in JU) bj.setStreamPriority(UU, jU, JU[jU])
      }
      if (WU.length > 0) {
        const UU = HU[Symbol.metadata];
        for (const jU of WU) UU[UU[jU]].optional = !0
      }
      return HU.extend = (UU, jU) => Xn(UU, jU, HU), HU
    }

    function En(UU) {
      const jU = UU[WU].root,
        eU = {
          ops: {},
          refs: []
        };
      let nU = jU.changes.next;
      for (; nU;) {
        const UU = nU.changeTree;
        void 0 !== UU ? (eU.refs.push(`refId#${UU.ref[KU]}`), UU.forEach(((UU, jU) => {
          if (UU < 0 || !jU) return;
          const nU = FU[jU];
          eU.ops[nU] || (eU.ops[nU] = 0), eU.ops[nU]++
        })), nU = nU.next) : nU = nU.next
      }
      return eU
    }
    class Bn {
      static[wU] = Ye;
      static[qU] = Me;
      [KU];
      [DU];
      static initialize(UU) {
        Object.defineProperty(UU, WU, {
          value: new Ee(UU),
          enumerable: !1,
          writable: !0
        }), UU[DU] = []
      }
      static initializeForDecoder() {
        const UU = Object.create(this.prototype);
        return Ze(UU), UU[DU] = [], UU
      }
      static reset(UU) {
        const jU = UU?.[WU];
        if (void 0 === jU || "function" !== typeof jU.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== jU.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${UU.constructor.name}) with multiple parents.`);
        UU[tU]()
      } [tU]() {
        const UU = this.constructor[Symbol.metadata],
          jU = UU?.[XU] ?? [],
          eU = this[DU];
        for (let nU = 0; nU < jU.length; nU++) {
          const UU = eU[jU[nU]];
          UU?.[tU]?.()
        }
        this[WU].recycle(), this[KU] = void 0
      }
      static is(UU) {
        const jU = UU[Symbol.metadata];
        return "object" === typeof jU && null !== jU
      }
      static isSchema(UU) {
        return "function" === typeof UU?.assign
      }
      static[TU](UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : FU.ADD;
        UU.change(jU, eU)
      }
      static[uU](UU, jU, eU) {
        const nU = UU.constructor[Symbol.metadata],
          FU = nU[jU]?.tag;
        return void 0 === eU ? void 0 === FU : void 0 === FU || (FU === Wn ? eU.isChangeTreeVisible(UU[WU]) : eU.hasTagOnTree(UU[WU], FU))
      }
      constructor(UU) {
        Bn.initialize(this), UU && Bn.assignProps(this, UU)
      }
      assign(UU) {
        return Bn.assignProps(this, UU), this
      }
      static assignProps(UU, jU) {
        const eU = UU.constructor[Symbol.metadata];
        if (eU && void 0 !== eU[NU])
          for (let FU = 0; FU <= eU[NU]; FU++) {
            const nU = eU[FU];
            if (!nU) continue;
            const OU = jU[nU.name];
            void 0 !== OU && (UU[nU.name] = OU)
          }
        const nU = Object.keys(jU);
        for (let FU = 0; FU < nU.length; FU++) {
          const OU = nU[FU];
          eU && void 0 !== eU[OU] || (UU[OU] = jU[OU])
        }
      }
      restore(UU) {
        const jU = this.constructor[Symbol.metadata];
        for (const eU in jU) {
          const nU = jU[eU],
            FU = nU.name,
            OU = nU.type,
            pU = UU[FU];
          if (void 0 !== pU && null !== pU)
            if ("string" === typeof OU) this[FU] = pU;
            else if (Bn.is(OU)) {
            const UU = new OU;
            UU.restore(pU), this[FU] = UU
          } else if ("object" === typeof OU) {
            const UU = Object.keys(OU)[0],
              jU = OU[UU];
            if ("map" === UU) {
              const UU = this[FU];
              for (const eU in pU)
                if (Bn.is(jU)) {
                  const nU = new jU;
                  nU.restore(pU[eU]), UU.set(eU, nU)
                } else UU.set(eU, pU[eU])
            } else if ("array" === UU) {
              const UU = this[FU];
              for (let eU = 0; eU < pU.length; eU++)
                if (Bn.is(jU)) {
                  const nU = new jU;
                  nU.restore(pU[eU]), UU.push(nU)
                } else UU.push(pU[eU])
            }
          }
        }
        return this
      }
      setDirty(UU, jU) {
        const eU = this.constructor[Symbol.metadata];
        this[WU].change(eU[eU[UU]].index, jU)
      }
      pauseTracking() {
        this[WU].pause()
      }
      resumeTracking() {
        this[WU].resume()
      }
      untracked(UU) {
        return this[WU].untracked(UU)
      }
      get isTrackingPaused() {
        return this[WU].paused
      }
      clone() {
        const UU = Object.create(this.constructor.prototype);
        Bn.initialize(UU);
        const jU = this.constructor[Symbol.metadata];
        for (const eU in jU) {
          const nU = jU[eU].name;
          "object" === typeof this[nU] && "function" === typeof this[nU]?.clone ? UU[nU] = this[nU].clone() : UU[nU] = this[nU]
        }
        return UU
      }
      toJSON() {
        const UU = {},
          jU = this.constructor[Symbol.metadata];
        for (const eU in jU) {
          const nU = jU[eU],
            FU = nU.name;
          nU.deprecated || null === this[FU] || "undefined" === typeof this[FU] || (UU[FU] = "function" === typeof this[FU].toJSON ? this[FU].toJSON() : this[FU])
        }
        return UU
      }
      discardAllChanges() {
        this[WU].discardAll()
      } [AU](UU) {
        return this[this.constructor[Symbol.metadata][UU].name]
      } [lU](UU) {
        this[this.constructor[Symbol.metadata][UU].name] = void 0
      }
      static debugRefIds(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          nU = arguments.length > 3 ? arguments[3] : void 0,
          FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const OU = jU ? ` - ${JSON.stringify(UU.toJSON())}` : "",
          pU = UU[WU],
          TU = UU[KU],
          wU = nU ? nU.root.refCount[TU] : pU.refCount,
          qU = wU > 1 ? ` [\xd7${wU}]` : "";
        let uU = `${function(UU){return new Array(UU).fill(0).map(((jU,eU)=>eU===UU-1?"\u2514\u2500 ":"   ")).join("")}(eU)}${FU}${UU.constructor.name} (refId: ${TU})${qU}${OU}\n`;
        return pU.forEachChild(((FU, OU) => {
          let pU = OU;
          "number" === typeof OU && UU.$indexes && (pU = UU.$indexes.get(OU) ?? OU);
          const KU = void 0 !== UU.forEach && void 0 !== pU ? `["${pU}"]: ` : "";
          uU += this.debugRefIds(FU.ref, jU, eU + 1, nU, KU)
        })), uU
      }
      static debugRefIdEncodingOrder(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const eU = [],
          nU = UU[WU];
        if ("changes" === jU) {
          let UU = nU.root.changes?.next;
          for (; UU;) UU.changeTree && eU.push(UU.changeTree.ref[KU]), UU = UU.next;
          return eU
        }
        const FU = "allFilteredChanges" === jU,
          OU = new Set,
          pU = UU => {
            OU.has(UU) || (OU.add(UU), UU.isFiltered === FU && eU.push(UU.ref[KU]), UU.forEachChild(((UU, jU) => pU(UU))))
          };
        return pU(nU), eU
      }
      static debugRefIdsFromDecoder(UU) {
        return this.debugRefIds(UU.state, !1, 0, UU)
      }
      static debugChanges(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const eU = UU[WU],
          nU = jU ? "allChanges" : "changes";
        let OU = `${UU.constructor.name} (${UU[KU]}) -> .${nU}:\n`;
        return jU ? eU.forEachLive((UU => {
          OU += `- [${UU}]: ADD (${JSON.stringify(eU.getValue(Number(UU),!0))})\n`
        })) : eU.forEach(((UU, jU) => {
          UU < 0 || !jU || (OU += `- [${UU}]: ${FU[jU]} (${JSON.stringify(eU.getValue(Number(UU),!1))})\n`)
        })), OU
      }
    }
    OU(Bn);
    const Zn = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class rn {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const UU = {};
        for (const jU in this.changeTrees) UU[jU] = this.changeTrees[jU].refCount;
        return UU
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
      enqueueFilterRefresh(UU) {
        this.types.hasFilters && (UU.flags & Xe || (UU.flags |= Xe, this.pendingFilterRefresh.push(UU)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(UU) {
        this._freeViewIds.push(UU)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(UU) {
        this.activeViews.set(UU.id, new WeakRef(UU))
      }
      unregisterView(UU) {
        this.activeViews.delete(UU.id);
        const jU = UU.id;
        for (const eU of this.streamTrees) eU._dropView(jU)
      }
      forEachActiveView(UU) {
        for (const [jU, eU] of this.activeViews) {
          const nU = eU.deref();
          if (void 0 !== nU) UU(nU);
          else {
            this.activeViews.delete(jU);
            for (const UU of this.streamTrees) UU._dropView(jU)
          }
        }
      }
      registerStream(UU) {
        this.streamTrees.add(UU)
      }
      unregisterStream(UU) {
        this.streamTrees.delete(UU)
      }
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = UU, this.nextUniqueId = jU
      }
      add(UU) {
        const jU = UU.ref;
        void 0 === jU[KU] && (Zn.value = this.nextUniqueId++, Object.defineProperty(jU, KU, Zn));
        const eU = jU[KU],
          nU = void 0 === this.changeTrees[eU];
        nU && (this.changeTrees[eU] = UU), UU.needsRestage && (UU.needsRestage = !1, UU.forEachLiveWithCtx(UU, ee));
        const FU = nU ? 0 : UU.refCount;
        return UU.refCount = FU + 1, FU > 0 && this.enqueueFilterRefresh(UU), nU
      }
      remove(UU) {
        const jU = UU.refCount - 1;
        if (jU <= 0) {
          if (UU.root = void 0, delete this.changeTrees[UU.ref[KU]], UU.isStreamCollection) {
            const jU = UU.ref;
            jU._unregister?.(), this.unregisterStream(jU)
          }
          this.removeFromQueue(UU), this.removeFromUnreliableQueue(UU), UU.refCount = 0, UU.needsRestage = !0, UU.forEachChild(((jU, eU) => {
            jU.removeParent(UU.ref) && (void 0 === jU.parentRef || jU.refCount > 0 ? this.remove(jU) : this.moveNextToParent(jU))
          }))
        } else UU.refCount = jU, this.enqueueFilterRefresh(UU), this.recursivelyMoveNextToParent(UU);
        return jU
      }
      recursivelyMoveNextToParent(UU) {
        this.moveNextToParent(UU), UU.forEachChild(((UU, jU) => this.recursivelyMoveNextToParent(UU)))
      }
      moveNextToParent(UU) {
        UU.changesNode && this._moveNextToParentInList(this.changes, UU, UU.changesNode, "changesNode"), UU.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, UU, UU.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(UU, jU, eU, nU) {
        const FU = jU.parent;
        if (!FU || !FU[WU]) return;
        const OU = FU[WU][nU];
        OU && OU !== eU && (eU.position > OU.position || (eU.prev ? eU.prev.next = eU.next : UU.next = eU.next, eU.next ? eU.next.prev = eU.prev : UU.tail = eU.prev, eU.prev = UU.tail, eU.next = void 0, UU.tail.next = eU, UU.tail = eU, eU.position = UU.nextPosition++))
      }
      enqueueChangeTree(UU) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.changesNode) || (UU.changesNode = this._appendToList(this.changes, UU))
      }
      enqueueUnreliable(UU) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU.unreliableChangesNode) || (UU.unreliableChangesNode = this._appendToList(this.unreliableChanges, UU))
      }
      _appendToList(UU, jU) {
        const eU = this._nodePool;
        let nU;
        return eU.length > 0 ? (nU = eU.pop(), nU.changeTree = jU, nU.next = void 0, nU.prev = void 0) : nU = {
          changeTree: jU,
          next: void 0,
          prev: void 0,
          position: 0
        }, UU.next ? (nU.prev = UU.tail, UU.tail.next = nU, UU.tail = nU) : (UU.nextPosition = 0, UU.next = nU, UU.tail = nU), nU.position = UU.nextPosition++, nU
      }
      releaseNode(UU) {
        UU.changeTree = void 0, UU.prev = void 0, UU.next = void 0, this._nodePool.push(UU)
      }
      removeFromQueue(UU) {
        return this._removeNode(this.changes, UU, UU.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(UU) {
        return this._removeNode(this.unreliableChanges, UU, UU.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(UU, jU, eU, nU) {
        return !(!eU || eU.changeTree !== jU) && (eU.prev ? eU.prev.next = eU.next : UU.next = eU.next, eU.next ? eU.next.prev = eU.prev : UU.tail = eU.prev, jU[nU] = void 0, this.releaseNode(eU), !0)
      }
    }

    function Yn(UU, jU) {
      if (-1 === jU || jU >= UU.length) return !1;
      const eU = UU.length - 1;
      for (let nU = jU; nU < eU; nU++) UU[nU] = UU[nU + 1];
      return UU.length = eU, !0
    }

    function In(UU, jU, eU) {
      const nU = ~eU,
        FU = UU.changeTrees;
      for (const OU in FU) {
        const UU = FU[OU],
          eU = UU.visibleViews;
        void 0 !== eU && jU < eU.length && (eU[jU] &= nU);
        const pU = UU.subscribedViews;
        void 0 !== pU && jU < pU.length && (pU[jU] &= nU);
        const KU = UU.tagViews;
        void 0 !== KU && KU.forEach((UU => {
          jU < UU.length && (UU[jU] &= nU)
        }))
      }
    }
    const Gn = new FinalizationRegistry((UU => {
      let {
        root: jU,
        id: eU,
        slot: nU,
        bit: FU
      } = UU;
      In(jU, nU, FU), jU.activeViews.delete(eU);
      for (const OU of jU.streamTrees) OU._dropView(eU);
      jU.releaseViewId(eU)
    }));

    function hn(UU) {
      if (void 0 === UU) return "undefined";
      if (null === UU) return "null";
      const jU = typeof UU;
      return "string" === jU ? JSON.stringify(UU.length > 30 ? `${UU.slice(0,30)}\u2026` : UU) : "object" !== jU && "function" !== jU ? `${jU} ${String(UU)}` : Array.isArray(UU) ? `Array(${UU.length})` : UU.constructor?.name ?? "Object"
    }
    class Vn {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = UU, UU && (this.items = [])
      }
      _bindRoot(UU) {
        void 0 === this._root && (this._root = UU, this.id = UU.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), UU.registerView(this), Gn.register(this, {
          root: UU,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), In(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), Gn.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(UU) {
        const jU = UU.visibleViews,
          eU = this._slot;
        return void 0 !== jU && eU < jU.length && 0 !== (jU[eU] & this._bit)
      }
      markVisible(UU) {
        const jU = this._slot;
        let eU = UU.visibleViews;
        for (void 0 === eU && (eU = UU.visibleViews = []); eU.length <= jU;) eU.push(0);
        eU[jU] |= this._bit
      }
      unmarkVisible(UU) {
        const jU = UU.visibleViews;
        if (void 0 === jU) return;
        const eU = this._slot;
        eU < jU.length && (jU[eU] &= ~this._bit)
      }
      isSubscribed(UU) {
        const jU = UU.subscribedViews,
          eU = this._slot;
        return void 0 !== jU && eU < jU.length && 0 !== (jU[eU] & this._bit)
      }
      _setSubscribed(UU) {
        const jU = this._slot;
        let eU = UU.subscribedViews;
        for (void 0 === eU && (eU = UU.subscribedViews = []); eU.length <= jU;) eU.push(0);
        eU[jU] |= this._bit
      }
      _clearSubscribed(UU) {
        const jU = UU.subscribedViews;
        if (void 0 === jU) return;
        const eU = this._slot;
        eU < jU.length && (jU[eU] &= ~this._bit)
      }
      hasTagOnTree(UU, jU) {
        const eU = UU.tagViews;
        if (void 0 === eU) return !1;
        const nU = this._slot,
          FU = this._bit;
        for (let OU = jU; 0 !== OU; OU &= OU - 1) {
          const UU = eU.get(OU & -OU);
          if (void 0 !== UU && nU < UU.length && 0 !== (UU[nU] & FU)) return !0
        }
        return !1
      }
      addTag(UU, jU) {
        if (jU === Wn) return;
        let eU = UU.tagViews;
        void 0 === eU && (eU = UU.tagViews = new Map);
        const nU = this._slot,
          FU = this._bit;
        for (let OU = jU; OU > 0; OU &= OU - 1) {
          const UU = OU & -OU;
          let jU = eU.get(UU);
          for (void 0 === jU && (jU = [], eU.set(UU, jU)); jU.length <= nU;) jU.push(0);
          jU[nU] |= FU
        }
      }
      removeTag(UU, jU) {
        if (jU === Wn) return;
        const eU = UU.tagViews;
        if (void 0 === eU) return;
        const nU = this._slot,
          FU = ~this._bit;
        for (let OU = jU; OU > 0; OU &= OU - 1) {
          const UU = eU.get(OU & -OU);
          void 0 !== UU && nU < UU.length && (UU[nU] &= FU)
        }
      }
      removeAllTagsOnTree(UU) {
        const jU = UU.tagViews;
        if (void 0 === jU) return;
        const eU = this._slot,
          nU = ~this._bit;
        jU.forEach((UU => {
          eU < UU.length && (UU[eU] &= nU)
        }))
      }
      add(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wn,
          eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(UU, jU, eU, !1)
      }
      _addImmediate(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wn;
        this._add(UU, jU, !0, !0)
      }
      _add(UU, jU, eU, nU) {
        const OU = UU?.[WU];
        if (!OU) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${hn(UU)}`), !1;
        const pU = OU.parent;
        if (!pU && 0 !== UU[KU]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${OU.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== OU.root && this._bindRoot(OU.root);
        const TU = pU?.[WU];
        if (!nU && TU?.isStreamCollection) return Zj(pU, this.id, OU.parentIndex), !0;
        const wU = UU.constructor[Symbol.metadata],
          qU = this.isVisible(OU);
        if (!this.iterable || !eU || qU && -1 !== this.items.indexOf(UU) || this.items.push(UU), this.markVisible(OU), eU && pU && this.addParentOf(OU, jU), !nU && OU.isStreamCollection) return !0;
        if (jU === Wn && OU.isNew) return this._markSubtreeVisible(OU, jU), !1;
        let uU = this.changes.get(UU[KU]);
        void 0 === uU && (uU = new Map, this.changes.set(UU[KU], uU));
        let AU = !1;
        const lU = OU.encDescriptor.tags;
        if (OU.forEachChild(((UU, eU) => {
            const nU = lU[eU];
            if (void 0 !== nU) {
              if (!(nU === Wn || jU !== Wn && 0 !== (nU & jU))) return
            }
            this.add(UU.ref, jU, !1) && (AU = !0)
          })), jU !== Wn) {
          this.addTag(OU, jU);
          const UU = wU?.[EU];
          if (void 0 !== UU)
            for (let eU = jU; eU > 0; eU &= eU - 1) UU[eU & -eU]?.forEach((UU => {
              OU.getChange(UU) !== FU.DELETE && uU.set(UU, FU.ADD)
            }))
        }
        if ((jU === Wn || !qU) && (!OU.isNew || AU))
          if (OU.isArray && "string" !== typeof OU.refTarget[aU]) OU.refTarget.items.length > 0 && (uU.set(-1, FU.ADD), AU = !0);
          else {
            const UU = OU.encDescriptor.tags;
            OU.forEachLive((eU => {
              const nU = UU[eU];
              (void 0 === nU || nU === Wn || jU !== Wn && 0 !== (nU & jU)) && (uU.set(eU, FU.ADD), AU = !0)
            }))
          } return AU
      }
      _markSubtreeVisible(UU, jU) {
        const eU = UU.encDescriptor.tags;
        UU.forEachChild(((UU, nU) => {
          const FU = eU[nU];
          if (void 0 !== FU) {
            if (!(FU === Wn || jU !== Wn && 0 !== (FU & jU))) return
          }
          UU.isNew ? (this.markVisible(UU), this._markSubtreeVisible(UU, jU)) : this._add(UU.ref, jU, !1, !1)
        }))
      }
      addParentOf(UU, jU) {
        const eU = UU.parent[WU],
          nU = UU.parentIndex;
        this.isVisible(eU) || this.markVisible(eU);
        const OU = eU.parent?.[WU];
        if (OU && this.addParentOf(eU, jU), eU.hasFilteredFields && eU.getChange(nU) !== FU.DELETE) {
          let OU = this.changes.get(eU.ref[KU]);
          void 0 === OU && (OU = new Map, this.changes.set(eU.ref[KU], OU));
          const pU = eU.encDescriptor.tags[nU];
          void 0 !== pU && pU !== Wn && 0 !== (pU & jU) && this.addTag(eU, jU), OU.set(eU.isArray ? UU : nU, FU.ADD)
        }
      }
      _touchAncestorsOf(UU) {
        let jU = UU.parent?.[WU];
        if (void 0 === jU) return;
        const eU = [];
        for (; void 0 !== jU;) {
          if (jU.hasFilteredFields) {
            const UU = jU.ref[KU];
            if (this.changes.has(UU)) break;
            eU.push(jU)
          }
          jU = jU.parent?.[WU]
        }
        for (let nU = eU.length - 1; nU >= 0; nU--) this.changes.set(eU[nU].ref[KU], new Map)
      }
      remove(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wn,
          eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = UU?.[WU];
        if (!nU) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${hn(UU)}`), this;
        const OU = nU.parent?.[WU];
        if (OU?.isStreamCollection) return this.unmarkVisible(nU), this.iterable && !eU && Yn(this.items, this.items.indexOf(UU)),
          function(UU, jU, eU, nU, OU) {
            const pU = UU._stream;
            if (void 0 === pU) return !1;
            const KU = pU.pendingByView.get(jU);
            if (KU?.has(nU)) return KU.delete(nU), !1;
            const TU = pU.sentByView.get(jU);
            if (TU?.has(nU)) {
              TU.delete(nU);
              let UU = OU.get(eU);
              return void 0 === UU && (UU = new Map, OU.set(eU, UU)), UU.set(nU, FU.DELETE), !0
            }
          }(nU.parent, this.id, nU.parent[KU], nU.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(nU), this;
        if (nU.isStreamCollection) {
          this.unmarkVisible(nU), this.iterable && !eU && Yn(this.items, this.items.indexOf(UU));
          const jU = nU.ref,
            OU = jU._stream;
          if (void 0 !== OU) {
            OU.pendingByView.get(this.id)?.clear();
            const UU = OU.sentByView.get(this.id);
            if (void 0 !== UU && UU.size > 0) {
              const eU = jU[KU];
              let nU = this.changes.get(eU);
              void 0 === nU && (nU = new Map, this.changes.set(eU, nU));
              for (const jU of UU) nU.set(jU, FU.DELETE);
              UU.clear()
            }
          }
          return this
        }
        this.unmarkVisible(nU), this.iterable && !eU && Yn(this.items, this.items.indexOf(UU));
        const pU = nU.ref,
          TU = pU.constructor[Symbol.metadata],
          wU = pU[KU];
        this._touchAncestorsOf(nU);
        let qU = this.changes.get(wU);
        if (void 0 === qU && (qU = new Map, this.changes.set(wU, qU)), jU === Wn) {
          const UU = nU.parent;
          if (UU && !bj.isValidInstance(UU) && nU.isFiltered) {
            const jU = OU.isArray ? nU : nU.parentIndex,
              eU = UU[KU];
            let pU = this.changes.get(eU);
            void 0 === pU ? (pU = new Map, this.changes.set(eU, pU)) : pU.get(jU) === FU.ADD && this._dropPendingEntries(nU), pU.set(jU, FU.DELETE), this._recursiveDeleteVisibleChangeTree(nU)
          } else TU?.[oU]?.forEach((UU => this._removeViewField(nU, qU, UU)))
        } else {
          const UU = TU?.[EU];
          if (void 0 !== UU)
            for (let eU = jU; eU > 0; eU &= eU - 1) UU[eU & -eU]?.forEach((UU => this._removeViewField(nU, qU, UU)))
        }
        return void 0 === jU ? this.removeAllTagsOnTree(nU) : this.removeTag(nU, jU), this
      }
      has(UU) {
        return this.isVisible(UU[WU])
      }
      hasTag(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wn;
        return this.hasTagOnTree(UU[WU], jU)
      }
      subscribe(UU, jU) {
        const eU = UU?.[WU];
        if (!eU) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${hn(UU)}`), this;
        if (void 0 === this._root && void 0 !== eU.root && this._bindRoot(eU.root), void 0 !== jU)
          if (eU.isStreamCollection) {
            const eU = Nj(UU);
            null === jU ? eU.priorityByView?.delete(this.id) : (eU.priorityByView ??= new Map).set(this.id, jU)
          } else {
            const jU = UU?.constructor?.name ?? "collection",
              nU = eU.parent;
            if (void 0 === nU) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${jU} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const UU = nU?.constructor?.[Symbol.metadata]?.[eU.parentIndex]?.name,
                FU = UU ? `${nU.constructor.name}#${UU}` : jU;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${FU} is a ${jU}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(eU)) return this;
        const nU = void 0 !== eU.parent && !this.isVisible(eU);
        if (nU ? (this.addParentOf(eU, Wn), this._add(UU, Wn, !1, !1)) : this.markVisible(eU), this._setSubscribed(eU), eU.isStreamCollection) {
          const jU = UU;
          eU.forEachChild(((UU, eU) => {
            Zj(jU, this.id, eU)
          }))
        } else nU || eU.forEachChild((UU => {
          this.markVisible(UU)
        }));
        return this
      }
      unsubscribe(UU) {
        const jU = UU?.[WU];
        if (!jU) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${hn(UU)}`), this;
        if (!this.isSubscribed(jU)) return this;
        this._clearSubscribed(jU);
        const eU = jU.ref[KU];
        if (jU.isStreamCollection) {
          const jU = UU._stream;
          if (void 0 !== jU) {
            jU.pendingByView.get(this.id)?.clear();
            const UU = jU.sentByView.get(this.id);
            if (void 0 !== UU && UU.size > 0) {
              let jU = this.changes.get(eU);
              void 0 === jU && (jU = new Map, this.changes.set(eU, jU));
              for (const eU of UU) jU.set(eU, FU.DELETE);
              UU.clear()
            }
          }
        } else {
          const UU = jU.isArray;
          let nU = this.changes.get(eU);
          jU.forEachChild(((jU, OU) => {
            void 0 === nU && (nU = new Map, this.changes.set(eU, nU)), nU.set(UU ? jU : OU, FU.DELETE), this.unmarkVisible(jU)
          }))
        }
        return this.unmarkVisible(jU), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let UU = 0, jU = this.items.length; UU < jU; UU++) this.remove(this.items[UU], Wn, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(UU) {
        let jU = this.isVisible(UU);
        if (!jU && UU.isVisibilitySharedWithParent)
          if (this.isVisible(UU.parent[WU])) this.markVisible(UU), jU = !0;
          else
            for (let eU = UU.extraParents; void 0 !== eU; eU = eU.next) {
              const nU = eU.ref[WU];
              if (nU.isFiltered && this.isVisible(nU)) {
                this.markVisible(UU), jU = !0;
                break
              }
            }
        return jU
      }
      _recursiveDeleteVisibleChangeTree(UU) {
        UU.forEachChild((UU => {
          this.unmarkVisible(UU), this._recursiveDeleteVisibleChangeTree(UU)
        }))
      }
      _dropPendingEntries(UU) {
        this.changes.delete(UU.ref[KU]), UU.forEachChild((UU => this._dropPendingEntries(UU)))
      }
      _removeViewField(UU, jU, eU) {
        const nU = jU.get(eU) === FU.ADD;
        jU.set(eU, FU.DELETE);
        const OU = UU.ref[UU.encDescriptor.names[eU]],
          pU = OU?.[WU];
        pU && (this.unmarkVisible(pU), this._recursiveDeleteVisibleChangeTree(pU), nU && this._dropPendingEntries(pU))
      }
    }

    function yn(UU) {
      UU.structSwitchEmitted || (UU.shouldEmitSwitch && (UU.buffer[UU.it.offset++] = 255, jj.number(UU.buffer, UU.ref[KU], UU.it)), UU.structSwitchEmitted = !0)
    }

    function gn(UU, jU) {
      mn(UU, jU, FU.ADD)
    }

    function Qn(UU, jU) {
      if (jU._fullSyncGen === UU.gen) return;
      jU._fullSyncGen = UU.gen;
      if (!UU.hasView || UU.view.isChangeTreeVisible(jU)) {
        const eU = jU.encDescriptor;
        UU.changeTree = jU, UU.ref = jU.ref, UU.encoder = eU.encoder, UU.filter = eU.filter, UU.metadata = eU.metadata, UU.treeIsFiltered = jU.isFiltered, UU.isSchema = eU.isSchema, UU.filterBitmask = eU.filterBitmask, UU.tags = eU.tags, UU.structSwitchEmitted = !1, UU.shouldEmitSwitch = UU.hasView || UU.it.offset > UU.initialOffset || jU !== UU.rootChangeTree, jU.isArray && jU.collDirty.size > 0 && (jU.flags |= 512), Fe(jU, UU, gn)
      }
      ze(jU, UU, Cn)
    }

    function Cn(UU, jU, eU) {
      Qn(UU, jU)
    }

    function mn(UU, jU, eU) {
      if (jU < 0) {
        if (UU.treeIsFiltered !== UU.emitFiltered) return;
        return yn(UU), void(UU.buffer[UU.it.offset++] = 255 & Math.abs(jU))
      }
      if ((UU.isSchema ? UU.treeIsFiltered || (jU < 32 ? 0 !== (UU.filterBitmask & 1 << jU) : void 0 !== UU.tags[jU]) : UU.treeIsFiltered) !== UU.emitFiltered) return;
      const nU = UU.isEncodeAll ? FU.ADD : eU;
      void 0 !== nU && (void 0 === UU.filter || UU.filter(UU.ref, jU, UU.view)) && (yn(UU), UU.encoder(UU.self, UU.buffer, UU.changeTree, jU, nU, UU.it, UU.isEncodeAll, UU.hasView, UU.metadata))
    }

    function kn(UU, jU) {
      const eU = new Uint8Array(UU.length + jU.length);
      return eU.set(UU, 0), eU.set(jU, UU.length), eU
    }
    class sn {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(sn.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(UU, jU) {
        this.context = ij.cache(UU.constructor), this.root = jU ?? new rn(this.context), this.setState(UU)
      }
      setState(UU) {
        this.state = UU, this.state[WU].setRoot(this.root)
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
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jU = arguments.length > 1 ? arguments[1] : void 0,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.offset;
        return this._encodeChannel(UU, jU, eU, nU, !1)
      }
      encodeUnreliable() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jU = arguments.length > 1 ? arguments[1] : void 0,
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.offset;
        return this._encodeChannel(UU, jU, eU, nU, !0)
      }
      _encodeChannel(UU, jU, eU, nU, FU) {
        this.root.pendingFilterRefresh.length > 0 && pe(this.root);
        const OU = void 0 !== jU,
          pU = this.state[WU],
          KU = this._encodeCtx;
        KU.self = this, KU.buffer = eU, KU.it = UU, KU.view = jU, KU.isEncodeAll = !1, KU.hasView = OU, KU.emitFiltered = OU;
        let TU = FU ? this.root.unreliableChanges : this.root.changes;
        for (; TU = TU.next;) {
          const eU = TU.changeTree;
          if (OU && !jU.isChangeTreeVisible(eU)) continue;
          const wU = FU ? eU.unreliableRecorder : eU;
          if (!wU || !wU.has()) continue;
          const qU = eU.encDescriptor;
          KU.changeTree = eU, KU.ref = eU.ref, KU.encoder = qU.encoder, KU.filter = qU.filter, KU.metadata = qU.metadata, KU.treeIsFiltered = eU.isFiltered, KU.isSchema = qU.isSchema, KU.filterBitmask = qU.filterBitmask, KU.tags = qU.tags, KU.structSwitchEmitted = !1, KU.isRootTree = eU === pU, KU.shouldEmitSwitch = OU || UU.offset > nU || !KU.isRootTree, wU.forEachWithCtx(KU, mn)
        }
        return FU || OU || !this._isStreamBroadcastMode || this._emitStreamBroadcast(eU, UU), UU.offset > eU.byteLength ? (eU = this._resizeBuffer(eU, UU.offset), UU.offset = nU, this._encodeChannel(UU, jU, eU, nU, FU)) : eU.subarray(0, UU.offset)
      }
      encodeFullSync(UU, jU, eU, nU) {
        let FU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : UU.offset;
        this.root.pendingFilterRefresh.length > 0 && pe(this.root);
        const OU = void 0 !== nU,
          pU = this.state[WU],
          KU = this._encodeCtx;
        return KU.self = this, KU.buffer = jU, KU.it = UU, KU.view = nU, KU.isEncodeAll = !0, KU.hasView = OU, KU.emitFiltered = eU, KU.gen = ++this._fullSyncGen, KU.initialOffset = FU, KU.rootChangeTree = pU, Qn(KU, pU), UU.offset > jU.byteLength ? (jU = this._resizeBuffer(jU, UU.offset), UU.offset = FU, this.encodeFullSync(UU, jU, eU, nU, FU)) : jU.subarray(0, UU.offset)
      }
      _resizeBuffer(UU, jU) {
        const eU = Math.ceil(jU / sn.BUFFER_SIZE) * sn.BUFFER_SIZE,
          nU = new Uint8Array(eU);
        return nU.set(UU), UU === this.sharedBuffer && (this.sharedBuffer = nU), nU
      }
      encodeAll() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(UU, jU, !1)
      }
      encodeAllView(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const FU = eU.offset;
        return nU = this.encodeFullSync(eU, nU, !0, UU, FU), kn(nU.subarray(0, jU), nU.subarray(FU, eU.offset))
      }
      ensureCapacity(UU, jU) {
        if (jU + sn.BUFFER_SIZE <= UU.byteLength) return UU;
        const eU = Math.ceil((jU + sn.BUFFER_SIZE) / sn.BUFFER_SIZE) * sn.BUFFER_SIZE,
          nU = new Uint8Array(eU);
        return nU.set(UU.subarray(0, jU)), UU === this.sharedBuffer && (this.sharedBuffer = nU), nU
      }
      encodeView(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          OU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const pU = eU.offset;
        this._emitStreamPriority(UU);
        for (const TU of UU.changes.keys()) {
          const jU = UU.changes.get(TU),
            OU = this.root.changeTrees[TU];
          if (void 0 === OU) {
            UU.changes.delete(TU);
            continue
          }
          if (0 === jU.size) continue;
          const pU = OU.encDescriptor,
            wU = pU.encoder,
            qU = pU.metadata,
            uU = OU.ref,
            lU = OU.refTarget;
          nU = this.ensureCapacity(nU, eU.offset), nU[eU.offset++] = 255, jj.number(nU, uU[KU], eU);
          for (const [TU, JU] of jU) {
            let jU;
            if (-1 === TU) {
              const UU = lU.tmpItems,
                jU = lU.deletedIndexes;
              for (let pU = 0; pU < UU.length; pU++) void 0 !== UU[pU] && !0 !== jU[pU] && wU(this, nU, OU, pU, FU.ADD, eU, !1, !0, qU);
              continue
            }
            if ("number" === typeof TU) jU = TU;
            else {
              const eU = TU.indexInParent(uU);
              if (void 0 === eU) continue;
              if (jU = eU, JU === FU.ADD && OU.getChange(jU) === FU.DELETE) {
                UU.changes.delete(TU.ref[KU]);
                continue
              }
            }
            wU(this, nU, OU, jU, void 0 !== lU[AU](jU) && JU || FU.DELETE, eU, !1, !0, qU)
          }
        }
        return UU.changes.clear(), nU = this.encode(eU, UU, nU), OU ? kn(nU.subarray(0, jU), nU.subarray(pU, eU.offset)) : nU.subarray(pU, eU.offset)
      }
      encodeUnreliableView(UU, jU, eU) {
        let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const FU = eU.offset;
        return nU = this.encodeUnreliable(eU, UU, nU, FU), kn(nU.subarray(0, jU), nU.subarray(FU, eU.offset))
      }
      _emitStreamBroadcast(UU, jU) {
        const eU = this.root.streamTrees;
        for (const nU of eU) {
          const eU = nU,
            OU = eU[WU],
            pU = eU[KU];
          if (void 0 === pU) continue;
          const TU = eU._stream,
            wU = TU.broadcastDeletes,
            qU = TU.broadcastPending,
            uU = TU.sentBroadcast,
            lU = wU.size > 0,
            JU = qU.size > 0,
            aU = OU.encDescriptor,
            zU = aU.encoder,
            fU = aU.metadata;
          if (lU || JU) {
            if (UU[jU.offset++] = 255, jj.number(UU, pU, jU), lU) {
              for (const eU of wU) zU(this, UU, OU, eU, FU.DELETE, jU, !1, !1, fU);
              wU.clear()
            }
            const nU = TU.maxPerTick,
              JU = [];
            let aU = 0;
            const tU = [];
            for (const pU of qU) {
              if (aU >= nU) break;
              const KU = eU[AU](pU);
              void 0 !== KU ? (zU(this, UU, OU, pU, FU.ADD, jU, !1, !1, fU), uU.add(pU), JU.push(KU), tU.push(pU), aU++) : tU.push(pU)
            }
            for (const UU of tU) qU.delete(UU);
            for (const eU of JU) {
              const nU = eU[WU];
              if (void 0 === nU) continue;
              const OU = eU[KU];
              if (void 0 === OU) continue;
              UU[jU.offset++] = 255, jj.number(UU, OU, jU);
              const pU = nU.encDescriptor,
                TU = pU.encoder,
                wU = pU.metadata;
              nU.forEachLive((eU => {
                bj.hasUnreliableAtIndex(wU, eU) || TU(this, UU, nU, eU, FU.ADD, jU, !1, !1, wU)
              }))
            }
          }
          for (const nU of uU) {
            const FU = eU[AU](nU);
            if (void 0 === FU) continue;
            const OU = FU[WU];
            if (void 0 === OU || !OU.has()) continue;
            const pU = FU[KU];
            if (void 0 === pU) continue;
            UU[jU.offset++] = 255, jj.number(UU, pU, jU);
            const TU = OU.encDescriptor,
              wU = TU.encoder,
              qU = TU.metadata;
            OU.forEach(((eU, nU) => {
              eU < 0 || bj.hasUnreliableAtIndex(qU, eU) || wU(this, UU, OU, eU, nU, jU, !1, !1, qU)
            }))
          }
        }
      }
      _emitStreamPriority(UU) {
        const jU = this.root.streamTrees;
        if (0 === jU.size) return;
        const eU = UU.id;
        for (const nU of jU) {
          const jU = nU,
            OU = jU._stream,
            pU = OU.pendingByView.get(eU);
          if (void 0 === pU || 0 === pU.size) continue;
          const TU = OU.priorityByView?.get(eU),
            wU = void 0 !== TU,
            qU = OU.priority,
            uU = OU.maxPerTick,
            lU = [],
            JU = [];
          if (wU || void 0 !== qU) {
            const eU = [],
              nU = [];
            let FU = 0;
            for (const OU of pU) {
              const pU = jU[AU](OU);
              if (void 0 === pU) {
                JU.push(OU);
                continue
              }
              const KU = wU ? TU(pU) : qU(UU, pU);
              if (FU < uU) {
                let UU = FU++;
                for (; UU > 0 && nU[UU - 1] < KU;) nU[UU] = nU[UU - 1], eU[UU] = eU[UU - 1], UU--;
                nU[UU] = KU, eU[UU] = OU
              } else if (KU > nU[uU - 1]) {
                let UU = uU - 1;
                for (; UU > 0 && nU[UU - 1] < KU;) nU[UU] = nU[UU - 1], eU[UU] = eU[UU - 1], UU--;
                nU[UU] = KU, eU[UU] = OU
              }
            }
            for (let UU = 0; UU < FU; UU++) lU.push(eU[UU])
          } else
            for (const UU of pU) {
              if (lU.length >= uU) break;
              lU.push(UU)
            }
          for (const UU of JU) pU.delete(UU);
          const aU = lU.length;
          let zU = OU.sentByView.get(eU);
          void 0 === zU && (zU = new Set, OU.sentByView.set(eU, zU));
          for (let eU = 0; eU < aU; eU++) {
            const nU = lU[eU],
              OU = jU[AU](nU);
            if (void 0 === OU) {
              pU.delete(nU);
              continue
            }
            UU._addImmediate(OU);
            const TU = OU[WU];
            if (void 0 !== TU) {
              const jU = OU[KU];
              let eU = UU.changes.get(jU);
              void 0 === eU && (eU = new Map, UU.changes.set(jU, eU));
              const nU = TU.metadata;
              TU.forEachLive((UU => {
                bj.hasUnreliableAtIndex(nU, UU) || eU.set(UU, FU.ADD)
              }))
            }
            pU.delete(nU), zU.add(nU)
          }
        }
      }
      discardChanges() {
        const UU = this.root.changes;
        let jU = UU.next;
        const eU = this.root;
        for (; jU;) {
          const UU = jU.next;
          jU.changeTree.endEncode(), eU.releaseNode(jU), jU = UU
        }
        UU.next = void 0, UU.tail = void 0
      }
      discardUnreliableChanges() {
        const UU = this.root.unreliableChanges;
        let jU = UU.next;
        const eU = this.root;
        for (; jU;) {
          const UU = jU.next;
          jU.changeTree.endEncodeUnreliable(), eU.releaseNode(jU), jU = UU
        }
        UU.next = void 0, UU.tail = void 0
      }
      tryEncodeTypeId(UU, jU, eU, nU) {
        const FU = this.context.getTypeId(jU),
          OU = this.context.getTypeId(eU);
        void 0 !== OU ? FU !== OU && (UU[nU.offset++] = 213, jj.number(UU, OU, nU)) : console.warn(`@colyseus/schema WARNING: Class "${eU.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const UU = this.root;
        if (0 === UU.streamTrees.size) return !1;
        const jU = 0 === UU.activeViews.size;
        for (const eU of UU.streamTrees)
          if (jU ? Bj(eU) : Ej(eU, UU)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class bn extends Error {
      constructor(UU) {
        super(UU), this.name = "DecodingWarning"
      }
    }
    const Mn = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class xn {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(UU, jU) {
        let eU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(UU, jU), void 0 === jU[KU] ? (Mn.value = UU, Object.defineProperty(jU, KU, Mn)) : jU[KU] !== UU && (jU[KU] = UU), eU && (this.refCount[UU] = (this.refCount[UU] || 0) + 1), this.deletedRefs.has(UU) && this.deletedRefs.delete(UU)
      }
      removeRef(UU) {
        const jU = this.refCount[UU];
        if (void 0 !== jU)
          if (0 !== jU)(this.refCount[UU] = jU - 1) <= 0 && this.deletedRefs.add(UU);
          else try {
            const jU = this.refs.get(UU);
            throw new bn(`trying to remove refId '${UU}' with 0 refCount (${jU.constructor.name}: ${JSON.stringify(jU)})`)
          } catch (TF) {
            console.warn(TF)
          } else try {
            throw new bn("trying to remove refId that doesn't exist: " + UU)
          } catch (TF) {
            console.warn(TF)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((UU => {
          if (this.refCount[UU] > 0) return;
          const jU = this.refs.get(UU),
            eU = jU.constructor[Symbol.metadata];
          if (null != eU)
            for (const nU in eU) {
              const UU = jU[eU[nU].name];
              if ("object" === typeof UU && UU) {
                const jU = UU[KU];
                void 0 === jU || this.deletedRefs.has(jU) || this.removeRef(jU)
              }
            } else "function" === typeof jU[aU] && Array.from(jU.values()).forEach((UU => {
              const jU = UU[KU];
              void 0 === jU || this.deletedRefs.has(jU) || this.removeRef(jU)
            }));
          this.refs.delete(UU), delete this.refCount[UU], delete this.callbacks[UU]
        })), this.deletedRefs.clear()
      }
      addCallback(UU, jU, eU) {
        if (void 0 === UU) {
          const UU = "number" === typeof jU ? FU[jU] : jU;
          throw new Error(`Can't addCallback on '${UU}' (refId is undefined)`)
        }
        return this.callbacks[UU] || (this.callbacks[UU] = {}), this.callbacks[UU][jU] || (this.callbacks[UU][jU] = []), this.callbacks[UU][jU].push(eU), () => this.removeCallback(UU, jU, eU)
      }
      removeCallback(UU, jU, eU) {
        const nU = this.callbacks?.[UU]?.[jU]?.indexOf(eU);
        void 0 !== nU && -1 !== nU && Yn(this.callbacks[UU][jU], nU)
      }
    }
    class vn {
      context;
      state;
      root;
      currentRefId = 0;
      JG;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(UU, jU) {
        this.setState(UU), this.context = jU || new ij(UU.constructor)
      }
      setState(UU) {
        this.state = UU, this.root = new xn, this.root.addRef(0, UU)
      }
      decode(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const FU = void 0 !== this.JG ? [] : null,
          OU = this.root,
          pU = UU.byteLength;
        let KU = eU.constructor[qU];
        for (this.currentRefId = 0; jU.offset < pU;) {
          if (UU[jU.offset] == nU) {
            jU.offset++, eU[HU]?.();
            const nU = tj.number(UU, jU),
              FU = OU.refs.get(nU);
            FU ? (eU = FU, KU = eU.constructor[qU], this.currentRefId = nU) : (console.error(`"refId" not found: ${nU}`, {
              previousRef: eU,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(UU, jU, pU));
            continue
          } - 1 !== KU(this, UU, jU, eU, FU) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(UU, jU, pU))
        }
        return eU[HU]?.(), null !== this.resyncVisited && function(UU, jU) {
          UU.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : ie(UU, UU.state, new Set, jU)
        }(this, FU), null !== FU && this.JG?.(FU), OU.garbageCollectDeletedRefs(), FU
      }
      decodeResync(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(UU, jU)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(UU, jU, eU) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const FU = {
          offset: jU.offset
        };
        for (; jU.offset < eU && (UU[jU.offset] !== nU || (FU.offset = jU.offset + 1, !this.root.refs.has(tj.number(UU, FU))));) jU.offset++
      }
      getInstanceType(UU, jU, eU) {
        let nU;
        if (213 === UU[jU.offset]) {
          jU.offset++;
          const eU = tj.number(UU, jU);
          nU = this.context.get(eU)
        }
        return nU || eU
      }
      createInstanceOfType(UU) {
        return UU.initializeForDecoder()
      }
      removeChildRefs(UU, jU) {
        const eU = "string" !== typeof UU[aU],
          nU = UU[KU];
        UU.forEach(((OU, pU) => {
          jU?.push({
            ref: UU,
            refId: nU,
            op: FU.DELETE,
            field: pU,
            value: void 0,
            previousValue: OU
          }), eU && this.root.removeRef(OU[KU])
        }))
      }
    }
    const Pn = Xn({
        min: Jn.float64(),
        max: Jn.float64(),
        bits: Jn.uint8(),
        mode: Jn.uint8()
      }, "QuantizedDescriptor"),
      dn = Xn({
        name: Jn.string(),
        type: Jn.string(),
        referencedType: Jn.number(),
        childPrimitive: Jn.string(),
        quantized: Jn.ref(Pn).optional()
      }, "ReflectionField"),
      UF = Xn({
        id: Jn.number(),
        extendsId: Jn.number(),
        fields: Jn.array(dn)
      }, "ReflectionType"),
      jF = Xn({
        types: Jn.array(UF),
        rootType: Jn.number()
      }, "Reflection");

    function eF(UU) {
      const jU = UU.root,
        eU = jU.callbacks,
        nU = new WeakMap;
      let OU;

      function pU(UU, eU) {
        let wU = eU.instance?.constructor[Symbol.metadata] || UU,
          qU = eU.instance && "function" === typeof eU.instance.forEach || UU && !Bn.is(UU);
        if (wU && !qU) {
          const UU = function(UU, FU, pU, TU) {
            return TU && void 0 !== eU.instance[FU] && !nU.has(OU) && pU(eU.instance[FU], void 0), jU.addCallback(UU[KU], FU, pU)
          };
          return new Proxy({
            listen: function(jU, FU) {
              let pU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (eU.instance) return UU(eU.instance, jU, FU, pU);
              {
                let KU = () => {};
                return eU.onInstanceAvailable(((eU, TU) => {
                  KU = UU(eU, jU, FU, pU && TU && !nU.has(OU))
                })), () => KU()
              }
            },
            onChange: function(UU) {
              return jU.addCallback(eU.instance[KU], FU.REPLACE, UU)
            },
            bindTo: function(UU, nU) {
              return nU || (nU = Object.keys(wU).map((UU => wU[UU].name))), jU.addCallback(eU.instance[KU], FU.REPLACE, (() => {
                nU.forEach((jU => UU[jU] = eU.instance[jU]))
              }))
            }
          }, {
            get(UU, jU) {
              const nU = wU[wU[jU]];
              if (nU) {
                const UU = eU.instance?.[jU],
                  FU = nU => {
                    const FU = TU(eU.instance).listen(jU, ((UU, jU) => {
                      nU(UU, !1), FU?.()
                    }), !1);
                    void 0 !== UU?.[KU] && nU(UU, !0)
                  };
                return pU(nU.type, {
                  instance: void 0 !== UU?.[KU] && UU,
                  parentInstance: eU.instance,
                  onInstanceAvailable: FU
                })
              }
              return UU[jU]
            },
            has: (UU, jU) => void 0 !== wU[jU],
            set(UU, jU, eU) {
              throw new Error("not allowed")
            },
            deleteProperty(UU, jU) {
              throw new Error("not allowed")
            }
          })
        } {
          const UU = function(UU, eU, pU) {
              return pU && UU.forEach(((UU, jU) => eU(UU, jU))), jU.addCallback(UU[KU], FU.ADD, ((UU, jU) => {
                nU.set(eU, !0), OU = eU, eU(UU, jU), nU.delete(eU), OU = void 0
              }))
            },
            pU = function(UU, eU) {
              return jU.addCallback(UU[KU], FU.DELETE, eU)
            },
            TU = function(UU, eU) {
              return jU.addCallback(UU[KU], FU.REPLACE, eU)
            };
          return new Proxy({
            dN: function(jU) {
              let FU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (eU.instance) return UU(eU.instance, jU, FU && !nU.has(OU));
              if (eU.onInstanceAvailable) {
                let pU = () => {};
                return eU.onInstanceAvailable(((eU, KU) => {
                  pU = UU(eU, jU, FU && KU && !nU.has(OU))
                })), () => pU()
              }
            },
            rY: function(UU) {
              if (eU.instance) return pU(eU.instance, UU);
              if (eU.onInstanceAvailable) {
                let jU = () => {};
                return eU.onInstanceAvailable((eU => {
                  jU = pU(eU, UU)
                })), () => jU()
              }
            },
            onChange: function(UU) {
              if (eU.instance) return TU(eU.instance, UU);
              if (eU.onInstanceAvailable) {
                let jU = () => {};
                return eU.onInstanceAvailable((eU => {
                  jU = TU(eU, UU)
                })), () => jU()
              }
            }
          }, {
            get(UU, jU) {
              if (!UU[jU]) throw new Error(`Can't access '${jU}' through callback proxy. access the instance directly.`);
              return UU[jU]
            },
            has: (UU, jU) => void 0 !== UU[jU],
            set(UU, jU, eU) {
              throw new Error("not allowed")
            },
            deleteProperty(UU, jU) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function TU(UU) {
        return pU(void 0, {
          instance: UU
        })
      }
      return UU.JG = function(UU) {
        const jU = new Set;
        for (let nU = 0, OU = UU.length; nU < OU; nU++) {
          const OU = UU[nU],
            pU = OU.refId,
            TU = OU.ref,
            wU = eU[pU];
          if (wU) {
            if ((OU.op & FU.DELETE) === FU.DELETE && Bn.isSchema(OU.previousValue)) {
              const UU = eU[OU.previousValue[KU]]?.[FU.DELETE];
              for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU]()
            }
            if (Bn.isSchema(TU)) {
              if (!jU.has(pU)) {
                const UU = wU?.[FU.REPLACE];
                for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU]()
              }
              if (wU.hasOwnProperty(OU.field)) {
                const UU = wU[OU.field];
                for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU](OU.value, OU.previousValue)
              }
            } else {
              if ((OU.op & FU.DELETE) === FU.DELETE) {
                if (void 0 !== OU.previousValue) {
                  const UU = wU[FU.DELETE];
                  for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU](OU.previousValue, OU.dynamicIndex ?? OU.field)
                }
                if ((OU.op & FU.ADD) === FU.ADD) {
                  const UU = wU[FU.ADD];
                  for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU](OU.value, OU.dynamicIndex ?? OU.field)
                }
              } else if ((OU.op & FU.ADD) === FU.ADD && OU.previousValue !== OU.value) {
                const UU = wU[FU.ADD];
                for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU](OU.value, OU.dynamicIndex ?? OU.field)
              }
              if (OU.value !== OU.previousValue && (void 0 !== OU.value || void 0 !== OU.previousValue)) {
                const UU = wU[FU.REPLACE];
                for (let jU = UU?.length - 1; jU >= 0; jU--) UU[jU](OU.value, OU.dynamicIndex ?? OU.field)
              }
            }
            jU.add(pU)
          }
        }
      }, TU
    }

    function nF(UU, jU) {
      UU.JG = jU
    }
    jF.encode = function(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const eU = UU.context,
        nU = new jF,
        FU = new sn(nU),
        OU = eU.schemas.get(UU.state.constructor);
      OU > 0 && (nU.rootType = OU);
      const pU = new Set,
        KU = {},
        TU = UU => {
          if (void 0 === UU.extendsId || pU.has(UU.extendsId)) {
            pU.add(UU.id), nU.types.push(UU);
            const jU = KU[UU.id];
            void 0 !== jU && (delete KU[UU.id], jU.forEach((UU => TU(UU))))
          } else void 0 === KU[UU.extendsId] && (KU[UU.extendsId] = []), KU[UU.extendsId].push(UU)
        };
      eU.schemas.forEach(((UU, jU) => {
        const nU = new UF;
        nU.id = Number(UU);
        const FU = Object.getPrototypeOf(jU);
        FU !== Bn && (nU.extendsId = eU.schemas.get(FU));
        const OU = jU[Symbol.metadata];
        if (OU !== FU[Symbol.metadata]) {
          const UU = OU[NU] ?? -1;
          for (let jU = 0; jU <= UU; jU++) {
            const UU = OU[jU];
            if (void 0 === UU) continue;
            const FU = UU.name;
            if (!Object.prototype.hasOwnProperty.call(OU, FU)) continue;
            const pU = new dn;
            let KU;
            if (pU.name = FU, "string" === typeof UU.type) KU = UU.type;
            else if (Gj(UU.type)) {
              const jU = UU.type.quantized;
              KU = "quantized";
              const eU = new Pn;
              eU.min = jU.min, eU.max = jU.max, eU.bits = jU.bits, eU.mode = jU.wrap ? 1 : 0, pU.quantized = eU
            } else {
              let jU;
              Bn.is(UU.type) ? (KU = "ref", jU = UU.type) : (KU = Object.keys(UU.type)[0], "string" === typeof UU.type[KU] ? pU.childPrimitive = UU.type[KU] : jU = UU.type[KU]), pU.referencedType = jU ? eU.getTypeId(jU) : -1
            }
            pU.type = KU, nU.fields.push(pU)
          }
        }
        TU(nU)
      }));
      for (const wU in KU) KU[wU].forEach((UU => nU.types.push(UU)));
      return FU.encodeAll(jU).slice(0, jU.offset)
    }, jF.decode = function(UU, jU) {
      const eU = new jF;
      new vn(eU).decode(UU, jU);
      const nU = new ij;
      eU.types.forEach((UU => {
        const jU = nU.get(UU.extendsId) ?? Bn,
          eU = class extends jU {};
        ij.register(eU), nU.add(eU, UU.id)
      }), {});
      eU.types.forEach((UU => {
        const jU = nU.get(UU.id),
          FU = bj.initialize(jU),
          OU = [];
        let pU = UU;
        do {
          OU.push(pU), pU = eU.types.find((UU => UU.id === pU.extendsId))
        } while (pU);
        let KU = 0;
        OU.reverse().forEach((UU => {
          ((UU, jU, eU) => {
            jU.fields.forEach(((jU, FU) => {
              const OU = eU + FU;
              if (void 0 !== jU.quantized) {
                const eU = jU.quantized;
                bj.addField(UU, OU, jU.name, {
                  quantized: Ij({
                    min: eU.min,
                    max: eU.max,
                    bits: eU.bits,
                    mode: 1 === eU.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== jU.referencedType) {
                const eU = jU.type,
                  FU = nU.get(jU.referencedType) ?? jU.childPrimitive;
                "ref" === eU ? bj.addField(UU, OU, jU.name, FU) : bj.addField(UU, OU, jU.name, {
                  [eU]: FU
                })
              } else bj.addField(UU, OU, jU.name, jU.type)
            }))
          })(FU, UU, KU), KU += UU.fields.length
        }))
      }));
      const FU = new(nU.get(eU.rootType || 0));
      return new vn(FU, nU)
    }, jF.makeEncodable = function(UU) {
      const jU = UU[Symbol.metadata];
      if (!jU) return UU;
      const eU = jU[NU];
      if (void 0 === eU) return UU;
      for (let nU = 0; nU <= eU; nU++) {
        const eU = jU[nU];
        eU && bj.defineField(UU, jU, nU, eU.name, eU.type)
      }
      return Object.prototype.hasOwnProperty.call(UU, SU) && delete UU[SU], UU
    };
    class FF {
      Du;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(UU) {
        this.Du = UU, this.Du.JG = this.JG.bind(this)
      }
      get callbacks() {
        return this.Du.root.callbacks
      }
      get state() {
        return this.Du.state
      }
      addCallback(UU, jU, eU) {
        return this.Du.root.addCallback(UU, jU, eU)
      }
      addCallbackOrWaitCollectionAvailable(UU, jU, eU, nU) {
        let OU = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          pU = () => {};
        const TU = () => pU(),
          wU = UU[jU];
        if (wU && void 0 !== wU[KU]) return OU = OU && !1 === this.isTriggering, eU === FU.ADD && OU && wU.forEach(((UU, jU) => {
          nU(UU, jU)
        })), this.addCallback(wU[KU], eU, nU);
        {
          let FU;
          return FU = this.addCallback(UU[KU], jU, ((UU, jU) => {
            null !== UU && void 0 !== UU && (FU(), pU = this.addCallback(UU[KU], eU, nU))
          })), pU = FU, TU
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(UU, jU, eU) {
        let nU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        nU = nU && !1 === this.isTriggering;
        const FU = UU[jU];
        return nU && null !== FU && void 0 !== FU && eU(FU, void 0), this.addCallback(UU[KU], jU, eU)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const UU = arguments.length <= 0 ? void 0 : arguments[0],
            jU = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(UU[KU], FU.REPLACE, jU)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], FU.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], FU.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      dN() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], FU.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], FU.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      rY() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], FU.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], FU.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(UU, jU, eU) {
        let nU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const OU = UU.constructor[Symbol.metadata];
        eU || (eU = Object.keys(OU).filter((UU => !isNaN(Number(UU)))).map((UU => OU[UU].name)));
        const pU = () => {
          for (const nU of eU) {
            const eU = UU[nU];
            void 0 !== eU && (jU[nU] = eU)
          }
        };
        return nU && pU(), this.addCallback(UU[KU], FU.REPLACE, pU)
      }
      JG(UU) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let jU = 0, eU = UU.length; jU < eU; jU++) {
          const eU = UU[jU],
            nU = eU.refId,
            OU = eU.ref,
            pU = this.callbacks[nU];
          if (pU) {
            if ((eU.op & FU.DELETE) === FU.DELETE && Bn.isSchema(eU.previousValue)) {
              const UU = eU.previousValue[KU],
                jU = this.callbacks[UU]?.[FU.DELETE];
              if (jU)
                for (let eU = jU.length - 1; eU >= 0; eU--) try {
                  jU[eU]()
                } catch (TF) {
                  console.error(TF)
                }
            }
            if (Bn.isSchema(OU)) {
              if (!this.uniqueRefIds.has(nU)) {
                const UU = pU[FU.REPLACE];
                if (UU)
                  for (let jU = UU.length - 1; jU >= 0; jU--) try {
                    UU[jU]()
                  } catch (TF) {
                    console.error(TF)
                  }
              }
              const UU = pU[eU.field];
              if (UU)
                for (let jU = UU.length - 1; jU >= 0; jU--) try {
                  UU[jU](eU.value, eU.previousValue)
                } catch (TF) {
                  console.error(TF)
                }
            } else {
              const UU = eU.dynamicIndex ?? eU.field;
              if ((eU.op & FU.DELETE) === FU.DELETE) {
                if (void 0 !== eU.previousValue) {
                  const jU = pU[FU.DELETE];
                  if (jU)
                    for (let nU = jU.length - 1; nU >= 0; nU--) try {
                      jU[nU](eU.previousValue, UU)
                    } catch (TF) {
                      console.error(TF)
                    }
                }
                if ((eU.op & FU.ADD) === FU.ADD) {
                  const jU = pU[FU.ADD];
                  if (jU)
                    for (let nU = jU.length - 1; nU >= 0; nU--) try {
                      jU[nU](eU.value, UU)
                    } catch (TF) {
                      console.error(TF)
                    }
                }
              } else if ((eU.op & FU.ADD) === FU.ADD && eU.previousValue !== eU.value) {
                const jU = pU[FU.ADD];
                if (jU)
                  for (let nU = jU.length - 1; nU >= 0; nU--) try {
                    jU[nU](eU.value, UU)
                  } catch (TF) {
                    console.error(TF)
                  }
              }
              if (eU.value !== eU.previousValue) {
                const jU = pU[FU.REPLACE];
                if (jU)
                  for (let nU = jU.length - 1; nU >= 0; nU--) try {
                    jU[nU](UU, eU.value)
                  } catch (TF) {
                    console.error(TF)
                  }
              }
            }
            this.uniqueRefIds.add(nU)
          }
        }
        this.isTriggering = !1
      }
    }
    const OF = {
      get(UU) {
        if (UU instanceof vn) return new FF(UU);
        if ("Du" in UU.DH) return new FF(UU.DH.Du);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(UU) {
        if (UU instanceof vn) return eF(UU);
        if ("Du" in UU.DH) return eF(UU.DH.Du);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (UU, jU) => nF(UU, jU)
    };
    class pF {
      _free = [];
      _factory;
      _maxSize;
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = UU, this._maxSize = jU.maxSize ?? 1 / 0;
        const eU = jU.preallocate ?? 0;
        for (let nU = 0; nU < eU; nU++) this._free.push(UU())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(UU) {
        Bn.reset(UU), this._free.length < this._maxSize && this._free.push(UU)
      }
      get size() {
        return this._free.length
      }
    }

    function KF(UU) {
      return new pF((() => new UU), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Rj("map", {
      constructor: Fn
    }), Rj("array", {
      constructor: en
    }), Rj("set", {
      constructor: pn
    }), Rj("collection", {
      constructor: On
    })
  },
  13432: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      __addDisposableResource: () => GU,
      __assign: () => OU,
      __asyncDelegator: () => cU,
      __asyncGenerator: () => SU,
      __asyncValues: () => NU,
      __await: () => LU,
      __awaiter: () => JU,
      __classPrivateFieldGet: () => rU,
      __classPrivateFieldIn: () => IU,
      __classPrivateFieldSet: () => YU,
      __createBinding: () => aU,
      __decorate: () => KU,
      __disposeResources: () => VU,
      __esDecorate: () => wU,
      __exportStar: () => zU,
      __extends: () => FU,
      __generator: () => WU,
      __importDefault: () => ZU,
      __importStar: () => BU,
      __makeTemplateObject: () => XU,
      __metadata: () => lU,
      __param: () => TU,
      __propKey: () => uU,
      __read: () => tU,
      __rest: () => pU,
      __rewriteRelativeImportExtension: () => yU,
      __runInitializers: () => qU,
      __setFunctionName: () => AU,
      __spread: () => HU,
      __spreadArray: () => RU,
      __spreadArrays: () => DU,
      __values: () => fU,
      default: () => iU
    });
    var nU = function(UU, jU) {
      return nU = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(UU, jU) {
        UU.__proto__ = jU
      } || function(UU, jU) {
        for (var eU in jU) Object.prototype.hasOwnProperty.call(jU, eU) && (UU[eU] = jU[eU])
      }, nU(UU, jU)
    };

    function FU(UU, jU) {
      if ("function" !== typeof jU && null !== jU) throw new TypeError("Class extends value " + String(jU) + " is not a constructor or null");

      function eU() {
        this.constructor = UU
      }
      nU(UU, jU), UU.prototype = null === jU ? Object.create(jU) : (eU.prototype = jU.prototype, new eU)
    }
    var OU = function() {
      return OU = Object.assign || function(UU) {
        for (var jU, eU = 1, nU = arguments.length; eU < nU; eU++)
          for (var FU in jU = arguments[eU]) Object.prototype.hasOwnProperty.call(jU, FU) && (UU[FU] = jU[FU]);
        return UU
      }, OU.apply(this, arguments)
    };

    function pU(UU, jU) {
      var eU = {};
      for (var nU in UU) Object.prototype.hasOwnProperty.call(UU, nU) && jU.indexOf(nU) < 0 && (eU[nU] = UU[nU]);
      if (null != UU && "function" === typeof Object.getOwnPropertySymbols) {
        var FU = 0;
        for (nU = Object.getOwnPropertySymbols(UU); FU < nU.length; FU++) jU.indexOf(nU[FU]) < 0 && Object.prototype.propertyIsEnumerable.call(UU, nU[FU]) && (eU[nU[FU]] = UU[nU[FU]])
      }
      return eU
    }

    function KU(UU, jU, eU, nU) {
      var FU, OU = arguments.length,
        pU = OU < 3 ? jU : null === nU ? nU = Object.getOwnPropertyDescriptor(jU, eU) : nU;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) pU = Reflect.decorate(UU, jU, eU, nU);
      else
        for (var KU = UU.length - 1; KU >= 0; KU--)(FU = UU[KU]) && (pU = (OU < 3 ? FU(pU) : OU > 3 ? FU(jU, eU, pU) : FU(jU, eU)) || pU);
      return OU > 3 && pU && Object.defineProperty(jU, eU, pU), pU
    }

    function TU(UU, jU) {
      return function(eU, nU) {
        jU(eU, nU, UU)
      }
    }

    function wU(UU, jU, eU, nU, FU, OU) {
      function pU(UU) {
        if (void 0 !== UU && "function" !== typeof UU) throw new TypeError("Function expected");
        return UU
      }
      for (var KU, TU = nU.kind, wU = "getter" === TU ? "get" : "setter" === TU ? "set" : "value", qU = !jU && UU ? nU.static ? UU : UU.prototype : null, uU = jU || (qU ? Object.getOwnPropertyDescriptor(qU, nU.name) : {}), AU = !1, lU = eU.length - 1; lU >= 0; lU--) {
        var JU = {};
        for (var WU in nU) JU[WU] = "access" === WU ? {} : nU[WU];
        for (var WU in nU.access) JU.access[WU] = nU.access[WU];
        JU.addInitializer = function(UU) {
          if (AU) throw new TypeError("Cannot add initializers after decoration has completed");
          OU.push(pU(UU || null))
        };
        var aU = (0, eU[lU])("accessor" === TU ? {
          get: uU.get,
          set: uU.set
        } : uU[wU], JU);
        if ("accessor" === TU) {
          if (void 0 === aU) continue;
          if (null === aU || "object" !== typeof aU) throw new TypeError("Object expected");
          (KU = pU(aU.get)) && (uU.get = KU), (KU = pU(aU.set)) && (uU.set = KU), (KU = pU(aU.init)) && FU.unshift(KU)
        } else(KU = pU(aU)) && ("field" === TU ? FU.unshift(KU) : uU[wU] = KU)
      }
      qU && Object.defineProperty(qU, nU.name, uU), AU = !0
    }

    function qU(UU, jU, eU) {
      for (var nU = arguments.length > 2, FU = 0; FU < jU.length; FU++) eU = nU ? jU[FU].call(UU, eU) : jU[FU].call(UU);
      return nU ? eU : void 0
    }

    function uU(UU) {
      return "symbol" === typeof UU ? UU : "".concat(UU)
    }

    function AU(UU, jU, eU) {
      return "symbol" === typeof jU && (jU = jU.description ? "[".concat(jU.description, "]") : ""), Object.defineProperty(UU, "name", {
        configurable: !0,
        value: eU ? "".concat(eU, " ", jU) : jU
      })
    }

    function lU(UU, jU) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(UU, jU)
    }

    function JU(UU, jU, eU, nU) {
      return new(eU || (eU = Promise))((function(FU, OU) {
        function pU(UU) {
          try {
            TU(nU.next(UU))
          } catch (jU) {
            OU(jU)
          }
        }

        function KU(UU) {
          try {
            TU(nU.throw(UU))
          } catch (jU) {
            OU(jU)
          }
        }

        function TU(UU) {
          var jU;
          UU.done ? FU(UU.value) : (jU = UU.value, jU instanceof eU ? jU : new eU((function(UU) {
            UU(jU)
          }))).then(pU, KU)
        }
        TU((nU = nU.apply(UU, jU || [])).next())
      }))
    }

    function WU(UU, jU) {
      var eU, nU, FU, OU = {
          label: 0,
          sent: function() {
            if (1 & FU[0]) throw FU[1];
            return FU[1]
          },
          trys: [],
          ops: []
        },
        pU = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return pU.next = KU(0), pU.throw = KU(1), pU.return = KU(2), "function" === typeof Symbol && (pU[Symbol.iterator] = function() {
        return this
      }), pU;

      function KU(KU) {
        return function(TU) {
          return function(KU) {
            if (eU) throw new TypeError("Generator is already executing.");
            for (; pU && (pU = 0, KU[0] && (OU = 0)), OU;) try {
              if (eU = 1, nU && (FU = 2 & KU[0] ? nU.return : KU[0] ? nU.throw || ((FU = nU.return) && FU.call(nU), 0) : nU.next) && !(FU = FU.call(nU, KU[1])).done) return FU;
              switch (nU = 0, FU && (KU = [2 & KU[0], FU.value]), KU[0]) {
                case 0:
                case 1:
                  FU = KU;
                  break;
                case 4:
                  return OU.label++, {
                    value: KU[1],
                    done: !1
                  };
                case 5:
                  OU.label++, nU = KU[1], KU = [0];
                  continue;
                case 7:
                  KU = OU.ops.pop(), OU.trys.pop();
                  continue;
                default:
                  if (!(FU = (FU = OU.trys).length > 0 && FU[FU.length - 1]) && (6 === KU[0] || 2 === KU[0])) {
                    OU = 0;
                    continue
                  }
                  if (3 === KU[0] && (!FU || KU[1] > FU[0] && KU[1] < FU[3])) {
                    OU.label = KU[1];
                    break
                  }
                  if (6 === KU[0] && OU.label < FU[1]) {
                    OU.label = FU[1], FU = KU;
                    break
                  }
                  if (FU && OU.label < FU[2]) {
                    OU.label = FU[2], OU.ops.push(KU);
                    break
                  }
                  FU[2] && OU.ops.pop(), OU.trys.pop();
                  continue
              }
              KU = jU.call(UU, OU)
            } catch (TU) {
              KU = [6, TU], nU = 0
            } finally {
              eU = FU = 0
            }
            if (5 & KU[0]) throw KU[1];
            return {
              value: KU[0] ? KU[1] : void 0,
              done: !0
            }
          }([KU, TU])
        }
      }
    }
    var aU = Object.create ? function(UU, jU, eU, nU) {
      void 0 === nU && (nU = eU);
      var FU = Object.getOwnPropertyDescriptor(jU, eU);
      FU && !("get" in FU ? !jU.__esModule : FU.writable || FU.configurable) || (FU = {
        enumerable: !0,
        get: function() {
          return jU[eU]
        }
      }), Object.defineProperty(UU, nU, FU)
    } : function(UU, jU, eU, nU) {
      void 0 === nU && (nU = eU), UU[nU] = jU[eU]
    };

    function zU(UU, jU) {
      for (var eU in UU) "default" === eU || Object.prototype.hasOwnProperty.call(jU, eU) || aU(jU, UU, eU)
    }

    function fU(UU) {
      var jU = "function" === typeof Symbol && Symbol.iterator,
        eU = jU && UU[jU],
        nU = 0;
      if (eU) return eU.call(UU);
      if (UU && "number" === typeof UU.length) return {
        next: function() {
          return UU && nU >= UU.length && (UU = void 0), {
            value: UU && UU[nU++],
            done: !UU
          }
        }
      };
      throw new TypeError(jU ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function tU(UU, jU) {
      var eU = "function" === typeof Symbol && UU[Symbol.iterator];
      if (!eU) return UU;
      var nU, FU, OU = eU.call(UU),
        pU = [];
      try {
        for (;
          (void 0 === jU || jU-- > 0) && !(nU = OU.next()).done;) pU.push(nU.value)
      } catch (KU) {
        FU = {
          error: KU
        }
      } finally {
        try {
          nU && !nU.done && (eU = OU.return) && eU.call(OU)
        } finally {
          if (FU) throw FU.error
        }
      }
      return pU
    }

    function HU() {
      for (var UU = [], jU = 0; jU < arguments.length; jU++) UU = UU.concat(tU(arguments[jU]));
      return UU
    }

    function DU() {
      for (var UU = 0, jU = 0, eU = arguments.length; jU < eU; jU++) UU += arguments[jU].length;
      var nU = Array(UU),
        FU = 0;
      for (jU = 0; jU < eU; jU++)
        for (var OU = arguments[jU], pU = 0, KU = OU.length; pU < KU; pU++, FU++) nU[FU] = OU[pU];
      return nU
    }

    function RU(UU, jU, eU) {
      if (eU || 2 === arguments.length)
        for (var nU, FU = 0, OU = jU.length; FU < OU; FU++) !nU && FU in jU || (nU || (nU = Array.prototype.slice.call(jU, 0, FU)), nU[FU] = jU[FU]);
      return UU.concat(nU || Array.prototype.slice.call(jU))
    }

    function LU(UU) {
      return this instanceof LU ? (this.v = UU, this) : new LU(UU)
    }

    function SU(UU, jU, eU) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var nU, FU = eU.apply(UU, jU || []),
        OU = [];
      return nU = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), pU("next"), pU("throw"), pU("return", (function(UU) {
        return function(jU) {
          return Promise.resolve(jU).then(UU, wU)
        }
      })), nU[Symbol.asyncIterator] = function() {
        return this
      }, nU;

      function pU(UU, jU) {
        FU[UU] && (nU[UU] = function(jU) {
          return new Promise((function(eU, nU) {
            OU.push([UU, jU, eU, nU]) > 1 || KU(UU, jU)
          }))
        }, jU && (nU[UU] = jU(nU[UU])))
      }

      function KU(UU, jU) {
        try {
          (eU = FU[UU](jU)).value instanceof LU ? Promise.resolve(eU.value.v).then(TU, wU) : qU(OU[0][2], eU)
        } catch (nU) {
          qU(OU[0][3], nU)
        }
        var eU
      }

      function TU(UU) {
        KU("next", UU)
      }

      function wU(UU) {
        KU("throw", UU)
      }

      function qU(UU, jU) {
        UU(jU), OU.shift(), OU.length && KU(OU[0][0], OU[0][1])
      }
    }

    function cU(UU) {
      var jU, eU;
      return jU = {}, nU("next"), nU("throw", (function(UU) {
        throw UU
      })), nU("return"), jU[Symbol.iterator] = function() {
        return this
      }, jU;

      function nU(nU, FU) {
        jU[nU] = UU[nU] ? function(jU) {
          return (eU = !eU) ? {
            value: LU(UU[nU](jU)),
            done: !1
          } : FU ? FU(jU) : jU
        } : FU
      }
    }

    function NU(UU) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var jU, eU = UU[Symbol.asyncIterator];
      return eU ? eU.call(UU) : (UU = fU(UU), jU = {}, nU("next"), nU("throw"), nU("return"), jU[Symbol.asyncIterator] = function() {
        return this
      }, jU);

      function nU(eU) {
        jU[eU] = UU[eU] && function(jU) {
          return new Promise((function(nU, FU) {
            (function(UU, jU, eU, nU) {
              Promise.resolve(nU).then((function(jU) {
                UU({
                  value: jU,
                  done: eU
                })
              }), jU)
            })(nU, FU, (jU = UU[eU](jU)).done, jU.value)
          }))
        }
      }
    }

    function XU(UU, jU) {
      return Object.defineProperty ? Object.defineProperty(UU, "raw", {
        value: jU
      }) : UU.raw = jU, UU
    }
    var oU = Object.create ? function(UU, jU) {
        Object.defineProperty(UU, "default", {
          enumerable: !0,
          value: jU
        })
      } : function(UU, jU) {
        UU.default = jU
      },
      EU = function(UU) {
        return EU = Object.getOwnPropertyNames || function(UU) {
          var jU = [];
          for (var eU in UU) Object.prototype.hasOwnProperty.call(UU, eU) && (jU[jU.length] = eU);
          return jU
        }, EU(UU)
      };

    function BU(UU) {
      if (UU && UU.__esModule) return UU;
      var jU = {};
      if (null != UU)
        for (var eU = EU(UU), nU = 0; nU < eU.length; nU++) "default" !== eU[nU] && aU(jU, UU, eU[nU]);
      return oU(jU, UU), jU
    }

    function ZU(UU) {
      return UU && UU.__esModule ? UU : {
        default: UU
      }
    }

    function rU(UU, jU, eU, nU) {
      if ("a" === eU && !nU) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof jU ? UU !== jU || !nU : !jU.has(UU)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === eU ? nU : "a" === eU ? nU.call(UU) : nU ? nU.value : jU.get(UU)
    }

    function YU(UU, jU, eU, nU, FU) {
      if ("m" === nU) throw new TypeError("Private method is not writable");
      if ("a" === nU && !FU) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof jU ? UU !== jU || !FU : !jU.has(UU)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === nU ? FU.call(UU, eU) : FU ? FU.value = eU : jU.set(UU, eU), eU
    }

    function IU(UU, jU) {
      if (null === jU || "object" !== typeof jU && "function" !== typeof jU) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof UU ? jU === UU : UU.has(jU)
    }

    function GU(UU, jU, eU) {
      if (null !== jU && void 0 !== jU) {
        if ("object" !== typeof jU && "function" !== typeof jU) throw new TypeError("Object expected.");
        var nU, FU;
        if (eU) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          nU = jU[Symbol.asyncDispose]
        }
        if (void 0 === nU) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          nU = jU[Symbol.dispose], eU && (FU = nU)
        }
        if ("function" !== typeof nU) throw new TypeError("Object not disposable.");
        FU && (nU = function() {
          try {
            FU.call(this)
          } catch (UU) {
            return Promise.reject(UU)
          }
        }), UU.stack.push({
          value: jU,
          dispose: nU,
          async: eU
        })
      } else eU && UU.stack.push({
        async: !0
      });
      return jU
    }
    var hU = "function" === typeof SuppressedError ? SuppressedError : function(UU, jU, eU) {
      var nU = new Error(eU);
      return nU.name = "SuppressedError", nU.error = UU, nU.suppressed = jU, nU
    };

    function VU(UU) {
      function jU(jU) {
        UU.error = UU.hasError ? new hU(jU, UU.error, "An error was suppressed during disposal.") : jU, UU.hasError = !0
      }
      var eU, nU = 0;
      return function FU() {
        for (; eU = UU.stack.pop();) try {
          if (!eU.async && 1 === nU) return nU = 0, UU.stack.push(eU), Promise.resolve().then(FU);
          if (eU.dispose) {
            var OU = eU.dispose.call(eU.value);
            if (eU.async) return nU |= 2, Promise.resolve(OU).then(FU, (function(UU) {
              return jU(UU), FU()
            }))
          } else nU |= 1
        } catch (pU) {
          jU(pU)
        }
        if (1 === nU) return UU.hasError ? Promise.reject(UU.error) : Promise.resolve();
        if (UU.hasError) throw UU.error
      }()
    }

    function yU(UU, jU) {
      return "string" === typeof UU && /^\.\.?\//.test(UU) ? UU.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(UU, eU, nU, FU, OU) {
        return eU ? jU ? ".jsx" : ".js" : !nU || FU && OU ? nU + FU + "." + OU.toLowerCase() + "js" : UU
      })) : UU
    }
    const iU = {
      __extends: FU,
      __assign: OU,
      __rest: pU,
      __decorate: KU,
      __param: TU,
      __esDecorate: wU,
      __runInitializers: qU,
      __propKey: uU,
      __setFunctionName: AU,
      __metadata: lU,
      __awaiter: JU,
      __generator: WU,
      __createBinding: aU,
      __exportStar: zU,
      __values: fU,
      __read: tU,
      __spread: HU,
      __spreadArrays: DU,
      __spreadArray: RU,
      __await: LU,
      __asyncGenerator: SU,
      __asyncDelegator: cU,
      __asyncValues: NU,
      __makeTemplateObject: XU,
      __importStar: BU,
      __importDefault: ZU,
      __classPrivateFieldGet: rU,
      __classPrivateFieldSet: YU,
      __classPrivateFieldIn: IU,
      __addDisposableResource: GU,
      __disposeResources: VU,
      __rewriteRelativeImportExtension: yU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);