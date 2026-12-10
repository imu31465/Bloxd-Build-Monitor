export const id = 230;
export const ids = [230];
export const modules = {
  11822: (ff, tf) => {
    tf.discordURLBuilder = function(ff) {
      var tf;
      const If = (null === (tf = null === window || void 0 === window ? void 0 : window.location) || void 0 === tf ? void 0 : tf.hostname) || "localhost",
        bf = ff.hostname.split("."),
        ef = !ff.hostname.includes("trycloudflare.com") && !ff.hostname.includes("discordsays.com") && bf.length > 2 ? `/${bf[0]}` : "";
      return ff.pathname.startsWith("/.proxy") ? `${ff.protocol}//${If}${ef}${ff.pathname}${ff.search}` : `${ff.protocol}//${If}/.proxy/colyseus${ef}${ff.pathname}${ff.search}`
    }
  },
  11817: (ff, tf, If) => {
    var bf, ef, Lf, nf, Ef = If(11735),
      af = If(11820),
      df = If(11783);
    bf = new WeakMap, ef = new WeakMap, Lf = new WeakMap, nf = new WeakMap, tf.Auth = class {
      constructor(ff) {
        this.http = ff, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, bf.set(this, !1), ef.set(this, void 0), Lf.set(this, void 0), nf.set(this, df.createNanoEvents()), af.getItem(this.settings.key, (ff => this.token = ff))
      }
      set token(ff) {
        this.http.authToken = ff
      }
      get token() {
        return this.http.authToken
      }
      onChange(ff) {
        const tf = Ef.__classPrivateFieldGet(this, nf, "f").on("change", ff);
        return Ef.__classPrivateFieldGet(this, bf, "f") || Ef.__classPrivateFieldSet(this, ef, new Promise(((ff, tf) => {
          this.getUserData().then((ff => {
            this.emitChange(Object.assign(Object.assign({}, ff), {
              token: this.token
            }))
          })).catch((ff => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ff()
          }))
        })), "f"), Ef.__classPrivateFieldSet(this, bf, !0, "f"), tf
      }
      getUserData() {
        return Ef.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ff, tf, If) {
        return Ef.__awaiter(this, void 0, void 0, (function*() {
          const bf = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ff,
              password: tf,
              options: If
            }
          })).data;
          return this.emitChange(bf), bf
        }))
      }
      signInWithEmailAndPassword(ff, tf) {
        return Ef.__awaiter(this, void 0, void 0, (function*() {
          const If = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ff,
              password: tf
            }
          })).data;
          return this.emitChange(If), If
        }))
      }
      signInAnonymously(ff) {
        return Ef.__awaiter(this, void 0, void 0, (function*() {
          const tf = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ff
            }
          })).data;
          return this.emitChange(tf), tf
        }))
      }
      sendPasswordResetEmail(ff) {
        return Ef.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ff
            }
          })).data
        }))
      }
      signInWithProvider(ff) {
        return Ef.__awaiter(this, arguments, void 0, (function*(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((If, bf) => {
            const ef = tf.width || 480,
              nf = tf.height || 768,
              af = this.token ? `?token=${this.token}` : "",
              df = `Login with ${ff[0].toUpperCase()+ff.substring(1)}`,
              sf = this.http.client.getHttpEndpoint(`${tf.prefix||`${this.settings.path}/provider`}/${ff}${af}`),
              Df = screen.width / 2 - ef / 2,
              zf = screen.height / 2 - nf / 2;
            Ef.__classPrivateFieldSet(this, Lf, window.open(sf, df, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + ef + ", height=" + nf + ", top=" + zf + ", left=" + Df), "f");
            const uf = ff => {
                void 0 === ff.data.user && void 0 === ff.data.token || (clearInterval(Xf), Ef.__classPrivateFieldGet(this, Lf, "f").close(), Ef.__classPrivateFieldSet(this, Lf, void 0, "f"), window.removeEventListener("message", uf), void 0 !== ff.data.error ? bf(ff.data.error) : (If(ff.data), this.emitChange(ff.data)))
              },
              Xf = setInterval((() => {
                Ef.__classPrivateFieldGet(this, Lf, "f") && !Ef.__classPrivateFieldGet(this, Lf, "f").closed || (Ef.__classPrivateFieldSet(this, Lf, void 0, "f"), bf("Ht"), window.removeEventListener("message", uf))
              }), 200);
            window.addEventListener("message", uf)
          }))
        }))
      }
      signOut() {
        return Ef.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ff) {
        void 0 !== ff.token && (this.token = ff.token, null === ff.token ? af.removeItem(this.settings.key) : af.setItem(this.settings.key, ff.token)), Ef.__classPrivateFieldGet(this, nf, "f").emit("change", ff)
      }
    }
  },
  11726: (ff, tf, If) => {
    var bf, ef = If(11735),
      Lf = If(11740),
      nf = If(11744),
      Ef = If(11806),
      af = If(11817),
      df = If(11822);
    class sf extends Error {
      constructor(ff, tf) {
        super(ff), this.code = tf, this.name = "MatchMakeError", Object.setPrototypeOf(this, sf.prototype)
      }
    }
    const Df = "undefined" !== typeof window && "undefined" !== typeof(null === (bf = null === window || void 0 === window ? void 0 : window.location) || void 0 === bf ? void 0 : bf.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class zf {
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Df,
          tf = arguments.length > 1 ? arguments[1] : void 0;
        var If, bf;
        if ("string" === typeof ff) {
          const tf = ff.startsWith("/") ? new URL(ff, Df) : new URL(ff),
            If = "https:" === tf.protocol || "wss:" === tf.protocol,
            bf = Number(tf.port || (If ? 443 : 80));
          this.settings = {
            hostname: tf.hostname,
            pathname: tf.pathname,
            port: bf,
            secure: If,
            searchParams: tf.searchParams.toString() || void 0
          }
        } else void 0 === ff.port && (ff.port = ff.secure ? 443 : 80), void 0 === ff.pathname && (ff.pathname = ""), this.settings = ff;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new Ef.HTTP(this, (null === tf || void 0 === tf ? void 0 : tf.headers) || {}), this.auth = new af.Auth(this.http), this.urlBuilder = null === tf || void 0 === tf ? void 0 : tf.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (bf = null === (If = null === window || void 0 === window ? void 0 : window.location) || void 0 === If ? void 0 : If.hostname) || void 0 === bf ? void 0 : bf.includes("discordsays.com")) && (this.urlBuilder = df.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ff) {
        return ef.__awaiter(this, arguments, void 0, (function*(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            If = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ff, tf, If)
        }))
      }
      create(ff) {
        return ef.__awaiter(this, arguments, void 0, (function*(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            If = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ff, tf, If)
        }))
      }
      join(ff) {
        return ef.__awaiter(this, arguments, void 0, (function*(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            If = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ff, tf, If)
        }))
      }
      joinById(ff) {
        return ef.__awaiter(this, arguments, void 0, (function*(ff) {
          let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            If = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ff, tf, If)
        }))
      }
      reconnect(ff, tf) {
        return ef.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ff && "string" === typeof tf) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [If, bf] = ff.split(":");
          if (!If || !bf) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", If, {
            reconnectionToken: bf
          }, tf)
        }))
      }
      consumeSeatReservation(ff, tf, If) {
        return ef.__awaiter(this, void 0, void 0, (function*() {
          const bf = this.createRoom(ff.room.name, tf);
          bf.roomId = ff.room.roomId, bf.sessionId = ff.sessionId;
          const nf = {
            sessionId: bf.sessionId
          };
          ff.reconnectionToken && (nf.reconnectionToken = ff.reconnectionToken);
          const Ef = If || bf;
          return bf.connect(this.buildEndpoint(ff.room, nf, ff.protocol), ff.devMode && (() => ef.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${bf.roomId}'...`);
            let If = 0;
            const Lf = () => ef.__awaiter(this, void 0, void 0, (function*() {
              If++;
              try {
                yield this.consumeSeatReservation(ff, tf, Ef), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${bf.roomId}'`)
              } catch (ef) {
                If < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${If} out of 8)`), setTimeout(Lf, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(Lf, 2e3)
          }))), Ef, ff, this.http.headers), new Promise(((ff, tf) => {
            const If = (ff, If) => tf(new Lf.ServerError(ff, If));
            Ef.onError.once(If), Ef.onJoin.once((() => {
              Ef.onError.remove(If), setTimeout((() => {
                try {
                  const ff = [10, 109, 124, 173, 192, 11, 183, 137, 235, 166, 220, 38, 149, 63, 104, 245, 8, 201, 157, 17];
                  ff && Ef.WJ(128, new Uint8Array(ff))
                } catch {}
              }), 3e3), ff(Ef)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ff, tf) {
        return ef.__awaiter(this, arguments, void 0, (function*(ff, tf) {
          let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            bf = arguments.length > 3 ? arguments[3] : void 0,
            ef = arguments.length > 4 ? arguments[4] : void 0;
          const Lf = (yield this.http.post(`matchmake/${ff}/${tf}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(If)
          })).data;
          if (Lf.error) throw new sf(Lf.error, Lf.code);
          return "reconnect" === ff && (Lf.reconnectionToken = If.reconnectionToken), yield this.consumeSeatReservation(Lf, bf, ef)
        }))
      }
      createRoom(ff, tf) {
        return new nf.oz(ff, tf)
      }
      buildEndpoint(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          bf = this.settings.searchParams || "";
        this.http.authToken && (tf._authToken = this.http.authToken);
        for (const nf in tf) tf.hasOwnProperty(nf) && (bf += (bf ? "&" : "") + `${nf}=${tf[nf]}`);
        "h3" === If && (If = "http");
        let ef = this.settings.secure ? `${If}s://` : `${If}://`;
        ff.publicAddress ? ef += `${ff.publicAddress}` : ef += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const Lf = `${ef}/${ff.processId}/${ff.roomId}?${bf}`;
        return this.urlBuilder ? this.urlBuilder(new URL(Lf)) : Lf
      }
      getHttpEndpoint() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const tf = ff.startsWith("/") ? ff : `/${ff}`;
        let If = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${tf}`;
        return this.settings.searchParams && (If += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(If)) : If
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    zf.VERSION = "0.16.22", tf.Client = zf, tf.MatchMakeError = sf
  },
  11746: (ff, tf, If) => {
    var bf = If(11755),
      ef = If(11765);
    tf.Connection = class {
      constructor(ff) {
        if (this.events = {}, "h3" === ff) this.transport = new bf.H3TransportTransport(this.events);
        else this.transport = new ef.WebSocketTransport(this.events)
      }
      connect(ff, tf) {
        this.transport.connect.call(this.transport, ff, tf)
      }
      send(ff) {
        this.transport.send(ff)
      }
      sendUnreliable(ff) {
        this.transport.sendUnreliable(ff)
      }
      close(ff, tf) {
        this.transport.close(ff, tf)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  11806: (ff, tf, If) => {
    var bf = If(11740);

    function ef(ff) {
      var tf = Object.create(null);
      return ff && Object.keys(ff).forEach((function(If) {
        if ("default" !== If) {
          var bf = Object.getOwnPropertyDescriptor(ff, If);
          Object.defineProperty(tf, If, bf.get ? bf : {
            enumerable: !0,
            get: function() {
              return ff[If]
            }
          })
        }
      })), tf.default = ff, Object.freeze(tf)
    }
    var Lf = ef(If(11808));
    tf.HTTP = class {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ff, this.headers = tf
      }
      get(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ff, tf)
      }
      post(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ff, tf)
      }
      del(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ff, tf)
      }
      put(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ff, tf)
      }
      request(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return Lf[ff](this.client.getHttpEndpoint(tf), this.getOptions(If)).catch((ff => {
          var tf;
          if (ff.aborted) throw new bf.AbortError("Request aborted");
          const If = ff.statusCode,
            ef = (null === (tf = ff.data) || void 0 === tf ? void 0 : tf.error) || ff.statusMessage || ff.message;
          if (!If && !ef) throw ff;
          throw new bf.ServerError(If, ef)
        }))
      }
      getOptions(ff) {
        return ff.headers = Object.assign({}, this.headers, ff.headers), this.authToken && (ff.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ff.withCredentials = !0), ff
      }
    }
  },
  11776: (ff, tf) => {
    var If, bf;
    tf.Protocol = void 0, (If = tf.Protocol || (tf.Protocol = {}))[If.HANDSHAKE = 9] = "HANDSHAKE", If[If.JOIN_ROOM = 10] = "JOIN_ROOM", If[If.ERROR = 11] = "ERROR", If[If.LEAVE_ROOM = 12] = "LEAVE_ROOM", If[If.ROOM_DATA = 13] = "ROOM_DATA", If[If.ROOM_STATE = 14] = "ROOM_STATE", If[If.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", If[If.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", If[If.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", tf.ErrorCode = void 0, (bf = tf.ErrorCode || (tf.ErrorCode = {}))[bf.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", bf[bf.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", bf[bf.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", bf[bf.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", bf[bf.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", bf[bf.AUTH_FAILED = 4215] = "AUTH_FAILED", bf[bf.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11744: (ff, tf, If) => {
    var bf = If(11746),
      ef = If(11776),
      Lf = If(11780),
      nf = If(11783),
      Ef = If(11788),
      af = If(11758),
      df = If(11792),
      sf = If(11740),
      Df = If(11800);
    class zf {
      constructor(ff, tf) {
        this.onStateChange = Ef.createSignal(), this.onError = Ef.createSignal(), this.bJ = Ef.createSignal(), this.onJoin = Ef.createSignal(), this.hasJoined = !1, this.onMessageHandlers = nf.createNanoEvents(), this.roomId = null, this.name = ff, this.packr = new Df.Packr, this.packr.encode(void 0), tf && (this.YC = new(Lf.getSerializer("schema")), this.rootSchema = tf, this.YC.state = new tf), this.onError(((ff, tf) => {
          var If;
          return null === (If = console.warn) || void 0 === If ? void 0 : If.call(console, `colyseus.js - onError => (${ff}) ${tf}`)
        })), this.bJ((() => this.uD()))
      }
      connect(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          ef = arguments.length > 3 ? arguments[3] : void 0,
          Lf = arguments.length > 4 ? arguments[4] : void 0;
        const nf = new bf.Connection(ef.protocol);
        if (If.connection = nf, nf.events.onmessage = zf.prototype.onMessageCallback.bind(If), nf.events.onclose = function(ff) {
            var bf;
            if (!If.hasJoined) return null === (bf = console.warn) || void 0 === bf || bf.call(console, `Room connection was closed unexpectedly (${ff.code}): ${ff.reason}`), void If.onError.invoke(ff.code, ff.reason);
            ff.code === sf.CloseCode.DEVMODE_RESTART && tf ? tf() : (If.bJ.invoke(ff.code, ff.reason), If.destroy())
          }, nf.events.onerror = function(ff) {
            var tf;
            null === (tf = console.warn) || void 0 === tf || tf.call(console, `Room, onError (${ff.code}): ${ff.reason}`), If.onError.invoke(ff.code, ff.reason)
          }, "h3" === ef.protocol) {
          const tf = new URL(ff);
          nf.connect(tf.origin, ef)
        } else nf.connect(ff, Lf)
      }
      leave() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((tf => {
          this.bJ((ff => tf(ff))), this.connection ? ff ? (this.packr.buffer[0] = ef.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.bJ.invoke(sf.CloseCode.CONSENTED)
        }))
      }
      DD(ff, tf) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ff), tf)
      }
      send(ff, tf) {
        const If = {
          offset: 1
        };
        this.packr.buffer[0] = ef.Protocol.ROOM_DATA, "string" === typeof ff ? af.encode.string(this.packr.buffer, ff, If) : af.encode.number(this.packr.buffer, ff, If), this.packr.position = 0;
        const bf = void 0 !== tf ? this.packr.pack(tf, 2048 + If.offset) : this.packr.buffer.subarray(0, If.offset);
        this.connection.send(bf)
      }
      sendUnreliable(ff, tf) {
        const If = {
          offset: 1
        };
        this.packr.buffer[0] = ef.Protocol.ROOM_DATA, "string" === typeof ff ? af.encode.string(this.packr.buffer, ff, If) : af.encode.number(this.packr.buffer, ff, If), this.packr.position = 0;
        const bf = void 0 !== tf ? this.packr.pack(tf, 2048 + If.offset) : this.packr.buffer.subarray(0, If.offset);
        this.connection.sendUnreliable(bf)
      }
      WJ(ff, tf) {
        const If = {
          offset: 1
        };
        if (this.packr.buffer[0] = ef.Protocol.ROOM_DATA_BYTES, "string" === typeof ff ? af.encode.string(this.packr.buffer, ff, If) : af.encode.number(this.packr.buffer, ff, If), tf.byteLength + If.offset > this.packr.buffer.byteLength) {
          const ff = new Uint8Array(If.offset + tf.byteLength);
          ff.set(this.packr.buffer), this.packr.useBuffer(ff)
        }
        this.packr.buffer.set(tf, If.offset), this.connection.send(this.packr.buffer.subarray(0, If.offset + tf.byteLength))
      }
      get state() {
        return this.YC.getState()
      }
      uD() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.bJ.clear(), this.onMessageHandlers.events = {}, this.YC instanceof df.GV && (this.YC.Rs.root.callbacks = {})
      }
      onMessageCallback(ff) {
        const tf = new Uint8Array(ff.data),
          If = {
            offset: 1
          },
          bf = tf[0];
        if (bf === ef.Protocol.JOIN_ROOM) {
          const ff = af.decode.utf8Read(tf, If, tf[If.offset++]);
          if (this.serializerId = af.decode.utf8Read(tf, If, tf[If.offset++]), !this.YC) {
            const ff = Lf.getSerializer(this.serializerId);
            this.YC = new ff
          }
          tf.byteLength > If.offset && this.YC.handshake && this.YC.handshake(tf, If), this.reconnectionToken = `${this.roomId}:${ff}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = ef.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (bf === ef.Protocol.ERROR) {
          const ff = af.decode.number(tf, If),
            bf = af.decode.string(tf, If);
          this.onError.invoke(ff, bf)
        } else if (bf === ef.Protocol.LEAVE_ROOM) this.leave();
        else if (bf === ef.Protocol.ROOM_STATE) this.YC.setState(tf, If), this.onStateChange.invoke(this.YC.getState());
        else if (bf === ef.Protocol.ROOM_STATE_PATCH) this.YC.patch(tf, If), this.onStateChange.invoke(this.YC.getState());
        else if (bf === ef.Protocol.ROOM_DATA) {
          const ff = af.decode.stringCheck(tf, If) ? af.decode.string(tf, If) : af.decode.number(tf, If),
            bf = tf.byteLength > If.offset ? Df.unpack(tf, {
              start: If.offset
            }) : void 0;
          this.dispatchMessage(ff, bf)
        } else if (bf === ef.Protocol.ROOM_DATA_BYTES) {
          const ff = af.decode.stringCheck(tf, If) ? af.decode.string(tf, If) : af.decode.number(tf, If);
          this.dispatchMessage(ff, tf.subarray(If.offset))
        }
      }
      dispatchMessage(ff, tf) {
        var If;
        const bf = this.getMessageHandlerKey(ff);
        this.onMessageHandlers.events[bf] ? this.onMessageHandlers.emit(bf, tf) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ff, tf) : null === (If = console.warn) || void 0 === If || If.call(console, `colyseus.js: onMessage() not registered for type '${ff}'.`)
      }
      destroy() {
        this.YC && this.YC.teardown()
      }
      getMessageHandlerKey(ff) {
        switch (typeof ff) {
          case "string":
            return ff;
          case "number":
            return `i${ff}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    tf.oz = zf
  },
  11820: (ff, tf, If) => {
    var bf = If(11735);
    let ef;

    function Lf() {
      if (!ef) try {
        ef = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ff) {}
      return ef || "undefined" === typeof globalThis.indexedDB || (ef = new nf), ef || (ef = {
        cache: {},
        setItem: function(ff, tf) {
          this.cache[ff] = tf
        },
        getItem: function(ff) {
          this.cache[ff]
        },
        removeItem: function(ff) {
          delete this.cache[ff]
        }
      }), ef
    }
    class nf {
      constructor() {
        this.dbPromise = new Promise((ff => {
          const tf = indexedDB.open("_colyseus_storage", 1);
          tf.onupgradeneeded = () => tf.result.createObjectStore("store"), tf.onsuccess = () => ff(tf.result)
        }))
      }
      tx(ff, tf) {
        return bf.__awaiter(this, void 0, void 0, (function*() {
          const If = (yield this.dbPromise).transaction("store", ff).objectStore("store");
          return tf(If)
        }))
      }
      setItem(ff, tf) {
        return this.tx("readwrite", (If => If.put(tf, ff))).then()
      }
      getItem(ff) {
        return bf.__awaiter(this, void 0, void 0, (function*() {
          const tf = yield this.tx("readonly", (tf => tf.get(ff)));
          return new Promise((ff => {
            tf.onsuccess = () => ff(tf.result)
          }))
        }))
      }
      removeItem(ff) {
        return this.tx("readwrite", (tf => tf.delete(ff))).then()
      }
    }
    tf.getItem = function(ff, tf) {
      const If = Lf().getItem(ff);
      "undefined" !== typeof Promise && If instanceof Promise ? If.then((ff => tf(ff))) : tf(If)
    }, tf.removeItem = function(ff) {
      Lf().removeItem(ff)
    }, tf.setItem = function(ff, tf) {
      Lf().setItem(ff, tf)
    }
  },
  11783: (ff, tf) => {
    tf.createNanoEvents = () => ({
      emit(ff) {
        let tf = this.events[ff] || [];
        for (var If = arguments.length, bf = new Array(If > 1 ? If - 1 : 0), ef = 1; ef < If; ef++) bf[ef - 1] = arguments[ef];
        for (let Lf = 0, nf = tf.length; Lf < nf; Lf++) tf[Lf](...bf)
      },
      events: {},
      on(ff, tf) {
        var If;
        return (null === (If = this.events[ff]) || void 0 === If ? void 0 : If.push(tf)) || (this.events[ff] = [tf]), () => {
          var If;
          this.events[ff] = null === (If = this.events[ff]) || void 0 === If ? void 0 : If.filter((ff => tf !== ff))
        }
      }
    })
  },
  11788: (ff, tf) => {
    class If {
      constructor() {
        this.handlers = []
      }
      register(ff) {
        return this.handlers.push(ff), this
      }
      invoke() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        this.handlers.forEach((ff => ff.apply(this, tf)))
      }
      invokeAsync() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        return Promise.all(this.handlers.map((ff => ff.apply(this, tf))))
      }
      remove(ff) {
        const tf = this.handlers.indexOf(ff);
        this.handlers[tf] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    tf.EventEmitter = If, tf.createSignal = function() {
      const ff = new If;

      function tf(tf) {
        return ff.register(tf, null === this)
      }
      return tf.once = tf => {
        const If = function() {
          for (var bf = arguments.length, ef = new Array(bf), Lf = 0; Lf < bf; Lf++) ef[Lf] = arguments[Lf];
          tf.apply(this, ef), ff.remove(If)
        };
        ff.register(If)
      }, tf.remove = tf => ff.remove(tf), tf.invoke = function() {
        return ff.invoke(...arguments)
      }, tf.invokeAsync = function() {
        return ff.invokeAsync(...arguments)
      }, tf.clear = () => ff.clear(), tf
    }
  },
  11740: (ff, tf) => {
    var If;
    tf.CloseCode = void 0, (If = tf.CloseCode || (tf.CloseCode = {}))[If.CONSENTED = 4e3] = "CONSENTED", If[If.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class bf extends Error {
      constructor(ff, tf) {
        super(tf), this.name = "ServerError", this.code = ff
      }
    }
    class ef extends Error {
      constructor(ff) {
        super(ff), this.name = "AbortError"
      }
    }
    tf.AbortError = ef, tf.ServerError = bf
  },
  11713: (ff, tf, If) => {
    If(11717);
    var bf = If(11726),
      ef = If(11776),
      Lf = If(11744),
      nf = If(11817),
      Ef = If(11740),
      af = If(11792),
      df = If(11826),
      sf = If(11780);
    sf.registerSerializer("schema", af.GV), sf.registerSerializer("none", df.NoneSerializer), tf.Client = bf.Client, tf.MatchMakeError = bf.MatchMakeError, Object.defineProperty(tf, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return ef.ErrorCode
      }
    }), Object.defineProperty(tf, "Protocol", {
      enumerable: !0,
      get: function() {
        return ef.Protocol
      }
    }), tf.oz = Lf.oz, tf.Auth = nf.Auth, tf.ServerError = Ef.ServerError, tf.GV = af.GV, tf.getStateCallbacks = af.getStateCallbacks, tf.registerSerializer = sf.registerSerializer
  },
  11717: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ff => null !== ff && "object" === typeof ff && ff.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  11826: (ff, tf) => {
    tf.NoneSerializer = class {
      setState(ff) {}
      getState() {
        return null
      }
      patch(ff) {}
      teardown() {}
      handshake(ff) {}
    }
  },
  11792: (ff, tf, If) => {
    var bf = If(11758);
    tf.GV = class {
      setState(ff, tf) {
        this.Rs.decode(ff, tf)
      }
      getState() {
        return this.state
      }
      patch(ff, tf) {
        return this.Rs.decode(ff, tf)
      }
      teardown() {
        this.Rs.root.clearRefs()
      }
      handshake(ff, tf) {
        this.state ? (bf.Reflection.decode(ff, tf), this.Rs = new bf.Decoder(this.state)) : (this.Rs = bf.Reflection.decode(ff, tf), this.state = this.Rs.state)
      }
    }, tf.getStateCallbacks = function(ff) {
      try {
        return bf.getDecoderStateCallbacks(ff.YC.Rs)
      } catch (tf) {
        return
      }
    }
  },
  11780: (ff, tf) => {
    const If = {};
    tf.getSerializer = function(ff) {
      const tf = If[ff];
      if (!tf) throw new Error("missing serializer: " + ff);
      return tf
    }, tf.registerSerializer = function(ff, tf) {
      If[ff] = tf
    }
  },
  11755: (ff, tf, If) => {
    var bf = If(11735),
      ef = If(11758);
    tf.H3TransportTransport = class {
      constructor(ff) {
        this.events = ff, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const If = tf.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(tf.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ff, If), this.wt.ready.then((ff => {
          console.log("WebTransport ready!", ff), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ff => {
            this.reader = ff.value.readable.getReader(), this.writer = ff.value.writable.getWriter(), this.sendSeatReservation(tf.room.roomId, tf.sessionId, tf.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ff => {
            console.error("failed to read incoming stream", ff), console.error("TODO: close the connection")
          }))
        })).catch((ff => {
          console.log("WebTransport not ready!", ff), this._close()
        })), this.wt.closed.then((ff => {
          console.log("WebTransport closed w/ success", ff), this.events.onclose({
            code: ff.closeCode,
            reason: ff.reason
          })
        })).catch((ff => {
          console.log("WebTransport closed w/ error", ff), this.events.onerror(ff), this.events.onclose({
            code: ff.closeCode,
            reason: ff.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ff) {
        const tf = ef.encode.number(this.lengthPrefixBuffer, ff.length, {
            offset: 0
          }),
          If = new Uint8Array(tf + ff.length);
        If.set(this.lengthPrefixBuffer.subarray(0, tf), 0), If.set(ff, tf), this.writer.write(If)
      }
      sendUnreliable(ff) {
        const tf = ef.encode.number(this.lengthPrefixBuffer, ff.length, {
            offset: 0
          }),
          If = new Uint8Array(tf + ff.length);
        If.set(this.lengthPrefixBuffer.subarray(0, tf), 0), If.set(ff, tf), this.unreliableWriter.write(If)
      }
      close(ff, tf) {
        try {
          this.wt.close({
            closeCode: ff,
            reason: tf
          })
        } catch (If) {
          console.error(If)
        }
      }
      readIncomingData() {
        return bf.__awaiter(this, void 0, void 0, (function*() {
          let ff;
          for (; this.isOpen;) {
            try {
              ff = yield this.reader.read();
              const tf = ff.value,
                If = {
                  offset: 0
                };
              do {
                const ff = ef.decode.number(tf, If);
                this.events.onmessage({
                  data: tf.subarray(If.offset, If.offset + ff)
                }), If.offset += ff
              } while (If.offset < tf.length)
            } catch (tf) {
              -1 === tf.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", tf);
              break
            }
            if (ff.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return bf.__awaiter(this, void 0, void 0, (function*() {
          let ff;
          for (; this.isOpen;) {
            try {
              ff = yield this.unreliableReader.read();
              const tf = ff.value,
                If = {
                  offset: 0
                };
              do {
                const ff = ef.decode.number(tf, If);
                this.events.onmessage({
                  data: tf.subarray(If.offset, If.offset + ff)
                }), If.offset += ff
              } while (If.offset < tf.length)
            } catch (tf) {
              -1 === tf.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", tf);
              break
            }
            if (ff.done) break
          }
        }))
      }
      sendSeatReservation(ff, tf, If) {
        const bf = {
            offset: 0
          },
          Lf = [];
        ef.encode.string(Lf, ff, bf), ef.encode.string(Lf, tf, bf), If && ef.encode.string(Lf, If, bf), this.writer.write(new Uint8Array(Lf).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11765: (ff, tf, If) => {
    var bf = If(11774);
    const ef = globalThis.WebSocket || bf;
    tf.WebSocketTransport = class {
      constructor(ff) {
        this.events = ff
      }
      send(ff) {
        this.ws.send(ff)
      }
      sendUnreliable(ff) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ff, tf) {
        try {
          this.ws = new ef(ff, {
            headers: tf,
            protocols: this.protocols
          })
        } catch (If) {
          this.ws = new ef(ff, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ff, tf) {
        this.ws.close(ff, tf)
      }
      get isOpen() {
        return this.ws.readyState === ef.OPEN
      }
    }
  },
  11774: ff => {
    ff.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  11808: (ff, tf, If) => {
    function bf(ff, tf) {
      tf.headers = ff.headers || {}, tf.statusMessage = ff.statusText, tf.statusCode = ff.status, tf.data = ff.response
    }

    function ef(ff, tf, If) {
      return new Promise((function(ef, Lf) {
        If = If || {};
        var nf, Ef, af, df = new XMLHttpRequest,
          sf = If.body,
          Df = If.headers || {};
        for (nf in If.timeout && (df.timeout = If.timeout), df.ontimeout = df.onerror = function(ff) {
            ff.timeout = "timeout" == ff.type, Lf(ff)
          }, df.onabort = function(ff) {
            ff.aborted = !0, Lf(ff)
          }, df.open(ff, tf.href || tf), df.onload = function() {
            for (af = df.getAllResponseHeaders().trim().split(/[\r\n]+/), bf(df, df); Ef = af.shift();) Ef = Ef.split(": "), df.headers[Ef.shift().toLowerCase()] = Ef.join(": ");
            if ((Ef = df.headers["content-type"]) && ~Ef.indexOf("application/json")) try {
              df.data = JSON.parse(df.data, If.reviver)
            } catch (ff) {
              return bf(df, ff), Lf(ff)
            }(df.status >= 400 ? Lf : ef)(df)
          }, typeof FormData < "u" && sf instanceof FormData || sf && "object" == typeof sf && (Df["content-type"] = "application/json", sf = JSON.stringify(sf)), df.withCredentials = !!If.withCredentials, Df) df.setRequestHeader(nf, Df[nf]);
        df.send(sf), If.signal && If.signal.addEventListener("abort", (function() {
          df.abort()
        }))
      }))
    }
    If.r(tf), If.d(tf, {
      del: () => af,
      get: () => Lf,
      patch: () => Ef,
      post: () => nf,
      put: () => df,
      send: () => ef
    });
    var Lf = ef.bind(ef, "GET"),
      nf = ef.bind(ef, "POST"),
      Ef = ef.bind(ef, "PATCH"),
      af = ef.bind(ef, "DELETE"),
      df = ef.bind(ef, "PUT")
  },
  11800: (ff, tf, If) => {
    var bf, ef, Lf;
    If.r(tf), If.d(tf, {
      ALWAYS: () => gt,
      C1: () => Tf,
      DECIMAL_FIT: () => Ft,
      DECIMAL_ROUND: () => pt,
      Decoder: () => st,
      Encoder: () => Wt,
      FLOAT32_OPTIONS: () => ot,
      NEVER: () => qt,
      Packr: () => yt,
      RESERVE_START_SPACE: () => tI,
      RESET_BUFFER_MODE: () => fI,
      REUSE_BUFFER_MODE: () => Ht,
      Unpackr: () => Qf,
      addExtension: () => Gt,
      clearSource: () => dt,
      decode: () => Xt,
      decodeIter: () => II,
      encode: () => Mt,
      encodeIter: () => bI,
      isNativeAccelerationEnabled: () => Nf,
      mapsAsObjects: () => LI,
      pack: () => it,
      roundFloat32: () => Tt,
      unpack: () => zt,
      unpackMultiple: () => ut,
      useRecords: () => eI
    });
    try {
      bf = new TextDecoder
    } catch (nI) {}
    var nf = 0;
    const Ef = [];
    var af, df, sf, Df, zf, uf = Ef,
      Xf = 0,
      of = {},
      Cf = 0,
      wf = 0,
      Uf = [],
      Jf = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class rf {}
    const Tf = new rf;
    Tf.name = "MessagePack 0xC1";
    var Of, kf, Kf, lf = !1,
      Bf = 2;
    try {
      new Function("")
    } catch (nI) {
      Bf = 1 / 0
    }
    class Qf {
      constructor(ff) {
        ff && (!1 === ff.useRecords && void 0 === ff.mapsAsObjects && (ff.mapsAsObjects = !0), ff.sequential && !1 !== ff.trusted && (ff.trusted = !0, ff.structures || 0 == ff.useRecords || (ff.structures = [], ff.maxSharedStructures || (ff.maxSharedStructures = 0))), ff.structures ? ff.structures.sharedLength = ff.structures.length : ff.getStructures && ((ff.structures = []).uninitialized = !0, ff.structures.sharedLength = 0), ff.int64AsNumber && (ff.int64AsType = "number")), Object.assign(this, ff)
      }
      unpack(ff, tf) {
        if (ef) return Et((() => (dt(), this ? this.unpack(ff, tf) : Qf.prototype.unpack.call(Jf, ff, tf))));
        ff.buffer || ff.constructor !== ArrayBuffer || (ff = "undefined" !== typeof Buffer ? Buffer.from(ff) : new Uint8Array(ff)), "object" === typeof tf ? (Lf = tf.end || ff.length, nf = tf.start || 0) : (nf = 0, Lf = tf > -1 ? tf : ff.length), Xf = 0, wf = 0, df = null, uf = Ef, sf = null, ef = ff;
        try {
          zf = ff.dataView || (ff.dataView = new DataView(ff.buffer, ff.byteOffset, ff.byteLength))
        } catch (nI) {
          if (ef = null, ff instanceof Uint8Array) throw nI;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ff && "object" == typeof ff ? ff.constructor.name : typeof ff))
        }
        if (this instanceof Qf) {
          if (of = this, this.structures) return af = this.structures, Yf(tf);
          (!af || af.length > 0) && (af = [])
        } else of = Jf, (!af || af.length > 0) && (af = []);
        return Yf(tf)
      }
      unpackMultiple(ff, tf) {
        let If, bf = 0;
        try {
          lf = !0;
          let ef = ff.length,
            Lf = this ? this.unpack(ff, ef) : Dt.unpack(ff, ef);
          if (!tf) {
            for (If = [Lf]; nf < ef;) bf = nf, If.push(Yf());
            return If
          }
          if (!1 === tf(Lf, bf, nf)) return;
          for (; nf < ef;)
            if (bf = nf, !1 === tf(Yf(), bf, nf)) return
        } catch (nI) {
          throw nI.lastPosition = bf, nI.values = If, nI
        } finally {
          lf = !1, dt()
        }
      }
      _mergeStructures(ff, tf) {
        kf && (ff = kf.call(this, ff)), ff = ff || [], Object.isFrozen(ff) && (ff = ff.map((ff => ff.slice(0))));
        for (let If = 0, bf = ff.length; If < bf; If++) {
          let tf = ff[If];
          tf && (tf.isShared = !0, If >= 32 && (tf.highByte = If - 32 >> 5))
        }
        ff.sharedLength = ff.length;
        for (let If in tf || [])
          if (If >= 0) {
            let bf = ff[If],
              ef = tf[If];
            ef && (bf && ((ff.restoreStructures || (ff.restoreStructures = []))[If] = bf), ff[If] = ef)
          } return this.structures = ff
      }
      decode(ff, tf) {
        return this.unpack(ff, tf)
      }
    }

    function Yf(ff) {
      try {
        if (!of.trusted && !lf) {
          let ff = af.sharedLength || 0;
          ff < af.length && (af.length = ff)
        }
        let tf;
        if (of.randomAccessStructure && ef[nf] < 64 && ef[nf] >= 32 && Of ? (tf = Of(ef, nf, Lf, of), ef = null, ff && ff.lazy || !tf || (tf = tf.toJSON()), nf = Lf) : tf = Sf(), sf && (nf = sf.postBundlePosition, sf = null), lf && (af.restoreStructures = null), nf == Lf) af && af.restoreStructures && Af(), af = null, ef = null, Df && (Df = null);
        else {
          if (nf > Lf) throw new Error("Unexpected end of MessagePack data");
          if (!lf) {
            let ff;
            try {
              ff = JSON.stringify(tf, ((ff, tf) => "bigint" === typeof tf ? `${tf}n` : tf)).slice(0, 100)
            } catch (nI) {
              ff = "(JSON view not available " + nI + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ff)
          }
        }
        return tf
      } catch (nI) {
        throw af && af.restoreStructures && Af(), dt(), (nI instanceof RangeError || nI.message.startsWith("Unexpected end of buffer") || nf > Lf) && (nI.incomplete = !0), nI
      }
    }

    function Af() {
      for (let ff in af.restoreStructures) af[ff] = af.restoreStructures[ff];
      af.restoreStructures = null
    }

    function Sf() {
      let ff = ef[nf++];
      if (ff < 160) {
        if (ff < 128) {
          if (ff < 64) return ff;
          {
            let tf = af[63 & ff] || of.getStructures && Pf()[63 & ff];
            return tf ? (tf.read || (tf.read = jf(tf, 63 & ff)), tf.read()) : ff
          }
        }
        if (ff < 144) {
          if (ff -= 128, of.mapsAsObjects) {
            let tf = {};
            for (let If = 0; If < ff; If++) {
              let ff = ft();
              "__proto__" === ff && (ff = "__proto_"), tf[ff] = Sf()
            }
            return tf
          } {
            let tf = new Map;
            for (let If = 0; If < ff; If++) tf.set(Sf(), Sf());
            return tf
          }
        } {
          ff -= 144;
          let tf = new Array(ff);
          for (let If = 0; If < ff; If++) tf[If] = Sf();
          return of.freezeData ? Object.freeze(tf) : tf
        }
      }
      if (ff < 192) {
        let tf = ff - 160;
        if (wf >= nf) return df.slice(nf - Cf, (nf += tf) - Cf);
        if (0 == wf && Lf < 140) {
          let ff = tf < 16 ? qf(tf) : Wf(tf);
          if (null != ff) return ff
        }
        return yf(tf)
      } {
        let tf;
        switch (ff) {
          case 192:
            return null;
          case 193:
            return sf ? (tf = Sf(), tf > 0 ? sf[1].slice(sf.position1, sf.position1 += tf) : sf[0].slice(sf.position0, sf.position0 -= tf)) : Tf;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (tf = ef[nf++], void 0 === tf) throw new Error("Unexpected end of buffer");
            return pf(tf);
          case 197:
            return tf = zf.getUint16(nf), nf += 2, pf(tf);
          case 198:
            return tf = zf.getUint32(nf), nf += 4, pf(tf);
          case 199:
            return Ff(ef[nf++]);
          case 200:
            return tf = zf.getUint16(nf), nf += 2, Ff(tf);
          case 201:
            return tf = zf.getUint32(nf), nf += 4, Ff(tf);
          case 202:
            if (tf = zf.getFloat32(nf), of.useFloat32 > 2) {
              let ff = ct[(127 & ef[nf]) << 1 | ef[nf + 1] >> 7];
              return nf += 4, (ff * tf + (tf > 0 ? .5 : -.5) | 0) / ff
            }
            return nf += 4, tf;
          case 203:
            return tf = zf.getFloat64(nf), nf += 8, tf;
          case 204:
            return ef[nf++];
          case 205:
            return tf = zf.getUint16(nf), nf += 2, tf;
          case 206:
            return tf = zf.getUint32(nf), nf += 4, tf;
          case 207:
            return "number" === of.int64AsType ? (tf = 4294967296 * zf.getUint32(nf), tf += zf.getUint32(nf + 4)) : "string" === of.int64AsType ? tf = zf.getBigUint64(nf).toString() : "auto" === of.int64AsType ? (tf = zf.getBigUint64(nf), tf <= BigInt(2) << BigInt(52) && (tf = Number(tf))) : tf = zf.getBigUint64(nf), nf += 8, tf;
          case 208:
            return zf.getInt8(nf++);
          case 209:
            return tf = zf.getInt16(nf), nf += 2, tf;
          case 210:
            return tf = zf.getInt32(nf), nf += 4, tf;
          case 211:
            return "number" === of.int64AsType ? (tf = 4294967296 * zf.getInt32(nf), tf += zf.getUint32(nf + 4)) : "string" === of.int64AsType ? tf = zf.getBigInt64(nf).toString() : "auto" === of.int64AsType ? (tf = zf.getBigInt64(nf), tf >= BigInt(-2) << BigInt(52) && tf <= BigInt(2) << BigInt(52) && (tf = Number(tf))) : tf = zf.getBigInt64(nf), nf += 8, tf;
          case 212:
            if (tf = ef[nf++], 114 == tf) return It(63 & ef[nf++]);
            {
              let ff = Uf[tf];
              if (ff) return ff.read ? (nf++, ff.read(Sf())) : ff.noBuffer ? (nf++, ff()) : ff(ef.subarray(nf, ++nf));
              throw new Error("Unknown extension " + tf)
            }
          case 213:
            return tf = ef[nf], 114 == tf ? (nf++, It(63 & ef[nf++], ef[nf++])) : Ff(2);
          case 214:
            return Ff(4);
          case 215:
            return Ff(8);
          case 216:
            return Ff(16);
          case 217:
            return tf = ef[nf++], wf >= nf ? df.slice(nf - Cf, (nf += tf) - Cf) : mf(tf);
          case 218:
            return tf = zf.getUint16(nf), wf >= (nf += 2) ? df.slice(nf - Cf, (nf += tf) - Cf) : hf(tf);
          case 219:
            return tf = zf.getUint32(nf), wf >= (nf += 4) ? df.slice(nf - Cf, (nf += tf) - Cf) : vf(tf);
          case 220:
            return tf = zf.getUint16(nf), nf += 2, Zf(tf);
          case 221:
            return tf = zf.getUint32(nf), nf += 4, Zf(tf);
          case 222:
            return tf = zf.getUint16(nf), nf += 2, xf(tf);
          case 223:
            return tf = zf.getUint32(nf), nf += 4, xf(tf);
          default:
            if (ff >= 224) return ff - 256;
            if (void 0 === ff) {
              let ff = new Error("Unexpected end of MessagePack data");
              throw ff.incomplete = !0, ff
            }
            throw new Error("Unknown MessagePack token " + ff)
        }
      }
    }
    const Vf = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function jf(ff, tf) {
      function If() {
        if (If.count++ > Bf) {
          let If = ff.read = new Function("r", "return function(){return " + (of.freezeData ? "Object.freeze" : "") + "({" + ff.map((ff => "__proto__" === ff ? "__proto_:r()" : Vf.test(ff) ? ff + ":r()" : "[" + JSON.stringify(ff) + "]:r()")).join(",") + "})}")(Sf);
          return 0 === ff.highByte && (ff.read = Rf(tf, ff.read)), If()
        }
        let bf = {};
        for (let tf = 0, If = ff.length; tf < If; tf++) {
          let If = ff[tf];
          "__proto__" === If && (If = "__proto_"), bf[If] = Sf()
        }
        return of.freezeData ? Object.freeze(bf) : bf
      }
      return If.count = 0, 0 === ff.highByte ? Rf(tf, If) : If
    }
    const Rf = (ff, tf) => function() {
      let If = ef[nf++];
      if (0 === If) return tf();
      let bf = ff < 32 ? -(ff + (If << 5)) : ff + (If << 5),
        Lf = af[bf] || Pf()[bf];
      if (!Lf) throw new Error("Record id is not defined for " + bf);
      return Lf.read || (Lf.read = jf(Lf, ff)), Lf.read()
    };

    function Pf() {
      let ff = Et((() => (ef = null, of.getStructures())));
      return af = of._mergeStructures(ff, af)
    }
    var yf = Gf,
      mf = Gf,
      hf = Gf,
      vf = Gf;
    let Nf = !1;

    function Gf(ff) {
      let tf;
      if (ff < 16 && (tf = qf(ff))) return tf;
      if (ff > 64 && bf) return bf.decode(ef.subarray(nf, nf += ff));
      const If = nf + ff,
        Lf = [];
      for (tf = ""; nf < If;) {
        const ff = ef[nf++];
        if (0 === (128 & ff)) Lf.push(ff);
        else if (192 === (224 & ff)) {
          const tf = 63 & ef[nf++];
          Lf.push((31 & ff) << 6 | tf)
        } else if (224 === (240 & ff)) {
          const tf = 63 & ef[nf++],
            If = 63 & ef[nf++];
          Lf.push((31 & ff) << 12 | tf << 6 | If)
        } else if (240 === (248 & ff)) {
          let tf = (7 & ff) << 18 | (63 & ef[nf++]) << 12 | (63 & ef[nf++]) << 6 | 63 & ef[nf++];
          tf > 65535 && (tf -= 65536, Lf.push(tf >>> 10 & 1023 | 55296), tf = 56320 | 1023 & tf), Lf.push(tf)
        } else Lf.push(ff);
        Lf.length >= 4096 && (tf += Mf.apply(String, Lf), Lf.length = 0)
      }
      return Lf.length > 0 && (tf += Mf.apply(String, Lf)), tf
    }

    function Zf(ff) {
      let tf = new Array(ff);
      for (let If = 0; If < ff; If++) tf[If] = Sf();
      return of.freezeData ? Object.freeze(tf) : tf
    }

    function xf(ff) {
      if (of.mapsAsObjects) {
        let tf = {};
        for (let If = 0; If < ff; If++) {
          let ff = ft();
          "__proto__" === ff && (ff = "__proto_"), tf[ff] = Sf()
        }
        return tf
      } {
        let tf = new Map;
        for (let If = 0; If < ff; If++) tf.set(Sf(), Sf());
        return tf
      }
    }
    var Mf = String.fromCharCode;

    function Wf(ff) {
      let tf = nf,
        If = new Array(ff);
      for (let bf = 0; bf < ff; bf++) {
        const ff = ef[nf++];
        if ((128 & ff) > 0) return void(nf = tf);
        If[bf] = ff
      }
      return Mf.apply(String, If)
    }

    function qf(ff) {
      if (ff < 4) {
        if (ff < 2) {
          if (0 === ff) return "";
          {
            let ff = ef[nf++];
            return (128 & ff) > 1 ? void(nf -= 1) : Mf(ff)
          }
        } {
          let tf = ef[nf++],
            If = ef[nf++];
          if ((128 & tf) > 0 || (128 & If) > 0) return void(nf -= 2);
          if (ff < 3) return Mf(tf, If);
          let bf = ef[nf++];
          return (128 & bf) > 0 ? void(nf -= 3) : Mf(tf, If, bf)
        }
      } {
        let tf = ef[nf++],
          If = ef[nf++],
          bf = ef[nf++],
          Lf = ef[nf++];
        if ((128 & tf) > 0 || (128 & If) > 0 || (128 & bf) > 0 || (128 & Lf) > 0) return void(nf -= 4);
        if (ff < 6) {
          if (4 === ff) return Mf(tf, If, bf, Lf);
          {
            let ff = ef[nf++];
            return (128 & ff) > 0 ? void(nf -= 5) : Mf(tf, If, bf, Lf, ff)
          }
        }
        if (ff < 8) {
          let Ef = ef[nf++],
            af = ef[nf++];
          if ((128 & Ef) > 0 || (128 & af) > 0) return void(nf -= 6);
          if (ff < 7) return Mf(tf, If, bf, Lf, Ef, af);
          let df = ef[nf++];
          return (128 & df) > 0 ? void(nf -= 7) : Mf(tf, If, bf, Lf, Ef, af, df)
        } {
          let Ef = ef[nf++],
            af = ef[nf++],
            df = ef[nf++],
            sf = ef[nf++];
          if ((128 & Ef) > 0 || (128 & af) > 0 || (128 & df) > 0 || (128 & sf) > 0) return void(nf -= 8);
          if (ff < 10) {
            if (8 === ff) return Mf(tf, If, bf, Lf, Ef, af, df, sf);
            {
              let ff = ef[nf++];
              return (128 & ff) > 0 ? void(nf -= 9) : Mf(tf, If, bf, Lf, Ef, af, df, sf, ff)
            }
          }
          if (ff < 12) {
            let Df = ef[nf++],
              zf = ef[nf++];
            if ((128 & Df) > 0 || (128 & zf) > 0) return void(nf -= 10);
            if (ff < 11) return Mf(tf, If, bf, Lf, Ef, af, df, sf, Df, zf);
            let uf = ef[nf++];
            return (128 & uf) > 0 ? void(nf -= 11) : Mf(tf, If, bf, Lf, Ef, af, df, sf, Df, zf, uf)
          } {
            let Df = ef[nf++],
              zf = ef[nf++],
              uf = ef[nf++],
              Xf = ef[nf++];
            if ((128 & Df) > 0 || (128 & zf) > 0 || (128 & uf) > 0 || (128 & Xf) > 0) return void(nf -= 12);
            if (ff < 14) {
              if (12 === ff) return Mf(tf, If, bf, Lf, Ef, af, df, sf, Df, zf, uf, Xf);
              {
                let ff = ef[nf++];
                return (128 & ff) > 0 ? void(nf -= 13) : Mf(tf, If, bf, Lf, Ef, af, df, sf, Df, zf, uf, Xf, ff)
              }
            } {
              let of = ef[nf++], Cf = ef[nf++];
              if ((128 & of) > 0 || (128 & Cf) > 0) return void(nf -= 14);
              if (ff < 15) return Mf(tf, If, bf, Lf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf);
              let wf = ef[nf++];
              return (128 & wf) > 0 ? void(nf -= 15) : Mf(tf, If, bf, Lf, Ef, af, df, sf, Df, zf, uf, Xf, of, Cf, wf)
            }
          }
        }
      }
    }

    function gf() {
      let ff, tf = ef[nf++];
      if (tf < 192) ff = tf - 160;
      else switch (tf) {
        case 217:
          ff = ef[nf++];
          break;
        case 218:
          ff = zf.getUint16(nf), nf += 2;
          break;
        case 219:
          ff = zf.getUint32(nf), nf += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return Gf(ff)
    }

    function pf(ff) {
      return of.copyBuffers ? Uint8Array.prototype.slice.call(ef, nf, nf += ff) : ef.subarray(nf, nf += ff)
    }

    function Ff(ff) {
      let tf = ef[nf++];
      if (Uf[tf]) {
        let If;
        return Uf[tf](ef.subarray(nf, If = nf += ff), (ff => {
          nf = ff;
          try {
            return Sf()
          } finally {
            nf = If
          }
        }))
      }
      throw new Error("Unknown extension type " + tf)
    }
    var Hf = new Array(4096);

    function ft() {
      let ff = ef[nf++];
      if (!(ff >= 160 && ff < 192)) return nf--, tt(Sf());
      if (ff -= 160, wf >= nf) return df.slice(nf - Cf, (nf += ff) - Cf);
      if (!(0 == wf && Lf < 180)) return yf(ff);
      let tf, If = 4095 & (ff << 5 ^ (ff > 1 ? zf.getUint16(nf) : ff > 0 ? ef[nf] : 0)),
        bf = Hf[If],
        Ef = nf,
        af = nf + ff - 3,
        sf = 0;
      if (bf && bf.bytes == ff) {
        for (; Ef < af;) {
          if (tf = zf.getUint32(Ef), tf != bf[sf++]) {
            Ef = 1879048192;
            break
          }
          Ef += 4
        }
        for (af += 3; Ef < af;)
          if (tf = ef[Ef++], tf != bf[sf++]) {
            Ef = 1879048192;
            break
          } if (Ef === af) return nf = Ef, bf.string;
        af -= 3, Ef = nf
      }
      for (bf = [], Hf[If] = bf, bf.bytes = ff; Ef < af;) tf = zf.getUint32(Ef), bf.push(tf), Ef += 4;
      for (af += 3; Ef < af;) tf = ef[Ef++], bf.push(tf);
      let Df = ff < 16 ? qf(ff) : Wf(ff);
      return bf.string = null != Df ? Df : yf(ff)
    }

    function tt(ff) {
      if ("string" === typeof ff) return ff;
      if ("number" === typeof ff || "boolean" === typeof ff || "bigint" === typeof ff) return ff.toString();
      if (null == ff) return ff + "";
      if (of.allowArraysInMapKeys && Array.isArray(ff) && ff.flat().every((ff => ["string", "number", "boolean", "bigint"].includes(typeof ff)))) return ff.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ff)
    }
    const It = (ff, tf) => {
      let If = Sf().map(tt),
        bf = ff;
      void 0 !== tf && (ff = ff < 32 ? -((tf << 5) + ff) : (tf << 5) + ff, If.highByte = tf);
      let ef = af[ff];
      return ef && (ef.isShared || lf) && ((af.restoreStructures || (af.restoreStructures = []))[ff] = ef), af[ff] = If, If.read = jf(If, bf), If.read()
    };
    Uf[0] = () => {}, Uf[0].noBuffer = !0, Uf[66] = ff => {
      let tf = ff.length,
        If = BigInt(128 & ff[0] ? ff[0] - 256 : ff[0]);
      for (let bf = 1; bf < tf; bf++) If <<= BigInt(8), If += BigInt(ff[bf]);
      return If
    };
    let bt = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Uf[101] = () => {
      let ff = Sf();
      return (bt[ff[0]] || Error)(ff[1], {
        cause: ff[2]
      })
    }, Uf[105] = ff => {
      if (!1 === of.structuredClone) throw new Error("Structured clone extension is disabled");
      let tf = zf.getUint32(nf - 4);
      Df || (Df = new Map);
      let If, bf = ef[nf];
      If = bf >= 144 && bf < 160 || 220 == bf || 221 == bf ? [] : {};
      let Lf = {
        target: If
      };
      Df.set(tf, Lf);
      let Ef = Sf();
      return Lf.used ? Object.assign(If, Ef) : (Lf.target = Ef, Ef)
    }, Uf[112] = ff => {
      if (!1 === of.structuredClone) throw new Error("Structured clone extension is disabled");
      let tf = zf.getUint32(nf - 4),
        If = Df.get(tf);
      return If.used = !0, If.target
    }, Uf[115] = () => new Set(Sf());
    const et = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ff => ff + "Array"));
    let Lt = "object" === typeof globalThis ? globalThis : window;
    Uf[116] = ff => {
      let tf = ff[0],
        If = et[tf];
      if (!If) {
        if (16 === tf) {
          let tf = new ArrayBuffer(ff.length - 1);
          return new Uint8Array(tf).set(ff.subarray(1)), tf
        }
        throw new Error("Could not find typed array for code " + tf)
      }
      return new Lt[If](Uint8Array.prototype.slice.call(ff, 1).buffer)
    }, Uf[120] = () => {
      let ff = Sf();
      return new RegExp(ff[0], ff[1])
    };
    const nt = [];

    function Et(ff) {
      Kf && Kf();
      let tf = Lf,
        If = nf,
        bf = Xf,
        Ef = Cf,
        Uf = wf,
        Jf = df,
        rf = uf,
        Tf = Df,
        Of = sf,
        kf = new Uint8Array(ef.slice(0, Lf)),
        Bf = af,
        Qf = af.slice(0, af.length),
        Yf = of,
        Af = lf,
        Sf = ff();
      return Lf = tf, nf = If, Xf = bf, Cf = Ef, wf = Uf, df = Jf, uf = rf, Df = Tf, sf = Of, ef = kf, lf = Af, (af = Bf).splice(0, af.length, ...Qf), of = Yf, zf = new DataView(ef.buffer, ef.byteOffset, ef.byteLength), Sf
    }

    function dt() {
      ef = null, Df = null, af = null
    }
    Uf[98] = ff => {
      let tf = (ff[0] << 24) + (ff[1] << 16) + (ff[2] << 8) + ff[3],
        If = nf;
      return nf += tf - ff.length, sf = nt, (sf = [gf(), gf()]).position0 = 0, sf.position1 = 0, sf.postBundlePosition = nf, nf = If, Sf()
    }, Uf[255] = ff => 4 == ff.length ? new Date(1e3 * (16777216 * ff[0] + (ff[1] << 16) + (ff[2] << 8) + ff[3])) : 8 == ff.length ? new Date(((ff[0] << 22) + (ff[1] << 14) + (ff[2] << 6) + (ff[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ff[3]) + 16777216 * ff[4] + (ff[5] << 16) + (ff[6] << 8) + ff[7])) : 12 == ff.length ? new Date(((ff[0] << 24) + (ff[1] << 16) + (ff[2] << 8) + ff[3]) / 1e6 + 1e3 * ((128 & ff[4] ? -281474976710656 : 0) + 1099511627776 * ff[6] + 4294967296 * ff[7] + 16777216 * ff[8] + (ff[9] << 16) + (ff[10] << 8) + ff[11])) : new Date("invalid");
    const ct = new Array(147);
    for (let EI = 0; EI < 256; EI++) ct[EI] = +("1e" + Math.floor(45.15 - .30103 * EI));
    const st = Qf;
    var Dt = new Qf({
      useRecords: !1
    });
    const zt = Dt.unpack,
      ut = Dt.unpackMultiple,
      Xt = Dt.unpack,
      ot = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Ct, wt, Ut, Jt = new Float32Array(1),
      rt = new Uint8Array(Jt.buffer, 0, 4);

    function Tt(ff) {
      Jt[0] = ff;
      let tf = ct[(127 & rt[3]) << 1 | rt[2] >> 7];
      return (tf * ff + (ff > 0 ? .5 : -.5) | 0) / tf
    }
    try {
      Ct = new TextEncoder
    } catch (nI) {}
    const Ot = "undefined" !== typeof Buffer,
      kt = Ot ? function(ff) {
        return Buffer.allocUnsafeSlow(ff)
      } : Uint8Array,
      Kt = Ot ? Buffer : Uint8Array,
      lt = Ot ? 4294967296 : 2144337920;
    let Bt, Qt, Yt, At, St, Vt = 0,
      jt = null;
    const Rt = /[\u0080-\uFFFF]/,
      Pt = Symbol("record-id");
    class yt extends Qf {
      constructor(ff) {
        let tf, If, bf, ef;
        super(ff), this.offset = 0;
        let Lf = Kt.prototype.utf8Write ? function(ff, tf) {
            return Bt.utf8Write(ff, tf, Bt.byteLength - tf)
          } : !(!Ct || !Ct.encodeInto) && function(ff, tf) {
            return Ct.encodeInto(ff, Bt.subarray(tf)).written
          },
          nf = this;
        ff || (ff = {});
        let Ef = ff && ff.sequential,
          af = ff.structures || ff.saveStructures,
          df = ff.maxSharedStructures;
        if (null == df && (df = af ? 32 : 0), df > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ff.structuredClone && void 0 == ff.moreTypes && (this.moreTypes = !0);
        let sf = ff.maxOwnStructures;
        null == sf && (sf = af ? 32 : 64), this.structures || 0 == ff.useRecords || (this.structures = []);
        let Df = df > 32 || sf + df > 64,
          zf = df + 64,
          uf = df + sf + 64;
        if (uf > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let Xf = [],
          of = 0,
          Cf = 0;
        this.pack = this.encode = function(ff, Lf) {
          if (Bt || (Bt = new kt(8192), Yt = Bt.dataView || (Bt.dataView = new DataView(Bt.buffer, 0, 8192)), Vt = 0), At = Bt.length - 10, At - Vt < 2048 ? (Bt = new kt(Bt.length), Yt = Bt.dataView || (Bt.dataView = new DataView(Bt.buffer, 0, Bt.length)), At = Bt.length - 10, Vt = 0) : Vt = Vt + 7 & 2147483640, tf = Vt, Lf & tI && (Vt += 255 & Lf), ef = nf.structuredClone ? new Map : null, nf.bundleStrings && "string" !== typeof ff ? (jt = [], jt.size = 1 / 0) : jt = null, bf = nf.structures, bf) {
            bf.uninitialized && (bf = nf._mergeStructures(nf.getStructures()));
            let ff = bf.sharedLength || 0;
            if (ff > df) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + bf.sharedLength);
            if (!bf.transitions) {
              bf.transitions = Object.create(null);
              for (let tf = 0; tf < ff; tf++) {
                let ff = bf[tf];
                if (!ff) continue;
                let If, ef = bf.transitions;
                for (let tf = 0, bf = ff.length; tf < bf; tf++) {
                  let bf = ff[tf];
                  If = ef[bf], If || (If = ef[bf] = Object.create(null)), ef = If
                }
                ef[Pt] = tf + 64
              }
              this.lastNamedStructuresLength = ff
            }
            Ef || (bf.nextId = ff + 64)
          }
          let af;
          If && (If = !1);
          try {
            nf.randomAccessStructure && ff && ff.constructor && ff.constructor === Object ? Qf(ff) : Jf(ff);
            let If = jt;
            if (jt && Nt(tf, Jf, 0), ef && ef.idsToInsert) {
              let ff = ef.idsToInsert.sort(((ff, tf) => ff.offset > tf.offset ? 1 : -1)),
                bf = ff.length,
                Lf = -1;
              for (; If && bf > 0;) {
                let ef = ff[--bf].offset + tf;
                ef < If.stringsPosition + tf && -1 === Lf && (Lf = 0), ef > If.position + tf ? Lf >= 0 && (Lf += 6) : (Lf >= 0 && (Yt.setUint32(If.position + tf, Yt.getUint32(If.position + tf) + Lf), Lf = -1), If = If.previous, bf++)
              }
              Lf >= 0 && If && Yt.setUint32(If.position + tf, Yt.getUint32(If.position + tf) + Lf), Vt += 6 * ff.length, Vt > At && Kf(Vt), nf.offset = Vt;
              let Ef = function(ff, tf) {
                let If, bf = 6 * tf.length,
                  ef = ff.length - bf;
                for (; If = tf.pop();) {
                  let tf = If.offset,
                    Lf = If.id;
                  ff.copyWithin(tf + bf, tf, ef), bf -= 6;
                  let nf = tf + bf;
                  ff[nf++] = 214, ff[nf++] = 105, ff[nf++] = Lf >> 24, ff[nf++] = Lf >> 16 & 255, ff[nf++] = Lf >> 8 & 255, ff[nf++] = 255 & Lf, ef = tf
                }
                return ff
              }(Bt.subarray(tf, Vt), ff);
              return ef = null, Ef
            }
            return nf.offset = Vt, Lf & Ht ? (Bt.start = tf, Bt.end = Vt, Bt) : Bt.subarray(tf, Vt)
          } catch (nI) {
            throw af = nI, nI
          } finally {
            if (bf && (wf(), If && nf.saveStructures)) {
              let If = bf.sharedLength || 0,
                ef = Bt.subarray(tf, Vt),
                Ef = Zt(bf, nf);
              if (!af) return !1 === nf.saveStructures(Ef, Ef.isCompatible) ? nf.pack(ff, Lf) : (nf.lastNamedStructuresLength = If, Bt.length > 1073741824 && (Bt = null), ef)
            }
            Bt.length > 1073741824 && (Bt = null), Lf & fI && (Vt = tf)
          }
        };
        const wf = () => {
            Cf < 10 && Cf++;
            let ff = bf.sharedLength || 0;
            if (bf.length > ff && !Ef && (bf.length = ff), of > 1e4) bf.transitions = null, Cf = 0, of = 0, Xf.length > 0 && (Xf = []);
            else if (Xf.length > 0 && !Ef) {
              for (let ff = 0, tf = Xf.length; ff < tf; ff++) Xf[ff][Pt] = 0;
              Xf = []
            }
          },
          Uf = ff => {
            var tf = ff.length;
            tf < 16 ? Bt[Vt++] = 144 | tf : tf < 65536 ? (Bt[Vt++] = 220, Bt[Vt++] = tf >> 8, Bt[Vt++] = 255 & tf) : (Bt[Vt++] = 221, Yt.setUint32(Vt, tf), Vt += 4);
            for (let If = 0; If < tf; If++) Jf(ff[If])
          },
          Jf = ff => {
            Vt > At && (Bt = Kf(Vt));
            var If, bf = typeof ff;
            if ("string" === bf) {
              let bf, ef = ff.length;
              if (jt && ef >= 4 && ef < 4096) {
                if ((jt.size += ef) > 21760) {
                  let ff, If, bf = (jt[0] ? 3 * jt[0].length + jt[1].length : 0) + 10;
                  Vt + bf > At && (Bt = Kf(Vt + bf)), jt.position ? (If = jt, Bt[Vt] = 200, Vt += 3, Bt[Vt++] = 98, ff = Vt - tf, Vt += 4, Nt(tf, Jf, 0), Yt.setUint16(ff + tf - 3, Vt - tf - ff)) : (Bt[Vt++] = 214, Bt[Vt++] = 98, ff = Vt - tf, Vt += 4), jt = ["", ""], jt.previous = If, jt.size = 0, jt.position = ff
                }
                let If = Rt.test(ff);
                return jt[If ? 0 : 1] += ff, Bt[Vt++] = 193, void Jf(If ? -ef : ef)
              }
              bf = ef < 32 ? 1 : ef < 256 ? 2 : ef < 65536 ? 3 : 5;
              let nf = 3 * ef;
              if (Vt + nf > At && (Bt = Kf(Vt + nf)), ef < 64 || !Lf) {
                let tf, Lf, nf, Ef = Vt + bf;
                for (tf = 0; tf < ef; tf++) Lf = ff.charCodeAt(tf), Lf < 128 ? Bt[Ef++] = Lf : Lf < 2048 ? (Bt[Ef++] = Lf >> 6 | 192, Bt[Ef++] = 63 & Lf | 128) : 55296 === (64512 & Lf) && 56320 === (64512 & (nf = ff.charCodeAt(tf + 1))) ? (Lf = 65536 + ((1023 & Lf) << 10) + (1023 & nf), tf++, Bt[Ef++] = Lf >> 18 | 240, Bt[Ef++] = Lf >> 12 & 63 | 128, Bt[Ef++] = Lf >> 6 & 63 | 128, Bt[Ef++] = 63 & Lf | 128) : (Bt[Ef++] = Lf >> 12 | 224, Bt[Ef++] = Lf >> 6 & 63 | 128, Bt[Ef++] = 63 & Lf | 128);
                If = Ef - Vt - bf
              } else If = Lf(ff, Vt + bf);
              If < 32 ? Bt[Vt++] = 160 | If : If < 256 ? (bf < 2 && Bt.copyWithin(Vt + 2, Vt + 1, Vt + 1 + If), Bt[Vt++] = 217, Bt[Vt++] = If) : If < 65536 ? (bf < 3 && Bt.copyWithin(Vt + 3, Vt + 2, Vt + 2 + If), Bt[Vt++] = 218, Bt[Vt++] = If >> 8, Bt[Vt++] = 255 & If) : (bf < 5 && Bt.copyWithin(Vt + 5, Vt + 3, Vt + 3 + If), Bt[Vt++] = 219, Yt.setUint32(Vt, If), Vt += 4), Vt += If
            } else if ("number" === bf)
              if (ff >>> 0 === ff) ff < 32 || ff < 128 && !1 === this.useRecords || ff < 64 && !this.randomAccessStructure ? Bt[Vt++] = ff : ff < 256 ? (Bt[Vt++] = 204, Bt[Vt++] = ff) : ff < 65536 ? (Bt[Vt++] = 205, Bt[Vt++] = ff >> 8, Bt[Vt++] = 255 & ff) : (Bt[Vt++] = 206, Yt.setUint32(Vt, ff), Vt += 4);
              else if ((ff | 0) === ff) ff >= -32 ? Bt[Vt++] = 256 + ff : ff >= -128 ? (Bt[Vt++] = 208, Bt[Vt++] = ff + 256) : ff >= -32768 ? (Bt[Vt++] = 209, Yt.setInt16(Vt, ff), Vt += 2) : (Bt[Vt++] = 210, Yt.setInt32(Vt, ff), Vt += 4);
            else {
              let tf;
              if ((tf = this.useFloat32) > 0 && ff < 4294967296 && ff >= -2147483648) {
                let If;
                if (Bt[Vt++] = 202, Yt.setFloat32(Vt, ff), tf < 4 || ((If = ff * ct[(127 & Bt[Vt]) << 1 | Bt[Vt + 1] >> 7]) | 0) === If) return void(Vt += 4);
                Vt--
              }
              Bt[Vt++] = 203, Yt.setFloat64(Vt, ff), Vt += 8
            } else if ("object" === bf || "function" === bf)
              if (ff) {
                if (ef) {
                  let If = ef.get(ff);
                  if (If) {
                    if (!If.id) {
                      let ff = ef.idsToInsert || (ef.idsToInsert = []);
                      If.id = ff.push(If)
                    }
                    return Bt[Vt++] = 214, Bt[Vt++] = 112, Yt.setUint32(Vt, If.id), void(Vt += 4)
                  }
                  ef.set(ff, {
                    offset: Vt - tf
                  })
                }
                let Lf = ff.constructor;
                if (Lf === Object) kf(ff);
                else if (Lf === Array) Uf(ff);
                else if (Lf === Map)
                  if (this.mapAsEmptyObject) Bt[Vt++] = 128;
                  else {
                    (If = ff.size) < 16 ? Bt[Vt++] = 128 | If : If < 65536 ? (Bt[Vt++] = 222, Bt[Vt++] = If >> 8, Bt[Vt++] = 255 & If) : (Bt[Vt++] = 223, Yt.setUint32(Vt, If), Vt += 4);
                    for (let [tf, If] of ff) Jf(tf), Jf(If)
                  }
                else {
                  for (let tf = 0, If = wt.length; tf < If; tf++) {
                    if (ff instanceof Ut[tf]) {
                      let If = wt[tf];
                      if (If.write) {
                        If.type && (Bt[Vt++] = 212, Bt[Vt++] = If.type, Bt[Vt++] = 0);
                        let tf = If.write.call(this, ff);
                        return void(tf === ff ? Array.isArray(ff) ? Uf(ff) : kf(ff) : Jf(tf))
                      }
                      let bf, ef = Bt,
                        Lf = Yt,
                        nf = Vt;
                      Bt = null;
                      try {
                        bf = If.pack.call(this, ff, (ff => (Bt = ef, ef = null, Vt += ff, Vt > At && Kf(Vt), {
                          target: Bt,
                          targetView: Yt,
                          position: Vt - ff
                        })), Jf)
                      } finally {
                        ef && (Bt = ef, Yt = Lf, Vt = nf, At = Bt.length - 10)
                      }
                      return void(bf && (bf.length + Vt > At && Kf(bf.length + Vt), Vt = vt(bf, Bt, Vt, If.type)))
                    }
                  }
                  if (Array.isArray(ff)) Uf(ff);
                  else {
                    if (ff.toJSON) {
                      const tf = ff.toJSON();
                      if (tf !== ff) return Jf(tf)
                    }
                    if ("function" === bf) return Jf(this.writeFunction && this.writeFunction(ff));
                    kf(ff)
                  }
                }
              } else Bt[Vt++] = 192;
            else if ("boolean" === bf) Bt[Vt++] = ff ? 195 : 194;
            else if ("bigint" === bf) {
              if (ff < BigInt(1) << BigInt(63) && ff >= -(BigInt(1) << BigInt(63))) Bt[Vt++] = 211, Yt.setBigInt64(Vt, ff);
              else if (ff < BigInt(1) << BigInt(64) && ff > 0) Bt[Vt++] = 207, Yt.setBigUint64(Vt, ff);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return Jf(ff.toString());
                  if (this.useBigIntExtension && ff < BigInt(2) ** BigInt(1023) && ff > -(BigInt(2) ** BigInt(1023))) {
                    Bt[Vt++] = 199, Vt++, Bt[Vt++] = 66;
                    let tf, If = [];
                    do {
                      let bf = ff & BigInt(255);
                      tf = (bf & BigInt(128)) === (ff < BigInt(0) ? BigInt(128) : BigInt(0)), If.push(bf), ff >>= BigInt(8)
                    } while (ff !== BigInt(0) && ff !== BigInt(-1) || !tf);
                    Bt[Vt - 2] = If.length;
                    for (let ff = If.length; ff > 0;) Bt[Vt++] = Number(If[--ff]);
                    return
                  }
                  throw new RangeError(ff + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Bt[Vt++] = 203, Yt.setFloat64(Vt, Number(ff))
              }
              Vt += 8
            } else {
              if ("undefined" !== bf) throw new Error("Unknown type: " + bf);
              this.encodeUndefinedAsNil ? Bt[Vt++] = 192 : (Bt[Vt++] = 212, Bt[Vt++] = 0, Bt[Vt++] = 0)
            }
          },
          rf = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ff => {
            let tf;
            if (this.skipValues) {
              tf = [];
              for (let If in ff) "function" === typeof ff.hasOwnProperty && !ff.hasOwnProperty(If) || this.skipValues.includes(ff[If]) || tf.push(If)
            } else tf = Object.keys(ff);
            let If, bf = tf.length;
            if (bf < 16 ? Bt[Vt++] = 128 | bf : bf < 65536 ? (Bt[Vt++] = 222, Bt[Vt++] = bf >> 8, Bt[Vt++] = 255 & bf) : (Bt[Vt++] = 223, Yt.setUint32(Vt, bf), Vt += 4), this.coercibleKeyAsNumber)
              for (let ef = 0; ef < bf; ef++) {
                If = tf[ef];
                let bf = Number(If);
                Jf(isNaN(bf) ? If : bf), Jf(ff[If])
              } else
                for (let ef = 0; ef < bf; ef++) Jf(If = tf[ef]), Jf(ff[If])
          } : ff => {
            Bt[Vt++] = 222;
            let If = Vt - tf;
            Vt += 2;
            let bf = 0;
            for (let tf in ff)("function" !== typeof ff.hasOwnProperty || ff.hasOwnProperty(tf)) && (Jf(tf), Jf(ff[tf]), bf++);
            if (bf > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Bt[If++ + tf] = bf >> 8, Bt[If + tf] = 255 & bf
          },
          Tf = !1 === this.useRecords ? rf : ff.progressiveRecords && !Df ? ff => {
            let If, ef, Lf = bf.transitions || (bf.transitions = Object.create(null)),
              nf = Vt++ - tf;
            for (let Ef in ff)
              if ("function" !== typeof ff.hasOwnProperty || ff.hasOwnProperty(Ef)) {
                if (If = Lf[Ef], If) Lf = If;
                else {
                  let af = Object.keys(ff),
                    df = Lf;
                  Lf = bf.transitions;
                  let sf = 0;
                  for (let ff = 0, tf = af.length; ff < tf; ff++) {
                    let tf = af[ff];
                    If = Lf[tf], If || (If = Lf[tf] = Object.create(null), sf++), Lf = If
                  }
                  nf + tf + 1 == Vt ? (Vt--, lf(Lf, af, sf)) : Bf(Lf, af, nf, sf), ef = !0, Lf = df[Ef]
                }
                Jf(ff[Ef])
              } if (!ef) {
              let If = Lf[Pt];
              If ? Bt[nf + tf] = If : Bf(Lf, Object.keys(ff), nf, 0)
            }
          } : ff => {
            let tf, If = bf.transitions || (bf.transitions = Object.create(null)),
              ef = 0;
            for (let bf in ff)("function" !== typeof ff.hasOwnProperty || ff.hasOwnProperty(bf)) && (tf = If[bf], tf || (tf = If[bf] = Object.create(null), ef++), If = tf);
            let Lf = If[Pt];
            Lf ? Lf >= 96 && Df ? (Bt[Vt++] = 96 + (31 & (Lf -= 96)), Bt[Vt++] = Lf >> 5) : Bt[Vt++] = Lf : lf(If, If.__keys__ || Object.keys(ff), ef);
            for (let bf in ff)("function" !== typeof ff.hasOwnProperty || ff.hasOwnProperty(bf)) && Jf(ff[bf])
          },
          Of = "function" == typeof this.useRecords && this.useRecords,
          kf = Of ? ff => {
            Of(ff) ? Tf(ff) : rf(ff)
          } : Tf,
          Kf = ff => {
            let If;
            if (ff > 16777216) {
              if (ff - tf > lt) throw new Error("Packed buffer would be larger than maximum buffer size");
              If = Math.min(lt, 4096 * Math.round(Math.max((ff - tf) * (ff > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else If = 1 + (Math.max(ff - tf << 2, Bt.length - 1) >> 12) << 12;
            let bf = new kt(If);
            return Yt = bf.dataView || (bf.dataView = new DataView(bf.buffer, 0, If)), ff = Math.min(ff, Bt.length), Bt.copy ? Bt.copy(bf, 0, tf, ff) : bf.set(Bt.slice(tf, ff)), Vt -= tf, tf = 0, At = bf.length - 10, Bt = bf
          },
          lf = (ff, tf, ef) => {
            let Lf = bf.nextId;
            Lf || (Lf = 64), Lf < zf && this.shouldShareStructure && !this.shouldShareStructure(tf) ? (Lf = bf.nextOwnId, Lf < uf || (Lf = zf), bf.nextOwnId = Lf + 1) : (Lf >= uf && (Lf = zf), bf.nextId = Lf + 1);
            let nf = tf.highByte = Lf >= 96 && Df ? Lf - 96 >> 5 : -1;
            ff[Pt] = Lf, ff.__keys__ = tf, bf[Lf - 64] = tf, Lf < zf ? (tf.isShared = !0, bf.sharedLength = Lf - 63, If = !0, nf >= 0 ? (Bt[Vt++] = 96 + (31 & Lf), Bt[Vt++] = nf) : Bt[Vt++] = Lf) : (nf >= 0 ? (Bt[Vt++] = 213, Bt[Vt++] = 114, Bt[Vt++] = 96 + (31 & Lf), Bt[Vt++] = nf) : (Bt[Vt++] = 212, Bt[Vt++] = 114, Bt[Vt++] = Lf), ef && (of += Cf * ef), Xf.length >= sf && (Xf.shift()[Pt] = 0), Xf.push(ff), Jf(tf))
          },
          Bf = (ff, If, bf, ef) => {
            let Lf = Bt,
              nf = Vt,
              Ef = At,
              af = tf;
            Bt = Qt, Vt = 0, tf = 0, Bt || (Qt = Bt = new kt(8192)), At = Bt.length - 10, lf(ff, If, ef), Qt = Bt;
            let df = Vt;
            if (Bt = Lf, Vt = nf, At = Ef, tf = af, df > 1) {
              let ff = Vt + df - 1;
              ff > At && Kf(ff);
              let If = bf + tf;
              Bt.copyWithin(If + df, If + 1, Vt), Bt.set(Qt.slice(0, df), If), Vt = ff
            } else Bt[bf + tf] = Qt[0]
          },
          Qf = ff => {
            let ef = St(ff, Bt, tf, Vt, bf, Kf, ((ff, tf, bf) => {
              if (bf) return If = !0;
              Vt = tf;
              let ef = Bt;
              return Jf(ff), wf(), ef !== Bt ? {
                position: Vt,
                targetView: Yt,
                target: Bt
              } : Vt
            }), this);
            if (0 === ef) return kf(ff);
            Vt = ef
          }
      }
      useBuffer(ff) {
        Bt = ff, Yt = Bt.dataView || (Bt.dataView = new DataView(Bt.buffer, Bt.byteOffset, Bt.byteLength)), Vt = 0
      }
      set position(ff) {
        Vt = ff
      }
      get position() {
        return Vt
      }
      set buffer(ff) {
        Bt = ff
      }
      get buffer() {
        return Bt
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function mt(ff, tf, If, bf) {
      let ef = ff.byteLength;
      if (ef + 1 < 256) {
        var {
          target: Lf,
          position: nf
        } = If(4 + ef);
        Lf[nf++] = 199, Lf[nf++] = ef + 1
      } else if (ef + 1 < 65536) {
        var {
          target: Lf,
          position: nf
        } = If(5 + ef);
        Lf[nf++] = 200, Lf[nf++] = ef + 1 >> 8, Lf[nf++] = ef + 1 & 255
      } else {
        var {
          target: Lf,
          position: nf,
          targetView: Ef
        } = If(7 + ef);
        Lf[nf++] = 201, Ef.setUint32(nf, ef + 1), nf += 4
      }
      Lf[nf++] = 116, Lf[nf++] = tf, ff.buffer || (ff = new Uint8Array(ff)), Lf.set(new Uint8Array(ff.buffer, ff.byteOffset, ff.byteLength), nf)
    }

    function ht(ff, tf) {
      let If = ff.byteLength;
      var bf, ef;
      if (If < 256) {
        var {
          target: bf,
          position: ef
        } = tf(If + 2);
        bf[ef++] = 196, bf[ef++] = If
      } else if (If < 65536) {
        var {
          target: bf,
          position: ef
        } = tf(If + 3);
        bf[ef++] = 197, bf[ef++] = If >> 8, bf[ef++] = 255 & If
      } else {
        var {
          target: bf,
          position: ef,
          targetView: Lf
        } = tf(If + 5);
        bf[ef++] = 198, Lf.setUint32(ef, If), ef += 4
      }
      bf.set(ff, ef)
    }

    function vt(ff, tf, If, bf) {
      let ef = ff.length;
      switch (ef) {
        case 1:
          tf[If++] = 212;
          break;
        case 2:
          tf[If++] = 213;
          break;
        case 4:
          tf[If++] = 214;
          break;
        case 8:
          tf[If++] = 215;
          break;
        case 16:
          tf[If++] = 216;
          break;
        default:
          ef < 256 ? (tf[If++] = 199, tf[If++] = ef) : ef < 65536 ? (tf[If++] = 200, tf[If++] = ef >> 8, tf[If++] = 255 & ef) : (tf[If++] = 201, tf[If++] = ef >> 24, tf[If++] = ef >> 16 & 255, tf[If++] = ef >> 8 & 255, tf[If++] = 255 & ef)
      }
      return tf[If++] = bf, tf.set(ff, If), If += ef
    }

    function Nt(ff, tf, If) {
      if (jt.length > 0) {
        Yt.setUint32(jt.position + ff, Vt + If - jt.position - ff), jt.stringsPosition = Vt - ff;
        let bf = jt;
        jt = null, tf(bf[0]), tf(bf[1])
      }
    }

    function Gt(ff) {
      if (ff.Class) {
        if (!ff.pack && !ff.write) throw new Error("Extension has no pack or write function");
        if (ff.pack && !ff.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Ut.unshift(ff.Class), wt.unshift(ff)
      }! function(ff) {
        ff.unpack ? Uf[ff.type] = ff.unpack : Uf[ff.type] = ff
      }(ff)
    }

    function Zt(ff, tf) {
      return ff.isCompatible = ff => {
        let If = !ff || (tf.lastNamedStructuresLength || 0) === ff.length;
        return If || tf._mergeStructures(ff), If
      }, ff
    }
    Ut = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, rf], wt = [{
      pack(ff, tf, If) {
        let bf = ff.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ff.getMilliseconds()) && bf >= 0 && bf < 4294967296) {
          let {
            target: ff,
            targetView: If,
            position: ef
          } = tf(6);
          ff[ef++] = 214, ff[ef++] = 255, If.setUint32(ef, bf)
        } else if (bf > 0 && bf < 4294967296) {
          let {
            target: If,
            targetView: ef,
            position: Lf
          } = tf(10);
          If[Lf++] = 215, If[Lf++] = 255, ef.setUint32(Lf, 4e6 * ff.getMilliseconds() + (bf / 1e3 / 4294967296 | 0)), ef.setUint32(Lf + 4, bf)
        } else if (isNaN(bf)) {
          if (this.onInvalidDate) return tf(0), If(this.onInvalidDate());
          let {
            target: ff,
            targetView: bf,
            position: ef
          } = tf(3);
          ff[ef++] = 212, ff[ef++] = 255, ff[ef++] = 255
        } else {
          let {
            target: If,
            targetView: ef,
            position: Lf
          } = tf(15);
          If[Lf++] = 199, If[Lf++] = 12, If[Lf++] = 255, ef.setUint32(Lf, 1e6 * ff.getMilliseconds()), ef.setBigInt64(Lf + 4, BigInt(Math.floor(bf)))
        }
      }
    }, {
      pack(ff, tf, If) {
        if (this.setAsEmptyObject) return tf(0), If({});
        let bf = Array.from(ff),
          {
            target: ef,
            position: Lf
          } = tf(this.moreTypes ? 3 : 0);
        this.moreTypes && (ef[Lf++] = 212, ef[Lf++] = 115, ef[Lf++] = 0), If(bf)
      }
    }, {
      pack(ff, tf, If) {
        let {
          target: bf,
          position: ef
        } = tf(this.moreTypes ? 3 : 0);
        this.moreTypes && (bf[ef++] = 212, bf[ef++] = 101, bf[ef++] = 0), If([ff.name, ff.message, ff.cause])
      }
    }, {
      pack(ff, tf, If) {
        let {
          target: bf,
          position: ef
        } = tf(this.moreTypes ? 3 : 0);
        this.moreTypes && (bf[ef++] = 212, bf[ef++] = 120, bf[ef++] = 0), If([ff.source, ff.flags])
      }
    }, {
      pack(ff, tf) {
        this.moreTypes ? mt(ff, 16, tf) : ht(Ot ? Buffer.from(ff) : new Uint8Array(ff), tf)
      }
    }, {
      pack(ff, tf) {
        let If = ff.constructor;
        If !== Kt && this.moreTypes ? mt(ff, et.indexOf(If.name), tf) : ht(ff, tf)
      }
    }, {
      pack(ff, tf) {
        let {
          target: If,
          position: bf
        } = tf(1);
        If[bf] = 193
      }
    }];
    let xt = new yt({
      useRecords: !1
    });
    const it = xt.pack,
      Mt = xt.pack,
      Wt = yt,
      {
        NEVER: qt,
        ALWAYS: gt,
        DECIMAL_ROUND: pt,
        DECIMAL_FIT: Ft
      } = ot,
      Ht = 512,
      fI = 1024,
      tI = 2048;
    const II = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ff || "object" !== typeof ff) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const If = new Qf(tf);
        let bf;
        const ef = ff => {
          let tf;
          bf && (ff = Buffer.concat([bf, ff]), bf = void 0);
          try {
            tf = If.unpackMultiple(ff)
          } catch (ef) {
            if (!ef.incomplete) throw ef;
            bf = ff.slice(ef.lastPosition), tf = ef.values
          }
          return tf
        };
        return "function" === typeof ff[Symbol.iterator] ? function*() {
          for (const tf of ff) yield* ef(tf)
        }() : "function" === typeof ff[Symbol.asyncIterator] ? async function*() {
          for await (const tf of ff) yield* ef(tf)
        }(): void 0
      },
      bI = function(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ff && "object" === typeof ff) {
          if ("function" === typeof ff[Symbol.iterator]) return function*(ff, tf) {
            const If = new yt(tf);
            for (const bf of ff) yield If.pack(bf)
          }(ff, tf);
          if ("function" === typeof ff.then || "function" === typeof ff[Symbol.asyncIterator]) return async function*(ff, tf) {
            const If = new yt(tf);
            for await (const bf of ff) yield If.pack(bf)
          }(ff, tf);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      eI = !1,
      LI = !0
  },
  11758: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      $changes: () => of,
      $childType: () => Cf,
      $decoder: () => sf,
      $deleteByIndex: () => uf,
      $encoder: () => df,
      $filter: () => Df,
      $getByIndex: () => zf,
      $numFields: () => Bf,
      $refId: () => Ef,
      $track: () => af,
      $values: () => Tf,
      ArraySchema: () => Lb,
      Callbacks: () => Le,
      ChangeTree: () => VI,
      CollectionSchema: () => ab,
      Decoder: () => pb,
      Encoder: () => Mb,
      FieldBuilder: () => sb,
      MapSchema: () => Eb,
      Metadata: () => pt,
      OPERATION: () => ef,
      Reflection: () => te,
      ReflectionField: () => Hb,
      ReflectionType: () => fe,
      Root: () => jb,
      Schema: () => Sb,
      SetSchema: () => db,
      StateCallbackStrategy: () => ee,
      StateView: () => hb,
      StreamSchema: () => cb,
      TypeContext: () => Zt,
      createPool: () => Ee,
      decode: () => Tt,
      decodeKeyValueOperation: () => HI,
      decodeSchemaOperation: () => FI,
      defineCustomTypes: () => lt,
      defineTypes: () => Qb,
      deprecated: () => lb,
      dumpChanges: () => Ab,
      encode: () => bt,
      encodeArray: () => NI,
      encodeIndexedEntry: () => hI,
      encodeKeyValueOperation: () => vI,
      encodeMapEntry: () => mI,
      encodeSchemaOperation: () => yI,
      XD: () => wb,
      fullStateOnly: () => Tb,
      getDecoderStateCallbacks: () => Ie,
      getEncodeDescriptor: () => bI,
      getRawChangesCallback: () => be,
      isBuilder: () => Db,
      patchOnly: () => rb,
      registerType: () => Kt,
      schema: () => Yb,
      t: () => ob,
      type: () => Ob,
      unreliable: () => Jb,
      view: () => Ub
    });
    const bf = 255;
    var ef;

    function Lf(ff) {
      Object.defineProperty(ff, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ff) {
      ff[ff.ADD = 128] = "ADD", ff[ff.REPLACE = 0] = "REPLACE", ff[ff.DELETE = 64] = "DELETE", ff[ff.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ff[ff.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ff[ff.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ff[ff.CLEAR = 10] = "CLEAR", ff[ff.REVERSE = 15] = "REVERSE", ff[ff.MOVE = 32] = "MOVE", ff[ff.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ff[ff.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(ef || (ef = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const nf = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ff = "colyseus.symbolRegistry",
        tf = nf[ff] || (nf[ff] = Object.create(null));
      Symbol.for = function(ff) {
        return tf[ff] || (tf[ff] = Symbol(ff))
      }, Symbol.keyFor = function(ff) {
        for (const If in tf)
          if (tf[If] === ff) return If
      }
    }
    const Ef = Symbol.for("$refId"),
      af = "~track",
      df = "~encoder",
      sf = "~decoder",
      Df = "~filter",
      zf = "~getByIndex",
      uf = "~deleteByIndex",
      Xf = "~resyncPrune",
      of = Symbol.for("$changes"),
      Cf = Symbol.for("$childType"),
      wf = Symbol.for("$proxyTarget"),
      Uf = "~onEncodeEnd",
      Jf = "~reset",
      rf = "~onDecodeEnd",
      Tf = Symbol.for("$values"),
      Of = "~builder",
      kf = "~descriptors",
      Kf = "~__encodeDescriptor",
      lf = "~encoders",
      Bf = "~__numFields",
      Qf = "~__refTypeFieldIndexes",
      Yf = "~__viewFieldIndexes",
      Af = "$__fieldIndexesByViewTag",
      Sf = "~__unreliableFieldIndexes",
      Vf = "~__patchOnlyFieldIndexes",
      jf = "~__fullSyncSkipIndexes",
      Rf = "~__fullStateOnlyFieldIndexes",
      Pf = "~__streamFieldIndexes",
      yf = "~__streamPriorities";
    let mf;
    try {
      mf = new TextEncoder
    } catch (ae) {}
    const hf = new ArrayBuffer(8),
      vf = new Int32Array(hf),
      Nf = new Float32Array(hf),
      Gf = new Float64Array(hf),
      Zf = new BigInt64Array(hf),
      xf = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ff, tf) {
        for (var If = 0, bf = 0, ef = 0, Lf = ff.length; ef < Lf; ef++)(If = ff.charCodeAt(ef)) < 128 ? bf += 1 : If < 2048 ? bf += 2 : If < 55296 || If >= 57344 ? bf += 3 : (ef++, bf += 4);
        return bf
      };

    function Mf(ff, tf, If) {
      for (var bf = 0, ef = 0, Lf = tf.length; ef < Lf; ef++)(bf = tf.charCodeAt(ef)) < 128 ? ff[If.offset++] = bf : bf < 2048 ? (ff[If.offset] = 192 | bf >> 6, ff[If.offset + 1] = 128 | 63 & bf, If.offset += 2) : bf < 55296 || bf >= 57344 ? (ff[If.offset] = 224 | bf >> 12, ff[If.offset + 1] = 128 | bf >> 6 & 63, ff[If.offset + 2] = 128 | 63 & bf, If.offset += 3) : (ef++, bf = 65536 + ((1023 & bf) << 10 | 1023 & tf.charCodeAt(ef)), ff[If.offset] = 240 | bf >> 18, ff[If.offset + 1] = 128 | bf >> 12 & 63, ff[If.offset + 2] = 128 | bf >> 6 & 63, ff[If.offset + 3] = 128 | 63 & bf, If.offset += 4)
    }

    function Wf(ff, tf, If) {
      ff[If.offset++] = 255 & tf
    }

    function qf(ff, tf, If) {
      ff[If.offset++] = 255 & tf, ff[If.offset++] = tf >> 8 & 255
    }

    function gf(ff, tf, If) {
      ff[If.offset++] = 255 & tf, ff[If.offset++] = tf >> 8 & 255
    }

    function pf(ff, tf, If) {
      ff[If.offset++] = 255 & tf, ff[If.offset++] = tf >> 8 & 255, ff[If.offset++] = tf >> 16 & 255, ff[If.offset++] = tf >> 24 & 255
    }

    function Ff(ff, tf, If) {
      const bf = tf >> 24,
        ef = tf >> 16,
        Lf = tf >> 8,
        nf = tf;
      ff[If.offset++] = 255 & nf, ff[If.offset++] = 255 & Lf, ff[If.offset++] = 255 & ef, ff[If.offset++] = 255 & bf
    }

    function Hf(ff, tf, If) {
      const bf = Math.floor(tf / Math.pow(2, 32));
      Ff(ff, tf >>> 0, If), Ff(ff, bf, If)
    }

    function ft(ff, tf, If) {
      const bf = tf / Math.pow(2, 32) | 0;
      Ff(ff, tf >>> 0, If), Ff(ff, bf, If)
    }

    function tt(ff, tf, If) {
      Nf[0] = tf, pf(ff, vf[0], If)
    }

    function It(ff, tf, If) {
      Gf[0] = tf, pf(ff, vf[0], If), pf(ff, vf[1], If)
    }
    const bt = {
        int8: Wf,
        uint8: function(ff, tf, If) {
          ff[If.offset++] = 255 & tf
        },
        int16: qf,
        uint16: gf,
        int32: pf,
        uint32: Ff,
        int64: Hf,
        uint64: ft,
        bigint64: function(ff, tf, If) {
          Zf[0] = BigInt.asIntN(64, tf), pf(ff, vf[0], If), pf(ff, vf[1], If)
        },
        biguint64: function(ff, tf, If) {
          Zf[0] = BigInt.asIntN(64, tf), pf(ff, vf[0], If), pf(ff, vf[1], If)
        },
        float32: tt,
        float64: It,
        boolean: function(ff, tf, If) {
          ff[If.offset++] = tf ? 1 : 0
        },
        string: function(ff, tf, If) {
          tf || (tf = "");
          let bf = xf(tf, "utf8"),
            ef = 0;
          if (bf < 32) ff[If.offset++] = 160 | bf, ef = 1;
          else if (bf < 256) ff[If.offset++] = 217, ff[If.offset++] = bf, ef = 2;
          else if (bf < 65536) ff[If.offset++] = 218, gf(ff, bf, If), ef = 3;
          else {
            if (!(bf < 4294967296)) throw new Error("String too long");
            ff[If.offset++] = 219, Ff(ff, bf, If), ef = 5
          }
          return Mf(ff, tf, If), ef + bf
        },
        number: function ff(tf, If, bf) {
          return isNaN(If) ? ff(tf, 0, bf) : isFinite(If) ? If !== (0 | If) ? Math.abs(If) <= 34028235e31 && (Nf[0] = If, Math.abs(Math.abs(Nf[0]) - Math.abs(If)) < 1e-4) ? (tf[bf.offset++] = 202, tt(tf, If, bf), 5) : (tf[bf.offset++] = 203, It(tf, If, bf), 9) : If >= 0 ? If < 128 ? (tf[bf.offset++] = 255 & If, 1) : If < 256 ? (tf[bf.offset++] = 204, tf[bf.offset++] = 255 & If, 2) : If < 65536 ? (tf[bf.offset++] = 205, gf(tf, If, bf), 3) : If < 4294967296 ? (tf[bf.offset++] = 206, Ff(tf, If, bf), 5) : (tf[bf.offset++] = 207, ft(tf, If, bf), 9) : If >= -32 ? (tf[bf.offset++] = 224 | If + 32, 1) : If >= -128 ? (tf[bf.offset++] = 208, Wf(tf, If, bf), 2) : If >= -32768 ? (tf[bf.offset++] = 209, qf(tf, If, bf), 3) : If >= -2147483648 ? (tf[bf.offset++] = 210, pf(tf, If, bf), 5) : (tf[bf.offset++] = 211, Hf(tf, If, bf), 9) : ff(tf, If > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, bf)
        },
        utf8Write: Mf,
        utf8Length: xf
      },
      et = new ArrayBuffer(8),
      Lt = new Int32Array(et),
      nt = new Float32Array(et),
      Et = new Float64Array(et),
      dt = new BigUint64Array(et),
      ct = new BigInt64Array(et);

    function st(ff, tf, If) {
      If > ff.length - tf.offset && (If = ff.length - tf.offset);
      for (var bf = "", ef = 0, Lf = tf.offset, nf = tf.offset + If; Lf < nf; Lf++) {
        var Ef = ff[Lf];
        if (0 !== (128 & Ef))
          if (192 !== (224 & Ef))
            if (224 !== (240 & Ef)) {
              if (240 !== (248 & Ef)) {
                console.error("decode.utf8Read(): Invalid byte " + Ef + " at offset " + Lf + ". Skip to end of string: " + (tf.offset + If));
                break
              }(ef = (7 & Ef) << 18 | (63 & ff[++Lf]) << 12 | (63 & ff[++Lf]) << 6 | 63 & ff[++Lf]) >= 65536 ? (ef -= 65536, bf += String.fromCharCode(55296 + (ef >>> 10), 56320 + (1023 & ef))) : bf += String.fromCharCode(ef)
            } else bf += String.fromCharCode((15 & Ef) << 12 | (63 & ff[++Lf]) << 6 | 63 & ff[++Lf]);
        else bf += String.fromCharCode((31 & Ef) << 6 | 63 & ff[++Lf]);
        else bf += String.fromCharCode(Ef)
      }
      return tf.offset += If, bf
    }

    function Dt(ff, tf) {
      return zt(ff, tf) << 24 >> 24
    }

    function zt(ff, tf) {
      return ff[tf.offset++]
    }

    function ut(ff, tf) {
      return Xt(ff, tf) << 16 >> 16
    }

    function Xt(ff, tf) {
      return ff[tf.offset++] | ff[tf.offset++] << 8
    }

    function ot(ff, tf) {
      return ff[tf.offset++] | ff[tf.offset++] << 8 | ff[tf.offset++] << 16 | ff[tf.offset++] << 24
    }

    function Ct(ff, tf) {
      return ot(ff, tf) >>> 0
    }

    function wt(ff, tf) {
      return Lt[0] = ot(ff, tf), nt[0]
    }

    function Ut(ff, tf) {
      return Lt[0] = ot(ff, tf), Lt[1] = ot(ff, tf), Et[0]
    }

    function Jt(ff, tf) {
      const If = Ct(ff, tf);
      return ot(ff, tf) * Math.pow(2, 32) + If
    }

    function rt(ff, tf) {
      const If = Ct(ff, tf);
      return Ct(ff, tf) * Math.pow(2, 32) + If
    }
    const Tt = {
        utf8Read: st,
        int8: Dt,
        uint8: zt,
        int16: ut,
        uint16: Xt,
        int32: ot,
        uint32: Ct,
        float32: wt,
        float64: Ut,
        int64: Jt,
        uint64: rt,
        bigint64: function(ff, tf) {
          return Lt[0] = ot(ff, tf), Lt[1] = ot(ff, tf), ct[0]
        },
        biguint64: function(ff, tf) {
          return Lt[0] = ot(ff, tf), Lt[1] = ot(ff, tf), dt[0]
        },
        boolean: function(ff, tf) {
          return zt(ff, tf) > 0
        },
        string: function(ff, tf) {
          const If = ff[tf.offset++];
          let bf;
          return If < 192 ? bf = 31 & If : 217 === If ? bf = zt(ff, tf) : 218 === If ? bf = Xt(ff, tf) : 219 === If && (bf = Ct(ff, tf)), st(ff, tf, bf)
        },
        number: function(ff, tf) {
          const If = ff[tf.offset++];
          return If < 128 ? If : 202 === If ? wt(ff, tf) : 203 === If ? Ut(ff, tf) : 204 === If ? zt(ff, tf) : 205 === If ? Xt(ff, tf) : 206 === If ? Ct(ff, tf) : 207 === If ? rt(ff, tf) : 208 === If ? Dt(ff, tf) : 209 === If ? ut(ff, tf) : 210 === If ? ot(ff, tf) : 211 === If ? Jt(ff, tf) : If > 223 ? -1 * (255 - If + 1) : void 0
        },
        stringCheck: function(ff, tf) {
          const If = ff[tf.offset];
          return If < 192 && If > 160 || 217 === If || 218 === If || 219 === If
        }
      },
      Ot = {},
      kt = new Map;

    function Kt(ff, tf) {
      tf.constructor && (Object.prototype.hasOwnProperty.call(tf, "constructor") && null == tf.constructor[Symbol.metadata] && Lf(tf.constructor), kt.set(tf.constructor, ff), Ot[ff] = tf), tf.encode && (bt[ff] = tf.encode), tf.decode && (Tt[ff] = tf.decode)
    }

    function lt(ff) {
      for (const tf in ff) Kt(tf, ff[tf]);
      return ff => Ob(ff)
    }
    const Bt = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Qt() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function Yt(ff) {
      return ff._stream ??= Qt()
    }

    function At(ff, tf, If) {
      0 === tf.activeViews.size && Yt(ff).broadcastPending.add(If)
    }

    function St(ff, tf, If, bf) {
      const Lf = ff._stream;
      if (void 0 === Lf) return !0;
      let nf = !1;
      return Lf.broadcastPending.delete(bf) ? nf = !0 : Lf.sentBroadcast.delete(bf) && Lf.broadcastDeletes.add(bf), tf.forEachActiveView((ff => {
        const tf = Lf.pendingByView.get(ff.id);
        if (tf?.has(bf)) return tf.delete(bf), void(nf = !0);
        const Ef = Lf.sentByView.get(ff.id);
        if (Ef?.has(bf)) {
          Ef.delete(bf);
          let tf = ff.changes.get(If);
          void 0 === tf && (tf = new Map, ff.changes.set(If, tf)), tf.set(bf, ef.DELETE)
        }
      })), nf
    }

    function Vt(ff, tf) {
      const If = ff._stream?.pendingByView;
      if (void 0 === If) return !1;
      for (const [bf, ef] of If)
        if (ef.size > 0 && void 0 !== tf.activeViews.get(bf)?.deref()) return !0;
      return !1
    }

    function jt(ff) {
      const tf = ff._stream;
      return void 0 !== tf && (tf.broadcastPending.size > 0 || tf.broadcastDeletes.size > 0)
    }

    function Rt(ff, tf, If) {
      const bf = Yt(ff);
      let ef = bf.pendingByView.get(tf);
      void 0 === ef && (ef = new Set, bf.pendingByView.set(tf, ef)), ef.add(If)
    }

    function Pt(ff, tf) {
      const If = ff._stream;
      void 0 !== If && (If.pendingByView.delete(tf), If.sentByView.delete(tf), If.priorityByView?.delete(tf))
    }
    const yt = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function mt(ff) {
      if (null == ff || "object" !== typeof ff) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: tf,
        max: If
      } = ff;
      if ("number" !== typeof tf || "number" !== typeof If || !(If > tf) || !Number.isFinite(tf) || !Number.isFinite(If)) throw new Error(`t.quantized(): require finite min < max (got min=${tf}, max=${If}).`);
      const bf = ff.bits ?? 16;
      if (8 !== bf && 16 !== bf && 32 !== bf) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${bf}).`);
      const ef = ff.mode ?? "clamp";
      if ("clamp" !== ef && "wrap" !== ef) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(ef)}).`);
      const Lf = "wrap" === ef,
        nf = Math.pow(2, bf);
      return {
        min: tf,
        max: If,
        bits: bf,
        wrap: Lf,
        wire: yt[bf],
        range: If - tf,
        span: Lf ? nf : tf === -If ? nf - 2 : nf - 1
      }
    }

    function ht(ff) {
      return null !== ff && "object" === typeof ff && void 0 !== ff.quantized
    }

    function vt(ff, tf) {
      if (ff.wrap) {
        if (!Number.isFinite(tf)) return 0;
        const If = ff.range;
        let bf = (tf - ff.min) % If;
        bf < 0 && (bf += If);
        const ef = ff.span;
        return Math.floor(bf / If * ef + .5) % ef
      }
      if (tf !== tf) return 0;
      const If = tf < ff.min ? ff.min : tf > ff.max ? ff.max : tf;
      return Math.floor((If - ff.min) / ff.range * ff.span + .5)
    }

    function Nt(ff, tf) {
      return ff.min + tf / ff.span * ff.range
    }

    function Gt(ff) {
      const tf = bt[ff.wire];
      return (If, bf, ef) => tf(If, vt(ff, bf), ef)
    }
    class Zt {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ff) {
        const tf = Object.getPrototypeOf(ff);
        if (tf !== Sb) {
          let If = Zt.inheritedTypes.get(tf);
          If || (If = new Set, Zt.inheritedTypes.set(tf, If)), If.add(ff)
        }
      }
      static cache(ff) {
        let tf = Zt.cachedContexts.get(ff);
        return tf || (tf = new Zt(ff), Zt.cachedContexts.set(ff, tf)), tf
      }
      constructor(ff) {
        ff && this.discoverTypes(ff)
      }
      has(ff) {
        return this.schemas.has(ff)
      }
      get(ff) {
        return this.types[ff]
      }
      add(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ff) && (this.types[tf] = ff, null == ff[Symbol.metadata] && pt.initialize(ff), this.schemas.set(ff, tf), !0)
      }
      getTypeId(ff) {
        return this.schemas.get(ff)
      }
      discoverTypes(ff) {
        if (!this.add(ff)) return;
        Zt.inheritedTypes.get(ff)?.forEach((ff => {
          this.discoverTypes(ff)
        }));
        let tf = ff;
        for (;
          (tf = Object.getPrototypeOf(tf)) && tf !== Sb && tf !== Function.prototype;) this.discoverTypes(tf);
        const If = ff[Symbol.metadata];
        (If[Yf] || If[Pf]) && (this.hasFilters = !0);
        for (const bf in If) {
          const ff = If[bf].type;
          if ("string" !== typeof ff && !ht(ff))
            if ("function" === typeof ff) this.discoverTypes(ff);
            else {
              const tf = Object.values(ff)[0];
              if ("string" === typeof tf) continue;
              this.discoverTypes(tf)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function xt(ff) {
      const tf = Mt(ff);
      return tf ? {
        complexTypeKlass: Ot[tf],
        childType: ff[tf]
      } : {
        complexTypeKlass: !1,
        childType: ff
      }
    }

    function it(ff, tf) {
      const If = Wt(ff),
        bf = Mt(If),
        ef = bf && Mt(If[bf]);
      if (ef) throw new Error(`${tf?`${tf}: `:""}@colyseus/schema: nested collections are not supported ("${bf}" of "${ef}"). Collections can only hold primitive types or Schema classes, wrap the inner ${ef} in a Schema class.`);
      return If
    }

    function Mt(ff) {
      return "object" === typeof ff && null !== ff ? Object.keys(ff).find((ff => void 0 !== Ot[ff])) : void 0
    }

    function Wt(ff) {
      if ("object" !== typeof ff || null === ff) return ff;
      if (Array.isArray(ff)) return {
        array: Wt(ff[0])
      };
      const tf = function(ff) {
        const tf = Object.keys(ff),
          If = tf.filter((ff => /\d+/.test(ff)));
        if (If.length > 0 && If.length === tf.length / 2 && ff[ff[If[0]]] == If[0]) return "number";
        if (tf.length > 0 && tf.every((tf => ff[tf] === tf))) return "string"
      }(ff);
      if (tf) return tf;
      if (ht(ff)) return "string" === typeof ff.quantized.wire ? ff : {
        quantized: mt(ff.quantized)
      };
      if (void 0 !== ff.type) return Wt(ff.type);
      const If = Mt(ff);
      return If && (ff[If] = Wt(ff[If])), ff
    }
    const qt = [Qf, Sf, Vf, jf, Rf, Pf, lf];

    function gt(ff, tf, If) {
      ff[tf] || Object.defineProperty(ff, tf, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ff[tf].push(If)
    }
    const pt = {
        addField(ff, tf, If, bf, ef) {
          if (tf >= 63) throw new Error(`Can't define field '${If}'.\nSchema instances may only have up to 63 fields.`);
          ff[tf] = Object.assign(ff[tf] || {}, {
            type: bf,
            index: tf,
            name: If
          }), Object.defineProperty(ff, kf, {
            value: ff[kf] || {},
            enumerable: !1,
            configurable: !0
          }), ff[kf][If] = ef || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ff, Bf, {
            value: tf,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ff, If, {
            value: tf,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ff[tf].type || ht(ff[tf].type) || (void 0 === ff[Qf] && Object.defineProperty(ff, Qf, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ff[Qf].push(tf));
          const Lf = ff[tf].type;
          if (Lf && "object" === typeof Lf && void 0 !== Lf.stream) {
            if (void 0 !== Lf.array) throw new Error(Bt);
            ff[tf].stream = !0, ff[Pf] || Object.defineProperty(ff, Pf, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ff[Pf].includes(tf) || ff[Pf].push(tf);
            const ef = bf?.priority;
            "function" === typeof ef && pt.setStreamPriority(ff, If, ef)
          }
        },
        setTag(ff, tf, If) {
          const bf = ff[tf];
          if (ff[bf].tag = If, ff[Yf] || (Object.defineProperty(ff, Yf, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ff, Af, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ff[Yf].push(bf), If < 0) ff[Af][If] || (ff[Af][If] = []), ff[Af][If].push(bf);
          else
            for (let ef = If; ef > 0; ef &= ef - 1) {
              const tf = ef & -ef;
              ff[Af][tf] || (ff[Af][tf] = []), ff[Af][tf].push(bf)
            }
        },
        setUnreliable(ff, tf) {
          const If = ff[tf];
          if ("string" !== typeof ff[If].type) throw new Error(`@unreliable cannot be applied to ref-type field "${tf}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ff[If].unreliable = !0, ff[Sf] || Object.defineProperty(ff, Sf, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ff[Sf].push(If)
        },
        setPatchOnly(ff, tf) {
          const If = ff[tf];
          if (ff[If].fullStateOnly) throw new Error(`field "${tf}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ff[If].patchOnly = !0, gt(ff, Vf, If), gt(ff, jf, If)
        },
        setDeprecated(ff, tf) {
          const If = ff[tf];
          ff[If].deprecated = !0, gt(ff, jf, If), Object.defineProperty(ff, If, {
            value: ff[If],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ff, tf) {
          const If = ff[tf];
          if (ff[If].patchOnly) throw new Error(`field "${tf}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ff[If].fullStateOnly = !0, gt(ff, Rf, If)
        },
        setStream(ff, tf) {
          const If = ff[tf];
          ff[If].stream = !0, ff[Pf] || Object.defineProperty(ff, Pf, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ff[Pf].push(If)
        },
        setStreamPriority(ff, tf, If) {
          const bf = ff[tf];
          ff[yf] || Object.defineProperty(ff, yf, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ff[yf][bf] = If
        },
        getStreamPriority: (ff, tf) => ff?.[yf]?.[tf],
        defineField(ff, tf, If, bf, ef) {
          const Lf = it(ef, `${ff.name}.${bf}`),
            {
              complexTypeKlass: nf,
              childType: Ef
            } = xt(Lf);
          pt.addField(tf, If, bf, Lf, Kb(bf, If, Ef, nf)), tf[kf][bf] && Object.defineProperty(ff.prototype, bf, tf[kf][bf]), ("string" === typeof Lf || ht(Lf)) && (tf[lf] || Object.defineProperty(tf, lf, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), tf[lf][If] = "string" === typeof Lf ? bt[Lf] : Gt(Lf.quantized))
        },
        setFields(ff, tf) {
          const If = ff.prototype.constructor;
          Zt.register(If);
          const bf = Object.getPrototypeOf(If),
            ef = bf && bf[Symbol.metadata],
            Lf = pt.initialize(If);
          If[af] || (If[af] = Sb[af]), If[df] || (If[df] = Sb[df]), If[sf] || (If[sf] = Sb[sf]), If.prototype.toJSON || (If.prototype.toJSON = Sb.prototype.toJSON);
          let nf = Lf[Bf] ?? (ef && ef[Bf]) ?? -1;
          nf++, Lf[lf] || Object.defineProperty(Lf, lf, {
            value: ef?.[lf] ? [...ef[lf]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const Ef in tf) {
            if (void 0 !== Lf[Ef]) throw new Error(`@colyseus/schema: Duplicate '${Ef}' definition on '${If.name||"(anonymous)"}'.`);
            pt.defineField(If, Lf, nf, Ef, tf[Ef]), nf++
          }
          return ff
        },
        isDeprecated: (ff, tf) => !0 === ff[tf].deprecated,
        initialize(ff) {
          const tf = Object.getPrototypeOf(ff),
            If = tf[Symbol.metadata];
          let bf = ff[Symbol.metadata] ?? Object.create(null);
          if (tf !== Sb && bf === If && (bf = Object.create(null), If)) {
            Object.setPrototypeOf(bf, If), Object.defineProperty(bf, Bf, {
              value: If[Bf],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== If[Yf] && (Object.defineProperty(bf, Yf, {
              value: [...If[Yf]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(bf, Af, {
              value: {
                ...If[Af]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ff of qt) {
              const tf = If[ff];
              void 0 !== tf && Object.defineProperty(bf, ff, {
                value: [...tf],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(bf, kf, {
              value: {
                ...If[kf]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ff, Symbol.metadata, {
            value: bf,
            writable: !1,
            configurable: !0
          }), bf
        },
        isValidInstance: ff => ff.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ff.constructor[Symbol.metadata], Bf),
        getFields(ff) {
          const tf = ff[Symbol.metadata],
            If = {};
          for (let bf = 0; bf <= tf[Bf]; bf++) If[tf[bf].name] = tf[bf].type;
          return If
        },
        hasViewTagAtIndex: (ff, tf) => ff?.[Yf]?.includes(tf),
        hasUnreliableAtIndex: (ff, tf) => ff?.[Sf]?.includes(tf),
        hasPatchOnlyAtIndex: (ff, tf) => ff?.[Vf]?.includes(tf),
        hasFullStateOnlyAtIndex: (ff, tf) => ff?.[Rf]?.includes(tf),
        hasStreamAtIndex: (ff, tf) => ff?.[Pf]?.includes(tf)
      },
      Ft = (ff, tf, If) => ff(tf, If);
    class Ht {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ff) {
        this.ops = new Uint8Array(Math.max(ff + 1, 1))
      }
      record(ff, tf) {
        const If = this.ops[ff];
        0 === If ? this.ops[ff] = tf : (If === ef.DELETE || If === ef.ADD && tf === ef.DELETE_AND_ADD) && (this.ops[ff] = ef.DELETE_AND_ADD), ff < 32 ? this.dirtyLow |= 1 << ff : this.dirtyHigh |= 1 << ff - 32
      }
      recordDelete(ff, tf) {
        this.ops[ff] = tf, ff < 32 ? this.dirtyLow |= 1 << ff : this.dirtyHigh |= 1 << ff - 32
      }
      recordRaw(ff, tf) {
        this.record(ff, tf)
      }
      operationAt(ff) {
        const tf = this.ops[ff];
        return 0 === tf ? void 0 : tf
      }
      setOperationAt(ff, tf) {
        this.ops[ff] = tf
      }
      forEach(ff) {
        this.forEachWithCtx(ff, Ft)
      }
      forEachWithCtx(ff, tf) {
        let If = this.dirtyLow,
          bf = this.dirtyHigh;
        const ef = this.ops;
        for (; 0 !== If;) {
          const bf = If & -If,
            Lf = 31 - Math.clz32(bf);
          If ^= bf, tf(ff, Lf, ef[Lf])
        }
        for (; 0 !== bf;) {
          const If = bf & -bf,
            Lf = 31 - Math.clz32(If) + 32;
          bf ^= If, tf(ff, Lf, ef[Lf])
        }
      }
      size() {
        return tI(this.dirtyLow) + tI(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class fI {
      bS = new Map;
      pureOps = [];
      record(ff, tf) {
        const If = this.bS.get(ff);
        void 0 === If ? this.bS.set(ff, tf) : (If === ef.DELETE || If === ef.ADD && tf === ef.DELETE_AND_ADD) && this.bS.set(ff, ef.DELETE_AND_ADD)
      }
      recordDelete(ff, tf) {
        this.bS.set(ff, tf)
      }
      recordRaw(ff, tf) {
        this.bS.set(ff, tf)
      }
      recordPure(ff) {
        this.pureOps.push([this.bS.size, ff])
      }
      operationAt(ff) {
        return this.bS.get(ff)
      }
      setOperationAt(ff, tf) {
        this.bS.has(ff) && this.bS.set(ff, tf)
      }
      forEach(ff) {
        this.forEachWithCtx(ff, Ft)
      }
      forEachWithCtx(ff, tf) {
        const If = this.pureOps;
        if (If.length > 0) {
          let bf = 0,
            ef = 0;
          for (const [Lf, nf] of this.bS) {
            for (; bf < If.length && If[bf][0] <= ef;) {
              const ef = If[bf++][1];
              tf(ff, -ef, ef)
            }
            tf(ff, Lf, nf), ef++
          }
          for (; bf < If.length;) {
            const ef = If[bf++][1];
            tf(ff, -ef, ef)
          }
        } else
          for (const [bf, ef] of this.bS) tf(ff, bf, ef)
      }
      size() {
        return this.bS.size + this.pureOps.length
      }
      has() {
        return this.bS.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.bS.clear(), this.pureOps.length = 0
      }
      shift(ff) {
        const tf = new Map;
        for (const [If, bf] of this.bS) tf.set(If + ff, bf);
        this.bS = tf
      }
    }

    function tI(ff) {
      return 16843009 * ((ff = (858993459 & (ff -= ff >>> 1 & 1431655765)) + (ff >>> 2 & 858993459)) + (ff >>> 4) & 252645135) >>> 24
    }

    function II(ff) {
      if (void 0 === ff) return 0;
      let tf = 0;
      for (let If = 0, bf = ff.length; If < bf; If++) {
        const bf = ff[If];
        bf < 32 && (tf |= 1 << bf)
      }
      return tf
    }

    function bI(ff) {
      const tf = ff.constructor;
      if (Object.prototype.hasOwnProperty.call(tf, Kf)) return tf[Kf];
      const If = tf[Symbol.metadata],
        bf = pt.isValidInstance(ff),
        ef = (If?.[Yf]?.length ?? 0) > 0,
        Lf = function(ff) {
          const tf = [],
            If = [],
            bf = [],
            ef = [],
            Lf = ff?.[Bf];
          if (void 0 === Lf) return {
            names: tf,
            types: If,
            tags: bf,
            encoders: ef
          };
          const nf = ff[lf];
          for (let Ef = 0; Ef <= Lf; Ef++) {
            const Lf = ff[Ef];
            void 0 !== Lf ? (tf[Ef] = Lf.name, If[Ef] = Lf.type, bf[Ef] = Lf.tag, ef[Ef] = nf?.[Ef]) : (tf[Ef] = void 0, If[Ef] = void 0, bf[Ef] = void 0, ef[Ef] = void 0)
          }
          return {
            names: tf,
            types: If,
            tags: bf,
            encoders: ef
          }
        }(If),
        nf = bf && !ef ? void 0 : tf[Df],
        Ef = {
          encoder: tf[df],
          filter: nf,
          metadata: If,
          isSchema: bf,
          filterBitmask: bf ? II(If?.[Yf]) : 0,
          hasAnyFullStateOnly: (If?.[Rf]?.length ?? 0) > 0,
          hasAnyUnreliable: (If?.[Sf]?.length ?? 0) > 0,
          hasAnyStream: (If?.[Pf]?.length ?? 0) > 0,
          hasAnyView: ef,
          fullStateOnlyBitmask: II(If?.[Rf]),
          unreliableBitmask: II(If?.[Sf]),
          streamBitmask: II(If?.[Pf]),
          names: Lf.names,
          types: Lf.types,
          tags: Lf.tags,
          encoders: Lf.encoders
        };
      return Object.defineProperty(tf, Kf, {
        value: Ef,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), Ef
    }

    function eI(ff, tf) {
      if (void 0 !== ff.parentRef && tf(ff.parentRef, ff._parentIndex)) return !0;
      for (let If = ff.extraParents; void 0 !== If; If = If.next)
        if (tf(If.ref, If.index)) return !0;
      return !1
    }
    const LI = (ff, tf) => {
        ff.isFieldUnreliable(tf) ? ff.ensureUnreliableRecorder().record(tf, ef.ADD) : ff.record(tf, ef.ADD)
      },
      nI = (ff, tf) => ff(tf);

    function EI(ff, tf, If) {
      const bf = ff.refTarget;
      if (void 0 !== bf[Cf]) {
        if (ff.isPatchOnly) return;
        if (Array.isArray(bf.items)) {
          const ff = bf.items;
          for (let bf = 0, ef = ff.length; bf < ef; bf++) void 0 !== ff[bf] && If(tf, bf)
        } else if (void 0 !== bf.journal)
          for (const [ff, ef] of bf.journal.keyByIndex) bf.$items.has(ef) && If(tf, ff);
        else if (void 0 !== bf.$items)
          for (const ff of bf.$items.keys()) If(tf, ff)
      } else {
        const ef = ff.metadata;
        if (!ef) return;
        const Lf = ef[Bf] ?? -1,
          nf = ef[jf],
          Ef = ff.encDescriptor.names;
        for (let ff = 0; ff <= Lf; ff++) {
          const ef = Ef[ff];
          if (void 0 === ef) continue;
          if (nf && nf.includes(ff)) continue;
          const Lf = bf[ef];
          void 0 !== Lf && null !== Lf && If(tf, ff)
        }
      }
    }

    function aI(ff, tf, If, bf) {
      ! function(ff, tf, If) {
        if (!tf) return;
        const bf = tf[of],
          ef = !bf._isSchema;
        let Lf;
        ef ? (tf = bf.parent, If = bf.parentIndex, Lf = tf?.[of].metadata) : Lf = bf.metadata;
        const nf = (Lf?.[Vf]?.includes(If) ? BI : 0) | (Lf?.[Rf]?.includes(If) ? QI : 0),
          Ef = bf.flags & SI | nf,
          af = ff.flags;
        ff.flags = af | Ef;
        Ef & ~af & QI && (ff.reset(), ff.unreliableRecorder?.reset());
        const df = ff.root?.types;
        if (!df?.hasFilters) return;
        const sf = Lf?.[Yf]?.includes(If) ?? !1,
          Df = Lf?.[Pf]?.includes(If) ?? !1,
          zf = bf.isFiltered || sf || Df;
        if (ff.isFiltered = zf, Df && !ef) {
          ff.isStreamCollection = !0;
          const tf = Yt(ff.ref);
          if (void 0 === tf.priority) {
            const ff = pt.getStreamPriority(Lf, If);
            void 0 !== ff && (tf.priority = ff)
          }
          ff.root?.registerStream(ff.ref)
        }
        if (zf) {
          const tf = cI(ff);
          ff.isVisibilitySharedWithParent = bf.isFiltered && tf && !Df && (!sf || ef && Lf[If].tag !== Cb)
        }
      }(ff, tf, If), ff.isFullStateOnly || (ff.has() && ff.root?.enqueueChangeTree(ff), ff.unreliableRecorder?.has() && ff.root?.enqueueUnreliable(ff), ff.has() || ff.unreliableRecorder?.has() || ff.root?.enqueueChangeTree(ff))
    }

    function dI(ff) {
      const tf = ff.pendingFilterRefresh;
      for (let If = 0; If < tf.length; If++) {
        const ff = tf[If];
        0 !== (ff.flags & AI) && sI(ff)
      }
      tf.length = 0
    }

    function cI(ff) {
      return ff._isSchema || "string" !== typeof ff.refTarget[Cf]
    }

    function sI(ff) {
      ff.flags &= ~AI;
      const tf = ff.root;
      if (void 0 === tf || void 0 === ff.parentRef) return;
      const If = cI(ff);
      let bf = oI(ff, ff.parentRef, ff._parentIndex, If);
      for (let Lf = ff.extraParents; void 0 !== Lf && bf !== XI; Lf = Lf.next) bf |= oI(ff, Lf.ref, Lf.index, If);
      if (0 === bf) return;
      ff.isVisibilitySharedWithParent = 0 !== (bf & uI);
      const ef = 0 === (bf & zI);
      ef !== ff.isFiltered && (ff.isFiltered = ef, ef || ff.isFullStateOnly || (ff.forEachLiveWithCtx(ff, LI), ff.has() && tf.enqueueChangeTree(ff), ff.unreliableRecorder?.has() && tf.enqueueUnreliable(ff)), ff.forEachChildWithCtx(ff, CI))
    }
    const DI = 1,
      zI = 2,
      uI = 4,
      XI = DI | zI | uI;

    function oI(ff, tf, If, bf) {
      const ef = tf[of];
      if (ef.root !== ff.root || ! function(ff, tf, If) {
          const bf = tf.refTarget;
          if (tf.isArray) {
            const tf = bf.items,
              ef = tf[If];
            if (void 0 !== ef && ef[of] === ff) return !0;
            for (let If = 0, bf = tf.length; If < bf; If++) {
              const bf = tf[If];
              if (void 0 !== bf && bf[of] === ff) return !0
            }
            return !1
          }
          const ef = tf.getValue(If);
          return void 0 !== ef && ef[of] === ff
        }(ff, ef, If)) return 0;
      ef.flags & AI && sI(ef);
      let Lf = DI;
      if (ef._isSchema) {
        void 0 !== ef.encDescriptor.tags[If] || ef.isFieldStream(If) || (ef.isFiltered ? bf && (Lf |= uI) : Lf |= zI)
      } else if (ef.isFiltered) {
        if (bf && !ef.isStreamCollection) {
          const ff = ef.parent?.[of];
          (ff?._isSchema ? ff.encDescriptor.tags[ef.parentIndex] : void 0) !== Cb && (Lf |= uI)
        }
      } else Lf |= zI;
      return Lf
    }
    const CI = (ff, tf, If) => {
      sI(tf)
    };

    function wI(ff, tf, If, bf) {
      if (ff.addParent(tf, bf), !If) return;
      const ef = If.add(ff);
      If !== ff.root && (ff.root = If, aI(ff, tf, bf));
      const Lf = tf?.[of];
      if (void 0 !== Lf && void 0 !== Lf.subscribedViews && void 0 !== tf[Cf] && function(ff, tf, If, bf) {
          const ef = ff.subscribedViews;
          if (void 0 === ef) return;
          const Lf = ff.isStreamCollection,
            nf = Lf ? ff.ref : void 0,
            Ef = Lf ? void 0 : If[of];
          for (let af = 0, df = ef.length; af < df; af++) {
            let ff = ef[af];
            for (; 0 !== ff;) {
              const If = ff & -ff;
              ff ^= If;
              const df = 32 * af + (31 - Math.clz32(If)),
                sf = bf.activeViews.get(df),
                Df = sf?.deref();
              void 0 !== Df ? Lf ? Rt(nf, df, tf) : void 0 !== Ef && Df.markVisible(Ef) : ef[af] &= ~If
            }
          }
        }(Lf, bf, ff.ref, If), ef) {
        let tf = TI[OI];
        void 0 === tf && (tf = {
          parentRef: void 0,
          root: void 0
        }, TI[OI] = tf), tf.parentRef = ff.ref, tf.root = If, OI++, JI(ff, tf, kI), OI--
      }
    }

    function UI(ff, tf, If) {
      ff(tf, If)
    }

    function JI(ff, tf, If) {
      const bf = ff.refTarget;
      if (bf[Cf]) {
        if ("string" !== typeof bf[Cf]) {
          const ff = bf.items;
          if (void 0 !== ff)
            for (let bf = 0, ef = ff.length; bf < ef; bf++) {
              const ef = ff[bf];
              ef && If(tf, ef[of], bf)
            } else {
              const ff = bf.$items,
                ef = bf._collectionIndexes;
              for (const bf of ff.keys()) {
                const Lf = ff.get(bf);
                Lf && If(tf, Lf[of], ef?.[bf] ?? bf)
              }
            }
        }
      } else {
        const ef = ff.metadata,
          Lf = ef?.[Qf];
        if (!Lf) return;
        const nf = ff.encDescriptor.names;
        for (let ff = 0, Ef = Lf.length; ff < Ef; ff++) {
          const ef = Lf[ff],
            Ef = bf[nf[ef]];
          Ef && If(tf, Ef[of], ef)
        }
      }
    }

    function rI(ff, tf, If) {
      tf.root !== ff ? tf.setRoot(ff) : ff.add(tf)
    }
    const TI = [];
    let OI = 0;

    function kI(ff, tf, If) {
      if (tf.root === ff.root) return ff.root.add(tf), void ff.root.moveNextToParent(tf);
      tf.setParent(ff.parentRef, ff.root, If)
    }

    function KI(ff, tf, If) {
      const bf = (3 & If) << 3;
      return If < 4 ? ff >>> bf & 255 : tf >>> bf & 255
    }
    const lI = (ff, tf, If) => ff(tf, If);
    const BI = 16,
      QI = 32,
      YI = 128,
      AI = 256,
      SI = BI | QI;
    class VI {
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
      set isFiltered(ff) {
        this.flags = ff ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ff) {
        this.flags = ff ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ff) {
        this.flags = ff ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ff) {
        this.flags = ff ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & BI)
      }
      set isPatchOnly(ff) {
        this.flags = ff ? this.flags | BI : this.flags & ~BI
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & QI)
      }
      set isFullStateOnly(ff) {
        this.flags = ff ? this.flags | QI : this.flags & ~QI
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ff) {
        this.flags = ff ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & YI)
      }
      set needsRestage(ff) {
        this.flags = ff ? this.flags | YI : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new Ht(this.metadata?.[Bf] ?? 0) : new fI), this.unreliableRecorder
      }
      isFieldUnreliable(ff) {
        const tf = this.encDescriptor;
        return !!tf.hasAnyUnreliable && (ff < 32 ? 0 !== (tf.unreliableBitmask & 1 << ff) : pt.hasUnreliableAtIndex(this.metadata, ff))
      }
      isFieldFullStateOnly(ff) {
        if (this.isFullStateOnly) return !0;
        const tf = this.encDescriptor;
        return !!tf.hasAnyFullStateOnly && (ff < 32 ? 0 !== (tf.fullStateOnlyBitmask & 1 << ff) : pt.hasFullStateOnlyAtIndex(this.metadata, ff))
      }
      isFieldStream(ff) {
        const tf = this.encDescriptor;
        return !!tf.hasAnyStream && (ff < 32 ? 0 !== (tf.streamBitmask & 1 << ff) : pt.hasStreamAtIndex(this.metadata, ff))
      }
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
        this.ref = ff, this.refTarget = tf;
        const If = bI(ff);
        this.encDescriptor = If, this.metadata = If.metadata;
        const bf = If.isSchema;
        if (this._isSchema = bf, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, bf) {
          const ff = this.metadata?.[Bf] ?? 0;
          ff > 7 && (this.ops = new Uint8Array(ff + 1))
        } else this.collDirty = new Map
      }
      _opAt(ff) {
        const tf = this.ops;
        if (void 0 !== tf) return tf[ff];
        const If = (3 & ff) << 3;
        return ff < 4 ? this.opsLow >>> If & 255 : this.opsHigh >>> If & 255
      }
      _opPut(ff, tf) {
        const If = this.ops;
        if (void 0 !== If) return void(If[ff] = tf);
        const bf = (3 & ff) << 3,
          ef = ~(255 << bf);
        ff < 4 ? this.opsLow = this.opsLow & ef | tf << bf : this.opsHigh = this.opsHigh & ef | tf << bf
      }
      _markDirty(ff) {
        ff < 32 ? this.dirtyLow |= 1 << ff : this.dirtyHigh |= 1 << ff - 32
      }
      record(ff, tf) {
        if (this._isSchema) {
          const If = this._opAt(ff);
          0 === If ? this._opPut(ff, tf) : (If === ef.DELETE || If === ef.ADD && tf === ef.DELETE_AND_ADD) && this._opPut(ff, ef.DELETE_AND_ADD), this._markDirty(ff)
        } else {
          const If = this.collDirty,
            bf = If.get(ff);
          let Lf;
          Lf = void 0 === bf ? tf : bf === ef.DELETE || bf === ef.ADD && tf === ef.DELETE_AND_ADD ? ef.DELETE_AND_ADD : bf, If.set(ff, Lf)
        }
      }
      recordDelete(ff, tf) {
        this._isSchema ? (this._opPut(ff, tf), this._markDirty(ff)) : this.collDirty.set(ff, tf)
      }
      recordRaw(ff, tf) {
        this._isSchema ? (this._opPut(ff, tf), this._markDirty(ff)) : this.collDirty.set(ff, tf)
      }
      recordPure(ff) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ff])
      }
      operationAt(ff) {
        if (this._isSchema) {
          const tf = this._opAt(ff);
          return 0 === tf ? void 0 : tf
        }
        return this.collDirty.get(ff)
      }
      setOperationAt(ff, tf) {
        if (this._isSchema) this._opPut(ff, tf);
        else {
          const If = this.collDirty;
          If.has(ff) && If.set(ff, tf)
        }
      }
      forEach(ff) {
        this.forEachWithCtx(ff, lI)
      }
      forEachWithCtx(ff, tf) {
        if (this._isSchema) {
          let If = this.dirtyLow,
            bf = this.dirtyHigh;
          const ef = this.ops;
          if (void 0 !== ef) {
            for (; 0 !== If;) {
              const bf = If & -If,
                Lf = 31 - Math.clz32(bf);
              If ^= bf, tf(ff, Lf, ef[Lf])
            }
            for (; 0 !== bf;) {
              const If = bf & -bf,
                Lf = 31 - Math.clz32(If) + 32;
              bf ^= If, tf(ff, Lf, ef[Lf])
            }
          } else {
            const bf = this.opsLow,
              ef = this.opsHigh;
            for (; 0 !== If;) {
              const Lf = If & -If,
                nf = 31 - Math.clz32(Lf);
              If ^= Lf, tf(ff, nf, KI(bf, ef, nf))
            }
          }
          return
        }
        const If = this.collDirty,
          bf = this.collPureOps;
        if (void 0 !== bf && bf.length > 0) {
          let ef = 0,
            Lf = 0;
          for (const [nf, Ef] of If) {
            for (; ef < bf.length && bf[ef][0] <= Lf;) {
              const If = bf[ef++][1];
              tf(ff, -If, If)
            }
            tf(ff, nf, Ef), Lf++
          }
          for (; ef < bf.length;) {
            const If = bf[ef++][1];
            tf(ff, -If, If)
          }
        } else
          for (const [ef, Lf] of If) tf(ff, ef, Lf)
      }
      size() {
        return this._isSchema ? tI(this.dirtyLow) + tI(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(ff, tf) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const If = this.collDirty,
          bf = new Map,
          Lf = !this.paused && !this.isFullStateOnly;
        if (ff > 0)
          for (const [ef, nf] of If) ef < ff && bf.set(ef, nf);
        if (Lf)
          for (let nf = 0; nf < tf; nf++) bf.set(ff + nf, ef.ADD);
        for (const [ef, nf] of If) ef >= ff && bf.set(ef + tf, nf);
        this.collDirty = bf, Lf && this.root?.enqueueChangeTree(this)
      }
      removeAt(ff, tf) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const If = this.collDirty,
          bf = ff + tf;
        let ef = !1;
        for (const nf of If.keys())
          if (nf >= bf) {
            ef = !0;
            break
          } if (!ef) {
          for (let tf = ff; tf < bf; tf++) If.delete(tf);
          return
        }
        const Lf = new Map;
        for (const [nf, Ef] of If) nf < ff ? Lf.set(nf, Ef) : nf >= bf && Lf.set(nf - tf, Ef);
        this.collDirty = Lf
      }
      unshift(ff) {
        this.insertAt(0, ff)
      }
      setRoot(ff) {
        ! function(ff, tf) {
          ff.root = tf;
          const If = tf.add(ff);
          aI(ff, ff.parent, ff.parentIndex), If && JI(ff, tf, rI)
        }(this, ff)
      }
      setParent(ff, tf, If) {
        wI(this, ff, tf, If)
      }
      forEachChild(ff) {
        JI(this, ff, UI)
      }
      forEachChildWithCtx(ff, tf) {
        JI(this, ff, tf)
      }
      forEachLive(ff) {
        EI(this, ff, nI)
      }
      forEachLiveWithCtx(ff, tf) {
        EI(this, ff, tf)
      }
      operation(ff) {
        this.paused || this.isFullStateOnly || (this.recordPure(ff), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ff, tf, If) {
        if (!this.paused && !this.isFieldFullStateOnly(ff)) {
          if (this.isFieldUnreliable(ff) && !this.isNew) {
            const bf = this.ensureUnreliableRecorder();
            return If ? bf.recordRaw(ff, tf) : bf.record(ff, tf), void this.root?.enqueueUnreliable(this)
          }
          If ? this.recordRaw(ff, tf) : this.record(ff, tf), this.root?.enqueueChangeTree(this)
        }
      }
      change(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef.ADD;
        this._routeAndRecord(ff, tf, !1)
      }
      indexedOperation(ff, tf) {
        this._routeAndRecord(ff, tf, !0)
      }
      getChange(ff) {
        return this.operationAt(ff)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ff) {
        const tf = this.paused;
        this.paused = !0;
        try {
          return ff()
        } finally {
          this.paused = tf
        }
      }
      markDirty(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ef.ADD;
        const If = this.paused;
        this.paused = !1;
        try {
          this.change(ff, tf)
        } finally {
          this.paused = If
        }
      }
      getValue(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[zf](ff, tf)
      }
      delete(ff, tf) {
        if (void 0 === ff) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ff}'`)
          } catch (ae) {
            console.warn(ae)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ff)) return this.getValue(ff);
        const If = this.isFieldUnreliable(ff) && !this.isNew;
        If ? this.ensureUnreliableRecorder().recordDelete(ff, tf ?? ef.DELETE) : this.recordDelete(ff, tf ?? ef.DELETE);
        const bf = this.getValue(ff);
        return bf && bf[of] && this.root?.remove(bf[of]), If ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), bf
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Uf]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Uf]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Uf]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ff = ff => {
          if (ff < 0) return;
          const tf = this.getValue(ff);
          tf && tf[of] && tf[of].discardAll()
        };
        this.forEach(ff), this.unreliableRecorder?.forEach(ff), this.discard()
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
      addParent(ff, tf) {
        ! function(ff, tf, If) {
          if (ff.parentRef) {
            if (ff.parentRef[of] === tf[of]) return void(ff._parentIndex = If);
            if (eI(ff, ((ff, If) => ff[of] === tf[of]))) return void(ff._parentIndex = If)
          }
          void 0 === ff.parentRef ? (ff.parentRef = tf, ff._parentIndex = If) : (ff.extraParents = {
            ref: ff.parentRef,
            index: ff._parentIndex,
            next: ff.extraParents
          }, ff.parentRef = tf, ff._parentIndex = If)
        }(this, ff, tf)
      }
      setParentIndex(ff, tf) {
        ! function(ff, tf, If) {
          if (void 0 !== ff.extraParents)
            if (ff.parentRef[of] !== tf[of]) {
              for (let bf = ff.extraParents; void 0 !== bf; bf = bf.next)
                if (bf.ref[of] === tf[of]) return void(bf.index = If)
            } else ff._parentIndex = If;
          else ff._parentIndex = If
        }(this, ff, tf)
      }
      removeParent() {
        return function(ff, tf) {
          if (ff.parentRef && ff.parentRef[of] === tf[of]) return ff.extraParents ? (ff.parentRef = ff.extraParents.ref, ff._parentIndex = ff.extraParents.index, ff.extraParents = ff.extraParents.next) : (ff.parentRef = void 0, ff._parentIndex = void 0), !0;
          let If = ff.extraParents,
            bf = null;
          for (; If;) {
            if (If.ref[of] === tf[of]) return bf ? bf.next = If.next : ff.extraParents = If.next, !0;
            bf = If, If = If.next
          }
          return void 0 === ff.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ff) {
        return function(ff, tf) {
          if (void 0 !== ff.parentRef && tf(ff.parentRef, ff._parentIndex)) return {
            ref: ff.parentRef,
            index: ff._parentIndex
          };
          for (let If = ff.extraParents; void 0 !== If; If = If.next)
            if (tf(If.ref, If.index)) return {
              ref: If.ref,
              index: If.index
            }
        }(this, ff)
      }
      hasParent(ff) {
        return eI(this, ff)
      }
      indexInParent(ff) {
        return function(ff, tf) {
          if (ff.parentRef && ff.parentRef[of] === tf[of]) return ff._parentIndex;
          for (let If = ff.extraParents; void 0 !== If; If = If.next)
            if (If.ref[of] === tf[of]) return If.index
        }(this, ff)
      }
      getAllParents() {
        return function(ff) {
          const tf = [];
          ff.parentRef && tf.push({
            ref: ff.parentRef,
            index: ff._parentIndex
          });
          let If = ff.extraParents;
          for (; If;) tf.push({
            ref: If.ref,
            index: If.index
          }), If = If.next;
          return tf
        }(this)
      }
    }
    class jI {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ff) {
        this.ref = ff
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
      untracked(ff) {
        return ff()
      }
      markDirty() {}
      forEachChild(ff) {
        const tf = this.ref;
        if (tf[Cf]) {
          if ("string" !== typeof tf[Cf])
            for (const [If, bf] of tf.entries()) bf && ff(bf[of], tf._collectionIndexes?.[If] ?? If);
          return
        }
        const If = tf.constructor,
          bf = If?.[Symbol.metadata];
        if (!bf) return;
        const ef = bf[Qf] ?? [];
        for (let Lf = 0; Lf < ef.length; Lf++) {
          const If = ef[Lf],
            nf = tf[bf[If].name];
          nf && ff(nf[of], If)
        }
      }
      forEachChildWithCtx(ff, tf) {
        this.forEachChild(((If, bf) => tf(ff, If, bf)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function RI(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff;
      var If;
      Object.defineProperty(ff, of, {
        value: (If = tf, new jI(If)),
        enumerable: !1,
        writable: !0
      })
    }

    function PI(ff, tf, If, bf, Lf, nf, af) {
      void 0 !== af ? af(tf, bf, nf) : "string" === typeof If ? bt[If]?.(tf, bf, nf) : null != If[Symbol.metadata] ? (bt.number(tf, bf[Ef], nf), (Lf & ef.ADD) === ef.ADD && ff.tryEncodeTypeId(tf, If, bf.constructor, nf)) : bt.number(tf, bf[Ef], nf)
    }
    const yI = function(ff, tf, If, bf, Lf, nf, Ef, af) {
        if (tf[nf.offset++] = 255 & (bf | Lf), Lf === ef.DELETE) return;
        const df = If.encDescriptor,
          sf = If.ref,
          Df = sf[Tf][bf] ?? sf[df.names[bf]];
        PI(ff, tf, df.types[bf], Df, Lf, nf, df.encoders[bf])
      },
      mI = function(ff, tf, If, bf, Lf, nf) {
        if (tf[nf.offset++] = 255 & Lf, bt.number(tf, bf, nf), Lf === ef.DELETE) return;
        const Ef = If.ref;
        if ((Lf & ef.ADD) === ef.ADD) {
          const ff = Ef.$indexes.get(bf);
          bt.string(tf, ff, nf)
        }
        PI(ff, tf, Ef[Cf], Ef[zf](bf), Lf, nf)
      },
      hI = function(ff, tf, If, bf, Lf, nf) {
        if (tf[nf.offset++] = 255 & Lf, bt.number(tf, bf, nf), Lf === ef.DELETE) return;
        const Ef = If.ref;
        PI(ff, tf, Ef[Cf], Ef[zf](bf), Lf, nf)
      },
      vI = function(ff, tf, If, bf, Lf, nf) {
        const Ef = If.ref;
        (Lf & ef.ADD) === ef.ADD && "function" === typeof Ef.set ? mI(ff, tf, If, bf, Lf, nf) : hI(ff, tf, If, bf, Lf, nf)
      },
      NI = function(ff, tf, If, bf, Lf, nf, af, df) {
        const sf = If.refTarget,
          Df = sf[Cf],
          uf = "string" !== typeof Df;
        let Xf;
        if (df && If.isFiltered && uf) {
          const ff = sf.tmpItems[bf];
          if (!ff) return;
          if (Xf = ff[Ef], Lf === ef.DELETE) Lf = ef.DELETE_BY_REFID;
          else if ((Lf & ef.ADD) === ef.ADD) Lf = ef.ADD_BY_REFID;
          else if ((Lf & ef.MOVE) === ef.MOVE) return
        } else if (Lf === ef.DELETE && uf) {
          const ff = sf.tmpItems[bf];
          if (!ff) return;
          Xf = ff[Ef], Lf = ef.DELETE_BY_REFID
        } else Xf = bf;
        if (tf[nf.offset++] = 255 & Lf, bt.number(tf, Xf, nf), Lf === ef.DELETE || Lf === ef.DELETE_BY_REFID) return;
        PI(ff, tf, Df, sf[zf](bf, af), Lf, nf)
      };

    function GI(ff, tf, If, bf, Lf, nf, af) {
      const df = ff.resyncVisited;
      let sf = df.get(ff.currentRefId);
      if (void 0 === sf && df.set(ff.currentRefId, sf = new Set), sf.add(bf), void 0 !== Lf && If === ef.ADD && Lf !== nf) {
        const If = Lf[Ef];
        void 0 !== If && (ff.root.removeRef(If), af?.push({
          ref: tf,
          refId: ff.currentRefId,
          op: ef.DELETE,
          dynamicIndex: bf,
          value: void 0,
          previousValue: Lf
        }))
      }
    }

    function ZI(ff, tf, If, bf) {
      const ef = tf[Ef];
      if (void 0 === ef || If.has(ef)) return;
      If.add(ef);
      const Lf = tf.constructor[Symbol.metadata],
        nf = Lf?.[Qf];
      if (void 0 === nf) return;
      const af = Lf[Vf];
      for (let Ef = 0; Ef < nf.length; Ef++) {
        const ef = nf[Ef];
        if (void 0 !== af && af.includes(ef)) continue;
        const df = Lf[ef],
          sf = tf[df.name];
        sf && (Sb.is(df.type) ? ZI(ff, sf, If, bf) : xI(ff, sf, If, bf))
      }
    }

    function xI(ff, tf, If, bf) {
      const Lf = tf[wf] ?? tf,
        nf = Lf[Ef];
      if (void 0 === nf || If.has(nf)) return;
      If.add(nf);
      const af = ff.resyncVisited.get(nf);
      if (void 0 === af) return;
      const df = ff.root;
      Lf[Xf](af, ((ff, If) => {
        bf?.push({
          ref: tf,
          refId: nf,
          op: ef.DELETE,
          dynamicIndex: If,
          value: void 0,
          previousValue: ff
        });
        const Lf = ff?.[Ef];
        void 0 !== Lf && df.removeRef(Lf)
      }), (tf => {
        Sb.isSchema(tf) && ZI(ff, tf, If, bf)
      }))
    }
    const iI = 1,
      MI = 2,
      WI = 3,
      qI = 4,
      gI = 5;

    function pI(ff, tf, If, bf, Lf, nf, af, df, sf) {
      const Df = ff.root;
      let zf;
      if ((tf & ef.DELETE) === ef.DELETE) {
        const ff = Lf?.[Ef];
        void 0 !== ff && Df.removeRef(ff), tf !== ef.DELETE_AND_ADD && If[uf](bf), zf = void 0
      }
      if (tf === ef.DELETE);
      else if ("string" === typeof nf) zf = Tt[nf](af, df);
      else if (ht(nf)) zf = function(ff, tf, If) {
        return Nt(ff, (0, Tt[ff.wire])(tf, If))
      }(nf.quantized, af, df);
      else if (Sb.is(nf)) {
        const If = Tt.number(af, df);
        if (zf = Df.refs.get(If), (tf & ef.ADD) === ef.ADD) {
          const bf = ff.getInstanceType(af, df, nf);
          zf || (zf = ff.createInstanceOfType(bf)), Df.addRef(If, zf, zf !== Lf || tf === ef.DELETE_AND_ADD && zf === Lf)
        }
      } else {
        const If = (Xf = Object.keys(nf)[0], Ot[Xf]),
          bf = Tt.number(af, df);
        null !== ff.resyncVisited && function(ff, tf) {
          const If = ff.resyncVisited;
          If.has(tf) || If.set(tf, new Set)
        }(ff, bf);
        const uf = Df.refs.has(bf) ? Lf || Df.refs.get(bf) : If.constructor.initializeForDecoder();
        if (zf = uf.clone(!0), zf[Cf] = Object.values(nf)[0], Lf) {
          let ff = Lf[Ef];
          if (void 0 !== ff && bf !== ff) {
            (tf & ef.DELETE) !== ef.DELETE && Df.removeRef(ff);
            const If = Lf.entries();
            let bf;
            for (;
              (bf = If.next()) && !bf.done;) {
              const [tf, If] = bf.value;
              "object" === typeof If && (ff = If[Ef]), sf?.push({
                ref: Lf,
                refId: ff,
                op: ef.DELETE,
                field: tf,
                value: void 0,
                previousValue: If
              })
            }
          }
        }
        Df.addRef(bf, zf, uf !== Lf || tf === ef.DELETE_AND_ADD && uf === Lf)
      }
      var Xf;
      return zf
    }
    const FI = function(ff, tf, If, bf, ef) {
        const Lf = tf[If.offset++],
          nf = bf.constructor[Symbol.metadata],
          Ef = Lf >> 6 << 6,
          af = Lf % (Ef || 255),
          df = nf[af];
        if (void 0 === df) return console.warn("@colyseus/schema: field not defined at", {
          index: af,
          ref: bf.constructor.name,
          metadata: nf
        }), -1;
        const sf = !0 === df.deprecated,
          Df = sf ? void 0 : bf[zf](af),
          uf = pI(ff, Ef, bf, af, Df, df.type, tf, If, ef);
        sf || (null !== uf && void 0 !== uf && (bf[df.name] = uf), Df !== uf && ef?.push({
          ref: bf,
          refId: ff.currentRefId,
          op: Ef,
          field: df.name,
          value: uf,
          previousValue: Df
        }))
      },
      HI = function(ff, tf, If, bf, Lf) {
        const nf = bf[wf] ?? bf,
          Ef = tf[If.offset++];
        if (Ef === ef.CLEAR) return ff.removeChildRefs(nf, Lf), void nf.clear();
        const af = Tt.number(tf, If),
          df = nf[Cf],
          sf = nf.constructor.COLLECTION_KIND;
        let Df;
        (Ef & ef.ADD) === ef.ADD ? sf === iI ? (Df = Tt.string(tf, If), nf.setIndex(af, Df)) : Df = af : Df = nf.getIndex(af);
        const uf = nf[zf](af),
          Xf = pI(ff, Ef, bf, af, uf, df, tf, If, Lf);
        if (null !== ff.resyncVisited && GI(ff, bf, Ef, Df, uf, Xf, Lf), null !== Xf && void 0 !== Xf) switch (sf) {
          case iI:
            nf.$items.set(Df, Xf);
            break;
          case MI:
            nf.$setAt(af, Xf, null !== ff.resyncVisited && Ef === ef.ADD ? ef.REPLACE : Ef);
            break;
          case WI:
          case qI:
          case gI:
            nf.$items.has(af) || (nf.$items.set(af, Xf), "number" === typeof nf.$refId && af >= nf.$refId && (nf.$refId = af + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${nf.constructor?.name} \u2014 item at index ${af} was not stored.`)
        }
        uf !== Xf && Lf?.push({
          ref: bf,
          refId: ff.currentRefId,
          op: Ef,
          dynamicIndex: Df,
          value: Xf,
          previousValue: uf
        })
      },
      fb = function(ff, tf, If, bf, Lf) {
        const nf = bf[wf] ?? bf;
        let Ef, af = tf[If.offset++];
        if (af === ef.CLEAR) return ff.removeChildRefs(nf, Lf), void nf.clear();
        if (af === ef.REVERSE) return void nf.items.reverse();
        if (af === ef.DELETE_BY_REFID) {
          const af = Tt.number(tf, If),
            df = ff.root.refs.get(af);
          if (void 0 === df) return;
          if (ff.root.removeRef(af), Ef = nf.findIndex((ff => ff === df)), -1 === Ef) return;
          return nf[uf](Ef), void Lf?.push({
            ref: bf,
            refId: ff.currentRefId,
            op: ef.DELETE,
            dynamicIndex: Ef,
            value: void 0,
            previousValue: df
          })
        }
        if (af === ef.ADD_BY_REFID) {
          const bf = Tt.number(tf, If),
            ef = ff.root.refs.get(bf);
          ef && (Ef = nf.findIndex((ff => ff === ef))), -1 !== Ef && void 0 !== Ef || (Ef = nf.length)
        } else Ef = Tt.number(tf, If);
        const df = nf[Cf];
        let sf = Ef;
        const Df = nf.items[Ef],
          zf = pI(ff, af, bf, Ef, Df, df, tf, If, Lf);
        null !== ff.resyncVisited && GI(ff, bf, af, Ef, Df, zf, Lf), null !== zf && void 0 !== zf && zf !== Df && nf.$setAt(Ef, zf, null !== ff.resyncVisited && af === ef.ADD ? ef.REPLACE : af), Df !== zf && Lf?.push({
          ref: bf,
          refId: ff.currentRefId,
          op: af,
          dynamicIndex: sf,
          value: zf,
          previousValue: Df
        })
      };
    class tb extends Error {}

    function Ib(ff, tf, If, bf) {
      if (!(ff instanceof tf)) throw new tb(`a '${tf.name}' was expected, but '${ff&&ff.constructor.name}' was provided in ${If.constructor.name}#${bf}`)
    }
    const bb = (ff, tf) => {
        const If = ff.toString(),
          bf = tf.toString();
        return If < bf ? -1 : If > bf ? 1 : 0
      },
      eb = {
        get: (ff, tf) => "symbol" === typeof tf || isNaN(tf) ? Reflect.get(ff, tf) : ff.items[tf],
        set: (ff, tf, If) => {
          if ("symbol" !== typeof tf && !isNaN(tf)) {
            if (void 0 === If || null === If) ff.$deleteAt(tf);
            else {
              let bf;
              if (If[of]) {
                Ib(If, ff[Cf], ff, tf);
                const Lf = ff.items[tf];
                ff.isMovingItems ? (bf = ff.$wireIndex(Number(tf)), void 0 !== Lf ? If[of].isNew ? ff[of].indexedOperation(bf, ef.MOVE_AND_ADD) : (ff[of].getChange(bf) & ef.DELETE) === ef.DELETE ? ff[of].indexedOperation(bf, ef.DELETE_AND_MOVE) : ff[of].indexedOperation(bf, ef.MOVE) : If[of].isNew && ff[of].indexedOperation(bf, ef.ADD), If[of].setParent(ff, ff[of].root, bf)) : bf = ff.$changeAt(Number(tf), If), void 0 !== Lf && Lf[of].root?.remove(Lf[of])
              } else bf = ff.$changeAt(Number(tf), If);
              ff.items[tf] = If, void 0 !== bf && (ff.tmpItems[bf] = If)
            }
            return !0
          }
          return Reflect.set(ff, tf, If)
        },
        deleteProperty: (ff, tf) => ("number" === typeof tf ? ff.$deleteAt(tf) : delete ff[tf], !0),
        has: (ff, tf) => "symbol" === typeof tf || isNaN(Number(tf)) ? Reflect.has(ff, tf) : Reflect.has(ff.items, tf)
      };
    class Lb {
      [of];
      [Ef];
      [wf];
      [Cf];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[df] = NI;
      static[sf] = fb;
      static COLLECTION_KIND = MI;
      static[Df](ff, tf, If) {
        if (!If) return !0;
        const bf = ff[wf] ?? ff;
        return "string" === typeof bf[Cf] || If.isChangeTreeVisible(bf.tmpItems[tf]?.[of])
      }
      static is(ff) {
        return Array.isArray(ff) || void 0 !== ff.array
      }
      static from(ff) {
        return new Lb(...Array.from(ff))
      }
      constructor() {
        this[Cf] = void 0, this[wf] = this;
        const ff = new Proxy(this, eb);
        return Object.defineProperty(this, of, {
          value: new VI(ff, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ff
      }
      static initializeForDecoder() {
        const ff = Object.create(Lb.prototype);
        ff.items = [], ff.isMovingItems = !1, ff._needsCompaction = !1, ff[Cf] = void 0, ff[wf] = ff;
        const tf = new Proxy(ff, eb);
        return RI(ff, tf), tf
      }
      set length(ff) {
        0 === ff ? this.clear() : ff < this.items.length ? this.splice(ff, this.length - ff) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[of].pause()
      }
      resumeTracking() {
        this[of].resume()
      }
      untracked(ff) {
        return this[of].untracked(ff)
      }
      get isTrackingPaused() {
        return this[of].paused
      }
      push() {
        const ff = this[wf],
          tf = ff.items,
          If = ff.tmpItems,
          bf = ff[of],
          Lf = ff[Cf];
        let nf = If.length;
        for (let Ef = 0, af = arguments.length; Ef < af; Ef++, nf++) {
          const af = Ef < 0 || arguments.length <= Ef ? void 0 : arguments[Ef];
          if (void 0 === af || null === af) return;
          "object" === typeof af && Lf && Ib(af, Lf, ff, Ef), bf.indexedOperation(nf, ef.ADD), tf.push(af), If.push(af), af[of]?.setParent(this, bf.root, nf)
        }
        return nf
      }
      pop() {
        const ff = this[wf],
          tf = ff.tmpItems,
          If = ff.deletedIndexes;
        let bf = -1;
        for (let Lf = tf.length - 1; Lf >= 0; Lf--)
          if (!0 !== If[Lf]) {
            bf = Lf;
            break
          } if (bf < 0) return;
        const ef = ff.$isUnsentAdd(bf);
        return ff[of].delete(bf), ef ? ff.$cancelAdd(bf) : If[bf] = !0, ff.items.pop()
      }
      at(ff) {
        return ff < 0 && (ff += this.length), this.items[ff]
      }
      $wireIndex(ff) {
        const tf = this.deletedIndexes;
        if (0 === tf.length) return ff;
        const If = this.tmpItems;
        let bf = 0;
        for (let ef = 0; ef < If.length; ef++)
          if (!0 !== tf[ef]) {
            if (bf === ff) return ef;
            bf++
          } return If.length + (ff - bf)
      }
      $isUnsentAdd(ff) {
        const tf = this[of];
        return 0 === (576 & tf.flags) && !tf.paused && "string" !== typeof this[Cf] && tf.operationAt(ff) === ef.ADD
      }
      $cancelAdd(ff) {
        let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const If = this[of],
          bf = this.tmpItems[ff];
        this.tmpItems.splice(ff, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ff, 1), If.removeAt(ff, 1);
        const ef = bf?.[of];
        void 0 !== ef && void 0 === ef.root && ef.removeParent(this), tf && this.$reindexChildren(ff)
      }
      $reindexChildren(ff, tf) {
        if (!this[of].hasFilteredFields) return;
        if ("string" === typeof this[Cf]) return;
        const If = this.tmpItems,
          bf = If.length;
        if (void 0 !== tf)
          for (; ff < bf && If[ff] === tf[ff];) ff++;
        for (let ef = ff; ef < bf; ef++) If[ef]?.[of]?.setParentIndex(this, ef)
      }
      $changeAt(ff, tf) {
        if (void 0 === tf || null === tf) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ff] === tf) return;
        const If = void 0 !== this.items[ff] ? "object" === typeof tf ? ef.DELETE_AND_ADD : ef.REPLACE : ef.ADD,
          bf = this.$wireIndex(ff),
          Lf = this[of];
        return Lf.change(bf, If), tf[of]?.setParent(this, Lf.root, bf), bf
      }
      $deleteAt(ff, tf) {
        this[of].delete(this.$wireIndex(ff), tf)
      }
      $setAt(ff, tf, If) {
        If === ef.ADD && void 0 !== this.items[ff] ? this.items.splice(ff, 0, tf) : If === ef.DELETE_AND_MOVE ? (this.items.splice(ff, 1), this.items[ff] = tf) : (ff > this.items.length && (this._needsCompaction = !0), this.items[ff] = tf)
      }
      clear() {
        const ff = this[wf];
        if (0 === ff.items.length) return;
        const tf = ff[of];
        tf.forEachChild(((ff, If) => {
          tf.root?.remove(ff)
        })), tf.discard(), tf.operation(ef.CLEAR), ff.items.length = 0, ff.tmpItems.length = 0
      } [Jf]() {
        const ff = this[wf] ?? this,
          tf = ff[of];
        if (tf.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const If = ff.items;
        for (let bf = 0; bf < If.length; bf++) If[bf]?.[Jf]?.();
        ff.items.length = 0, ff.tmpItems.length = 0, ff.deletedIndexes.length = 0, tf.recycle(), ff[Ef] = void 0
      }
      concat() {
        return new Lb(...this.items.concat(...arguments))
      }
      join(ff) {
        return this.items.join(ff)
      }
      reverse() {
        const ff = this[wf],
          tf = ff[of];
        if (tf.has() || ff.deletedIndexes.length > 0) {
          const tf = ff.items.slice().reverse();
          return this.clear(), this.push(...tf), this
        }
        return tf.operation(ef.REVERSE), ff.items.reverse(), ff.tmpItems.reverse(), ff.$reindexChildren(0), this
      }
      shift() {
        const ff = this[wf],
          tf = ff.items;
        if (0 === tf.length) return;
        const If = ff[of],
          bf = ff.deletedIndexes;
        let Lf = 0;
        for (; !0 === bf[Lf];) Lf++;
        const nf = ff.$isUnsentAdd(Lf);
        return If.delete(Lf, ef.DELETE), nf ? ff.$cancelAdd(Lf) : bf[Lf] = !0, tf.shift()
      }
      slice(ff, tf) {
        const If = new Lb;
        return If.push(...this.items.slice(ff, tf)), If
      }
      sort() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bb;
        const tf = this[wf];
        tf.isMovingItems = !0;
        const If = tf[of];
        return tf.items.sort(ff).forEach(((ff, tf) => If.change(tf, ef.REPLACE))), tf.tmpItems.sort(ff), tf.$reindexChildren(0), tf.isMovingItems = !1, this
      }
      splice(ff, tf) {
        const If = this[wf],
          bf = If[of],
          Lf = If.items,
          nf = If.tmpItems,
          Ef = If.deletedIndexes,
          af = Lf.length,
          df = nf.length;
        for (var sf = arguments.length, Df = new Array(sf > 2 ? sf - 2 : 0), zf = 2; zf < sf; zf++) Df[zf - 2] = arguments[zf];
        const uf = Df.length,
          Xf = [];
        for (let ef = 0; ef < df; ef++) !0 !== Ef[ef] && Xf.push(ef);
        let Cf;
        if (af > ff) {
          void 0 === tf && (tf = af - ff);
          for (let Lf = ff; Lf < ff + tf; Lf++) {
            const ff = Xf[Lf],
              tf = If.$isUnsentAdd(ff);
            bf.delete(ff, ef.DELETE), tf ? (Cf ??= []).push(ff) : Ef[ff] = !0
          }
        } else tf = 0;
        if (uf > 0) {
          const Lf = Xf[ff] ?? af,
            df = Math.min(uf, tf);
          for (let ff = 0; ff < df; ff++) {
            const tf = Lf + ff;
            let If;
            const af = void 0 !== Cf ? Cf.indexOf(tf) : -1; - 1 !== af ? (Cf.splice(af, 1), If = ef.ADD) : If = Ef[tf] ? ef.DELETE_AND_ADD : ef.ADD, bf.indexedOperation(tf, If), nf[tf] = Df[ff], Ef[tf] = !1, Df[ff][of]?.setParent(this, bf.root, tf)
          }
          const sf = uf - df;
          if (sf > 0) {
            const ff = Lf + df;
            bf.insertAt(ff, sf);
            for (let tf = 0; tf < sf; tf++) Df[df + tf][of]?.setParent(this, bf.root, ff + tf);
            Ef.length > 0 && Ef.splice(ff, 0, ...new Array(sf).fill(!1)), nf.splice(ff, 0, ...Df.slice(df)), If.$reindexChildren(ff + sf)
          }
        }
        if (void 0 !== Cf && Cf.length > 0) {
          for (let ff = Cf.length - 1; ff >= 0; ff--) If.$cancelAdd(Cf[ff], !1);
          If.$reindexChildren(Cf[0])
        }
        return bf.root?.enqueueChangeTree(bf), Lf.splice(ff, tf, ...Df)
      }
      unshift() {
        const ff = this[wf],
          tf = ff[of];
        tf.unshift(arguments.length);
        for (let bf = 0; bf < arguments.length; bf++)(bf < 0 || arguments.length <= bf ? void 0 : arguments[bf])?.[of]?.setParent(this, tf.root, bf);
        const If = ff.deletedIndexes;
        return If.length > 0 && If.unshift(...new Array(arguments.length).fill(!1)), ff.tmpItems.unshift(...arguments), ff.$reindexChildren(arguments.length), ff.items.unshift(...arguments)
      }
      indexOf(ff, tf) {
        return this.items.indexOf(ff, tf)
      }
      lastIndexOf(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ff, tf)
      }
      every(ff, tf) {
        return this.items.every(ff, tf)
      }
      some(ff, tf) {
        return this.items.some(ff, tf)
      }
      forEach(ff, tf) {
        return this.items.forEach(ff, tf)
      }
      map(ff, tf) {
        return this.items.map(ff, tf)
      }
      filter(ff, tf) {
        return this.items.filter(ff, tf)
      }
      reduce(ff, tf) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ff, tf) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ff, tf) {
        return this.items.find(ff, tf)
      }
      findIndex(ff, tf) {
        return this.items.findIndex(ff, tf)
      }
      fill(ff, tf, If) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ff, tf, If) {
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
        return Lb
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
      includes(ff, tf) {
        return this.items.includes(ff, tf)
      }
      flatMap(ff, tf) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ff) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ff, tf) {
        const If = this.items.slice();
        return ff < 0 && (ff += this.length), If[ff] = tf, new Lb(...If)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ff) {
        return this.items.slice().sort(ff)
      }
      toSpliced(ff, tf) {
        for (var If = arguments.length, bf = new Array(If > 2 ? If - 2 : 0), ef = 2; ef < If; ef++) bf[ef - 2] = arguments[ef];
        const Lf = this.items.slice();
        return Lf.splice.apply(Lf, arguments), Lf
      }
      shuffle() {
        return this.move((ff => {
          let tf = this.items.length;
          for (; 0 != tf;) {
            let ff = Math.floor(Math.random() * tf);
            tf--, [this[tf], this[ff]] = [this[ff], this[tf]]
          }
        }))
      }
      move(ff) {
        return this.isMovingItems = !0, ff(this), this.isMovingItems = !1, this
      } [zf](ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = this[wf] ?? this;
        return tf || If.deletedIndexes[ff] ? If.items[ff] : If.tmpItems[ff] || If.items[ff]
      } [uf](ff) {
        const tf = this[wf] ?? this;
        tf.items[ff] = void 0, tf._needsCompaction = !0
      } [Uf]() {
        const ff = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ff), this.deletedIndexes.length = 0)
      } [rf]() {
        const ff = this[wf] ?? this;
        ff._needsCompaction && (ff._needsCompaction = !1, ff.items = ff.items.filter((ff => void 0 !== ff)))
      } [Xf](ff, tf, If) {
        const bf = this[wf] ?? this,
          ef = bf.items;
        let Lf = !1;
        for (let nf = 0; nf < ef.length; nf++) {
          const Ef = ef[nf];
          ff.has(nf) ? If(Ef) : (Lf = !0, tf(Ef, nf), bf[uf](nf))
        }
        Lf && bf[rf]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ff => "function" === typeof ff.toJSON ? ff.toJSON() : ff))
      }
      clone(ff) {
        let tf;
        return ff ? (tf = new Lb, tf.push(...this.items)) : tf = new Lb(...this.map((ff => ff[of] ? ff.clone() : ff))), tf
      }
    }
    Kt("array", {
      constructor: Lb
    });
    class nb {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ff) {
        const tf = this.indexByKey[ff];
        return void 0 === tf ? void 0 : tf
      }
      assign(ff) {
        const tf = this.nextIndex++;
        return this.indexByKey[ff] = tf, this.keyByIndex.set(tf, ff), tf
      }
      snapshot(ff, tf) {
        (this.snapshots ??= new Map).set(ff, tf)
      }
      forgetSnapshot(ff) {
        this.snapshots?.delete(ff)
      }
      snapshotAt(ff) {
        return this.snapshots?.get(ff)
      }
      setIndex(ff, tf) {
        this.keyByIndex.set(ff, tf), this.indexByKey[tf] = ff
      }
      keyOf(ff) {
        return this.keyByIndex.get(ff)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ff] of this.snapshots) {
            const tf = this.keyByIndex.get(ff);
            void 0 !== tf && (delete this.indexByKey[tf], this.keyByIndex.delete(ff))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class Eb {
      [of];
      [Ef];
      childType;
      [Cf];
      $items = new Map;
      journal = new nb;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ff) {
        (this._stream ??= Qt()).maxPerTick = ff
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ff) {
        (this._stream ??= Qt()).priority = ff
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[df] = mI;
      static[sf] = HI;
      static COLLECTION_KIND = iI;
      static[Df](ff, tf, If) {
        if (!If || "string" === typeof ff[Cf]) return !0;
        const bf = ff[zf](tf) ?? ff.journal.snapshotAt(tf);
        return If.isChangeTreeVisible(bf[of])
      }
      static is(ff) {
        return void 0 !== ff.map
      }
      constructor(ff) {
        if (Object.defineProperty(this, of, {
            value: new VI(this),
            enumerable: !1,
            writable: !0
          }), this[Cf] = void 0, ff)
          if (ff instanceof Map || ff instanceof Eb) ff.forEach(((ff, tf) => this.set(tf, ff)));
          else
            for (const tf in ff) this.set(tf, ff[tf])
      }
      static initializeForDecoder() {
        const ff = Object.create(Eb.prototype);
        return ff.$items = new Map, ff.journal = new nb, ff[Cf] = void 0, RI(ff), ff
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return Eb
      }
      set(ff, tf) {
        if (void 0 === tf || null === tf) throw new Error(`MapSchema#set('${ff}', ${tf}): trying to set ${tf} value on '${ff}'.`);
        "object" === typeof tf && this[Cf] && Ib(tf, this[Cf], this, ff), ff = ff.toString();
        const If = this[of],
          bf = void 0 !== tf[of],
          Lf = this.journal;
        let nf, Ef = Lf.indexOf(ff);
        if (void 0 !== Ef) {
          nf = ef.REPLACE;
          const If = this.$items.get(ff);
          if (If === tf) return;
          bf && (nf = ef.DELETE_AND_ADD, void 0 !== If && If[of].root?.remove(If[of])), void 0 !== Lf.snapshotAt(Ef) && Lf.forgetSnapshot(Ef)
        } else Ef = Lf.assign(ff), nf = ef.ADD;
        return this.$items.set(ff, tf), nf === ef.ADD && If.isStreamCollection ? void 0 !== If.root && At(this, If.root, Ef) : If.change(Ef, nf), bf && tf[of].setParent(this, If.root, Ef), this
      }
      get(ff) {
        return this.$items.get(ff)
      }
      getOrInsert(ff, tf) {
        return this.$items.has(ff) ? this.$items.get(ff) : (this.set(ff, tf), tf)
      }
      getOrInsertComputed(ff, tf) {
        if (this.$items.has(ff)) return this.$items.get(ff);
        const If = tf(ff);
        return this.set(ff, If), If
      }
      delete(ff) {
        if (!this.$items.has(ff)) return !1;
        const tf = this.journal.indexOf(ff),
          If = this.$items.get(ff),
          bf = this[of];
        if (bf.isStreamCollection) {
          const ef = bf.root;
          let Lf = !1;
          return void 0 !== ef && (Lf = St(this, ef, this[Ef], tf)), void 0 !== If?.[of] && ef?.remove(If[of]), this.$items.delete(ff), Lf || this.journal.snapshot(tf, If), !0
        }
        return this.journal.snapshot(tf, If), bf.delete(tf), this.$items.delete(ff)
      }
      clear() {
        const ff = this[of];
        ff.discard(), ff.forEachChild(((tf, If) => {
          ff.root?.remove(tf)
        })), this.journal.reset(), this.$items.clear(), ff.operation(ef.CLEAR)
      } [Jf]() {
        const ff = this[of];
        if (ff.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ff => ff?.[Jf]?.())), this.$items.clear(), this.journal.reset(), ff.recycle(), this[Ef] = void 0
      }
      has(ff) {
        return this.$items.has(ff)
      }
      forEach(ff) {
        this.$items.forEach(ff)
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
        this[of].pause()
      }
      resumeTracking() {
        this[of].resume()
      }
      untracked(ff) {
        return this[of].untracked(ff)
      }
      get isTrackingPaused() {
        return this[of].paused
      }
      setIndex(ff, tf) {
        this.journal.setIndex(ff, tf)
      }
      getIndex(ff) {
        return this.journal.keyOf(ff)
      } [zf](ff) {
        const tf = this.journal.keyOf(ff);
        return void 0 !== tf ? this.$items.get(tf) : void 0
      } [uf](ff) {
        const tf = this.journal.keyOf(ff);
        void 0 !== tf && (this.$items.delete(tf), this.journal.keyByIndex.delete(ff))
      } [Xf](ff, tf, If) {
        let bf = null;
        if (this.$items.forEach(((ef, Lf) => {
            ff.has(Lf) ? If(ef) : ((bf ??= new Set).add(Lf), tf(ef, Lf))
          })), null !== bf) {
          bf.forEach((ff => {
            this.$items.delete(ff), delete this.journal.indexByKey[ff]
          }));
          const ff = [];
          this.journal.keyByIndex.forEach(((tf, If) => {
            bf.has(tf) && ff.push(If)
          }));
          for (let tf = 0; tf < ff.length; tf++) this.journal.keyByIndex.delete(ff[tf])
        }
      } [Uf]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ff) {
        Pt(this, ff)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ff => {
          let [tf, If] = ff;
          return [tf, "function" === typeof If.toJSON ? If.toJSON() : If]
        })))
      }
      clone(ff) {
        let tf;
        return ff ? tf = Object.assign(new Eb, this) : (tf = new Eb, this.forEach(((ff, If) => {
          ff[of] ? tf.set(If, ff.clone()) : tf.set(If, ff)
        }))), tf
      }
    }
    Kt("map", {
      constructor: Eb
    });
    class ab {
      [of];
      [Ef];
      [Cf];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ff) {
        (this._stream ??= Qt()).maxPerTick = ff
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ff) {
        (this._stream ??= Qt()).priority = ff
      }
      static[df] = hI;
      static[sf] = HI;
      static COLLECTION_KIND = qI;
      static[Df](ff, tf, If) {
        return !If || "string" === typeof ff[Cf] || If.isChangeTreeVisible((ff[zf](tf) ?? ff.deletedItems[tf])[of])
      }
      static is(ff) {
        return void 0 !== ff.collection
      }
      constructor(ff) {
        Object.defineProperty(this, of, {
          value: new VI(this),
          enumerable: !1,
          writable: !0
        }), this[Cf] = void 0, ff && ff.forEach((ff => this.add(ff)))
      }
      static initializeForDecoder() {
        const ff = Object.create(ab.prototype);
        return ff.$items = new Map, ff.deletedItems = {}, ff.$refId = 0, ff[Cf] = void 0, RI(ff), ff
      }
      add(ff) {
        const tf = this.$refId++,
          If = this[of];
        return this.$items.set(tf, ff), If.isStreamCollection ? void 0 !== If.root && At(this, If.root, tf) : If.change(tf), void 0 !== ff[of] && ff[of].setParent(this, If.root, tf), tf
      }
      at(ff) {
        const tf = Array.from(this.$items.keys())[ff];
        return this.$items.get(tf)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ff) {
        const tf = this.$items.entries();
        let If, bf;
        for (;
          (bf = tf.next()) && !bf.done;)
          if (ff === bf.value[1]) {
            If = bf.value[0];
            break
          } if (void 0 === If) return !1;
        const ef = this[of];
        if (ef.isStreamCollection) {
          const ff = ef.root,
            tf = this.$items.get(If);
          return void 0 !== ff && St(this, ff, this[Ef], If), void 0 !== tf?.[of] && ff?.remove(tf[of]), this.deletedItems[If] = tf, this.$items.delete(If)
        }
        return this.deletedItems[If] = ef.delete(If), this.$items.delete(If)
      }
      clear() {
        const ff = this[of];
        ff.discard(), ff.forEachChild(((tf, If) => {
          ff.root?.remove(tf)
        })), this.$items.clear(), ff.operation(ef.CLEAR)
      } [Jf]() {
        const ff = this[of];
        if (ff.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ff => ff?.[Jf]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ff.recycle(), this[Ef] = void 0
      }
      has(ff) {
        return Array.from(this.$items.values()).some((tf => tf === ff))
      }
      forEach(ff) {
        this.$items.forEach(((tf, If, bf) => ff(tf, If, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[of].pause()
      }
      resumeTracking() {
        this[of].resume()
      }
      untracked(ff) {
        return this[of].untracked(ff)
      }
      get isTrackingPaused() {
        return this[of].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ff, tf) {}
      getIndex(ff) {
        return ff
      } [zf](ff) {
        return this.$items.get(ff)
      } [uf](ff) {
        this.$items.delete(ff)
      } [Xf](ff, tf, If) {
        let bf = null;
        if (this.$items.forEach(((ef, Lf) => {
            ff.has(Lf) ? If(ef) : ((bf ??= []).push(Lf), tf(ef, Lf))
          })), null !== bf)
          for (let ef = 0; ef < bf.length; ef++) this[uf](bf[ef])
      } [Uf]() {
        for (const ff in this.deletedItems) delete this.deletedItems[ff]
      }
      _dropView(ff) {
        Pt(this, ff)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ff = [];
        return this.forEach(((tf, If) => {
          ff.push("function" === typeof tf.toJSON ? tf.toJSON() : tf)
        })), ff
      }
      clone(ff) {
        let tf;
        return ff ? tf = Object.assign(new ab, this) : (tf = new ab, this.forEach((ff => {
          ff[of] ? tf.add(ff.clone()) : tf.add(ff)
        }))), tf
      }
    }
    Kt("collection", {
      constructor: ab
    });
    class db {
      [of];
      [Ef];
      [Cf];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ff) {
        (this._stream ??= Qt()).maxPerTick = ff
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ff) {
        (this._stream ??= Qt()).priority = ff
      }
      static[df] = hI;
      static[sf] = HI;
      static COLLECTION_KIND = WI;
      static[Df](ff, tf, If) {
        return !If || "string" === typeof ff[Cf] || If.isVisible((ff[zf](tf) ?? ff.deletedItems[tf])[of])
      }
      static is(ff) {
        return void 0 !== ff.set
      }
      constructor(ff) {
        Object.defineProperty(this, of, {
          value: new VI(this),
          enumerable: !1,
          writable: !0
        }), this[Cf] = void 0, ff && ff.forEach((ff => this.add(ff)))
      }
      static initializeForDecoder() {
        const ff = Object.create(db.prototype);
        return ff.$items = new Map, ff.deletedItems = {}, ff.$refId = 0, ff[Cf] = void 0, RI(ff), ff
      }
      add(ff) {
        if (this.has(ff)) return !1;
        const tf = this.$refId++,
          If = this[of];
        return this.$items.set(tf, ff), If.isStreamCollection ? void 0 !== If.root && At(this, If.root, tf) : If.change(tf, ef.ADD), void 0 !== ff[of] && ff[of].setParent(this, If.root, tf), tf
      }
      entries() {
        return this.$items.entries()
      }
      delete(ff) {
        const tf = this.$items.entries();
        let If, bf;
        for (;
          (bf = tf.next()) && !bf.done;)
          if (ff === bf.value[1]) {
            If = bf.value[0];
            break
          } if (void 0 === If) return !1;
        const ef = this[of];
        if (ef.isStreamCollection) {
          const ff = ef.root,
            tf = this.$items.get(If);
          return void 0 !== ff && St(this, ff, this[Ef], If), void 0 !== tf?.[of] && ff?.remove(tf[of]), this.deletedItems[If] = tf, this.$items.delete(If)
        }
        return this.deletedItems[If] = ef.delete(If), this.$items.delete(If)
      }
      clear() {
        const ff = this[of];
        ff.discard(), this.$items.clear(), ff.operation(ef.CLEAR)
      } [Jf]() {
        const ff = this[of];
        if (ff.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ff => ff?.[Jf]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ff.recycle(), this[Ef] = void 0
      }
      has(ff) {
        const tf = this.$items.values();
        let If, bf = !1;
        for (;
          (If = tf.next()) && !If.done;)
          if (ff === If.value) {
            bf = !0;
            break
          } return bf
      }
      forEach(ff) {
        this.$items.forEach(((tf, If, bf) => ff(tf, If, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[of].pause()
      }
      resumeTracking() {
        this[of].resume()
      }
      untracked(ff) {
        return this[of].untracked(ff)
      }
      get isTrackingPaused() {
        return this[of].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ff, tf) {}
      getIndex(ff) {
        return ff
      } [zf](ff) {
        return this.$items.get(ff)
      } [uf](ff) {
        this.$items.delete(ff)
      } [Xf](ff, tf, If) {
        let bf = null;
        if (this.$items.forEach(((ef, Lf) => {
            ff.has(Lf) ? If(ef) : ((bf ??= []).push(Lf), tf(ef, Lf))
          })), null !== bf)
          for (let ef = 0; ef < bf.length; ef++) this[uf](bf[ef])
      } [Uf]() {
        for (const ff in this.deletedItems) delete this.deletedItems[ff]
      }
      _dropView(ff) {
        Pt(this, ff)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ff = [];
        return this.forEach(((tf, If) => {
          ff.push("function" === typeof tf.toJSON ? tf.toJSON() : tf)
        })), ff
      }
      clone(ff) {
        let tf;
        return ff ? tf = Object.assign(new db, this) : (tf = new db, this.forEach((ff => {
          ff[of] ? tf.add(ff.clone()) : tf.add(ff)
        }))), tf
      }
    }
    Kt("set", {
      constructor: db
    });
    class cb {
      [of];
      [Ef];
      [Cf];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ff) {
        (this._stream ??= Qt()).maxPerTick = ff
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ff) {
        (this._stream ??= Qt()).priority = ff
      }
      static $isStream = !0;
      static[df] = hI;
      static[sf] = HI;
      static COLLECTION_KIND = gI;
      static[Df](ff, tf, If) {
        if (!If) return !0;
        const bf = ff[zf](tf);
        return void 0 !== bf && If.isVisible(bf[of])
      }
      static is(ff) {
        return ff && void 0 !== ff.stream
      }
      constructor() {
        Object.defineProperty(this, of, {
          value: new VI(this),
          enumerable: !1,
          writable: !0
        }), this[Cf] = void 0
      }
      static initializeForDecoder() {
        const ff = Object.create(cb.prototype);
        return ff.$items = new Map, ff.$nextPosition = 0, ff._itemIndex = new Map, ff[Cf] = void 0, RI(ff), ff
      }
      add(ff) {
        if (this._itemIndex.has(ff)) return -1;
        const tf = this.$nextPosition++;
        this.$items.set(tf, ff), this._itemIndex.set(ff, tf);
        const If = this[of].root;
        return void 0 !== ff[of] && ff[of].setParent(this, If, tf), void 0 !== If && At(this, If, tf), tf
      }
      remove(ff) {
        const tf = this._itemIndex.get(ff);
        if (void 0 === tf) return !1;
        this._itemIndex.delete(ff), this.$items.delete(tf);
        const If = this[of].root;
        return void 0 !== If && (St(this, If, this[Ef], tf), void 0 !== ff[of] && If.remove(ff[of])), !0
      }
      has(ff) {
        return this._itemIndex.has(ff)
      }
      clear() {
        const ff = this[of].root;
        if (void 0 !== ff) {
          ! function(ff, tf, If) {
            const bf = ff._stream;
            if (void 0 !== bf) {
              bf.broadcastPending.clear();
              for (const ff of bf.sentBroadcast) bf.broadcastDeletes.add(ff);
              bf.sentBroadcast.clear(), tf.forEachActiveView((ff => {
                bf.pendingByView.get(ff.id)?.clear();
                const tf = bf.sentByView.get(ff.id);
                if (void 0 !== tf && tf.size > 0) {
                  let bf = ff.changes.get(If);
                  void 0 === bf && (bf = new Map, ff.changes.set(If, bf));
                  for (const ff of tf) bf.set(ff, ef.DELETE);
                  tf.clear()
                }
              }))
            }
          }(this, ff, this[Ef]);
          for (const tf of this.$items.values()) void 0 !== tf[of] && ff.remove(tf[of])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ff) {
        for (const [tf, If] of this.$items) ff(If, tf, this)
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
      setIndex(ff, tf) {}
      getIndex(ff) {
        return ff
      } [zf](ff) {
        return this.$items.get(ff)
      } [uf](ff) {
        const tf = this.$items.get(ff);
        void 0 !== tf && (this._itemIndex.delete(tf), this.$items.delete(ff))
      } [Xf]() {} [Uf]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ff = [];
        return this.forEach((tf => {
          ff.push("function" === typeof tf?.toJSON ? tf.toJSON() : tf)
        })), ff
      }
      clone(ff) {
        if (ff) {
          return Object.assign(new cb, this)
        }
        const tf = new cb;
        return tf.maxPerTick = this.maxPerTick, this.forEach((ff => {
          tf.add("function" === typeof ff?.clone ? ff.clone() : ff)
        })), tf
      }
      _dropView(ff) {
        Pt(this, ff)
      }
      _unregister() {}
    }
    Kt("stream", {
      constructor: cb
    });
    class sb {
      [Of] = !0;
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
      constructor(ff) {
        this._type = ff
      }
      default (ff) {
        return this._default = ff, this._hasDefault = !0, this
      }
      view(ff) {
        return this._view = ff ?? -1, this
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
        const ff = this._type;
        if (ff && "object" === typeof ff && void 0 !== ff.array) throw new Error(Bt);
        return this._stream = !0, this
      }
      priority(ff) {
        return this._streamPriority = ff, this
      }
      deprecated() {
        let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ff, this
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

    function Db(ff) {
      return null != ff && !0 === ff[Of]
    }

    function zb(ff) {
      return () => new sb(ff)
    }

    function ub(ff) {
      if (Db(ff)) {
        const tf = ff._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof tf?`use the type name instead: t.array("${tf}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ff
    }

    function Xb(ff) {
      return new sb({
        quantized: mt(ff)
      })
    }
    const ob = Object.freeze({
        string: zb("string"),
        number: zb("number"),
        boolean: zb("boolean"),
        int8: zb("int8"),
        uint8: zb("uint8"),
        int16: zb("int16"),
        uint16: zb("uint16"),
        int32: zb("int32"),
        uint32: zb("uint32"),
        int64: zb("int64"),
        uint64: zb("uint64"),
        float32: zb("float32"),
        float64: zb("float64"),
        bigint64: zb("bigint64"),
        biguint64: zb("biguint64"),
        ref: ff => new sb(ff),
        array: ff => new sb({
          array: ub(ff)
        }),
        map: ff => new sb({
          map: ub(ff)
        }),
        set: ff => new sb({
          set: ub(ff)
        }),
        collection: ff => new sb({
          collection: ub(ff)
        }),
        stream: ff => {
          const tf = new sb({
            stream: ub(ff)
          });
          return tf._stream = !0, tf
        },
        quantized: Xb,
        angle: ff => Xb({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ff?.bits ?? 16
        })
      }),
      Cb = -1;

    function wb(ff) {
      return Zt.register(ff), ff
    }

    function Ub() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cb;
      return function(tf, If) {
        const bf = pt.initialize(tf.constructor);
        pt.setTag(bf, If, ff)
      }
    }

    function Jb(ff, tf) {
      const If = pt.initialize(ff.constructor);
      pt.setUnreliable(If, tf)
    }

    function rb(ff, tf) {
      const If = pt.initialize(ff.constructor);
      pt.setPatchOnly(If, tf)
    }

    function Tb(ff, tf) {
      const If = pt.initialize(ff.constructor);
      pt.setFullStateOnly(If, tf)
    }

    function Ob(ff, tf) {
      return function(If, bf) {
        const ef = If.constructor;
        if (!ff) throw new Error(`${ef.name}: @type() reference provided for "${bf}" is undefined. Make sure you don't have any circular dependencies.`);
        ff = it(ff, `${ef.name}.${bf}`), Zt.register(ef);
        const Lf = Object.getPrototypeOf(ef)[Symbol.metadata],
          nf = pt.initialize(ef);
        let Ef = nf[bf];
        if (void 0 !== nf[Ef]) {
          if (nf[Ef].deprecated) return;
          if (void 0 !== nf[Ef].type) {
            const ff = new Error(`@colyseus/schema: Duplicate '${bf}' definition on '${ef.name}'.\nCheck @type() annotation`);
            throw new Error(`${ff.message} ${ff.stack.split("\n")[4].trim()}`)
          }
        } else Ef = nf[Bf] ?? (Lf && Lf[Bf]) ?? -1, Ef++;
        if (tf && tf.manual) pt.addField(nf, Ef, bf, ff, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: tf,
            childType: If
          } = xt(ff);
          pt.addField(nf, Ef, bf, ff, Kb(bf, Ef, If, tf))
        }
        nf[kf][bf] && Object.defineProperty(If, bf, nf[kf][bf]), ("string" === typeof ff || ht(ff)) && (nf[lf] || Object.defineProperty(nf, lf, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), nf[lf][Ef] = "string" === typeof ff ? bt[ff] : Gt(ff.quantized))
      }
    }
    const kb = {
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

    function Kb(ff, tf, If, bf) {
      let Lf;
      return Lf = bf ? function(ff, tf, If, bf) {
        const Lf = bf.constructor === Lb,
          nf = bf.constructor === Eb;
        return function(ff) {
          const bf = this[Tf],
            Ef = bf[tf];
          if (ff !== Ef) {
            if (void 0 !== ff && null !== ff) {
              if (!Lf || ff instanceof Lb)
                if (!nf || ff instanceof Eb) ff[Cf] = If;
                else {
                  const tf = new Eb;
                  if (tf[Cf] = If, ff instanceof Map) ff.forEach(((ff, If) => tf.set(If, ff)));
                  else
                    for (const If in ff) tf.set(If, ff[If]);
                  ff = tf
                }
              else {
                const tf = new Lb;
                tf[Cf] = If, tf.push(...ff), ff = tf
              }
              const bf = this[of],
                df = this.constructor;
              void 0 !== Ef && null !== Ef && Ef[of] ? (bf.root?.remove(Ef[of]), df[af](bf, tf, ef.DELETE_AND_ADD)) : df[af](bf, tf, ef.ADD), ff[of]?.setParent(this, bf.root, tf)
            } else void 0 !== Ef && null !== Ef && this[of].delete(tf);
            bf[tf] = ff
          }
        }
      }(0, tf, If, bf) : "string" === typeof If ? function(ff, tf, If) {
        const bf = kb[If],
          Lf = "string" === If,
          nf = "boolean" === If;
        return function(If) {
          const Ef = this[Tf],
            df = Ef[tf];
          if (If !== df) {
            if (void 0 !== If && null !== If) {
              if (!nf && void 0 !== bf && typeof If !== bf && (!Lf || null !== If)) {
                const tf = If && If.constructor ? ` (${If.constructor.name})` : "";
                throw new tb(`a '${bf}' was expected, but '${JSON.stringify(If)}'${tf} was provided in ${this.constructor.name}#${ff}`)
              }
              this.constructor[af](this[of], tf, ef.ADD)
            } else void 0 !== df && null !== df && this[of].delete(tf);
            Ef[tf] = If
          }
        }
      }(ff, tf, If) : ht(If) ? function(ff, tf, If) {
        return function(bf) {
          const Lf = this[Tf],
            nf = Lf[tf];
          if (void 0 !== bf && null !== bf) {
            if ("number" !== typeof bf) throw new tb(`a 'number' was expected, but '${JSON.stringify(bf)}' was provided in ${this.constructor.name}#${ff}`);
            if ((bf = Nt(If, vt(If, bf))) === nf) return;
            this.constructor[af](this[of], tf, ef.ADD)
          } else {
            if (bf === nf) return;
            void 0 !== nf && null !== nf && this[of].delete(tf)
          }
          Lf[tf] = bf
        }
      }(ff, tf, If.quantized) : function(ff, tf, If) {
        return function(bf) {
          const Lf = this[Tf],
            nf = Lf[tf];
          if (bf !== nf) {
            if (void 0 !== bf && null !== bf) {
              Ib(bf, If, this, ff);
              const Lf = this[of],
                Ef = this.constructor;
              void 0 !== nf && null !== nf && nf[of] ? (Lf.root?.remove(nf[of]), Ef[af](Lf, tf, ef.DELETE_AND_ADD)) : Ef[af](Lf, tf, ef.ADD), bf[of]?.setParent(this, Lf.root, tf)
            } else void 0 !== nf && null !== nf && this[of].delete(tf);
            Lf[tf] = bf
          }
        }
      }(ff, tf, If), {
        get: function() {
          return this[Tf][tf]
        },
        set: Lf,
        enumerable: !0,
        configurable: !0
      }
    }

    function lb() {
      let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(tf, If) {
        const bf = pt.initialize(tf.constructor);
        pt.setDeprecated(bf, If), ff && (bf[kf] ??= {}, bf[kf][If] = {
          get: function() {
            throw new Error(`${If} is deprecated.`)
          },
          set: function(ff) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(tf, If, bf[kf][If]))
      }
    }
    let Bb = !1;

    function Qb(ff, tf, If) {
      Bb || (Bb = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let bf in tf) Ob(tf[bf], If)(ff.prototype, bf);
      return ff
    }

    function Yb(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Sb;
      if (null == ff || "object" !== typeof ff) throw new Error(`schema(): first argument must be a fields object (got ${typeof ff}).`);
      const bf = {},
        ef = {},
        Lf = {},
        nf = {},
        Ef = (ff, tf) => {
          if (tf.hasDefault)((ff, tf) => {
            "function" === typeof tf ? nf[ff] = tf : tf && "function" === typeof tf.clone ? nf[ff] = () => tf.clone() : Lf[ff] = tf
          })(ff, tf.default);
          else if (!tf.optional) {
            const If = function(ff) {
              if (ff && "object" === typeof ff) {
                if (void 0 !== ff.array) return () => new Lb;
                if (void 0 !== ff.map) return () => new Eb;
                if (void 0 !== ff.set) return () => new db;
                if (void 0 !== ff.collection) return () => new ab;
                if (void 0 !== ff.stream) return () => new cb
              } else if ("function" === typeof ff && Sb.is(ff) && (!ff.prototype.initialize || 0 === ff.prototype.initialize.length)) return () => new ff
            }(tf.type);
            If && (nf[ff] = If)
          }
        },
        af = {},
        df = [],
        sf = [],
        Df = {},
        zf = [],
        uf = [],
        Xf = {},
        of = [];
      for (const Tf in ff) {
        const If = ff[Tf],
          Lf = `schema(${tf?`'${tf}'`:""}): field '${Tf}'`;
        if (Db(If)) {
          const ff = If.toDefinition();
          if (ff.noSync) {
            if (void 0 !== ff.view || ff.unreliable || ff.patchOnly || ff.fullStateOnly || ff.stream) throw new Error(`${Lf} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            Ef(Tf, ff);
            continue
          }
          if (ff.patchOnly && ff.fullStateOnly) throw new Error(`${Lf} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const tf = it(ff.type, Lf);
          if ("function" === typeof tf && !Sb.is(tf)) throw new Error(`${Lf} is a synced ref to non-Schema class '${tf.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          bf[Tf] = tf, void 0 !== ff.view && (af[Tf] = ff.view), ff.unreliable && df.push(Tf), ff.patchOnly && sf.push(Tf), ff.deprecated && (Df[Tf] = ff.deprecatedThrows), ff.fullStateOnly && zf.push(Tf), ff.stream && uf.push(Tf), void 0 !== ff.streamPriority && (Xf[Tf] = ff.streamPriority), ff.optional && of.push(Tf), Ef(Tf, ff)
        } else {
          if ("function" !== typeof If) throw new Error(`${Lf} must be a t.* builder, Schema subclass, or method (got ${typeof If}).`);
          Sb.is(If) ? (bf[Tf] = If, If.prototype.initialize && 0 !== If.prototype.initialize.length || (nf[Tf] = () => new If)) : ef[Tf] = If
        }
      }
      const Cf = ff => {
          for (const tf in Lf) ff[tf] = Lf[tf];
          for (const tf in nf) ff[tf] = nf[tf]()
        },
        wf = () => {
          const ff = {};
          return Cf(ff), ff
        },
        Uf = "function" === typeof ef.initialize,
        Jf = ef.initialize ?? If._initialize,
        rf = class extends If {
          constructor() {
            for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
            const ef = tf[0];
            void 0 === ef ? (super(), Cf(this)) : super(Object.assign(wf(), Uf ? (ff => {
              const tf = Object.keys(bf),
                If = {};
              for (const bf in ff) tf.includes(bf) || (If[bf] = ff[bf]);
              return If
            })(ef) : ef)), Jf && new.target === rf && Jf.apply(this, tf)
          }
        };
      tf && Object.defineProperty(rf, "name", {
        value: tf
      }), pt.setFields(rf, bf), rf._getDefaultValues = wf, rf._initialize = Jf, Object.assign(rf.prototype, ef);
      for (const Tf in af) Ub(af[Tf])(rf.prototype, Tf);
      for (const Tf of df) Jb(rf.prototype, Tf);
      for (const Tf of sf) rb(rf.prototype, Tf);
      for (const Tf in Df) lb(Df[Tf])(rf.prototype, Tf);
      if (zf.length > 0 || uf.length > 0) {
        const ff = rf[Symbol.metadata];
        for (const tf of zf) pt.setFullStateOnly(ff, tf);
        for (const tf of uf) pt.setStream(ff, tf);
        for (const tf in Xf) pt.setStreamPriority(ff, tf, Xf[tf])
      }
      if (of.length > 0) {
        const ff = rf[Symbol.metadata];
        for (const tf of of) ff[ff[tf]].optional = !0
      }
      return rf.extend = (ff, tf) => Yb(ff, tf, rf), rf
    }

    function Ab(ff) {
      const tf = ff[of].root,
        If = {
          ops: {},
          refs: []
        };
      let bf = tf.changes.next;
      for (; bf;) {
        const ff = bf.changeTree;
        void 0 !== ff ? (If.refs.push(`refId#${ff.ref[Ef]}`), ff.forEach(((ff, tf) => {
          if (ff < 0 || !tf) return;
          const bf = ef[tf];
          If.ops[bf] || (If.ops[bf] = 0), If.ops[bf]++
        })), bf = bf.next) : bf = bf.next
      }
      return If
    }
    class Sb {
      static[df] = yI;
      static[sf] = FI;
      [Ef];
      [Tf];
      static initialize(ff) {
        Object.defineProperty(ff, of, {
          value: new VI(ff),
          enumerable: !1,
          writable: !0
        }), ff[Tf] = []
      }
      static initializeForDecoder() {
        const ff = Object.create(this.prototype);
        return RI(ff), ff[Tf] = [], ff
      }
      static reset(ff) {
        const tf = ff?.[of];
        if (void 0 === tf || "function" !== typeof tf.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== tf.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ff.constructor.name}) with multiple parents.`);
        ff[Jf]()
      } [Jf]() {
        const ff = this.constructor[Symbol.metadata],
          tf = ff?.[Qf] ?? [],
          If = this[Tf];
        for (let bf = 0; bf < tf.length; bf++) {
          const ff = If[tf[bf]];
          ff?.[Jf]?.()
        }
        this[of].recycle(), this[Ef] = void 0
      }
      static is(ff) {
        const tf = ff[Symbol.metadata];
        return "object" === typeof tf && null !== tf
      }
      static isSchema(ff) {
        return "function" === typeof ff?.assign
      }
      static[af](ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ef.ADD;
        ff.change(tf, If)
      }
      static[Df](ff, tf, If) {
        const bf = ff.constructor[Symbol.metadata],
          ef = bf[tf]?.tag;
        return void 0 === If ? void 0 === ef : void 0 === ef || (ef === Cb ? If.isChangeTreeVisible(ff[of]) : If.hasTagOnTree(ff[of], ef))
      }
      constructor(ff) {
        Sb.initialize(this), ff && Sb.assignProps(this, ff)
      }
      assign(ff) {
        return Sb.assignProps(this, ff), this
      }
      static assignProps(ff, tf) {
        const If = ff.constructor[Symbol.metadata];
        if (If && void 0 !== If[Bf])
          for (let ef = 0; ef <= If[Bf]; ef++) {
            const bf = If[ef];
            if (!bf) continue;
            const Lf = tf[bf.name];
            void 0 !== Lf && (ff[bf.name] = Lf)
          }
        const bf = Object.keys(tf);
        for (let ef = 0; ef < bf.length; ef++) {
          const Lf = bf[ef];
          If && void 0 !== If[Lf] || (ff[Lf] = tf[Lf])
        }
      }
      restore(ff) {
        const tf = this.constructor[Symbol.metadata];
        for (const If in tf) {
          const bf = tf[If],
            ef = bf.name,
            Lf = bf.type,
            nf = ff[ef];
          if (void 0 !== nf && null !== nf)
            if ("string" === typeof Lf) this[ef] = nf;
            else if (Sb.is(Lf)) {
            const ff = new Lf;
            ff.restore(nf), this[ef] = ff
          } else if ("object" === typeof Lf) {
            const ff = Object.keys(Lf)[0],
              tf = Lf[ff];
            if ("map" === ff) {
              const ff = this[ef];
              for (const If in nf)
                if (Sb.is(tf)) {
                  const bf = new tf;
                  bf.restore(nf[If]), ff.set(If, bf)
                } else ff.set(If, nf[If])
            } else if ("array" === ff) {
              const ff = this[ef];
              for (let If = 0; If < nf.length; If++)
                if (Sb.is(tf)) {
                  const bf = new tf;
                  bf.restore(nf[If]), ff.push(bf)
                } else ff.push(nf[If])
            }
          }
        }
        return this
      }
      setDirty(ff, tf) {
        const If = this.constructor[Symbol.metadata];
        this[of].change(If[If[ff]].index, tf)
      }
      pauseTracking() {
        this[of].pause()
      }
      resumeTracking() {
        this[of].resume()
      }
      untracked(ff) {
        return this[of].untracked(ff)
      }
      get isTrackingPaused() {
        return this[of].paused
      }
      clone() {
        const ff = Object.create(this.constructor.prototype);
        Sb.initialize(ff);
        const tf = this.constructor[Symbol.metadata];
        for (const If in tf) {
          const bf = tf[If].name;
          "object" === typeof this[bf] && "function" === typeof this[bf]?.clone ? ff[bf] = this[bf].clone() : ff[bf] = this[bf]
        }
        return ff
      }
      toJSON() {
        const ff = {},
          tf = this.constructor[Symbol.metadata];
        for (const If in tf) {
          const bf = tf[If],
            ef = bf.name;
          bf.deprecated || null === this[ef] || "undefined" === typeof this[ef] || (ff[ef] = "function" === typeof this[ef].toJSON ? this[ef].toJSON() : this[ef])
        }
        return ff
      }
      discardAllChanges() {
        this[of].discardAll()
      } [zf](ff) {
        return this[this.constructor[Symbol.metadata][ff].name]
      } [uf](ff) {
        this[this.constructor[Symbol.metadata][ff].name] = void 0
      }
      static debugRefIds(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          bf = arguments.length > 3 ? arguments[3] : void 0,
          ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const Lf = tf ? ` - ${JSON.stringify(ff.toJSON())}` : "",
          nf = ff[of],
          af = ff[Ef],
          df = bf ? bf.root.refCount[af] : nf.refCount,
          sf = df > 1 ? ` [\xd7${df}]` : "";
        let Df = `${function(ff){return new Array(ff).fill(0).map(((tf,If)=>If===ff-1?"\u2514\u2500 ":"   ")).join("")}(If)}${ef}${ff.constructor.name} (refId: ${af})${sf}${Lf}\n`;
        return nf.forEachChild(((ef, Lf) => {
          let nf = Lf;
          "number" === typeof Lf && ff.$indexes && (nf = ff.$indexes.get(Lf) ?? Lf);
          const Ef = void 0 !== ff.forEach && void 0 !== nf ? `["${nf}"]: ` : "";
          Df += this.debugRefIds(ef.ref, tf, If + 1, bf, Ef)
        })), Df
      }
      static debugRefIdEncodingOrder(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const If = [],
          bf = ff[of];
        if ("changes" === tf) {
          let ff = bf.root.changes?.next;
          for (; ff;) ff.changeTree && If.push(ff.changeTree.ref[Ef]), ff = ff.next;
          return If
        }
        const ef = "allFilteredChanges" === tf,
          Lf = new Set,
          nf = ff => {
            Lf.has(ff) || (Lf.add(ff), ff.isFiltered === ef && If.push(ff.ref[Ef]), ff.forEachChild(((ff, tf) => nf(ff))))
          };
        return nf(bf), If
      }
      static debugRefIdsFromDecoder(ff) {
        return this.debugRefIds(ff.state, !1, 0, ff)
      }
      static debugChanges(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const If = ff[of],
          bf = tf ? "allChanges" : "changes";
        let Lf = `${ff.constructor.name} (${ff[Ef]}) -> .${bf}:\n`;
        return tf ? If.forEachLive((ff => {
          Lf += `- [${ff}]: ADD (${JSON.stringify(If.getValue(Number(ff),!0))})\n`
        })) : If.forEach(((ff, tf) => {
          ff < 0 || !tf || (Lf += `- [${ff}]: ${ef[tf]} (${JSON.stringify(If.getValue(Number(ff),!1))})\n`)
        })), Lf
      }
    }
    Lf(Sb);
    const Vb = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class jb {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ff = {};
        for (const tf in this.changeTrees) ff[tf] = this.changeTrees[tf].refCount;
        return ff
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
      enqueueFilterRefresh(ff) {
        this.types.hasFilters && (ff.flags & AI || (ff.flags |= AI, this.pendingFilterRefresh.push(ff)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ff) {
        this._freeViewIds.push(ff)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ff) {
        this.activeViews.set(ff.id, new WeakRef(ff))
      }
      unregisterView(ff) {
        this.activeViews.delete(ff.id);
        const tf = ff.id;
        for (const If of this.streamTrees) If._dropView(tf)
      }
      forEachActiveView(ff) {
        for (const [tf, If] of this.activeViews) {
          const bf = If.deref();
          if (void 0 !== bf) ff(bf);
          else {
            this.activeViews.delete(tf);
            for (const ff of this.streamTrees) ff._dropView(tf)
          }
        }
      }
      registerStream(ff) {
        this.streamTrees.add(ff)
      }
      unregisterStream(ff) {
        this.streamTrees.delete(ff)
      }
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ff, this.nextUniqueId = tf
      }
      add(ff) {
        const tf = ff.ref;
        void 0 === tf[Ef] && (Vb.value = this.nextUniqueId++, Object.defineProperty(tf, Ef, Vb));
        const If = tf[Ef],
          bf = void 0 === this.changeTrees[If];
        bf && (this.changeTrees[If] = ff), ff.needsRestage && (ff.needsRestage = !1, ff.forEachLiveWithCtx(ff, LI));
        const ef = bf ? 0 : ff.refCount;
        return ff.refCount = ef + 1, ef > 0 && this.enqueueFilterRefresh(ff), bf
      }
      remove(ff) {
        const tf = ff.refCount - 1;
        if (tf <= 0) {
          if (ff.root = void 0, delete this.changeTrees[ff.ref[Ef]], ff.isStreamCollection) {
            const tf = ff.ref;
            tf._unregister?.(), this.unregisterStream(tf)
          }
          this.removeFromQueue(ff), this.removeFromUnreliableQueue(ff), ff.refCount = 0, ff.needsRestage = !0, ff.forEachChild(((tf, If) => {
            tf.removeParent(ff.ref) && (void 0 === tf.parentRef || tf.refCount > 0 ? this.remove(tf) : this.moveNextToParent(tf))
          }))
        } else ff.refCount = tf, this.enqueueFilterRefresh(ff), this.recursivelyMoveNextToParent(ff);
        return tf
      }
      recursivelyMoveNextToParent(ff) {
        this.moveNextToParent(ff), ff.forEachChild(((ff, tf) => this.recursivelyMoveNextToParent(ff)))
      }
      moveNextToParent(ff) {
        ff.changesNode && this._moveNextToParentInList(this.changes, ff, ff.changesNode, "changesNode"), ff.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ff, ff.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ff, tf, If, bf) {
        const ef = tf.parent;
        if (!ef || !ef[of]) return;
        const Lf = ef[of][bf];
        Lf && Lf !== If && (If.position > Lf.position || (If.prev ? If.prev.next = If.next : ff.next = If.next, If.next ? If.next.prev = If.prev : ff.tail = If.prev, If.prev = ff.tail, If.next = void 0, ff.tail.next = If, ff.tail = If, If.position = ff.nextPosition++))
      }
      enqueueChangeTree(ff) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff.changesNode) || (ff.changesNode = this._appendToList(this.changes, ff))
      }
      enqueueUnreliable(ff) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff.unreliableChangesNode) || (ff.unreliableChangesNode = this._appendToList(this.unreliableChanges, ff))
      }
      _appendToList(ff, tf) {
        const If = this._nodePool;
        let bf;
        return If.length > 0 ? (bf = If.pop(), bf.changeTree = tf, bf.next = void 0, bf.prev = void 0) : bf = {
          changeTree: tf,
          next: void 0,
          prev: void 0,
          position: 0
        }, ff.next ? (bf.prev = ff.tail, ff.tail.next = bf, ff.tail = bf) : (ff.nextPosition = 0, ff.next = bf, ff.tail = bf), bf.position = ff.nextPosition++, bf
      }
      releaseNode(ff) {
        ff.changeTree = void 0, ff.prev = void 0, ff.next = void 0, this._nodePool.push(ff)
      }
      removeFromQueue(ff) {
        return this._removeNode(this.changes, ff, ff.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ff) {
        return this._removeNode(this.unreliableChanges, ff, ff.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ff, tf, If, bf) {
        return !(!If || If.changeTree !== tf) && (If.prev ? If.prev.next = If.next : ff.next = If.next, If.next ? If.next.prev = If.prev : ff.tail = If.prev, tf[bf] = void 0, this.releaseNode(If), !0)
      }
    }

    function Rb(ff, tf) {
      if (-1 === tf || tf >= ff.length) return !1;
      const If = ff.length - 1;
      for (let bf = tf; bf < If; bf++) ff[bf] = ff[bf + 1];
      return ff.length = If, !0
    }

    function Pb(ff, tf, If) {
      const bf = ~If,
        ef = ff.changeTrees;
      for (const Lf in ef) {
        const ff = ef[Lf],
          If = ff.visibleViews;
        void 0 !== If && tf < If.length && (If[tf] &= bf);
        const nf = ff.subscribedViews;
        void 0 !== nf && tf < nf.length && (nf[tf] &= bf);
        const Ef = ff.tagViews;
        void 0 !== Ef && Ef.forEach((ff => {
          tf < ff.length && (ff[tf] &= bf)
        }))
      }
    }
    const yb = new FinalizationRegistry((ff => {
      let {
        root: tf,
        id: If,
        slot: bf,
        bit: ef
      } = ff;
      Pb(tf, bf, ef), tf.activeViews.delete(If);
      for (const Lf of tf.streamTrees) Lf._dropView(If);
      tf.releaseViewId(If)
    }));

    function mb(ff) {
      if (void 0 === ff) return "undefined";
      if (null === ff) return "null";
      const tf = typeof ff;
      return "string" === tf ? JSON.stringify(ff.length > 30 ? `${ff.slice(0,30)}\u2026` : ff) : "object" !== tf && "function" !== tf ? `${tf} ${String(ff)}` : Array.isArray(ff) ? `Array(${ff.length})` : ff.constructor?.name ?? "Object"
    }
    class hb {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ff, ff && (this.items = [])
      }
      _bindRoot(ff) {
        void 0 === this._root && (this._root = ff, this.id = ff.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ff.registerView(this), yb.register(this, {
          root: ff,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Pb(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), yb.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ff) {
        const tf = ff.visibleViews,
          If = this._slot;
        return void 0 !== tf && If < tf.length && 0 !== (tf[If] & this._bit)
      }
      markVisible(ff) {
        const tf = this._slot;
        let If = ff.visibleViews;
        for (void 0 === If && (If = ff.visibleViews = []); If.length <= tf;) If.push(0);
        If[tf] |= this._bit
      }
      unmarkVisible(ff) {
        const tf = ff.visibleViews;
        if (void 0 === tf) return;
        const If = this._slot;
        If < tf.length && (tf[If] &= ~this._bit)
      }
      isSubscribed(ff) {
        const tf = ff.subscribedViews,
          If = this._slot;
        return void 0 !== tf && If < tf.length && 0 !== (tf[If] & this._bit)
      }
      _setSubscribed(ff) {
        const tf = this._slot;
        let If = ff.subscribedViews;
        for (void 0 === If && (If = ff.subscribedViews = []); If.length <= tf;) If.push(0);
        If[tf] |= this._bit
      }
      _clearSubscribed(ff) {
        const tf = ff.subscribedViews;
        if (void 0 === tf) return;
        const If = this._slot;
        If < tf.length && (tf[If] &= ~this._bit)
      }
      hasTagOnTree(ff, tf) {
        const If = ff.tagViews;
        if (void 0 === If) return !1;
        const bf = this._slot,
          ef = this._bit;
        for (let Lf = tf; 0 !== Lf; Lf &= Lf - 1) {
          const ff = If.get(Lf & -Lf);
          if (void 0 !== ff && bf < ff.length && 0 !== (ff[bf] & ef)) return !0
        }
        return !1
      }
      addTag(ff, tf) {
        if (tf === Cb) return;
        let If = ff.tagViews;
        void 0 === If && (If = ff.tagViews = new Map);
        const bf = this._slot,
          ef = this._bit;
        for (let Lf = tf; Lf > 0; Lf &= Lf - 1) {
          const ff = Lf & -Lf;
          let tf = If.get(ff);
          for (void 0 === tf && (tf = [], If.set(ff, tf)); tf.length <= bf;) tf.push(0);
          tf[bf] |= ef
        }
      }
      removeTag(ff, tf) {
        if (tf === Cb) return;
        const If = ff.tagViews;
        if (void 0 === If) return;
        const bf = this._slot,
          ef = ~this._bit;
        for (let Lf = tf; Lf > 0; Lf &= Lf - 1) {
          const ff = If.get(Lf & -Lf);
          void 0 !== ff && bf < ff.length && (ff[bf] &= ef)
        }
      }
      removeAllTagsOnTree(ff) {
        const tf = ff.tagViews;
        if (void 0 === tf) return;
        const If = this._slot,
          bf = ~this._bit;
        tf.forEach((ff => {
          If < ff.length && (ff[If] &= bf)
        }))
      }
      add(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cb,
          If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ff, tf, If, !1)
      }
      _addImmediate(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cb;
        this._add(ff, tf, !0, !0)
      }
      _add(ff, tf, If, bf) {
        const Lf = ff?.[of];
        if (!Lf) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${mb(ff)}`), !1;
        const nf = Lf.parent;
        if (!nf && 0 !== ff[Ef]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${Lf.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== Lf.root && this._bindRoot(Lf.root);
        const af = nf?.[of];
        if (!bf && af?.isStreamCollection) return Rt(nf, this.id, Lf.parentIndex), !0;
        const df = ff.constructor[Symbol.metadata],
          sf = this.isVisible(Lf);
        if (!this.iterable || !If || sf && -1 !== this.items.indexOf(ff) || this.items.push(ff), this.markVisible(Lf), If && nf && this.addParentOf(Lf, tf), !bf && Lf.isStreamCollection) return !0;
        if (tf === Cb && Lf.isNew) return this._markSubtreeVisible(Lf, tf), !1;
        let Df = this.changes.get(ff[Ef]);
        void 0 === Df && (Df = new Map, this.changes.set(ff[Ef], Df));
        let zf = !1;
        const uf = Lf.encDescriptor.tags;
        if (Lf.forEachChild(((ff, If) => {
            const bf = uf[If];
            if (void 0 !== bf) {
              if (!(bf === Cb || tf !== Cb && 0 !== (bf & tf))) return
            }
            this.add(ff.ref, tf, !1) && (zf = !0)
          })), tf !== Cb) {
          this.addTag(Lf, tf);
          const ff = df?.[Af];
          if (void 0 !== ff)
            for (let If = tf; If > 0; If &= If - 1) ff[If & -If]?.forEach((ff => {
              Lf.getChange(ff) !== ef.DELETE && Df.set(ff, ef.ADD)
            }))
        }
        if ((tf === Cb || !sf) && (!Lf.isNew || zf))
          if (Lf.isArray && "string" !== typeof Lf.refTarget[Cf]) Lf.refTarget.items.length > 0 && (Df.set(-1, ef.ADD), zf = !0);
          else {
            const ff = Lf.encDescriptor.tags;
            Lf.forEachLive((If => {
              const bf = ff[If];
              (void 0 === bf || bf === Cb || tf !== Cb && 0 !== (bf & tf)) && (Df.set(If, ef.ADD), zf = !0)
            }))
          } return zf
      }
      _markSubtreeVisible(ff, tf) {
        const If = ff.encDescriptor.tags;
        ff.forEachChild(((ff, bf) => {
          const ef = If[bf];
          if (void 0 !== ef) {
            if (!(ef === Cb || tf !== Cb && 0 !== (ef & tf))) return
          }
          ff.isNew ? (this.markVisible(ff), this._markSubtreeVisible(ff, tf)) : this._add(ff.ref, tf, !1, !1)
        }))
      }
      addParentOf(ff, tf) {
        const If = ff.parent[of],
          bf = ff.parentIndex;
        this.isVisible(If) || this.markVisible(If);
        const Lf = If.parent?.[of];
        if (Lf && this.addParentOf(If, tf), If.hasFilteredFields && If.getChange(bf) !== ef.DELETE) {
          let Lf = this.changes.get(If.ref[Ef]);
          void 0 === Lf && (Lf = new Map, this.changes.set(If.ref[Ef], Lf));
          const nf = If.encDescriptor.tags[bf];
          void 0 !== nf && nf !== Cb && 0 !== (nf & tf) && this.addTag(If, tf), Lf.set(If.isArray ? ff : bf, ef.ADD)
        }
      }
      _touchAncestorsOf(ff) {
        let tf = ff.parent?.[of];
        if (void 0 === tf) return;
        const If = [];
        for (; void 0 !== tf;) {
          if (tf.hasFilteredFields) {
            const ff = tf.ref[Ef];
            if (this.changes.has(ff)) break;
            If.push(tf)
          }
          tf = tf.parent?.[of]
        }
        for (let bf = If.length - 1; bf >= 0; bf--) this.changes.set(If[bf].ref[Ef], new Map)
      }
      remove(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cb,
          If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const bf = ff?.[of];
        if (!bf) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${mb(ff)}`), this;
        const Lf = bf.parent?.[of];
        if (Lf?.isStreamCollection) return this.unmarkVisible(bf), this.iterable && !If && Rb(this.items, this.items.indexOf(ff)),
          function(ff, tf, If, bf, Lf) {
            const nf = ff._stream;
            if (void 0 === nf) return !1;
            const Ef = nf.pendingByView.get(tf);
            if (Ef?.has(bf)) return Ef.delete(bf), !1;
            const af = nf.sentByView.get(tf);
            if (af?.has(bf)) {
              af.delete(bf);
              let ff = Lf.get(If);
              return void 0 === ff && (ff = new Map, Lf.set(If, ff)), ff.set(bf, ef.DELETE), !0
            }
          }(bf.parent, this.id, bf.parent[Ef], bf.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(bf), this;
        if (bf.isStreamCollection) {
          this.unmarkVisible(bf), this.iterable && !If && Rb(this.items, this.items.indexOf(ff));
          const tf = bf.ref,
            Lf = tf._stream;
          if (void 0 !== Lf) {
            Lf.pendingByView.get(this.id)?.clear();
            const ff = Lf.sentByView.get(this.id);
            if (void 0 !== ff && ff.size > 0) {
              const If = tf[Ef];
              let bf = this.changes.get(If);
              void 0 === bf && (bf = new Map, this.changes.set(If, bf));
              for (const tf of ff) bf.set(tf, ef.DELETE);
              ff.clear()
            }
          }
          return this
        }
        this.unmarkVisible(bf), this.iterable && !If && Rb(this.items, this.items.indexOf(ff));
        const nf = bf.ref,
          af = nf.constructor[Symbol.metadata],
          df = nf[Ef];
        this._touchAncestorsOf(bf);
        let sf = this.changes.get(df);
        if (void 0 === sf && (sf = new Map, this.changes.set(df, sf)), tf === Cb) {
          const ff = bf.parent;
          if (ff && !pt.isValidInstance(ff) && bf.isFiltered) {
            const tf = Lf.isArray ? bf : bf.parentIndex,
              If = ff[Ef];
            let nf = this.changes.get(If);
            void 0 === nf ? (nf = new Map, this.changes.set(If, nf)) : nf.get(tf) === ef.ADD && this._dropPendingEntries(bf), nf.set(tf, ef.DELETE), this._recursiveDeleteVisibleChangeTree(bf)
          } else af?.[Yf]?.forEach((ff => this._removeViewField(bf, sf, ff)))
        } else {
          const ff = af?.[Af];
          if (void 0 !== ff)
            for (let If = tf; If > 0; If &= If - 1) ff[If & -If]?.forEach((ff => this._removeViewField(bf, sf, ff)))
        }
        return void 0 === tf ? this.removeAllTagsOnTree(bf) : this.removeTag(bf, tf), this
      }
      has(ff) {
        return this.isVisible(ff[of])
      }
      hasTag(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Cb;
        return this.hasTagOnTree(ff[of], tf)
      }
      subscribe(ff, tf) {
        const If = ff?.[of];
        if (!If) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${mb(ff)}`), this;
        if (void 0 === this._root && void 0 !== If.root && this._bindRoot(If.root), void 0 !== tf)
          if (If.isStreamCollection) {
            const If = Yt(ff);
            null === tf ? If.priorityByView?.delete(this.id) : (If.priorityByView ??= new Map).set(this.id, tf)
          } else {
            const tf = ff?.constructor?.name ?? "collection",
              bf = If.parent;
            if (void 0 === bf) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${tf} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ff = bf?.constructor?.[Symbol.metadata]?.[If.parentIndex]?.name,
                ef = ff ? `${bf.constructor.name}#${ff}` : tf;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${ef} is a ${tf}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(If)) return this;
        const bf = void 0 !== If.parent && !this.isVisible(If);
        if (bf ? (this.addParentOf(If, Cb), this._add(ff, Cb, !1, !1)) : this.markVisible(If), this._setSubscribed(If), If.isStreamCollection) {
          const tf = ff;
          If.forEachChild(((ff, If) => {
            Rt(tf, this.id, If)
          }))
        } else bf || If.forEachChild((ff => {
          this.markVisible(ff)
        }));
        return this
      }
      unsubscribe(ff) {
        const tf = ff?.[of];
        if (!tf) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${mb(ff)}`), this;
        if (!this.isSubscribed(tf)) return this;
        this._clearSubscribed(tf);
        const If = tf.ref[Ef];
        if (tf.isStreamCollection) {
          const tf = ff._stream;
          if (void 0 !== tf) {
            tf.pendingByView.get(this.id)?.clear();
            const ff = tf.sentByView.get(this.id);
            if (void 0 !== ff && ff.size > 0) {
              let tf = this.changes.get(If);
              void 0 === tf && (tf = new Map, this.changes.set(If, tf));
              for (const If of ff) tf.set(If, ef.DELETE);
              ff.clear()
            }
          }
        } else {
          const ff = tf.isArray;
          let bf = this.changes.get(If);
          tf.forEachChild(((tf, Lf) => {
            void 0 === bf && (bf = new Map, this.changes.set(If, bf)), bf.set(ff ? tf : Lf, ef.DELETE), this.unmarkVisible(tf)
          }))
        }
        return this.unmarkVisible(tf), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ff = 0, tf = this.items.length; ff < tf; ff++) this.remove(this.items[ff], Cb, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ff) {
        let tf = this.isVisible(ff);
        if (!tf && ff.isVisibilitySharedWithParent)
          if (this.isVisible(ff.parent[of])) this.markVisible(ff), tf = !0;
          else
            for (let If = ff.extraParents; void 0 !== If; If = If.next) {
              const bf = If.ref[of];
              if (bf.isFiltered && this.isVisible(bf)) {
                this.markVisible(ff), tf = !0;
                break
              }
            }
        return tf
      }
      _recursiveDeleteVisibleChangeTree(ff) {
        ff.forEachChild((ff => {
          this.unmarkVisible(ff), this._recursiveDeleteVisibleChangeTree(ff)
        }))
      }
      _dropPendingEntries(ff) {
        this.changes.delete(ff.ref[Ef]), ff.forEachChild((ff => this._dropPendingEntries(ff)))
      }
      _removeViewField(ff, tf, If) {
        const bf = tf.get(If) === ef.ADD;
        tf.set(If, ef.DELETE);
        const Lf = ff.ref[ff.encDescriptor.names[If]],
          nf = Lf?.[of];
        nf && (this.unmarkVisible(nf), this._recursiveDeleteVisibleChangeTree(nf), bf && this._dropPendingEntries(nf))
      }
    }

    function vb(ff) {
      ff.structSwitchEmitted || (ff.shouldEmitSwitch && (ff.buffer[ff.it.offset++] = 255, bt.number(ff.buffer, ff.ref[Ef], ff.it)), ff.structSwitchEmitted = !0)
    }

    function Nb(ff, tf) {
      xb(ff, tf, ef.ADD)
    }

    function Gb(ff, tf) {
      if (tf._fullSyncGen === ff.gen) return;
      tf._fullSyncGen = ff.gen;
      if (!ff.hasView || ff.view.isChangeTreeVisible(tf)) {
        const If = tf.encDescriptor;
        ff.changeTree = tf, ff.ref = tf.ref, ff.encoder = If.encoder, ff.filter = If.filter, ff.metadata = If.metadata, ff.treeIsFiltered = tf.isFiltered, ff.isSchema = If.isSchema, ff.filterBitmask = If.filterBitmask, ff.tags = If.tags, ff.structSwitchEmitted = !1, ff.shouldEmitSwitch = ff.hasView || ff.it.offset > ff.initialOffset || tf !== ff.rootChangeTree, tf.isArray && tf.collDirty.size > 0 && (tf.flags |= 512), EI(tf, ff, Nb)
      }
      JI(tf, ff, Zb)
    }

    function Zb(ff, tf, If) {
      Gb(ff, tf)
    }

    function xb(ff, tf, If) {
      if (tf < 0) {
        if (ff.treeIsFiltered !== ff.emitFiltered) return;
        return vb(ff), void(ff.buffer[ff.it.offset++] = 255 & Math.abs(tf))
      }
      if ((ff.isSchema ? ff.treeIsFiltered || (tf < 32 ? 0 !== (ff.filterBitmask & 1 << tf) : void 0 !== ff.tags[tf]) : ff.treeIsFiltered) !== ff.emitFiltered) return;
      const bf = ff.isEncodeAll ? ef.ADD : If;
      void 0 !== bf && (void 0 === ff.filter || ff.filter(ff.ref, tf, ff.view)) && (vb(ff), ff.encoder(ff.self, ff.buffer, ff.changeTree, tf, bf, ff.it, ff.isEncodeAll, ff.hasView, ff.metadata))
    }

    function ib(ff, tf) {
      const If = new Uint8Array(ff.length + tf.length);
      return If.set(ff, 0), If.set(tf, ff.length), If
    }
    class Mb {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Mb.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ff, tf) {
        this.context = Zt.cache(ff.constructor), this.root = tf ?? new jb(this.context), this.setState(ff)
      }
      setState(ff) {
        this.state = ff, this.state[of].setRoot(this.root)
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
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          tf = arguments.length > 1 ? arguments[1] : void 0,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff.offset;
        return this._encodeChannel(ff, tf, If, bf, !1)
      }
      encodeUnreliable() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          tf = arguments.length > 1 ? arguments[1] : void 0,
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ff.offset;
        return this._encodeChannel(ff, tf, If, bf, !0)
      }
      _encodeChannel(ff, tf, If, bf, ef) {
        this.root.pendingFilterRefresh.length > 0 && dI(this.root);
        const Lf = void 0 !== tf,
          nf = this.state[of],
          Ef = this._encodeCtx;
        Ef.self = this, Ef.buffer = If, Ef.it = ff, Ef.view = tf, Ef.isEncodeAll = !1, Ef.hasView = Lf, Ef.emitFiltered = Lf;
        let af = ef ? this.root.unreliableChanges : this.root.changes;
        for (; af = af.next;) {
          const If = af.changeTree;
          if (Lf && !tf.isChangeTreeVisible(If)) continue;
          const df = ef ? If.unreliableRecorder : If;
          if (!df || !df.has()) continue;
          const sf = If.encDescriptor;
          Ef.changeTree = If, Ef.ref = If.ref, Ef.encoder = sf.encoder, Ef.filter = sf.filter, Ef.metadata = sf.metadata, Ef.treeIsFiltered = If.isFiltered, Ef.isSchema = sf.isSchema, Ef.filterBitmask = sf.filterBitmask, Ef.tags = sf.tags, Ef.structSwitchEmitted = !1, Ef.isRootTree = If === nf, Ef.shouldEmitSwitch = Lf || ff.offset > bf || !Ef.isRootTree, df.forEachWithCtx(Ef, xb)
        }
        return ef || Lf || !this._isStreamBroadcastMode || this._emitStreamBroadcast(If, ff), ff.offset > If.byteLength ? (If = this._resizeBuffer(If, ff.offset), ff.offset = bf, this._encodeChannel(ff, tf, If, bf, ef)) : If.subarray(0, ff.offset)
      }
      encodeFullSync(ff, tf, If, bf) {
        let ef = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ff.offset;
        this.root.pendingFilterRefresh.length > 0 && dI(this.root);
        const Lf = void 0 !== bf,
          nf = this.state[of],
          Ef = this._encodeCtx;
        return Ef.self = this, Ef.buffer = tf, Ef.it = ff, Ef.view = bf, Ef.isEncodeAll = !0, Ef.hasView = Lf, Ef.emitFiltered = If, Ef.gen = ++this._fullSyncGen, Ef.initialOffset = ef, Ef.rootChangeTree = nf, Gb(Ef, nf), ff.offset > tf.byteLength ? (tf = this._resizeBuffer(tf, ff.offset), ff.offset = ef, this.encodeFullSync(ff, tf, If, bf, ef)) : tf.subarray(0, ff.offset)
      }
      _resizeBuffer(ff, tf) {
        const If = Math.ceil(tf / Mb.BUFFER_SIZE) * Mb.BUFFER_SIZE,
          bf = new Uint8Array(If);
        return bf.set(ff), ff === this.sharedBuffer && (this.sharedBuffer = bf), bf
      }
      encodeAll() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ff, tf, !1)
      }
      encodeAllView(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ef = If.offset;
        return bf = this.encodeFullSync(If, bf, !0, ff, ef), ib(bf.subarray(0, tf), bf.subarray(ef, If.offset))
      }
      ensureCapacity(ff, tf) {
        if (tf + Mb.BUFFER_SIZE <= ff.byteLength) return ff;
        const If = Math.ceil((tf + Mb.BUFFER_SIZE) / Mb.BUFFER_SIZE) * Mb.BUFFER_SIZE,
          bf = new Uint8Array(If);
        return bf.set(ff.subarray(0, tf)), ff === this.sharedBuffer && (this.sharedBuffer = bf), bf
      }
      encodeView(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          Lf = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const nf = If.offset;
        this._emitStreamPriority(ff);
        for (const af of ff.changes.keys()) {
          const tf = ff.changes.get(af),
            Lf = this.root.changeTrees[af];
          if (void 0 === Lf) {
            ff.changes.delete(af);
            continue
          }
          if (0 === tf.size) continue;
          const nf = Lf.encDescriptor,
            df = nf.encoder,
            sf = nf.metadata,
            Df = Lf.ref,
            uf = Lf.refTarget;
          bf = this.ensureCapacity(bf, If.offset), bf[If.offset++] = 255, bt.number(bf, Df[Ef], If);
          for (const [af, Xf] of tf) {
            let tf;
            if (-1 === af) {
              const ff = uf.tmpItems,
                tf = uf.deletedIndexes;
              for (let nf = 0; nf < ff.length; nf++) void 0 !== ff[nf] && !0 !== tf[nf] && df(this, bf, Lf, nf, ef.ADD, If, !1, !0, sf);
              continue
            }
            if ("number" === typeof af) tf = af;
            else {
              const If = af.indexInParent(Df);
              if (void 0 === If) continue;
              if (tf = If, Xf === ef.ADD && Lf.getChange(tf) === ef.DELETE) {
                ff.changes.delete(af.ref[Ef]);
                continue
              }
            }
            df(this, bf, Lf, tf, void 0 !== uf[zf](tf) && Xf || ef.DELETE, If, !1, !0, sf)
          }
        }
        return ff.changes.clear(), bf = this.encode(If, ff, bf), Lf ? ib(bf.subarray(0, tf), bf.subarray(nf, If.offset)) : bf.subarray(nf, If.offset)
      }
      encodeUnreliableView(ff, tf, If) {
        let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const ef = If.offset;
        return bf = this.encodeUnreliable(If, ff, bf, ef), ib(bf.subarray(0, tf), bf.subarray(ef, If.offset))
      }
      _emitStreamBroadcast(ff, tf) {
        const If = this.root.streamTrees;
        for (const bf of If) {
          const If = bf,
            Lf = If[of],
            nf = If[Ef];
          if (void 0 === nf) continue;
          const af = If._stream,
            df = af.broadcastDeletes,
            sf = af.broadcastPending,
            Df = af.sentBroadcast,
            uf = df.size > 0,
            Xf = sf.size > 0,
            Cf = Lf.encDescriptor,
            wf = Cf.encoder,
            Uf = Cf.metadata;
          if (uf || Xf) {
            if (ff[tf.offset++] = 255, bt.number(ff, nf, tf), uf) {
              for (const If of df) wf(this, ff, Lf, If, ef.DELETE, tf, !1, !1, Uf);
              df.clear()
            }
            const bf = af.maxPerTick,
              Xf = [];
            let Cf = 0;
            const Jf = [];
            for (const nf of sf) {
              if (Cf >= bf) break;
              const Ef = If[zf](nf);
              void 0 !== Ef ? (wf(this, ff, Lf, nf, ef.ADD, tf, !1, !1, Uf), Df.add(nf), Xf.push(Ef), Jf.push(nf), Cf++) : Jf.push(nf)
            }
            for (const ff of Jf) sf.delete(ff);
            for (const If of Xf) {
              const bf = If[of];
              if (void 0 === bf) continue;
              const Lf = If[Ef];
              if (void 0 === Lf) continue;
              ff[tf.offset++] = 255, bt.number(ff, Lf, tf);
              const nf = bf.encDescriptor,
                af = nf.encoder,
                df = nf.metadata;
              bf.forEachLive((If => {
                pt.hasUnreliableAtIndex(df, If) || af(this, ff, bf, If, ef.ADD, tf, !1, !1, df)
              }))
            }
          }
          for (const bf of Df) {
            const ef = If[zf](bf);
            if (void 0 === ef) continue;
            const Lf = ef[of];
            if (void 0 === Lf || !Lf.has()) continue;
            const nf = ef[Ef];
            if (void 0 === nf) continue;
            ff[tf.offset++] = 255, bt.number(ff, nf, tf);
            const af = Lf.encDescriptor,
              df = af.encoder,
              sf = af.metadata;
            Lf.forEach(((If, bf) => {
              If < 0 || pt.hasUnreliableAtIndex(sf, If) || df(this, ff, Lf, If, bf, tf, !1, !1, sf)
            }))
          }
        }
      }
      _emitStreamPriority(ff) {
        const tf = this.root.streamTrees;
        if (0 === tf.size) return;
        const If = ff.id;
        for (const bf of tf) {
          const tf = bf,
            Lf = tf._stream,
            nf = Lf.pendingByView.get(If);
          if (void 0 === nf || 0 === nf.size) continue;
          const af = Lf.priorityByView?.get(If),
            df = void 0 !== af,
            sf = Lf.priority,
            Df = Lf.maxPerTick,
            uf = [],
            Xf = [];
          if (df || void 0 !== sf) {
            const If = [],
              bf = [];
            let ef = 0;
            for (const Lf of nf) {
              const nf = tf[zf](Lf);
              if (void 0 === nf) {
                Xf.push(Lf);
                continue
              }
              const Ef = df ? af(nf) : sf(ff, nf);
              if (ef < Df) {
                let ff = ef++;
                for (; ff > 0 && bf[ff - 1] < Ef;) bf[ff] = bf[ff - 1], If[ff] = If[ff - 1], ff--;
                bf[ff] = Ef, If[ff] = Lf
              } else if (Ef > bf[Df - 1]) {
                let ff = Df - 1;
                for (; ff > 0 && bf[ff - 1] < Ef;) bf[ff] = bf[ff - 1], If[ff] = If[ff - 1], ff--;
                bf[ff] = Ef, If[ff] = Lf
              }
            }
            for (let ff = 0; ff < ef; ff++) uf.push(If[ff])
          } else
            for (const ff of nf) {
              if (uf.length >= Df) break;
              uf.push(ff)
            }
          for (const ff of Xf) nf.delete(ff);
          const Cf = uf.length;
          let wf = Lf.sentByView.get(If);
          void 0 === wf && (wf = new Set, Lf.sentByView.set(If, wf));
          for (let If = 0; If < Cf; If++) {
            const bf = uf[If],
              Lf = tf[zf](bf);
            if (void 0 === Lf) {
              nf.delete(bf);
              continue
            }
            ff._addImmediate(Lf);
            const af = Lf[of];
            if (void 0 !== af) {
              const tf = Lf[Ef];
              let If = ff.changes.get(tf);
              void 0 === If && (If = new Map, ff.changes.set(tf, If));
              const bf = af.metadata;
              af.forEachLive((ff => {
                pt.hasUnreliableAtIndex(bf, ff) || If.set(ff, ef.ADD)
              }))
            }
            nf.delete(bf), wf.add(bf)
          }
        }
      }
      discardChanges() {
        const ff = this.root.changes;
        let tf = ff.next;
        const If = this.root;
        for (; tf;) {
          const ff = tf.next;
          tf.changeTree.endEncode(), If.releaseNode(tf), tf = ff
        }
        ff.next = void 0, ff.tail = void 0
      }
      discardUnreliableChanges() {
        const ff = this.root.unreliableChanges;
        let tf = ff.next;
        const If = this.root;
        for (; tf;) {
          const ff = tf.next;
          tf.changeTree.endEncodeUnreliable(), If.releaseNode(tf), tf = ff
        }
        ff.next = void 0, ff.tail = void 0
      }
      tryEncodeTypeId(ff, tf, If, bf) {
        const ef = this.context.getTypeId(tf),
          Lf = this.context.getTypeId(If);
        void 0 !== Lf ? ef !== Lf && (ff[bf.offset++] = 213, bt.number(ff, Lf, bf)) : console.warn(`@colyseus/schema WARNING: Class "${If.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ff = this.root;
        if (0 === ff.streamTrees.size) return !1;
        const tf = 0 === ff.activeViews.size;
        for (const If of ff.streamTrees)
          if (tf ? jt(If) : Vt(If, ff)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Wb extends Error {
      constructor(ff) {
        super(ff), this.name = "DecodingWarning"
      }
    }
    const qb = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class gb {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ff, tf) {
        let If = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ff, tf), void 0 === tf[Ef] ? (qb.value = ff, Object.defineProperty(tf, Ef, qb)) : tf[Ef] !== ff && (tf[Ef] = ff), If && (this.refCount[ff] = (this.refCount[ff] || 0) + 1), this.deletedRefs.has(ff) && this.deletedRefs.delete(ff)
      }
      removeRef(ff) {
        const tf = this.refCount[ff];
        if (void 0 !== tf)
          if (0 !== tf)(this.refCount[ff] = tf - 1) <= 0 && this.deletedRefs.add(ff);
          else try {
            const tf = this.refs.get(ff);
            throw new Wb(`trying to remove refId '${ff}' with 0 refCount (${tf.constructor.name}: ${JSON.stringify(tf)})`)
          } catch (ae) {
            console.warn(ae)
          } else try {
            throw new Wb("trying to remove refId that doesn't exist: " + ff)
          } catch (ae) {
            console.warn(ae)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ff => {
          if (this.refCount[ff] > 0) return;
          const tf = this.refs.get(ff),
            If = tf.constructor[Symbol.metadata];
          if (null != If)
            for (const bf in If) {
              const ff = tf[If[bf].name];
              if ("object" === typeof ff && ff) {
                const tf = ff[Ef];
                void 0 === tf || this.deletedRefs.has(tf) || this.removeRef(tf)
              }
            } else "function" === typeof tf[Cf] && Array.from(tf.values()).forEach((ff => {
              const tf = ff[Ef];
              void 0 === tf || this.deletedRefs.has(tf) || this.removeRef(tf)
            }));
          this.refs.delete(ff), delete this.refCount[ff], delete this.callbacks[ff]
        })), this.deletedRefs.clear()
      }
      addCallback(ff, tf, If) {
        if (void 0 === ff) {
          const ff = "number" === typeof tf ? ef[tf] : tf;
          throw new Error(`Can't addCallback on '${ff}' (refId is undefined)`)
        }
        return this.callbacks[ff] || (this.callbacks[ff] = {}), this.callbacks[ff][tf] || (this.callbacks[ff][tf] = []), this.callbacks[ff][tf].push(If), () => this.removeCallback(ff, tf, If)
      }
      removeCallback(ff, tf, If) {
        const bf = this.callbacks?.[ff]?.[tf]?.indexOf(If);
        void 0 !== bf && -1 !== bf && Rb(this.callbacks[ff][tf], bf)
      }
    }
    class pb {
      context;
      state;
      root;
      currentRefId = 0;
      fR;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ff, tf) {
        this.setState(ff), this.context = tf || new Zt(ff.constructor)
      }
      setState(ff) {
        this.state = ff, this.root = new gb, this.root.addRef(0, ff)
      }
      decode(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const ef = void 0 !== this.fR ? [] : null,
          Lf = this.root,
          nf = ff.byteLength;
        let Ef = If.constructor[sf];
        for (this.currentRefId = 0; tf.offset < nf;) {
          if (ff[tf.offset] == bf) {
            tf.offset++, If[rf]?.();
            const bf = Tt.number(ff, tf),
              ef = Lf.refs.get(bf);
            ef ? (If = ef, Ef = If.constructor[sf], this.currentRefId = bf) : (console.error(`"refId" not found: ${bf}`, {
              previousRef: If,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ff, tf, nf));
            continue
          } - 1 !== Ef(this, ff, tf, If, ef) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ff, tf, nf))
        }
        return If[rf]?.(), null !== this.resyncVisited && function(ff, tf) {
          ff.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : ZI(ff, ff.state, new Set, tf)
        }(this, ef), null !== ef && this.fR?.(ef), Lf.garbageCollectDeletedRefs(), ef
      }
      decodeResync(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ff, tf)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ff, tf, If) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const ef = {
          offset: tf.offset
        };
        for (; tf.offset < If && (ff[tf.offset] !== bf || (ef.offset = tf.offset + 1, !this.root.refs.has(Tt.number(ff, ef))));) tf.offset++
      }
      getInstanceType(ff, tf, If) {
        let bf;
        if (213 === ff[tf.offset]) {
          tf.offset++;
          const If = Tt.number(ff, tf);
          bf = this.context.get(If)
        }
        return bf || If
      }
      createInstanceOfType(ff) {
        return ff.initializeForDecoder()
      }
      removeChildRefs(ff, tf) {
        const If = "string" !== typeof ff[Cf],
          bf = ff[Ef];
        ff.forEach(((Lf, nf) => {
          tf?.push({
            ref: ff,
            refId: bf,
            op: ef.DELETE,
            field: nf,
            value: void 0,
            previousValue: Lf
          }), If && this.root.removeRef(Lf[Ef])
        }))
      }
    }
    const Fb = Yb({
        min: ob.float64(),
        max: ob.float64(),
        bits: ob.uint8(),
        mode: ob.uint8()
      }, "QuantizedDescriptor"),
      Hb = Yb({
        name: ob.string(),
        type: ob.string(),
        referencedType: ob.number(),
        childPrimitive: ob.string(),
        quantized: ob.ref(Fb).optional()
      }, "ReflectionField"),
      fe = Yb({
        id: ob.number(),
        extendsId: ob.number(),
        fields: ob.array(Hb)
      }, "ReflectionType"),
      te = Yb({
        types: ob.array(fe),
        rootType: ob.number()
      }, "Reflection");

    function Ie(ff) {
      const tf = ff.root,
        If = tf.callbacks,
        bf = new WeakMap;
      let Lf;

      function nf(ff, If) {
        let df = If.instance?.constructor[Symbol.metadata] || ff,
          sf = If.instance && "function" === typeof If.instance.forEach || ff && !Sb.is(ff);
        if (df && !sf) {
          const ff = function(ff, ef, nf, af) {
            return af && void 0 !== If.instance[ef] && !bf.has(Lf) && nf(If.instance[ef], void 0), tf.addCallback(ff[Ef], ef, nf)
          };
          return new Proxy({
            listen: function(tf, ef) {
              let nf = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (If.instance) return ff(If.instance, tf, ef, nf);
              {
                let Ef = () => {};
                return If.onInstanceAvailable(((If, af) => {
                  Ef = ff(If, tf, ef, nf && af && !bf.has(Lf))
                })), () => Ef()
              }
            },
            onChange: function(ff) {
              return tf.addCallback(If.instance[Ef], ef.REPLACE, ff)
            },
            bindTo: function(ff, bf) {
              return bf || (bf = Object.keys(df).map((ff => df[ff].name))), tf.addCallback(If.instance[Ef], ef.REPLACE, (() => {
                bf.forEach((tf => ff[tf] = If.instance[tf]))
              }))
            }
          }, {
            get(ff, tf) {
              const bf = df[df[tf]];
              if (bf) {
                const ff = If.instance?.[tf],
                  ef = bf => {
                    const ef = af(If.instance).listen(tf, ((ff, tf) => {
                      bf(ff, !1), ef?.()
                    }), !1);
                    void 0 !== ff?.[Ef] && bf(ff, !0)
                  };
                return nf(bf.type, {
                  instance: void 0 !== ff?.[Ef] && ff,
                  parentInstance: If.instance,
                  onInstanceAvailable: ef
                })
              }
              return ff[tf]
            },
            has: (ff, tf) => void 0 !== df[tf],
            set(ff, tf, If) {
              throw new Error("not allowed")
            },
            deleteProperty(ff, tf) {
              throw new Error("not allowed")
            }
          })
        } {
          const ff = function(ff, If, nf) {
              return nf && ff.forEach(((ff, tf) => If(ff, tf))), tf.addCallback(ff[Ef], ef.ADD, ((ff, tf) => {
                bf.set(If, !0), Lf = If, If(ff, tf), bf.delete(If), Lf = void 0
              }))
            },
            nf = function(ff, If) {
              return tf.addCallback(ff[Ef], ef.DELETE, If)
            },
            af = function(ff, If) {
              return tf.addCallback(ff[Ef], ef.REPLACE, If)
            };
          return new Proxy({
            aK: function(tf) {
              let ef = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (If.instance) return ff(If.instance, tf, ef && !bf.has(Lf));
              if (If.onInstanceAvailable) {
                let nf = () => {};
                return If.onInstanceAvailable(((If, Ef) => {
                  nf = ff(If, tf, ef && Ef && !bf.has(Lf))
                })), () => nf()
              }
            },
            QV: function(ff) {
              if (If.instance) return nf(If.instance, ff);
              if (If.onInstanceAvailable) {
                let tf = () => {};
                return If.onInstanceAvailable((If => {
                  tf = nf(If, ff)
                })), () => tf()
              }
            },
            onChange: function(ff) {
              if (If.instance) return af(If.instance, ff);
              if (If.onInstanceAvailable) {
                let tf = () => {};
                return If.onInstanceAvailable((If => {
                  tf = af(If, ff)
                })), () => tf()
              }
            }
          }, {
            get(ff, tf) {
              if (!ff[tf]) throw new Error(`Can't access '${tf}' through callback proxy. access the instance directly.`);
              return ff[tf]
            },
            has: (ff, tf) => void 0 !== ff[tf],
            set(ff, tf, If) {
              throw new Error("not allowed")
            },
            deleteProperty(ff, tf) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function af(ff) {
        return nf(void 0, {
          instance: ff
        })
      }
      return ff.fR = function(ff) {
        const tf = new Set;
        for (let bf = 0, Lf = ff.length; bf < Lf; bf++) {
          const Lf = ff[bf],
            nf = Lf.refId,
            af = Lf.ref,
            df = If[nf];
          if (df) {
            if ((Lf.op & ef.DELETE) === ef.DELETE && Sb.isSchema(Lf.previousValue)) {
              const ff = If[Lf.previousValue[Ef]]?.[ef.DELETE];
              for (let tf = ff?.length - 1; tf >= 0; tf--) ff[tf]()
            }
            if (Sb.isSchema(af)) {
              if (!tf.has(nf)) {
                const ff = df?.[ef.REPLACE];
                for (let tf = ff?.length - 1; tf >= 0; tf--) ff[tf]()
              }
              if (df.hasOwnProperty(Lf.field)) {
                const ff = df[Lf.field];
                for (let tf = ff?.length - 1; tf >= 0; tf--) ff[tf](Lf.value, Lf.previousValue)
              }
            } else {
              if ((Lf.op & ef.DELETE) === ef.DELETE) {
                if (void 0 !== Lf.previousValue) {
                  const ff = df[ef.DELETE];
                  for (let tf = ff?.length - 1; tf >= 0; tf--) ff[tf](Lf.previousValue, Lf.dynamicIndex ?? Lf.field)
                }
                if ((Lf.op & ef.ADD) === ef.ADD) {
                  const ff = df[ef.ADD];
                  for (let tf = ff?.length - 1; tf >= 0; tf--) ff[tf](Lf.value, Lf.dynamicIndex ?? Lf.field)
                }
              } else if ((Lf.op & ef.ADD) === ef.ADD && Lf.previousValue !== Lf.value) {
                const ff = df[ef.ADD];
                for (let tf = ff?.length - 1; tf >= 0; tf--) ff[tf](Lf.value, Lf.dynamicIndex ?? Lf.field)
              }
              if (Lf.value !== Lf.previousValue && (void 0 !== Lf.value || void 0 !== Lf.previousValue)) {
                const ff = df[ef.REPLACE];
                for (let tf = ff?.length - 1; tf >= 0; tf--) ff[tf](Lf.value, Lf.dynamicIndex ?? Lf.field)
              }
            }
            tf.add(nf)
          }
        }
      }, af
    }

    function be(ff, tf) {
      ff.fR = tf
    }
    te.encode = function(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const If = ff.context,
        bf = new te,
        ef = new Mb(bf),
        Lf = If.schemas.get(ff.state.constructor);
      Lf > 0 && (bf.rootType = Lf);
      const nf = new Set,
        Ef = {},
        af = ff => {
          if (void 0 === ff.extendsId || nf.has(ff.extendsId)) {
            nf.add(ff.id), bf.types.push(ff);
            const tf = Ef[ff.id];
            void 0 !== tf && (delete Ef[ff.id], tf.forEach((ff => af(ff))))
          } else void 0 === Ef[ff.extendsId] && (Ef[ff.extendsId] = []), Ef[ff.extendsId].push(ff)
        };
      If.schemas.forEach(((ff, tf) => {
        const bf = new fe;
        bf.id = Number(ff);
        const ef = Object.getPrototypeOf(tf);
        ef !== Sb && (bf.extendsId = If.schemas.get(ef));
        const Lf = tf[Symbol.metadata];
        if (Lf !== ef[Symbol.metadata]) {
          const ff = Lf[Bf] ?? -1;
          for (let tf = 0; tf <= ff; tf++) {
            const ff = Lf[tf];
            if (void 0 === ff) continue;
            const ef = ff.name;
            if (!Object.prototype.hasOwnProperty.call(Lf, ef)) continue;
            const nf = new Hb;
            let Ef;
            if (nf.name = ef, "string" === typeof ff.type) Ef = ff.type;
            else if (ht(ff.type)) {
              const tf = ff.type.quantized;
              Ef = "quantized";
              const If = new Fb;
              If.min = tf.min, If.max = tf.max, If.bits = tf.bits, If.mode = tf.wrap ? 1 : 0, nf.quantized = If
            } else {
              let tf;
              Sb.is(ff.type) ? (Ef = "ref", tf = ff.type) : (Ef = Object.keys(ff.type)[0], "string" === typeof ff.type[Ef] ? nf.childPrimitive = ff.type[Ef] : tf = ff.type[Ef]), nf.referencedType = tf ? If.getTypeId(tf) : -1
            }
            nf.type = Ef, bf.fields.push(nf)
          }
        }
        af(bf)
      }));
      for (const df in Ef) Ef[df].forEach((ff => bf.types.push(ff)));
      return ef.encodeAll(tf).slice(0, tf.offset)
    }, te.decode = function(ff, tf) {
      const If = new te;
      new pb(If).decode(ff, tf);
      const bf = new Zt;
      If.types.forEach((ff => {
        const tf = bf.get(ff.extendsId) ?? Sb,
          If = class extends tf {};
        Zt.register(If), bf.add(If, ff.id)
      }), {});
      If.types.forEach((ff => {
        const tf = bf.get(ff.id),
          ef = pt.initialize(tf),
          Lf = [];
        let nf = ff;
        do {
          Lf.push(nf), nf = If.types.find((ff => ff.id === nf.extendsId))
        } while (nf);
        let Ef = 0;
        Lf.reverse().forEach((ff => {
          ((ff, tf, If) => {
            tf.fields.forEach(((tf, ef) => {
              const Lf = If + ef;
              if (void 0 !== tf.quantized) {
                const If = tf.quantized;
                pt.addField(ff, Lf, tf.name, {
                  quantized: mt({
                    min: If.min,
                    max: If.max,
                    bits: If.bits,
                    mode: 1 === If.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== tf.referencedType) {
                const If = tf.type,
                  ef = bf.get(tf.referencedType) ?? tf.childPrimitive;
                "ref" === If ? pt.addField(ff, Lf, tf.name, ef) : pt.addField(ff, Lf, tf.name, {
                  [If]: ef
                })
              } else pt.addField(ff, Lf, tf.name, tf.type)
            }))
          })(ef, ff, Ef), Ef += ff.fields.length
        }))
      }));
      const ef = new(bf.get(If.rootType || 0));
      return new pb(ef, bf)
    }, te.makeEncodable = function(ff) {
      const tf = ff[Symbol.metadata];
      if (!tf) return ff;
      const If = tf[Bf];
      if (void 0 === If) return ff;
      for (let bf = 0; bf <= If; bf++) {
        const If = tf[bf];
        If && pt.defineField(ff, tf, bf, If.name, If.type)
      }
      return Object.prototype.hasOwnProperty.call(ff, Kf) && delete ff[Kf], ff
    };
    class ee {
      Rs;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ff) {
        this.Rs = ff, this.Rs.fR = this.fR.bind(this)
      }
      get callbacks() {
        return this.Rs.root.callbacks
      }
      get state() {
        return this.Rs.state
      }
      addCallback(ff, tf, If) {
        return this.Rs.root.addCallback(ff, tf, If)
      }
      addCallbackOrWaitCollectionAvailable(ff, tf, If, bf) {
        let Lf = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          nf = () => {};
        const af = () => nf(),
          df = ff[tf];
        if (df && void 0 !== df[Ef]) return Lf = Lf && !1 === this.isTriggering, If === ef.ADD && Lf && df.forEach(((ff, tf) => {
          bf(ff, tf)
        })), this.addCallback(df[Ef], If, bf);
        {
          let ef;
          return ef = this.addCallback(ff[Ef], tf, ((ff, tf) => {
            null !== ff && void 0 !== ff && (ef(), nf = this.addCallback(ff[Ef], If, bf))
          })), nf = ef, af
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ff, tf, If) {
        let bf = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        bf = bf && !1 === this.isTriggering;
        const ef = ff[tf];
        return bf && null !== ef && void 0 !== ef && If(ef, void 0), this.addCallback(ff[Ef], tf, If)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ff = arguments.length <= 0 ? void 0 : arguments[0],
            tf = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ff[Ef], ef.REPLACE, tf)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ef.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ef.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      aK() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ef.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ef.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      QV() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], ef.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], ef.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ff, tf, If) {
        let bf = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const Lf = ff.constructor[Symbol.metadata];
        If || (If = Object.keys(Lf).filter((ff => !isNaN(Number(ff)))).map((ff => Lf[ff].name)));
        const nf = () => {
          for (const bf of If) {
            const If = ff[bf];
            void 0 !== If && (tf[bf] = If)
          }
        };
        return bf && nf(), this.addCallback(ff[Ef], ef.REPLACE, nf)
      }
      fR(ff) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let tf = 0, If = ff.length; tf < If; tf++) {
          const If = ff[tf],
            bf = If.refId,
            Lf = If.ref,
            nf = this.callbacks[bf];
          if (nf) {
            if ((If.op & ef.DELETE) === ef.DELETE && Sb.isSchema(If.previousValue)) {
              const ff = If.previousValue[Ef],
                tf = this.callbacks[ff]?.[ef.DELETE];
              if (tf)
                for (let If = tf.length - 1; If >= 0; If--) try {
                  tf[If]()
                } catch (ae) {
                  console.error(ae)
                }
            }
            if (Sb.isSchema(Lf)) {
              if (!this.uniqueRefIds.has(bf)) {
                const ff = nf[ef.REPLACE];
                if (ff)
                  for (let tf = ff.length - 1; tf >= 0; tf--) try {
                    ff[tf]()
                  } catch (ae) {
                    console.error(ae)
                  }
              }
              const ff = nf[If.field];
              if (ff)
                for (let tf = ff.length - 1; tf >= 0; tf--) try {
                  ff[tf](If.value, If.previousValue)
                } catch (ae) {
                  console.error(ae)
                }
            } else {
              const ff = If.dynamicIndex ?? If.field;
              if ((If.op & ef.DELETE) === ef.DELETE) {
                if (void 0 !== If.previousValue) {
                  const tf = nf[ef.DELETE];
                  if (tf)
                    for (let bf = tf.length - 1; bf >= 0; bf--) try {
                      tf[bf](If.previousValue, ff)
                    } catch (ae) {
                      console.error(ae)
                    }
                }
                if ((If.op & ef.ADD) === ef.ADD) {
                  const tf = nf[ef.ADD];
                  if (tf)
                    for (let bf = tf.length - 1; bf >= 0; bf--) try {
                      tf[bf](If.value, ff)
                    } catch (ae) {
                      console.error(ae)
                    }
                }
              } else if ((If.op & ef.ADD) === ef.ADD && If.previousValue !== If.value) {
                const tf = nf[ef.ADD];
                if (tf)
                  for (let bf = tf.length - 1; bf >= 0; bf--) try {
                    tf[bf](If.value, ff)
                  } catch (ae) {
                    console.error(ae)
                  }
              }
              if (If.value !== If.previousValue) {
                const tf = nf[ef.REPLACE];
                if (tf)
                  for (let bf = tf.length - 1; bf >= 0; bf--) try {
                    tf[bf](ff, If.value)
                  } catch (ae) {
                    console.error(ae)
                  }
              }
            }
            this.uniqueRefIds.add(bf)
          }
        }
        this.isTriggering = !1
      }
    }
    const Le = {
      get(ff) {
        if (ff instanceof pb) return new ee(ff);
        if ("Rs" in ff.YC) return new ee(ff.YC.Rs);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ff) {
        if (ff instanceof pb) return Ie(ff);
        if ("Rs" in ff.YC) return Ie(ff.YC.Rs);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ff, tf) => be(ff, tf)
    };
    class ne {
      _free = [];
      _factory;
      _maxSize;
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ff, this._maxSize = tf.maxSize ?? 1 / 0;
        const If = tf.preallocate ?? 0;
        for (let bf = 0; bf < If; bf++) this._free.push(ff())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ff) {
        Sb.reset(ff), this._free.length < this._maxSize && this._free.push(ff)
      }
      get size() {
        return this._free.length
      }
    }

    function Ee(ff) {
      return new ne((() => new ff), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    Kt("map", {
      constructor: Eb
    }), Kt("array", {
      constructor: Lb
    }), Kt("set", {
      constructor: db
    }), Kt("collection", {
      constructor: ab
    })
  },
  11735: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      __addDisposableResource: () => yf,
      __assign: () => Lf,
      __asyncDelegator: () => lf,
      __asyncGenerator: () => Kf,
      __asyncValues: () => Bf,
      __await: () => kf,
      __awaiter: () => Xf,
      __classPrivateFieldGet: () => jf,
      __classPrivateFieldIn: () => Pf,
      __classPrivateFieldSet: () => Rf,
      __createBinding: () => Cf,
      __decorate: () => Ef,
      __disposeResources: () => hf,
      __esDecorate: () => df,
      __exportStar: () => wf,
      __extends: () => ef,
      __generator: () => of,
      __importDefault: () => Vf,
      __importStar: () => Sf,
      __makeTemplateObject: () => Qf,
      __metadata: () => uf,
      __param: () => af,
      __propKey: () => Df,
      __read: () => Jf,
      __rest: () => nf,
      __rewriteRelativeImportExtension: () => vf,
      __runInitializers: () => sf,
      __setFunctionName: () => zf,
      __spread: () => rf,
      __spreadArray: () => Of,
      __spreadArrays: () => Tf,
      __values: () => Uf,
      default: () => Nf
    });
    var bf = function(ff, tf) {
      return bf = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ff, tf) {
        ff.__proto__ = tf
      } || function(ff, tf) {
        for (var If in tf) Object.prototype.hasOwnProperty.call(tf, If) && (ff[If] = tf[If])
      }, bf(ff, tf)
    };

    function ef(ff, tf) {
      if ("function" !== typeof tf && null !== tf) throw new TypeError("Class extends value " + String(tf) + " is not a constructor or null");

      function If() {
        this.constructor = ff
      }
      bf(ff, tf), ff.prototype = null === tf ? Object.create(tf) : (If.prototype = tf.prototype, new If)
    }
    var Lf = function() {
      return Lf = Object.assign || function(ff) {
        for (var tf, If = 1, bf = arguments.length; If < bf; If++)
          for (var ef in tf = arguments[If]) Object.prototype.hasOwnProperty.call(tf, ef) && (ff[ef] = tf[ef]);
        return ff
      }, Lf.apply(this, arguments)
    };

    function nf(ff, tf) {
      var If = {};
      for (var bf in ff) Object.prototype.hasOwnProperty.call(ff, bf) && tf.indexOf(bf) < 0 && (If[bf] = ff[bf]);
      if (null != ff && "function" === typeof Object.getOwnPropertySymbols) {
        var ef = 0;
        for (bf = Object.getOwnPropertySymbols(ff); ef < bf.length; ef++) tf.indexOf(bf[ef]) < 0 && Object.prototype.propertyIsEnumerable.call(ff, bf[ef]) && (If[bf[ef]] = ff[bf[ef]])
      }
      return If
    }

    function Ef(ff, tf, If, bf) {
      var ef, Lf = arguments.length,
        nf = Lf < 3 ? tf : null === bf ? bf = Object.getOwnPropertyDescriptor(tf, If) : bf;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) nf = Reflect.decorate(ff, tf, If, bf);
      else
        for (var Ef = ff.length - 1; Ef >= 0; Ef--)(ef = ff[Ef]) && (nf = (Lf < 3 ? ef(nf) : Lf > 3 ? ef(tf, If, nf) : ef(tf, If)) || nf);
      return Lf > 3 && nf && Object.defineProperty(tf, If, nf), nf
    }

    function af(ff, tf) {
      return function(If, bf) {
        tf(If, bf, ff)
      }
    }

    function df(ff, tf, If, bf, ef, Lf) {
      function nf(ff) {
        if (void 0 !== ff && "function" !== typeof ff) throw new TypeError("Function expected");
        return ff
      }
      for (var Ef, af = bf.kind, df = "getter" === af ? "get" : "setter" === af ? "set" : "value", sf = !tf && ff ? bf.static ? ff : ff.prototype : null, Df = tf || (sf ? Object.getOwnPropertyDescriptor(sf, bf.name) : {}), zf = !1, uf = If.length - 1; uf >= 0; uf--) {
        var Xf = {};
        for (var of in bf) Xf[of] = "access" === of ? {} : bf[of];
        for (var of in bf.access) Xf.access[of] = bf.access[of];
        Xf.addInitializer = function(ff) {
          if (zf) throw new TypeError("Cannot add initializers after decoration has completed");
          Lf.push(nf(ff || null))
        };
        var Cf = (0, If[uf])("accessor" === af ? {
          get: Df.get,
          set: Df.set
        } : Df[df], Xf);
        if ("accessor" === af) {
          if (void 0 === Cf) continue;
          if (null === Cf || "object" !== typeof Cf) throw new TypeError("Object expected");
          (Ef = nf(Cf.get)) && (Df.get = Ef), (Ef = nf(Cf.set)) && (Df.set = Ef), (Ef = nf(Cf.init)) && ef.unshift(Ef)
        } else(Ef = nf(Cf)) && ("field" === af ? ef.unshift(Ef) : Df[df] = Ef)
      }
      sf && Object.defineProperty(sf, bf.name, Df), zf = !0
    }

    function sf(ff, tf, If) {
      for (var bf = arguments.length > 2, ef = 0; ef < tf.length; ef++) If = bf ? tf[ef].call(ff, If) : tf[ef].call(ff);
      return bf ? If : void 0
    }

    function Df(ff) {
      return "symbol" === typeof ff ? ff : "".concat(ff)
    }

    function zf(ff, tf, If) {
      return "symbol" === typeof tf && (tf = tf.description ? "[".concat(tf.description, "]") : ""), Object.defineProperty(ff, "name", {
        configurable: !0,
        value: If ? "".concat(If, " ", tf) : tf
      })
    }

    function uf(ff, tf) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ff, tf)
    }

    function Xf(ff, tf, If, bf) {
      return new(If || (If = Promise))((function(ef, Lf) {
        function nf(ff) {
          try {
            af(bf.next(ff))
          } catch (tf) {
            Lf(tf)
          }
        }

        function Ef(ff) {
          try {
            af(bf.throw(ff))
          } catch (tf) {
            Lf(tf)
          }
        }

        function af(ff) {
          var tf;
          ff.done ? ef(ff.value) : (tf = ff.value, tf instanceof If ? tf : new If((function(ff) {
            ff(tf)
          }))).then(nf, Ef)
        }
        af((bf = bf.apply(ff, tf || [])).next())
      }))
    }

    function of(ff, tf) {
      var If, bf, ef, Lf = {
          label: 0,
          sent: function() {
            if (1 & ef[0]) throw ef[1];
            return ef[1]
          },
          trys: [],
          ops: []
        },
        nf = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return nf.next = Ef(0), nf.throw = Ef(1), nf.return = Ef(2), "function" === typeof Symbol && (nf[Symbol.iterator] = function() {
        return this
      }), nf;

      function Ef(Ef) {
        return function(af) {
          return function(Ef) {
            if (If) throw new TypeError("Generator is already executing.");
            for (; nf && (nf = 0, Ef[0] && (Lf = 0)), Lf;) try {
              if (If = 1, bf && (ef = 2 & Ef[0] ? bf.return : Ef[0] ? bf.throw || ((ef = bf.return) && ef.call(bf), 0) : bf.next) && !(ef = ef.call(bf, Ef[1])).done) return ef;
              switch (bf = 0, ef && (Ef = [2 & Ef[0], ef.value]), Ef[0]) {
                case 0:
                case 1:
                  ef = Ef;
                  break;
                case 4:
                  return Lf.label++, {
                    value: Ef[1],
                    done: !1
                  };
                case 5:
                  Lf.label++, bf = Ef[1], Ef = [0];
                  continue;
                case 7:
                  Ef = Lf.ops.pop(), Lf.trys.pop();
                  continue;
                default:
                  if (!(ef = (ef = Lf.trys).length > 0 && ef[ef.length - 1]) && (6 === Ef[0] || 2 === Ef[0])) {
                    Lf = 0;
                    continue
                  }
                  if (3 === Ef[0] && (!ef || Ef[1] > ef[0] && Ef[1] < ef[3])) {
                    Lf.label = Ef[1];
                    break
                  }
                  if (6 === Ef[0] && Lf.label < ef[1]) {
                    Lf.label = ef[1], ef = Ef;
                    break
                  }
                  if (ef && Lf.label < ef[2]) {
                    Lf.label = ef[2], Lf.ops.push(Ef);
                    break
                  }
                  ef[2] && Lf.ops.pop(), Lf.trys.pop();
                  continue
              }
              Ef = tf.call(ff, Lf)
            } catch (af) {
              Ef = [6, af], bf = 0
            } finally {
              If = ef = 0
            }
            if (5 & Ef[0]) throw Ef[1];
            return {
              value: Ef[0] ? Ef[1] : void 0,
              done: !0
            }
          }([Ef, af])
        }
      }
    }
    var Cf = Object.create ? function(ff, tf, If, bf) {
      void 0 === bf && (bf = If);
      var ef = Object.getOwnPropertyDescriptor(tf, If);
      ef && !("get" in ef ? !tf.__esModule : ef.writable || ef.configurable) || (ef = {
        enumerable: !0,
        get: function() {
          return tf[If]
        }
      }), Object.defineProperty(ff, bf, ef)
    } : function(ff, tf, If, bf) {
      void 0 === bf && (bf = If), ff[bf] = tf[If]
    };

    function wf(ff, tf) {
      for (var If in ff) "default" === If || Object.prototype.hasOwnProperty.call(tf, If) || Cf(tf, ff, If)
    }

    function Uf(ff) {
      var tf = "function" === typeof Symbol && Symbol.iterator,
        If = tf && ff[tf],
        bf = 0;
      if (If) return If.call(ff);
      if (ff && "number" === typeof ff.length) return {
        next: function() {
          return ff && bf >= ff.length && (ff = void 0), {
            value: ff && ff[bf++],
            done: !ff
          }
        }
      };
      throw new TypeError(tf ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function Jf(ff, tf) {
      var If = "function" === typeof Symbol && ff[Symbol.iterator];
      if (!If) return ff;
      var bf, ef, Lf = If.call(ff),
        nf = [];
      try {
        for (;
          (void 0 === tf || tf-- > 0) && !(bf = Lf.next()).done;) nf.push(bf.value)
      } catch (Ef) {
        ef = {
          error: Ef
        }
      } finally {
        try {
          bf && !bf.done && (If = Lf.return) && If.call(Lf)
        } finally {
          if (ef) throw ef.error
        }
      }
      return nf
    }

    function rf() {
      for (var ff = [], tf = 0; tf < arguments.length; tf++) ff = ff.concat(Jf(arguments[tf]));
      return ff
    }

    function Tf() {
      for (var ff = 0, tf = 0, If = arguments.length; tf < If; tf++) ff += arguments[tf].length;
      var bf = Array(ff),
        ef = 0;
      for (tf = 0; tf < If; tf++)
        for (var Lf = arguments[tf], nf = 0, Ef = Lf.length; nf < Ef; nf++, ef++) bf[ef] = Lf[nf];
      return bf
    }

    function Of(ff, tf, If) {
      if (If || 2 === arguments.length)
        for (var bf, ef = 0, Lf = tf.length; ef < Lf; ef++) !bf && ef in tf || (bf || (bf = Array.prototype.slice.call(tf, 0, ef)), bf[ef] = tf[ef]);
      return ff.concat(bf || Array.prototype.slice.call(tf))
    }

    function kf(ff) {
      return this instanceof kf ? (this.v = ff, this) : new kf(ff)
    }

    function Kf(ff, tf, If) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var bf, ef = If.apply(ff, tf || []),
        Lf = [];
      return bf = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), nf("next"), nf("throw"), nf("return", (function(ff) {
        return function(tf) {
          return Promise.resolve(tf).then(ff, df)
        }
      })), bf[Symbol.asyncIterator] = function() {
        return this
      }, bf;

      function nf(ff, tf) {
        ef[ff] && (bf[ff] = function(tf) {
          return new Promise((function(If, bf) {
            Lf.push([ff, tf, If, bf]) > 1 || Ef(ff, tf)
          }))
        }, tf && (bf[ff] = tf(bf[ff])))
      }

      function Ef(ff, tf) {
        try {
          (If = ef[ff](tf)).value instanceof kf ? Promise.resolve(If.value.v).then(af, df) : sf(Lf[0][2], If)
        } catch (bf) {
          sf(Lf[0][3], bf)
        }
        var If
      }

      function af(ff) {
        Ef("next", ff)
      }

      function df(ff) {
        Ef("throw", ff)
      }

      function sf(ff, tf) {
        ff(tf), Lf.shift(), Lf.length && Ef(Lf[0][0], Lf[0][1])
      }
    }

    function lf(ff) {
      var tf, If;
      return tf = {}, bf("next"), bf("throw", (function(ff) {
        throw ff
      })), bf("return"), tf[Symbol.iterator] = function() {
        return this
      }, tf;

      function bf(bf, ef) {
        tf[bf] = ff[bf] ? function(tf) {
          return (If = !If) ? {
            value: kf(ff[bf](tf)),
            done: !1
          } : ef ? ef(tf) : tf
        } : ef
      }
    }

    function Bf(ff) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var tf, If = ff[Symbol.asyncIterator];
      return If ? If.call(ff) : (ff = Uf(ff), tf = {}, bf("next"), bf("throw"), bf("return"), tf[Symbol.asyncIterator] = function() {
        return this
      }, tf);

      function bf(If) {
        tf[If] = ff[If] && function(tf) {
          return new Promise((function(bf, ef) {
            (function(ff, tf, If, bf) {
              Promise.resolve(bf).then((function(tf) {
                ff({
                  value: tf,
                  done: If
                })
              }), tf)
            })(bf, ef, (tf = ff[If](tf)).done, tf.value)
          }))
        }
      }
    }

    function Qf(ff, tf) {
      return Object.defineProperty ? Object.defineProperty(ff, "raw", {
        value: tf
      }) : ff.raw = tf, ff
    }
    var Yf = Object.create ? function(ff, tf) {
        Object.defineProperty(ff, "default", {
          enumerable: !0,
          value: tf
        })
      } : function(ff, tf) {
        ff.default = tf
      },
      Af = function(ff) {
        return Af = Object.getOwnPropertyNames || function(ff) {
          var tf = [];
          for (var If in ff) Object.prototype.hasOwnProperty.call(ff, If) && (tf[tf.length] = If);
          return tf
        }, Af(ff)
      };

    function Sf(ff) {
      if (ff && ff.__esModule) return ff;
      var tf = {};
      if (null != ff)
        for (var If = Af(ff), bf = 0; bf < If.length; bf++) "default" !== If[bf] && Cf(tf, ff, If[bf]);
      return Yf(tf, ff), tf
    }

    function Vf(ff) {
      return ff && ff.__esModule ? ff : {
        default: ff
      }
    }

    function jf(ff, tf, If, bf) {
      if ("a" === If && !bf) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof tf ? ff !== tf || !bf : !tf.has(ff)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === If ? bf : "a" === If ? bf.call(ff) : bf ? bf.value : tf.get(ff)
    }

    function Rf(ff, tf, If, bf, ef) {
      if ("m" === bf) throw new TypeError("Private method is not writable");
      if ("a" === bf && !ef) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof tf ? ff !== tf || !ef : !tf.has(ff)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === bf ? ef.call(ff, If) : ef ? ef.value = If : tf.set(ff, If), If
    }

    function Pf(ff, tf) {
      if (null === tf || "object" !== typeof tf && "function" !== typeof tf) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ff ? tf === ff : ff.has(tf)
    }

    function yf(ff, tf, If) {
      if (null !== tf && void 0 !== tf) {
        if ("object" !== typeof tf && "function" !== typeof tf) throw new TypeError("Object expected.");
        var bf, ef;
        if (If) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          bf = tf[Symbol.asyncDispose]
        }
        if (void 0 === bf) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          bf = tf[Symbol.dispose], If && (ef = bf)
        }
        if ("function" !== typeof bf) throw new TypeError("Object not disposable.");
        ef && (bf = function() {
          try {
            ef.call(this)
          } catch (ff) {
            return Promise.reject(ff)
          }
        }), ff.stack.push({
          value: tf,
          dispose: bf,
          async: If
        })
      } else If && ff.stack.push({
        async: !0
      });
      return tf
    }
    var mf = "function" === typeof SuppressedError ? SuppressedError : function(ff, tf, If) {
      var bf = new Error(If);
      return bf.name = "SuppressedError", bf.error = ff, bf.suppressed = tf, bf
    };

    function hf(ff) {
      function tf(tf) {
        ff.error = ff.hasError ? new mf(tf, ff.error, "An error was suppressed during disposal.") : tf, ff.hasError = !0
      }
      var If, bf = 0;
      return function ef() {
        for (; If = ff.stack.pop();) try {
          if (!If.async && 1 === bf) return bf = 0, ff.stack.push(If), Promise.resolve().then(ef);
          if (If.dispose) {
            var Lf = If.dispose.call(If.value);
            if (If.async) return bf |= 2, Promise.resolve(Lf).then(ef, (function(ff) {
              return tf(ff), ef()
            }))
          } else bf |= 1
        } catch (nf) {
          tf(nf)
        }
        if (1 === bf) return ff.hasError ? Promise.reject(ff.error) : Promise.resolve();
        if (ff.hasError) throw ff.error
      }()
    }

    function vf(ff, tf) {
      return "string" === typeof ff && /^\.\.?\//.test(ff) ? ff.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ff, If, bf, ef, Lf) {
        return If ? tf ? ".jsx" : ".js" : !bf || ef && Lf ? bf + ef + "." + Lf.toLowerCase() + "js" : ff
      })) : ff
    }
    const Nf = {
      __extends: ef,
      __assign: Lf,
      __rest: nf,
      __decorate: Ef,
      __param: af,
      __esDecorate: df,
      __runInitializers: sf,
      __propKey: Df,
      __setFunctionName: zf,
      __metadata: uf,
      __awaiter: Xf,
      __generator: of,
      __createBinding: Cf,
      __exportStar: wf,
      __values: Uf,
      __read: Jf,
      __spread: rf,
      __spreadArrays: Tf,
      __spreadArray: Of,
      __await: kf,
      __asyncGenerator: Kf,
      __asyncDelegator: lf,
      __asyncValues: Bf,
      __makeTemplateObject: Qf,
      __importStar: Sf,
      __importDefault: Vf,
      __classPrivateFieldGet: jf,
      __classPrivateFieldSet: Rf,
      __classPrivateFieldIn: Pf,
      __addDisposableResource: yf,
      __disposeResources: hf,
      __rewriteRelativeImportExtension: vf
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);