# Changelog

## [0.19.3](https://github.com/Kaisenwerk/eutaxy/compare/v0.19.2...v0.19.3) (2026-12-23)


### Bug Fixes

* **cli:** redeliver by the config's max_retries ([#93](https://github.com/Kaisenwerk/eutaxy/issues/93)) ([93dd1bb](https://github.com/Kaisenwerk/eutaxy/commit/93dd1bb874306cc4e243b382f53c741b4df14bd3))
* **deps:** move to TypeScript 7.1.2 ([#90](https://github.com/Kaisenwerk/eutaxy/issues/90)) ([475ebd6](https://github.com/Kaisenwerk/eutaxy/commit/475ebd6ee0dfafc647444f5b2816300cc74743f8))

## [0.19.2](https://github.com/Kaisenwerk/eutaxy/compare/v0.19.1...v0.19.2) (2026-12-13)


### Bug Fixes

* **deps:** move to the TypeScript 7.1 release candidate ([#55](https://github.com/Kaisenwerk/eutaxy/issues/55)) ([dfc7e8b](https://github.com/Kaisenwerk/eutaxy/commit/dfc7e8b9a3a4287e801ae62b0f4097797afe7b31))

## [0.19.1](https://github.com/Kaisenwerk/eutaxy/compare/v0.19.0...v0.19.1) (2026-11-25)


### Features

* **cloudflare:** prove the queue and alarm delivery rules ([#52](https://github.com/Kaisenwerk/eutaxy/issues/52)) ([268af05](https://github.com/Kaisenwerk/eutaxy/commit/268af0556683f3c14e63bbf732ad9644be9c8ddf))
* **core:** prove the delivery model's redelivery rule ([#48](https://github.com/Kaisenwerk/eutaxy/issues/48)) ([a4b4654](https://github.com/Kaisenwerk/eutaxy/commit/a4b4654d8199b213cc725aa6018cd57fcc25f356))


### Bug Fixes

* refuse a redelivery limit that is not a whole number ([#50](https://github.com/Kaisenwerk/eutaxy/issues/50)) ([0660981](https://github.com/Kaisenwerk/eutaxy/commit/0660981a79672234624d161ec09dee3d7aa46997))

## [0.19.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.18.0...v0.19.0) (2026-11-22)


### Features

* **cli:** need no TypeScript for a project that writes no specs ([#43](https://github.com/Kaisenwerk/eutaxy/issues/43)) ([4a8cc01](https://github.com/Kaisenwerk/eutaxy/commit/4a8cc0167f33c5f706a4511b6a1eec15b38e17f5))
* **cli:** show the Workers' console output with check --console ([#41](https://github.com/Kaisenwerk/eutaxy/issues/41)) ([fae7d6f](https://github.com/Kaisenwerk/eutaxy/commit/fae7d6ff7d5972f39680cb0c0c1def002d5bee4d))
* **cloudflare:** set a var or secret from the scenario ([#42](https://github.com/Kaisenwerk/eutaxy/issues/42)) ([26dd68c](https://github.com/Kaisenwerk/eutaxy/commit/26dd68cc714c17447bc819c8752fcc105a7d62ab))


### Bug Fixes

* **cloudflare:** report an object that resets itself ([#44](https://github.com/Kaisenwerk/eutaxy/issues/44)) ([bf1c415](https://github.com/Kaisenwerk/eutaxy/commit/bf1c4151592ab5e6ae6fe8211e61e765166484ea))
* **cloudflare:** wait for close handlers before the next run ([#45](https://github.com/Kaisenwerk/eutaxy/issues/45)) ([f23ae7b](https://github.com/Kaisenwerk/eutaxy/commit/f23ae7b117d9dfe9d792174b63262a38597f5e6c))
* **engine:** make an invocation's parallel calls turns ([#34](https://github.com/Kaisenwerk/eutaxy/issues/34)) ([f6b6db1](https://github.com/Kaisenwerk/eutaxy/commit/f6b6db1cbd2d9539f76accb2222b8491c0af6d0f))


### Documentation

* **roadmap:** close v0.19, parallel calls and one spine ([#46](https://github.com/Kaisenwerk/eutaxy/issues/46)) ([6814040](https://github.com/Kaisenwerk/eutaxy/commit/68140407a7203cc153fa6c40a6d312bc7f6764e5))

## [0.18.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.17.2...v0.18.0) (2026-11-18)


### Features

* **core:** fault sites say where a scenario's faults may go ([4a5cdc8](https://github.com/Kaisenwerk/eutaxy/commit/4a5cdc8f1c563d6a7bf96e29c66cef4980636419))
* **core:** pinned schedules a scenario carries, addressed by what stays put ([8648d51](https://github.com/Kaisenwerk/eutaxy/commit/8648d51d0cc3219ec699e69f57afc59b55b11811))
* **engine:** replay an UNSUPPORTED run by its faults' calls ([#24](https://github.com/Kaisenwerk/eutaxy/issues/24)) ([abce779](https://github.com/Kaisenwerk/eutaxy/commit/abce7798464e491e816ee9ee3ad2a6d928e91900))


### Bug Fixes

* **site:** keep the reasons page's code spans on one line ([#22](https://github.com/Kaisenwerk/eutaxy/issues/22)) ([1b15da9](https://github.com/Kaisenwerk/eutaxy/commit/1b15da960661671ad30461d71a382904e04c7b76))


### Documentation

* **roadmap:** close v0.18, runs where they count ([#27](https://github.com/Kaisenwerk/eutaxy/issues/27)) ([63475eb](https://github.com/Kaisenwerk/eutaxy/commit/63475eb914136efb99b67affa396556090a87bab))

## [0.17.2](https://github.com/Kaisenwerk/eutaxy/compare/v0.17.1...v0.17.2) (2026-11-14)


### Features

* **cli:** a check's verdict stands when its only fault is errors nothing handled ([493cfe2](https://github.com/Kaisenwerk/eutaxy/commit/493cfe2fd90368e34ad835e1616822d43535caa1))
* **cli:** eutaxy check says why Vitest failed its run ([57ac468](https://github.com/Kaisenwerk/eutaxy/commit/57ac468096cddfe4deb5a858be56f3fef65510fa))
* **cli:** install Lean through elan, and check the toolchain's files against a pinned digest ([7ce1feb](https://github.com/Kaisenwerk/eutaxy/commit/7ce1feb67adaef28df0e9949662767bc20103ce4))


### Bug Fixes

* **cli:** take only Z3's solver from its zip, and refuse tar links that leave on disk ([ad13ae8](https://github.com/Kaisenwerk/eutaxy/commit/ad13ae80289ddf84ba6e4330e3308fbacd607ebf))

## [0.17.1](https://github.com/Kaisenwerk/eutaxy/compare/v0.17.0...v0.17.1) (2026-11-13)


### Features

* **cloudflare:** a Durable Object namespace can be scripted ([1c0751e](https://github.com/Kaisenwerk/eutaxy/commit/1c0751e67699877fc952d0573d05b808b2a62784))
* **cloudflare:** an object's call into another object is the scenario's ([15c763e](https://github.com/Kaisenwerk/eutaxy/commit/15c763eddfdfc529a2665391a78c4a019f346e8c))
* **engine:** an UNSUPPORTED verdict carries the schedule of the run that reached it ([78c8412](https://github.com/Kaisenwerk/eutaxy/commit/78c8412a8c6c178bbd3dd3f7e7f1fa6bb77542c6))


### Bug Fixes

* **engine:** a call nested in another call, and a reset under it, are what they are from the Worker ([fcf2d35](https://github.com/Kaisenwerk/eutaxy/commit/fcf2d359920530b7418e100fd48b81a7749a8830))
* **engine:** a crash passed on where nothing could move abandons no invocation in that step ([4bbc298](https://github.com/Kaisenwerk/eutaxy/commit/4bbc2989a7d93134bed9e1775b205561459d0b37))

## [0.17.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.16.1...v0.17.0) (2026-11-12)


### Features

* **cloudflare:** a callee may be the scenario's own Worker, called back by a Worker it called ([7845ca8](https://github.com/Kaisenwerk/eutaxy/commit/7845ca8b41f56a5b85c860c22ff60784440b1085))
* **cloudflare:** an object a crash reset is woken inside the run before the snapshot ([443c4fd](https://github.com/Kaisenwerk/eutaxy/commit/443c4fdf4e9134ea76e6d8f0974a70fd14b46aa6))
* **cloudflare:** an object's calls through its own service bindings are effects ([61b2035](https://github.com/Kaisenwerk/eutaxy/commit/61b203509af25852557f61cf5caeb71db7dc8ad7))
* **cloudflare:** an object's D1 statements and R2 operations are effects of the invocation its code runs as ([4f32aab](https://github.com/Kaisenwerk/eutaxy/commit/4f32aaba57345ab5d73a64a0066c9efdb0b175fc))
* **cloudflare:** an object's env is the scenario's from its constructor's first line ([b62ce9a](https://github.com/Kaisenwerk/eutaxy/commit/b62ce9a24a878e6a7376bf3a952c97f34be57222))
* **cloudflare:** an object's Workflow binding is the model's, and its other bindings are what the Worker sees ([4e07aa3](https://github.com/Kaisenwerk/eutaxy/commit/4e07aa33791fea9daad5e5dba6f11b3bd94bda36))
* **engine:** a platform's closing events, and whether an invocation left a timer ([c1dcf3a](https://github.com/Kaisenwerk/eutaxy/commit/c1dcf3a03353e992c5d4c377392e40cc036f9bf0))


### Bug Fixes

* **cloudflare:** a constructor's work behind its input gate is the object's code ([aaafc15](https://github.com/Kaisenwerk/eutaxy/commit/aaafc15d04ebbbd0d39ea712cefa6bf72906b3b4))
* **cloudflare:** an object whose callback behind its input gate fails is reset in the model too ([ad3322a](https://github.com/Kaisenwerk/eutaxy/commit/ad3322ae7baf1980507ea8913f36b647606a162f))
* **cloudflare:** an object's output gate is taken from its slot, not left in it ([c55b1f1](https://github.com/Kaisenwerk/eutaxy/commit/c55b1f1480a9952b472d52f303c202cf94881566))
* **engine:** a call awaiting what another call of its object started is not busy forever ([e045d3b](https://github.com/Kaisenwerk/eutaxy/commit/e045d3bad67180cf2d626ed534992c379a30b063))
* **engine:** a delivery the platform is still ending after a crash is waited for ([81c22c2](https://github.com/Kaisenwerk/eutaxy/commit/81c22c2c0f9ae514f4cbd7d367ef9ea4fb3d8575))
* **engine:** a turn released to an object's code is on its way until the object's poller ticks ([5a81d05](https://github.com/Kaisenwerk/eutaxy/commit/5a81d05d08c220ed155261fcfa64fe7d0184f26d))
* **engine:** a Worker called from inside an object waits for its turns on the object's poller ([817a445](https://github.com/Kaisenwerk/eutaxy/commit/817a445672637dab5fede6c236f2c5860fc21059))
* **engine:** an effect an object makes is inside its own call, with another object's call in flight beside it ([914cc7c](https://github.com/Kaisenwerk/eutaxy/commit/914cc7c9a6e4fed6d2bf0b7ae16b28e8149d13de))


### Documentation

* **roadmap:** v0.17 is done; calls between objects and the scripted object follow as patch work ([57e6afe](https://github.com/Kaisenwerk/eutaxy/commit/57e6afe3d049bcb7609e44c8106cba4e657a0d87))

## [0.16.1](https://github.com/Kaisenwerk/eutaxy/compare/v0.16.0...v0.16.1) (2026-11-10)


### Bug Fixes

* **cli:** a callee's own callee gets the entrypoint and props its binding carries ([1b83575](https://github.com/Kaisenwerk/eutaxy/commit/1b83575d36cfcaa5c470837c956469ba442fdd39))
* **cli:** a check leaves no Vite cache in the scenario's directory ([8835330](https://github.com/Kaisenwerk/eutaxy/commit/88353308b4b350fe8aef1f41219088227dcaef53))
* **cli:** a Worker entry or schema outside the scenario's directory is found ([b3b4d99](https://github.com/Kaisenwerk/eutaxy/commit/b3b4d9913a6651e061de395a4769a84d29e65844))
* **cloudflare:** an object's call on a service binding through its own env is UNSUPPORTED ([db4bfde](https://github.com/Kaisenwerk/eutaxy/commit/db4bfde7c008e648ed28c5d0ce3dee4550ee1eee))
* **cloudflare:** reading an unmodelled binding off env is not a reason; calling it is ([0627c73](https://github.com/Kaisenwerk/eutaxy/commit/0627c737508190bc497a9d1b889553ba13e84c86))
* **cloudflare:** the stated Workflow assumption is what 0.16 models ([7e4be09](https://github.com/Kaisenwerk/eutaxy/commit/7e4be09d008b84374f65f81e3ed4b48cf51e5ae2))
* **engine:** a replay difference names the value that differed ([8fc60b7](https://github.com/Kaisenwerk/eutaxy/commit/8fc60b78262daf3d6cb55fccdf29d8c0e21996b5))
* **site:** keep the site package README out of the published pages ([0edca6d](https://github.com/Kaisenwerk/eutaxy/commit/0edca6db3adcf2e6d9fab9701a84a026b30dbcd2))

## [0.16.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.15.1...v0.16.0) (2026-11-09)


### Features

* **cloudflare:** a Workflow step attempt that outlives its timeout runs on ([46e1f52](https://github.com/Kaisenwerk/eutaxy/commit/46e1f52a05dda009493b7df3e9ddeefcf550b0c5))
* **cloudflare:** an object's unawaited work is its own turns after the answer ([fddae36](https://github.com/Kaisenwerk/eutaxy/commit/fddae360dfc20b032ea2d6cf0e179ece15de803a))
* **engine:** a virtual timer already due is a turn of the concurrent scheduler ([dbc176d](https://github.com/Kaisenwerk/eutaxy/commit/dbc176df88da7414f45def9215b4fbce51a6c025))
* **engine:** late turns, for an attempt the platform gives up on at a deadline ([8fd68f8](https://github.com/Kaisenwerk/eutaxy/commit/8fd68f8a48fb0d55309778815ca549cf6e07f63e))
* **engine:** work an object goes on with after its answer runs as its own invocation ([63ff031](https://github.com/Kaisenwerk/eutaxy/commit/63ff0319d6e038b26234aee051cb040cff1e98fa))


### Bug Fixes

* **cli:** draft and check read a wrangler config the same way ([8b1a14b](https://github.com/Kaisenwerk/eutaxy/commit/8b1a14b228a5c9d8e24aeded6c031da8c336372f))
* **core:** an empty scenario name or external name is reported once ([b0804b6](https://github.com/Kaisenwerk/eutaxy/commit/b0804b61b739704e29c7b90988405b4397721c5c))
* **engine:** a call still crossing into its object is not idle ([8f7d4e4](https://github.com/Kaisenwerk/eutaxy/commit/8f7d4e4b73d73ef29e47767129c1a21ed6d6203a))
* **engine:** a delivery crashed inside an object ends on the run's own step ([119334b](https://github.com/Kaisenwerk/eutaxy/commit/119334b2fd9c0084ea7299910ad266d764a74a59))
* **engine:** an object's timers, outstanding effects and real work around its answer ([c4962f3](https://github.com/Kaisenwerk/eutaxy/commit/c4962f32b26d87ed80465fcc62dab924a62c713f))
* **engine:** scripted fetch bodies are read without a turn of the event loop ([24bde46](https://github.com/Kaisenwerk/eutaxy/commit/24bde469a948e71d9590062c54391827079d23eb))


### Tests

* **corpus:** gate and planted bug for a step attempt that outlives its timeout ([56ab178](https://github.com/Kaisenwerk/eutaxy/commit/56ab1787f532a8f8b89a6fdca70e9b1501ab9b12))

## [0.15.1](https://github.com/Kaisenwerk/eutaxy/compare/v0.15.0...v0.15.1) (2026-11-07)


### Features

* **cloudflare:** newUniqueId() draws the id from the run's seed ([ef36008](https://github.com/Kaisenwerk/eutaxy/commit/ef36008799fd216a539e38cee89644d158395635))


### Bug Fixes

* **cli:** check refuses flags and arguments it does not take ([03a3ede](https://github.com/Kaisenwerk/eutaxy/commit/03a3ededca59ab22661931bec0ab9bdfb6aa459e))
* **cloudflare:** a fetch handler that resolves to no Response is a 500 ([de27149](https://github.com/Kaisenwerk/eutaxy/commit/de271496086302f19038b09d995cd35f2f400a4c))
* **core:** a selector reads an array by a plain index only ([e118a4b](https://github.com/Kaisenwerk/eutaxy/commit/e118a4b96eae18b34b1414f36be0dcf85cc6bc98))
* **engine:** a replay verdict names what differed, and a replay's own reason ([ae7c1eb](https://github.com/Kaisenwerk/eutaxy/commit/ae7c1eb5a9e2714f326336d108bf25418302468f))
* **engine:** an interval with no usable delay fires every millisecond ([c6337ad](https://github.com/Kaisenwerk/eutaxy/commit/c6337adcd5497ab6d5c19318315477238e2c0062))
* **eutaxy:** peer ranges name the majors the tests run on ([f413fb2](https://github.com/Kaisenwerk/eutaxy/commit/f413fb2ee82ec9c726f3688a68bb2efd709900ef))


### Performance Improvements

* **cli:** eutaxy report runs a few modules' processes at a time ([80096a4](https://github.com/Kaisenwerk/eutaxy/commit/80096a4b68b66dc1a1d3a053da362eb8db6ab089))
* **core:** refines walks the log near the effect, selectors are compiled once ([a83a21f](https://github.com/Kaisenwerk/eutaxy/commit/a83a21fba687b094429f88ebdc5d6c46bdbecd97))
* **engine:** append to a run's log in place ([6da773a](https://github.com/Kaisenwerk/eutaxy/commit/6da773a7f1f8d75e6135f64b62e29727cfcb091d))
* **engine:** settleOn takes the cheap event-loop turn after a timer fires ([85c4dc0](https://github.com/Kaisenwerk/eutaxy/commit/85c4dc07d6d6c3c208fef71b15af1ec368329587))
* **prover-smt:** emit a module's prelude once, not once per property ([aa32779](https://github.com/Kaisenwerk/eutaxy/commit/aa3277931b5003ac578a29b626cac49f912474a1))
* **prover-smt:** solve a module's properties side by side ([48a45cf](https://github.com/Kaisenwerk/eutaxy/commit/48a45cfc76130cd0788549cda7ef4846b78e3875))

## [0.15.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.14.0...v0.15.0) (2026-11-05)


### Features

* **cli:** eutaxy draft writes a scenario skeleton from a wrangler config ([97c11bb](https://github.com/Kaisenwerk/eutaxy/commit/97c11bba458e1c15ea741cee3dc0d08b36dd401e))
* **examples:** a webhook with an idempotency key and a lease pool object with an alarm ([3d26531](https://github.com/Kaisenwerk/eutaxy/commit/3d265314df5f56bf5eb9732cead46e61a40116ec))
* **examples:** an Agent with a schedule, two Workers over a service binding, a Workflow waiting for an event ([c86fed9](https://github.com/Kaisenwerk/eutaxy/commit/c86fed92406b5cdf883626880982080c54476e33))


### Bug Fixes

* **cli:** a scripted service binding may name a Worker the isolate does not hold ([bdbbbfb](https://github.com/Kaisenwerk/eutaxy/commit/bdbbbfbe647521f191301fc034867cd5bef4a75c))
* **cli:** eutaxy check reads the wrangler config the scenario names ([4159e78](https://github.com/Kaisenwerk/eutaxy/commit/4159e7832fc34b0e9fdbc3633ea9a9e9ce00c2fd))
* **cli:** eutaxy draft orders migrations as wrangler does and leaves a pattern to the author ([cd9015b](https://github.com/Kaisenwerk/eutaxy/commit/cd9015b556f7745b84584b1b7753a52c7d32beb3))
* **cli:** several d1Schema steps on one binding apply every file in order ([d09099e](https://github.com/Kaisenwerk/eutaxy/commit/d09099ed050fdc2d53500ce28054e946a0535e5c))
* **cli:** the scenario's Worker entry is the isolate's main module ([3ab67e9](https://github.com/Kaisenwerk/eutaxy/commit/3ab67e9e37c5b16a51b36ea29230ae21cde1d00c))
* **cloudflare:** a block comment in a D1 schema separates the tokens around it ([4af5c77](https://github.com/Kaisenwerk/eutaxy/commit/4af5c77a4dce6ebcc1e40046d0e2b3da1312cbb1))
* **cloudflare:** a crash inside waitUntil work is the delivery's status ([23c9eec](https://github.com/Kaisenwerk/eutaxy/commit/23c9eecc5c3f29b6fc01c86016a40d61b7323520))
* **cloudflare:** a step started alongside a hibernating wait is reported, not frozen ([f35d29d](https://github.com/Kaisenwerk/eutaxy/commit/f35d29d339c511bb0479c01e45003d08aff91594))
* **cloudflare:** a WorkerEntrypoint default export's handlers drive the Worker ([9f63719](https://github.com/Kaisenwerk/eutaxy/commit/9f637196a58cda03cc3c1cb0678b738a446c9e17))
* **cloudflare:** a Workflow's wait hibernates the instance where no catch sees it ([8e119e2](https://github.com/Kaisenwerk/eutaxy/commit/8e119e2a1c9937c0ad9a4adfb2d6314a310645b4))
* **cloudflare:** the D1 reset drops tables that reference each other ([2c6a1b5](https://github.com/Kaisenwerk/eutaxy/commit/2c6a1b5ca4afaf374f864c137c6954599380a170))
* **cloudflare:** the D1 reset drops triggers first, and runs once per database ([7b76fe6](https://github.com/Kaisenwerk/eutaxy/commit/7b76fe603e5d13a9f9f5973ccd771d6a6d3c6a3d))
* **prover:** an indented [@ts-ignore](https://github.com/ts-ignore) on a block comment's last line is a directive ([598c352](https://github.com/Kaisenwerk/eutaxy/commit/598c352df1cf76a5ddb7b71d78c42882aff5e44d))
* **prover:** take a union's tag from the union, not re-derived from its records ([71f6dce](https://github.com/Kaisenwerk/eutaxy/commit/71f6dce8998663654893268c9b76df8e4c585ecf))
* **site:** a callback type's arrow does not end a reference signature ([29a3441](https://github.com/Kaisenwerk/eutaxy/commit/29a3441d3e8b2aa8352c1ec5ed374892c09a4d51))
* **site:** the Last updated date in the page's language ([84b33a1](https://github.com/Kaisenwerk/eutaxy/commit/84b33a1061d57d71331bf3d26aa6caf189b16a59))


### Documentation

* **roadmap:** close v0.15, worked examples and the first scenario in minutes ([54e2d1a](https://github.com/Kaisenwerk/eutaxy/commit/54e2d1ac176ce4bd983df30f3ac4bea7b86502aa))

## [0.14.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.13.0...v0.14.0) (2026-11-04)


### Features

* **cli:** eutaxy check builds the callees' isolate from their wrangler configs ([5c1e20b](https://github.com/Kaisenwerk/eutaxy/commit/5c1e20b888a8f2583a900d8a4b97d426dc3c7df2))
* **cloudflare:** a service binding's callee runs for real in the caller's simulation ([e261a31](https://github.com/Kaisenwerk/eutaxy/commit/e261a3144502db52537d289093a254a531388698))
* **cloudflare:** shared resources, nested callees and a callee's Workflows, with the v0.14 gate entry ([72c58a9](https://github.com/Kaisenwerk/eutaxy/commit/72c58a9f6217d0ab3783a75a02bd3d67f6465bb7))


### Bug Fixes

* **cloudflare:** the caller binding's props and entrypoint reach the callee ([7925c65](https://github.com/Kaisenwerk/eutaxy/commit/7925c65ef09b51abc44149682da084c443855ad9))


### Documentation

* **roadmap:** close v0.14, the system ([30db075](https://github.com/Kaisenwerk/eutaxy/commit/30db07551b873361a2e5e44dc641da40c9fc6a79))

## [0.13.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.12.0...v0.13.0) (2026-11-03)


### Features

* **cloudflare:** an Agents SDK class runs as written ([0b65351](https://github.com/Kaisenwerk/eutaxy/commit/0b65351cdbf22c78165c36344f036f54870be963))
* **cloudflare:** Durable Object SQLite storage, seeded and snapshotted table by table ([5d3e27d](https://github.com/Kaisenwerk/eutaxy/commit/5d3e27d95da61bc5b164f017a0d0be183d13aa68))
* **cloudflare:** WebSocket connections as events ([7a553dc](https://github.com/Kaisenwerk/eutaxy/commit/7a553dcca32f3df1d4a17ec688ec74084f843eec))


### Bug Fixes

* **cli:** a check's generated files carry a stamp of their own run ([780444c](https://github.com/Kaisenwerk/eutaxy/commit/780444c688d2cfd19fe6f9a0811d8c21cf34c13e))
* **eutaxy:** eutaxy/cloudflare loads without the TypeScript compiler ([1464e18](https://github.com/Kaisenwerk/eutaxy/commit/1464e181882adfd4fffa24aa1704ab111a14a056))


### Documentation

* **roadmap:** close v0.13, open v0.14 the system ([955266b](https://github.com/Kaisenwerk/eutaxy/commit/955266b031846b77decf659be28de30dc0c90bae))

## [0.12.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.11.0...v0.12.0) (2026-11-02)


### Features

* **cli:** eutaxy mcp, the agent loop over stdio, and report --goals ([75b3a29](https://github.com/Kaisenwerk/eutaxy/commit/75b3a29608c2fa7f188512fb2dae5e45e21be3f6))
* **prover-lean:** goal files, and proof files that go stale ([1d5219f](https://github.com/Kaisenwerk/eutaxy/commit/1d5219f31a4b6e8e05a8c4a5115471d9912aed5e))


### Documentation

* **roadmap:** close v0.12, open v0.13 Durable Objects on SQLite ([9874c34](https://github.com/Kaisenwerk/eutaxy/commit/9874c34c5f4d98bb808be98da6c57ea633e46114))

## [0.11.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.10.0...v0.11.0) (2026-11-01)


### Features

* **cli:** eutaxy prover install, the pinned Lean or Z3 release into the cache ([eabfcab](https://github.com/Kaisenwerk/eutaxy/commit/eabfcab4477fc90583d34b3ffc155d5bee066f2d))
* **prover:** the toolchain cache, and the engines' release tables ([7b96367](https://github.com/Kaisenwerk/eutaxy/commit/7b963671a5c62e8567cf05b9185cdd95a01d33c9))


### Documentation

* **roadmap:** close v0.11, open v0.12 the agent loop ([c4b0b47](https://github.com/Kaisenwerk/eutaxy/commit/c4b0b471f21a59719e3deb2840a69ecf39e63266))

## [0.10.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.9.1...v0.10.0) (2026-10-31)


### Features

* **cloudflare:** drive a WorkerEntrypoint over RPC ([7b70e88](https://github.com/Kaisenwerk/eutaxy/commit/7b70e88b4a9fb9f0a7d966c6f71f4f2ae808a1a1))
* **cloudflare:** drive the scheduled handler with a Cron Trigger's ticks ([9624144](https://github.com/Kaisenwerk/eutaxy/commit/96241448e20979e455a9b10cdddea0f29cd5eef6))
* **cloudflare:** service bindings with the callee scripted ([222d87d](https://github.com/Kaisenwerk/eutaxy/commit/222d87da8fbc973227c8089737c8a04d97cedebd))
* **cloudflare:** Workflow events, a wait that suspends the instance until its event or deadline ([b169e22](https://github.com/Kaisenwerk/eutaxy/commit/b169e22b0235639e29679834c5dd8e1660089e99))

## [0.9.1](https://github.com/Kaisenwerk/eutaxy/compare/v0.9.0...v0.9.1) (2026-10-30)


### Features

* **prover-smt:** a record may be a member of several unions ([facb5c1](https://github.com/Kaisenwerk/eutaxy/commit/facb5c12ba6553beb4a099cc08831a574e5e9e13))
* **prover:** conditional tags in literals, and truthiness of nullable records ([f09ef37](https://github.com/Kaisenwerk/eutaxy/commit/f09ef37345ca7e5590a02a3c06864e88a359ec95))
* **prover:** functions written as arrows that a module-level const holds ([ad8f9a5](https://github.com/Kaisenwerk/eutaxy/commit/ad8f9a5cdc7a959f2b014c291740bd4c7fb135a5))
* **prover:** generic and imported functions, read at each call ([84bc33f](https://github.com/Kaisenwerk/eutaxy/commit/84bc33fc0cdd371c98ec7ea52739e56e1c4370cc))
* **prover:** module constants, Math.floor and division ([be0e79f](https://github.com/Kaisenwerk/eutaxy/commit/be0e79fd4e65381266d4c299b6bf7db736b296a4))


### Bug Fixes

* **cli:** report runs each module in a child process, not a worker thread ([f50051e](https://github.com/Kaisenwerk/eutaxy/commit/f50051e46ea56530d919d49a2cb46ec9397a3d73))
* **prover:** built-ins resolved by the compiler, not by name ([f79392c](https://github.com/Kaisenwerk/eutaxy/commit/f79392c86a1c9c97a6c20318b896bf2c5546cbfc))


### Performance Improvements

* **engine:** one event-loop turn per decision in the concurrent scheduler ([d0e3b1d](https://github.com/Kaisenwerk/eutaxy/commit/d0e3b1db45c042df4472864ebf2d8997f137892b))

## [0.9.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.8.0...v0.9.0) (2026-10-29)


### ⚠ BREAKING CHANGES

* **prover:** `eutaxy` needs `typescript` 7.1 installed in the project (`typescript@7.1.0-beta` until the release): the spec reader runs it. `readSpecs` takes `modulePath` (and `specPath`) instead of `moduleSpecifiers`.

### Features

* **prover:** narrowing by a union's tag, in functions and in claims ([eb3b306](https://github.com/Kaisenwerk/eutaxy/commit/eb3b306d3a899116ac0d927819652fd783cc3e05))
* **prover:** read specs and the subset through the TypeScript 7.1 API ([0c83197](https://github.com/Kaisenwerk/eutaxy/commit/0c831976f19696d856e9a12a3faef1398d111fa7))

## [0.8.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.7.0...v0.8.0) (2026-10-28)


### Features

* **cli:** eutaxy report runs every spec file under a directory ([9e12b43](https://github.com/Kaisenwerk/eutaxy/commit/9e12b43284c32f637ac3bb9816622b9aeb3be14b))
* **core:** the enumeration model, and the enumerator held to it ([f13a3e4](https://github.com/Kaisenwerk/eutaxy/commit/f13a3e41475412557ef968ab3105f16395320457))
* **core:** the enumeration model's claims proven ([5a18b2a](https://github.com/Kaisenwerk/eutaxy/commit/5a18b2a98525f4d88fb93daa26617a8b6fd45381))
* **prover:** arrays in spec binders, drawn and shrunk at TESTED ([644c899](https://github.com/Kaisenwerk/eutaxy/commit/644c8992f22db2b784baeefdb9c15ba9bfa2ad37))
* **prover:** lists and structural recursion in the subset, translated by Lean ([b216915](https://github.com/Kaisenwerk/eutaxy/commit/b21691567587052f19d6058e190c4256196f34ae))
* **prover:** proofs supplied beside the spec file, checked by the kernel ([345822a](https://github.com/Kaisenwerk/eutaxy/commit/345822a3788d8952142775ca79db60d3c5e1876d))
* **prover:** TESTED tries every edge value before any random draw ([26b8f6c](https://github.com/Kaisenwerk/eutaxy/commit/26b8f6c72890a39335fece08a77af7b8ff739c40))
* **prover:** the ladder can start at TESTED when no scenario ran ([d3604dc](https://github.com/Kaisenwerk/eutaxy/commit/d3604dcf12265d42de3a4999f698bf26fbe4c623))
* **report:** a spec report by module, as text and as JSON ([6e6f1a7](https://github.com/Kaisenwerk/eutaxy/commit/6e6f1a7a5672b9a3b23dd2f76d7f6e67e6ed97b9))
* **spec:** sample, which limits the inputs TESTED draws but not the claim ([dad262a](https://github.com/Kaisenwerk/eutaxy/commit/dad262a8f4610b71153446b90a88e3690bc8c02c))


### Bug Fixes

* **cli:** a value flag given without a value is an error ([46ae049](https://github.com/Kaisenwerk/eutaxy/commit/46ae04982c3262d06755d68d13244a9f621c0580))


### Documentation

* **roadmap:** v0.8 done, v0.9 the reader on the TypeScript 7.1 API ([b67be7e](https://github.com/Kaisenwerk/eutaxy/commit/b67be7ebebdeb32c4e42b98f7f772d61650a1628))

## [0.7.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.6.0...v0.7.0) (2026-10-27)


### ⚠ BREAKING CHANGES

* **spec:** Lemma annotations in JSDoc are no longer read. Move each module's `@ensures{name} forall (x: int) { … }` into a spec file beside it, `<module>.props.ts`, as `export const name = forall(f, { when, ensures })`: the binders are `f`'s parameters, a root implication becomes `when`, a `nat` or interval guard becomes a comparison in `when` (with `Number.isInteger(n)` where the claim is about integers, since `number` is the double type), a regex guard becomes `/re/.test(s)` in `when`, `∧ ∨ ¬ ↔ ≡` become `&& || ! ===`, and `@total` becomes `export const fTotal = total(f)`. `@throws` has no replacement. The property's name is its export name, so `eutaxy check` reports `withinCaptured` where it reported `within-captured`. `eutaxy` no longer exports `parseProperty`, `printProperty`, `extractSpecs`, `LemmaSyntaxError` or the `Formula`, `Domain` and `Guard` types; `eutaxy/spec` exports `forall`, `total` and `isSpec`. A `Prover` now takes the module's `specs` beside its source.

### Features

* **prover-smt:** the SMT engine over Z3, doubles and code-unit strings, models replayed ([fb7e5a0](https://github.com/Kaisenwerk/eutaxy/commit/fb7e5a0514379bd243ead01d3a85b74df10c397c))
* **prover:** nullable types and tagged unions in the subset, proved by the SMT engine ([0ba068f](https://github.com/Kaisenwerk/eutaxy/commit/0ba068f5a0d8aea6c03f153e488a00494d0573e0))
* **spec:** specs in TypeScript, in a spec file beside the module ([ec8553a](https://github.com/Kaisenwerk/eutaxy/commit/ec8553af4e78f98c340061dc696782e26414ed41))

## [0.6.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.5.1...v0.6.0) (2026-10-26)


### ⚠ BREAKING CHANGES

* **eutaxy:** `checkSpecModule`, `lemmaBool`, `lemmaUnresolved` and `ModulePredicates` are no longer exported from `eutaxy`; a test that imported them to check specs by hand uses `eutaxy check`, or `checkedRung`, `testedRung` and `specLadder`, instead. `QueueHandler` is no longer exported from `eutaxy/cloudflare`; write `WorkerHandler`.

### Features

* **core:** PROVEN and CONFLICT spec verdicts ([f3d6a24](https://github.com/Kaisenwerk/eutaxy/commit/f3d6a248a32730479f45ee8a8846bf00264bdeeb))
* **core:** TESTED spec verdict and generated counterexamples ([e0e2834](https://github.com/Kaisenwerk/eutaxy/commit/e0e283484e848f6e730b8260fcf0a3fa04ee40cb))
* **eutaxy:** close v0.6: the exports deprecated through 0.5.x leave the facade ([86a253b](https://github.com/Kaisenwerk/eutaxy/commit/86a253bda5aa95ff35ce97d72cff95e517a1b5cd))
* **prover-lean:** first-party engine on the initial subset, checked by Lean 4.35.0 ([403b1dd](https://github.com/Kaisenwerk/eutaxy/commit/403b1dd98d75d395b68aa4a1ecf20503e278894a))
* **prover-lean:** strings in the subset ([3a45175](https://github.com/Kaisenwerk/eutaxy/commit/3a45175ba7c60ee333c5e3b267278889639705b8))
* **prover:** Prover interface, PROVEN rung in eutaxy check, aggregation ([4fcb42c](https://github.com/Kaisenwerk/eutaxy/commit/4fcb42ca1f55f3df289f04d1721fe5ce4c248e17))
* **prover:** TESTED rung and the ladder from CHECKED to TESTED ([5b335ad](https://github.com/Kaisenwerk/eutaxy/commit/5b335ad480f9efb2606ea1ab98306c232f7ef1b6))
* **spec:** export the tokenizer for engines that read annotated modules ([2524fcb](https://github.com/Kaisenwerk/eutaxy/commit/2524fcb9cc7ed320657aa46cfb0daebf18cf5ec0))


### Bug Fixes

* **eutaxy:** show the repository README and keywords on the npm page ([a200238](https://github.com/Kaisenwerk/eutaxy/commit/a200238fea00fddfe7b5fa6af95693ffd5d6620f))

## [0.5.1](https://github.com/Kaisenwerk/eutaxy/compare/v0.5.0...v0.5.1) (2026-10-25)


### Features

* **cli:** --budget-ms replaces the scenario's time budget ([6455130](https://github.com/Kaisenwerk/eutaxy/commit/6455130d913d1577e30a7335d52fc7db94ae822b))
* **cli:** eutaxy check and regression tests run Workflow scenarios ([6756ecc](https://github.com/Kaisenwerk/eutaxy/commit/6756ecceada593de20079c6768ca886b691d77f2))
* **cloudflare:** deprecate QueueHandler, the former name of WorkerHandler ([5441c57](https://github.com/Kaisenwerk/eutaxy/commit/5441c574222b6a4b054cdea3ae5980983942cf55))
* **cloudflare:** model R2 buckets ([886317b](https://github.com/Kaisenwerk/eutaxy/commit/886317b99e712594f7829b585216fbe8cbb1a438))
* **cloudflare:** Workflows as a model of the engine ([51805a8](https://github.com/Kaisenwerk/eutaxy/commit/51805a82cbf9cec95f276dd5b7863a44efdcd072))
* **core:** references invariant for rows another snapshot must name ([38d66b9](https://github.com/Kaisenwerk/eutaxy/commit/38d66b9b854f3a1d12094fed802a4b99779deb15))
* **engine:** seeded runs place faults by position, not by a chance at each point ([875590f](https://github.com/Kaisenwerk/eutaxy/commit/875590ffd57a1bae03b317866ee802565515e25b))
* **eutaxy:** deprecate checkSpecModule, lemmaBool and lemmaUnresolved ([56a4ef2](https://github.com/Kaisenwerk/eutaxy/commit/56a4ef2d8ea63d9b211f5352db69e43959857947))


### Bug Fixes

* **core:** one toJson summarizes every payload, in any time zone ([c498418](https://github.com/Kaisenwerk/eutaxy/commit/c4984182df64158d3509e421f67f78b1ff54a947))
* **engine:** a real deadline past the host's timer limit waits ([69d851f](https://github.com/Kaisenwerk/eutaxy/commit/69d851f30c6788bf5967de435411d9278fd006d7))
* **engine:** count the run that turns the reduction off as a schedule ([61c7439](https://github.com/Kaisenwerk/eutaxy/commit/61c743923794880d3433a1f3573f6fcf8af5198b))
* **report:** print the Exhaustive line on every exhaustive verdict ([e58248d](https://github.com/Kaisenwerk/eutaxy/commit/e58248d388df44134b76bf47b9ec67114c76daec))

## [0.5.0](https://github.com/Kaisenwerk/eutaxy/compare/v0.4.0...v0.5.0) (2026-10-24)


### Features

* **cli:** check --exhaustive and the exhaustive verdict line ([0bef255](https://github.com/Kaisenwerk/eutaxy/commit/0bef25594592820c7015ef989624aceabd217215))
* **cli:** check a scenario's specs ([728c9e1](https://github.com/Kaisenwerk/eutaxy/commit/728c9e19d68636f9fe0f12e5b23e9384df0794d3))
* **cloudflare:** caller retry delays and response deadline on the http drive ([0cf77fe](https://github.com/Kaisenwerk/eutaxy/commit/0cf77fedd56650216cbc2087cbd4e7d75f6d40de))
* **cloudflare:** Durable Object alarms in virtual time ([7802486](https://github.com/Kaisenwerk/eutaxy/commit/78024866c3ce88e0bdeca42684abee0157cf7c3b))
* **cloudflare:** Durable Objects behind a proxied stub boundary ([81cd7aa](https://github.com/Kaisenwerk/eutaxy/commit/81cd7aa3168b0804898ae6b23b76b96013c5417d))
* **cloudflare:** interleave calls into an object at its outbound I/O ([c542f89](https://github.com/Kaisenwerk/eutaxy/commit/c542f893af51b76f05544eba457b02c428a7403f))
* **cloudflare:** refines and d1Read helpers, specs in scenarios ([9299c2b](https://github.com/Kaisenwerk/eutaxy/commit/9299c2b90189661fad02d2d3ebbc72038f964ef5))
* **core:** refines, spec verdicts and scenario specs ([d51308d](https://github.com/Kaisenwerk/eutaxy/commit/d51308dd40215be9d0c67f0144c10e21e299222a))
* **core:** unique state invariant ([c0aa034](https://github.com/Kaisenwerk/eutaxy/commit/c0aa0347045efbabe298410d2b3899ab1cb42ade))
* **engine:** abandon hooks for effects and safer nesting ([f87e4f5](https://github.com/Kaisenwerk/eutaxy/commit/f87e4f5be16dd3be9da851074d558edb0a21e65d))
* **engine:** delayed events, mid-delivery enqueue, bookkeeping invocations ([31d47de](https://github.com/Kaisenwerk/eutaxy/commit/31d47dea2ce0833fd1e59eea1d66785186b230ac))
* **engine:** exhaustive exploration with partial-order reduction ([d6f253d](https://github.com/Kaisenwerk/eutaxy/commit/d6f253d75e34e09dd38d7118dd330382845bffa3))
* **engine:** nested effects and a network guard for platform work ([02beed8](https://github.com/Kaisenwerk/eutaxy/commit/02beed85e061bf445cddf252f76226e9527298a7))
* **engine:** observe core functions as decisions ([ecade52](https://github.com/Kaisenwerk/eutaxy/commit/ecade52523be5927cb6f7a60709e5b671cc2c3e0))
* **engine:** run concurrent invocations interleaved at effects ([af52a95](https://github.com/Kaisenwerk/eutaxy/commit/af52a95889612a032181512dcd0289ba4fdb739f))
* **engine:** turns at hosted code's own effects ([3e40206](https://github.com/Kaisenwerk/eutaxy/commit/3e40206425b2eac38b36bdc2a5ba3505edb52824))
* **prover:** the CHECKED rung ([08daf65](https://github.com/Kaisenwerk/eutaxy/commit/08daf655d7a37cd2a306288e131ef957903251e4))
* **report:** spec verdicts, and replays that observe the core ([d8b8a9b](https://github.com/Kaisenwerk/eutaxy/commit/d8b8a9be47e0d47185b084f53bea51ff608e8307))
* **spec:** SpecIR and a Lemma parser, printer and predicate compiler ([cb8d4fc](https://github.com/Kaisenwerk/eutaxy/commit/cb8d4fc1171a0da2ef9daefbc64416c981a5a4e5))


### Bug Fixes

* **cli:** the help's exit codes include a refuted spec ([5fa4080](https://github.com/Kaisenwerk/eutaxy/commit/5fa408066a3dc5576080f7a58a4601b85d2fa430))
* **cloudflare:** say what a concurrent run explores inside a Durable Object ([e3fb511](https://github.com/Kaisenwerk/eutaxy/commit/e3fb511db622335e23ea6061a5eb2008c520aeb9))
* **engine:** end hung effects, wait for Web Crypto, wake turns on progress ([387b6f6](https://github.com/Kaisenwerk/eutaxy/commit/387b6f62b639a4187c178c1fe3f285ac1e87e7cd))


### Miscellaneous Chores

* release 0.5.0 ([c14ff2c](https://github.com/Kaisenwerk/eutaxy/commit/c14ff2cef91aa2f9ee5c639182e1992f361b77a1))

## 0.4.0 (2026-10-23)


### Features

* initial release ([2ee7747](https://github.com/Kaisenwerk/eutaxy/commit/2ee77470b9a1171a582ffa96a1ef6b6bc48a9aa3))
