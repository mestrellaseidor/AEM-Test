### 1. What is the correct location in the AEM project structure for the Dispatcher configuration files (e.g., `default.farm`)?

a) `ui.apps/src/main/content/META-INF/vault/config/`
b) `dispatcher/src/conf/`
c) `ui.config/src/main/content/jcr_root/apps/my-project/config/`
d) `core/src/main/resources/`

**Answer:** b) `dispatcher/src/conf/`
**Explanation:** In the standard AEMaaCS Maven archetype, Dispatcher configurations are isolated in the **`dispatcher`** Maven module under the **`src/conf/`** path. This module is packaged separately for deployment via Cloud Manager.

---

### 2. In AEMaaCS, what is the key design philosophy that prohibits code or configurations under `/apps` from being changed after deployment?

a) State Management
b) Headless Architecture
c) Immutability
d) Content as a Service (CaaS)

**Answer:** c) Immutability
**Explanation:** The **Immutability** principle is central to AEMaaCS, ensuring code consistency and supporting the zero-downtime Blue/Green deployment strategy by making the `/apps` content read-only at runtime.

---

### 3. Which artifact is built and uploaded to Cloud Manager to deploy OSGi configurations (`.cfg.json`) specific to different run modes?

a) `core`
b) `ui.apps`
c) `ui.config`
d) `ui.content`

**Answer:** c) `ui.config`
**Explanation:** The **`ui.config`** Maven module is dedicated to managing all OSGi configurations (`.cfg.json` files), often partitioned by run mode (e.g., `.dev`, `.author`, `.publish`).

---

### 4. What is the primary tool used for code deployment into AEM as a Cloud Service environments?

a) CRX Package Manager
b) FileVault (VLT)
c) Cloud Manager Pipelines
d) The AEM Developer Console

**Answer:** c) Cloud Manager Pipelines
**Explanation:** **Cloud Manager** is the mandatory, centralized CI/CD tool for AEMaaCS. All code deployments, testing, and promotion must be performed through its pipelines.

---

### 5. Which `run mode` suffix should be used for an OSGi configuration file intended only for the Publish service in the staging environment?

a) `config.publish`
b) `config.dev`
c) `config.author.stage`
d) `config.publish.stage`

**Answer:** d) `config.publish.stage`
**Explanation:** Run modes are combined using dot notation (`.`). This configuration is specific to the **`publish`** service and the **`stage`** environment, resulting in the suffix `.publish.stage`.

---

### 6. Which file type is used in AEMaaCS to define JCR structures (e.g., folders, permissions, user groups) that the application needs to write to at runtime?

a) `filter.xml`
b) `repoinit.txt`
c) `content.xml`
d) `sling:Folder`

**Answer:** b) `repoinit.txt`
**Explanation:** The **`repoinit.txt`** file contains repository initialization statements to create nodes, service users, and define access control lists (ACLs) needed for mutable content at runtime.

---

### 7. In the Dispatcher configuration, what does setting `/allowAuthorized "1"` enable?

a) Only anonymous users can access the content.
b) The Dispatcher cache is bypassed for all POST requests.
c) Pages requested by authenticated users can be served from the Dispatcher cache.
d) Only AEM Author instances are allowed access.

**Answer:** c) Pages requested by authenticated users can be served from the Dispatcher cache.
**Explanation:** By default, authenticated requests bypass the cache. Setting **`/allowAuthorized "1"`** allows the Dispatcher to cache content for authenticated users, usually requiring additional rules to prevent caching personalized data globally.

---

### 8. What is the recommended maximum TTL (Time-To-Live) for cached pages in the Dispatcher configuration for AEMaaCS?

a) 5 minutes
b) 1 day
c) 1 week
d) No limit, rely entirely on invalidation.

**Answer:** b) 1 day
**Explanation:** While AEMaaCS relies heavily on content **invalidation**, setting a long, non-infinite TTL, such as **1 day**, is a recommended best practice to ensure stale content expires eventually in the event of a cache invalidation failure.

---

### 9. How are changes to Client Libraries deployed to the Dispatcher cache invalidated in AEMaaCS?

a) A manual cache flush is required on every deployment.
b) AEM automatically generates versioned URLs (fingerprinting) which trigger a cache update on deployment.
c) The Dispatcher ignores Client Library caching.
d) The CDN handles all caching and invalidation.

**Answer:** b) AEM automatically generates versioned URLs (fingerprinting) which trigger a cache update on deployment.
**Explanation:** AEMaaCS uses a **client library fingerprinting** mechanism (appending a deployment timestamp to the URL) so that a deployment generates a new, unique URL, forcing the Dispatcher and CDN to fetch the new file.

---

### 10. What mechanism ensures that AEMaaCS deployments occur with zero downtime?

a) Session Persistence
b) Blue/Green Deployment (Rolling Updates)
c) Replication Agents
d) Dispatcher Load Balancing

**Answer:** b) Blue/Green Deployment (Rolling Updates)
**Explanation:** AEMaaCS uses a **Blue/Green deployment** strategy (also known as Rolling Updates). The new version of the code is deployed to new, running instances, and traffic is gradually shifted, ensuring continuous service availability.

---

### 11. Where should custom Oak index definitions (e.g., for optimizing custom JCR queries) be placed in the project structure for AEMaaCS?

a) `ui.content` under `/oak:index`
b) `core` module resources
c) `ui.apps` under `/oak:index`
d) Via the AEM Web Console

**Answer:** c) `ui.apps` under `/oak:index`
**Explanation:** Oak indexes are considered immutable configurations and must be placed in the **`ui.apps`** module under the path **`/oak:index`** for deployment with the code package.

---

### 12. What is the recommended way to handle sensitive, mutable configuration values (e.g., API keys) that authors should be able to change in the AEMaaCS UI?

a) Hardcode them in the `core` bundle.
b) Use OSGi configurations managed via Configuration Browser in Cloud Manager.
c) Store them as JCR properties under `/content`.
d) Store them as environment variables only.

**Answer:** b) Use OSGi configurations managed via Configuration Browser in Cloud Manager.
**Explanation:** Sensitive, mutable configurations are best managed via **Cloud Manager's Configuration Browser** and applied as OSGi configurations (`.cfg.json`) to the running environment, keeping them out of the source code.

---

### 13. What is the main purpose of the `ui.content` Maven module in an AEMaaCS project?

a) Java business logic
b) OSGi configurations
c) Frontend files (CSS/JS)
d) Mutable content, such as Editable Templates, Policies, and initial content structures.

**Answer:** d) Mutable content, such as Editable Templates, Policies, and initial content structures.
**Explanation:** The **`ui.content`** module contains content that is *expected* to be modified by authors, which includes the initial definitions for Editable Templates and their associated policies.

---

### 14. When writing a custom AEM Health Check, which interface must the Java class implement to register it automatically?

a) `org.osgi.service.component.annotations.Component`
b) `com.adobe.granite.task.ProcessStep`
c) `org.apache.sling.hc.api.HealthCheck`
d) `com.day.cq.wcm.api.WCMUsePojo`

**Answer:** c) `org.apache.sling.hc.api.HealthCheck`
**Explanation:** For an OSGi component to be recognized and registered as an AEM Health Check, it must implement the **`HealthCheck`** interface from the Sling Health Check API.

---

### 15. In AEMaaCS, how should a developer implement a periodic task?

a) By creating a custom Cron Job outside of AEM.
b) By creating a custom `WorkflowProcess`.
c) By using Sling Schedulers (via `@Component` properties).
d) By using JCR Event Listeners.

**Answer:** c) By using Sling Schedulers (via `@Component` properties).
**Explanation:** **Sling Schedulers** are the standard OSGi-compliant method for executing recurring or delayed jobs within the AEM environment, typically configured using a cron expression in the component properties.

---

### 16. In AEMaaCS, where must all custom code, configurations, and components reside?

a) Under `/content`
b) Under `/apps` (as immutable content)
c) Under `/var`
d) Under `/etc`

**Answer:** b) Under `/apps` (as immutable content)
**Explanation:** All application-specific code, scripts, and configurations must be deployed under **`/apps`**, maintaining the principle of immutability.

---

### 17. What does the `ui.config` Maven module primarily contain in an AEMaaCS project structure?

a) HTML Templates and HTL scripts.
b) Mutable content and folder structures (e.g., editable templates).
c) OSGi configurations (`.cfg.json` files).
d) Java business logic (Sling Models, Services).

**Answer:** c) OSGi configurations (`.cfg.json` files).
**Explanation:** This reiterates that `ui.config` is solely for **OSGi configurations**.

---

### 18. In the context of AEMaaCS, what is the key design philosophy known as 'immutable content'?

a) Content that can never be modified by authors.
b) Code and configurations stored under `/apps` that cannot be changed after deployment.
c) Content that is cached permanently on the Dispatcher.
d) User-generated content stored in the JCR.

**Answer:** b) Code and configurations stored under `/apps` that cannot be changed after deployment.
**Explanation:** **Immutable content** refers to the deployed code/config under `/apps` that cannot be modified at runtime.

---

### 19. Which AEMaaCS specific file is used to define the allowed paths that can be written to by applications at runtime?

a) `filter.xml`
b) `repoinit.txt`
c) `config.yaml`
d) `content.xml`

**Answer:** b) `repoinit.txt`
**Explanation:** The **`repoinit.txt`** file is used to create system users and grant them the necessary Access Control Lists (ACLs) to write to specific paths (permissions) at runtime.

---

### 20. In the Dispatcher configuration, what does the `/allowAuthorized "1"` directive primarily control?

a) Whether users can log in to the AEM author environment.
b) Whether pages requested by authenticated users are served from the Dispatcher cache.
c) Whether the Dispatcher can handle POST requests.
d) Whether the Dispatcher is allowed to serve content from the `/content` path.

**Answer:** b) Whether pages requested by authenticated users are served from the Dispatcher cache.
**Explanation:** The directive specifically controls caching behavior for **authenticated requests**, allowing them to be served from the Dispatcher cache.

---

### 21. When a deployment occurs via Cloud Manager, which service is *not* allowed to be stopped manually or through code?

a) The OSGi Framework
b) The `org.apache.sling.api.resource.ResourceResolverFactory`
c) The Apache Felix Web Console
d) All AEM OSGi bundles/services must be robust enough to handle restarts (rolling updates).

**Answer:** d) All AEM OSGi bundles/services must be robust enough to handle restarts (rolling updates).
**Explanation:** Due to the **Rolling Updates** deployment model, custom services must be stateless and designed to handle dynamic restarts without causing any downtime or service interruption.

---

### 22. What is the recommended maximum TTL (Time-To-Live) for cached assets and pages in the Dispatcher configuration for AEMaaCS?

a) 1 day
b) 1 hour
c) 1 month
d) 1 day (A longer TTL is best practice, relying on invalidation rather than expiration for fresh content).

**Answer:** d) 1 day (A longer TTL is best practice, relying on invalidation rather than expiration for fresh content).
**Explanation:** **1 day** is the recommended maximum TTL as a fallback for invalidation mechanisms.

---

### 23. In AEMaaCS, how are custom index definitions for Oak (e.g., for custom queries) deployed?

a) Via the JCR Package Manager on the Author instance.
b) They must be included in the `ui.apps` package under `/oak:index`.
c) They must be included in the `ui.content` package under `/oak:index`.
d) They are created and managed automatically by AEM.

**Answer:** b) They must be included in the `ui.apps` package under `/oak:index`.
**Explanation:** Oak index definitions are immutable and must be deployed with the code in the **`ui.apps`** module under `/oak:index`.

---

### 24. Which annotation is used in a Sling Model to inject an OSGi service?

a) `@Inject` (with dependency set)
b) `@Reference`
c) `@OSGiService`
d) `@Self`

**Answer:** c) `@OSGiService`
**Explanation:** The **`@OSGiService`** annotation is the explicit and correct way to inject a registered OSGi service instance into a field within a Sling Model.

---

### 25. Which object is the recommended adapter class to pass to the `@Model` annotation to access JCR properties and child resources of a component instance?

a) `SlingHttpServletRequest.class`
b) `Page.class`
c) `Resource.class`
d) `PageManager.class`

**Answer:** c) `Resource.class`
**Explanation:** The component's properties and child nodes are part of the JCR node, which is represented by the **`Resource`** object in Sling. Adapting from `Resource.class` provides access to component data.

---

### 26. When injecting a field in a Sling Model, which injection strategy ensures that injection will not fail even if the dependency is missing?

a) `REQUIRED` (Default)
b) `FIELD`
c) `OPTIONAL`
d) `AUTO`

**Answer:** c) `OPTIONAL`
**Explanation:** Setting the injection strategy to **`OPTIONAL`** ensures that if the dependency is missing, the model instantiates successfully, and the field is simply set to `null`.

---

### 27. What is the standard and recommended way to write unit tests for Sling Models and OSGi Services in AEM projects?

a) Integration Tests using an AEM instance.
b) Unit Tests using AEM Mocks (`io.wcm.testing.aem-mocks`).
c) Functional Tests using Selenium.
d) Code coverage analysis only.

**Answer:** b) Unit Tests using AEM Mocks (`io.wcm.testing.aem-mocks`).
**Explanation:** **AEM Mocks** is the de facto standard framework for setting up an isolated, mocked environment to run unit tests against Sling Models and OSGi services quickly and efficiently.

---

### 28. Which annotation is used to execute a method immediately after all injections have been completed in a Sling Model?

a) `@Init`
b) `@PostConstruct`
c) `@Ready`
d) `@Inject`

**Answer:** b) `@PostConstruct`
**Explanation:** The **`@PostConstruct`** annotation marks a method that is executed by the Sling Model framework once the object is fully instantiated and all dependency injections are complete.

---

### 29. In an OSGi service, which method must be used to safely obtain a `ResourceResolver` from the `ResourceResolverFactory` to ensure proper resource management?

a) `getResourceResolver(null)`
b) `getServiceResourceResolver(Map<String, Object> authenticationInfo)`
c) `getAdministrativeResourceResolver()` (Deprecated)
d) `getResourceResolver(Session session)`

**Answer:** b) `getServiceResourceResolver(Map<String, Object> authenticationInfo)`
**Explanation:** **`getServiceResourceResolver()`** is the secure, recommended method that requires an authenticated mapping (Service User) and adheres to the principle of least privilege.

---

### 30. What is the purpose of the `service.ranking` property in an OSGi service component definition?

a) Defines the service's priority for loading bundles.
b) Defines the service's priority relative to other services implementing the same interface.
c) Defines the component's visibility in the OSGi console.
d) Defines the thread priority for the service.

**Answer:** b) Defines the service's priority relative to other services implementing the same interface.
**Explanation:** When multiple OSGi components implement the same interface, **`service.ranking`** (a higher number means a higher priority) determines which service instance is returned when a consumer requests the service.

---

### 31. To ensure a Java class is registered as a component, which annotation must be used?

a) `@SlingServlet`
b) `@Model`
c) `@Component`
d) `@Service`

**Answer:** c) `@Component`
**Explanation:** The **`@Component`** annotation is the fundamental OSGi annotation that tells the framework to manage the class as a component and its lifecycle.

---

### 32. In which Maven module should the Java business logic (Sling Models, Services, etc.) reside in a standard AEM project?

a) `ui.apps`
b) `core`
c) `ui.content`
d) `launcher`

**Answer:** b) `core`
**Explanation:** The **`core`** module is the dedicated location for all Java code, including OSGi services, Sling Models, and backend logic.

---

### 33. When adapting a `SlingHttpServletRequest` to a Sling Model, how can you inject an attribute set on the request object (e.g., using `request.
setAttribute()` in a pre-processor)?
a) `@ValueMapValue`
b) `@RequestAttribute`
c) `@ScriptVariable`
d) `@Self`

**Answer:** b) `@RequestAttribute`
**Explanation:** The **`@RequestAttribute`** annotation is used to inject values that were previously set onto the `SlingHttpServletRequest` object using its `setAttribute()` method.

---

### 34. Which OSGi service property is used to register a servlet based on the resource type of an AEM component?

a) `sling.servlet.paths`
b) `sling.servlet.resourceTypes`
c) `sling.servlet.extensions`
d) `sling.servlet.selectors`

**Answer:** b) `sling.servlet.resourceTypes`
**Explanation:** **`sling.servlet.resourceTypes`** maps the servlet to a specific component type. When a request hits a resource of that type, the servlet can handle the request.

---

### 35. What is the term for the mechanism in Sling that allows a resource to be converted into a different object type, such as a custom Sling Model?

a) JCR API
b) The JCR Query Manager
c) The Sling Adapter Factory
d) The Resource Provider

**Answer:** c) The Sling Adapter Factory
**Explanation:** The **Sling Adapter Factory** is the core framework component that enables the conversion (`adaptTo()`) of one object (like a `Resource` or `Request`) into another (like a `Sling Model`).

---

### 36. Which of the following JCR concepts defines the available properties and their types for a given node (like a component's dialog data)?

a) Mixins
b) ACLs
c) Node Types (e.g., `cq:Page`, `nt:unstructured`)
d) Workflows

**Answer:** c) Node Types (e.g., `cq:Page`, `nt:unstructured`)
**Explanation:** **Node Types** define the structure, allowed child nodes, and required/optional properties of a JCR node, acting as a schema for content storage.

---

### 37. What is the primary risk of using an Administrative Resource Resolver (now deprecated) instead of a Service User?

a) Performance degradation.
b) Security vulnerability due to having unnecessary global read/write access.
c) Compatibility issues with HTL.
d) Cache invalidation problems.

**Answer:** b) Security vulnerability due to having unnecessary global read/write access.
**Explanation:** The Administrative Resolver provided **unrestricted, global access** to the entire repository. **Service Users** adhere to the principle of least privilege, improving security.

---

### 38. To programmatically retrieve a service resource resolver, what is required besides the `ResourceResolverFactory`?

a) An active JCR Session.
b) The path to the user.
c) A Service User Mapping (defined via OSGi config for the bundle).
d) A system token.

**Answer:** c) A Service User Mapping (defined via OSGi config for the bundle).
**Explanation:** A **Service User Mapping** is an OSGi configuration that links the symbolic name of the code bundle to a system user defined in the JCR, allowing the `ResourceResolverFactory` to resolve the service user's credentials.

---

### 39. Which annotation is the recommended and cleaner approach to inject a JCR property value from the current resource's `ValueMap` into a Sling Model field?

a) `@Inject`
b) `@ScriptVariable`
c) `@ValueMapValue`
d) `@Self`

**Answer:** c) `@ValueMapValue`
**Explanation:** The **`@ValueMapValue`** annotation is specifically designed to inject properties from the current resource's `ValueMap` (the component's saved dialog data), handling type conversion and property name mapping efficiently.

---

### 40. How should a developer register a Java class as an OSGi Service that is available for injection into other services or Sling Models?

a) Use the `@SlingServlet` annotation.
b) Implement `SlingModel.class`.
c) Use the `@Component(service = MyService.class)` annotation.
d) Extend `AbstractComponent`.

**Answer:** c) Use the `@Component(service = MyService.class)` annotation.
**Explanation:** The **`service`** attribute in the `@Component` annotation is used to declare which interface(s) the component provides as a service, making it discoverable and injectable by other components.

---

### 41. What is the correct scope to use in a Sling Model annotation (`@Model`) to ensure the model is bound to the request lifecycle and not cached globally?

a) `via = Resource.class`
b) `adaptables = Resource.class`
c) `defaultInjectionStrategy = Optional.class`
d) `adaptables = SlingHttpServletRequest.class`

**Answer:** d) `adaptables = SlingHttpServletRequest.class`
**Explanation:** When the model is adapted from the **`SlingHttpServletRequest`**, its lifecycle is bound to the duration of the request, preventing it from being accidentally cached as a resource property.

---

### 42. To retrieve an editable property of a component from an associated Sling Model, which object should the Sling Model typically be adaptable from?

a) `Session`
b) `PageManager`
c) `Resource`
d) `Page`

**Answer:** c) `Resource`
**Explanation:** Component properties are stored as JCR properties on the **`Resource`** node.

---

### 43. What is the primary difference between a `SlingServlet` registered by `resourceType` and one registered by `paths`?

a) `resourceType` servlets handle requests for specific AEM components; `paths` servlets handle generic requests to a URL.
b) `resourceType` servlets are always GET requests; `paths` servlets are always POST requests.
c) `paths` servlets are faster; `resourceType` servlets are more secure.
d) There is no functional difference.

**Answer:** a) `resourceType` servlets handle requests for specific AEM components; `paths` servlets handle generic requests to a URL.
**Explanation:** A **`resourceType`**-bound servlet is contextual to an AEM component instance, while a **`paths`**-bound servlet is a simple, generic endpoint mapping directly to a URL path.

---

### 44. Which HTL display context is applied by default to variables and expressions, ensuring basic HTML escaping of characters like `<`, `>`, and `&`?

a) `context='html'`
b) `context='uri'`
c) `context='text'`
d) `context='unsafe'`

**Answer:** c) `context='text'`
**Explanation:** The default context in HTL is **`text`**, which automatically escapes characters like `<`, `>`, and `&` to prevent simple Cross-Site Scripting (XSS) attacks.

---

### 45. How do you instantiate a Sling Model named `MyModel` for use within an HTL script?

a) `<div data-sly-call.model="MyModel">...</div>`
b) `<div data-sly-get.model="MyModel">...</div>`
c) `<div data-sly-use.model="MyModel">...</div>`
d) `<div data-sly-import.model="MyModel">...</div>`

**Answer:** c) `<div data-sly-use.model="MyModel">...</div>`
**Explanation:** The **`data-sly-use`** block statement is used to instantiate helper objects, including Sling Models (by providing the fully qualified class name), and assigns the instance to a variable (`model`).

---

### 46. What is the primary block statement used to iterate over a list or collection in HTL?

a) `data-sly-repeat`
b) `data-sly-list`
c) `data-sly-each`
d) `data-sly-loop`

**Answer:** b) `data-sly-list`
**Explanation:** **`data-sly-list`** is the correct and standard HTL statement for iterating over lists and arrays, providing access to iteration status properties like `index` and `count` via the `item` variable.

---

### 47. What is the effect of using `data-sly-unwrap` on a container HTML element in HTL?

a) It hides the content if the current author is an admin.
b) It prevents the element's content from being rendered.
c) It removes the surrounding host element from the rendered output.
d) It ensures the element is rendered only in the author environment.

**Answer:** c) It removes the surrounding host element from the rendered output.
**Explanation:** **`data-sly-unwrap`** instructs HTL to skip rendering the host HTML tag on which it is placed, while still processing and rendering all of its contents/children.

---

### 48. Which HTL variable provides access to the request object for getting parameters, headers, or setting attributes?

a) `properties`
b) `resource`
c) `currentPage`
d) `request`

**Answer:** d) `request`
**Explanation:** The **`request`** variable is one of the globally available objects in HTL, representing the current `SlingHttpServletRequest` object.

---

### 49. How should a developer include the HTL script of another component (`/apps/my-project/components/child`) within the current component's script, rendering the child component using the *current resource*?

a) `<sly data-sly-call.model="MyModel">...</sly>`
b) `<sly data-sly-resource='child-resource-name'></sly>` (using the name of the child node)
c) `<sly data-sly-call='child'></sly>`
d) `<sly data-sly-import.model="MyModel">...</sly>`

**Answer:** b) `<sly data-sly-resource='child-resource-name'></sly>` (using the name of the child node)
**Explanation:** The **`data-sly-resource`** statement includes a resource (child, sibling, or arbitrary path) and processes it using the rendering script associated with that resource's `sling:resourceType`. This is the mechanism for component inclusion.

---

### 50. What is the purpose of setting the `allowProxy` property to `true` on a client library (`cq:ClientLibraryFolder`)?

a) To allow the library to be served from the `/etc/clientlibs` secure path.
b) To allow the library to be served from the `/etc.clientlibs/` proxy path, enabling the Dispatcher to cache it.
c) To enable CORS.
d) To allow the content to be bundled.

**Answer:** b) To allow the library to be served from the `/etc.clientlibs/` proxy path, enabling the Dispatcher to cache it.
**Explanation:** The **`allowProxy`** property enables the client library to be served via the `/etc.clientlibs/` path, which is a key requirement for proper caching by the Dispatcher and CDN.

---

### 51. Which client library property is used to combine the content of multiple Client Libraries into a single aggregated file?

a) `dependencies`
b) `embed`
c) `categories`
d) `proxy`

**Answer:** b) `embed`
**Explanation:** The **`embed`** property is used to specify other client library categories whose files should be merged directly into the output of the current client library, reducing the number of requests.

---

### 52. To conditionally render an element in HTL, which block statement is used?

a) `data-sly-repeat`
b) `data-sly-test` (or `data-sly-if`)
c) `data-sly-use`
d) `data-sly-unwrap`

**Answer:** b) `data-sly-test` (or `data-sly-if`)
**Explanation:** The **`data-sly-test`** (or its alias `data-sly-if`) statement is the control flow mechanism for conditional rendering. If the expression is truthy, the element and its content are rendered.

---

### 53. When building a component for the Style System, what is the purpose of the `cq:style.xml` file?

a) It defines the component's dialog fields.
b) It defines the component's sling models.
c) It defines the group and options for CSS classes available to the author.
d) It defines the allowed components inside the container.

**Answer:** c) It defines the group and options for CSS classes available to the author.
**Explanation:** The **`cq:style.xml`** file is placed in the component's structure to define the available CSS classes that an author can select and apply to the component via the Style System.

---

### 54. In HTL, how can you concatenate two strings, `str1` and `str2`?

a) `${str1 + str2}`
b) `${str1 @ append=str2}`
c) `${str1 | str2}`
d) `${str1.concat(str2)}`

**Answer:** b) `${str1 @ append=str2}`
**Explanation:** HTL uses the **`@`** operator for string formatting options like prepending (`prepend`) or appending (`append`) values to a primary expression.

---

### 55. What does the `data-sly-include` statement do in HTL?

a) Renders the target resource using its resource type.
b) Includes the contents of a target HTML file/script.
c) Instantiates a Sling Model.
d) Defines a reusable block of code.

**Answer:** b) Includes the contents of a target HTML file/script.
**Explanation:** **`data-sly-include`** simply includes the raw output of a referenced HTML/HTL file into the current output stream without altering the current rendering context.

---

### 56. What is the primary benefit of using Client Libraries for front-end resource inclusion?

a) They only allow ES6+ JavaScript.
b) Automatic dependency resolution and deduplication across the page.
c) They force all assets to be served from the JCR root.
d) They bypass the Dispatcher cache.

**Answer:** b) Automatic dependency resolution and deduplication across the page.
**Explanation:** The AEM Client Library Manager automatically resolves dependencies and ensures that the same library category is only included once in the final page markup.

---

### 57. Which HTL utility object is commonly used to ensure correct inclusion of client libraries based on their categories?

a) `wcm.util`
b) `i18n`
c) `clientLib`
d) `xss`

**Answer:** c) `clientLib`
**Explanation:** The **`clientLib`** object is the utility available in HTL for including client libraries by category, which also enables versioning/fingerprinting correctly in AEMaaCS.

---

### 58. Which HTL expression is used to access properties of the current resource, such as `jcr:title`?

a) `${resource.title}`
b) `${properties.jcrTitle}`
c) `${page.title}`
d) `${component.title}`

**Answer:** b) `${properties.jcrTitle}`
**Explanation:** The **`properties`** variable provides access to the current resource's `ValueMap`. JCR properties are accessed using their camel-cased names (e.g., `jcr:title` becomes `jcrTitle`).

---

### 59. Which HTL display context should be used when outputting HTML content that was entered by an author in a Rich Text Editor (RTE) to prevent XSS attacks?

a) `context='text'`
b) `context='html'`
c) `context='uri'`
d) `context='unsafe'`

**Answer:** b) `context='html'`
**Explanation:** The **`context='html'`** ensures the output is passed through the AEM XSS API's HTML sanitizer, which strips out dangerous scripts while preserving safe formatting tags.

---

### 60. How can a developer include one component's HTL script (`/apps/my-project/components/content/child`) within another component's HTL script, passing the current resource to it?

a) `<sly data-sly-include='child.html'></sly>`
b) `<sly data-sly-resource='child'></sly>` (assuming 'child' is the name of the resource to include)
c) `<sly data-sly-include='/apps/my-project/components/content/child'></sly>`
d) `<sly data-sly-resource='@path=child'></sly>`

**Answer:** b) `<sly data-sly-resource='child'></sly>` (assuming 'child' is the name of the resource to include)
**Explanation:** **`data-sly-resource`** delegates rendering to a child resource, executing the child's component script in the process.

---

### 61. In HTL, what is the default behavior regarding escaping/sanitization when outputting a string variable that does not contain HTML?

a) It performs no escaping (context='unsafe').
b) It applies context='text' and escapes characters like `<`, `>`, and `&`.
c) It applies context='html' for sanitization.
d) It only escapes double quotes.

**Answer:** b) It applies context='text' and escapes characters like `<`, `>`, and `&`.
**Explanation:** The default **`text`** context is secure for non-HTML strings.

---

### 62. Which HTL expression is used to check if an object or variable (`myObject`) is *not* null or empty?

a) `${myObject}`
b) `${myObject || 'false'}`
c) `${myObject == true}`
d) `${myObject}` (HTL evaluates an expression to an empty string if it is null or empty. Use `data-sly-test` or `data-sly-if` to check for presence)

**Answer:** d) `${myObject}` (HTL evaluates an expression to an empty string if it is null or empty. Use `data-sly-test` or `data-sly-if` to check for presence)
**Explanation:** The **`data-sly-test`** statement is the mechanism to check for presence, as it evaluates the expression's truthiness (where null/empty is falsey).

---

### 63. Which property on a `cq:ClientLibraryFolder` node is used to define a category name for the client library, allowing it to be included by other components or libraries?

a) `dependencies`
b) `embed`
c) `categories`
d) `allowProxy`

**Answer:** c) `categories`
**Explanation:** The **`categories`** property assigns one or more logical names to the client library, allowing it to be referenced for inclusion, dependencies, or embedding.

---

### 64. Which of the following is the recommended method for including all Client Libraries required for a page template in AEMaaCS?

a) Hardcode the `<link>` and `<script>` tags in the page component.
b) Use the Core Components `ClientLib` component or the `data-sly-use.clientlib` HTL utility.
c) Include them directly in the Dispatcher configuration.
d) Use OSGi configurations to manage Client Library inclusion.

**Answer:** b) Use the Core Components `ClientLib` component or the `data-sly-use.clientlib` HTL utility.
**Explanation:** Using the built-in **`clientLib` HTL utility** or the **Core Component** ensures correct URL generation with versioning (fingerprinting) and handles dependency management and deduplication automatically.

---

### 65. A client library named `myproject.site` needs to ensure that `core.wcm.components.image.v1` is loaded first. Which property on the `myproject.site` clientlib should specify this dependency?

a) `categories`
b) `embed`
c) `dependencies`
d) `required`

**Answer:** c) `dependencies`
**Explanation:** The **`dependencies`** property specifies one or more client library categories that must be loaded and processed by AEM **before** the current client library.

---

### 66. When using a front-end build tool like webpack/npm in an AEM project, which file structure is typically used to integrate the compiled CSS/JS into the AEM project's Client Libraries?

a) A temporary folder that is deleted after deployment.
b) The `ui.content` package.
c) The `ui.apps` package, usually under `/apps/my-project/clientlibs`.
d) The `/etc/designs` folder.

**Answer:** c) The `ui.apps` package, usually under `/apps/my-project/clientlibs`.
**Explanation:** Client Libraries are immutable artifacts (code/configuration) and must be placed within the **`ui.apps`** module under the `/apps` path for deployment via Cloud Manager.

---

### 67. Which HTL expression is used to ensure a component's Client Libraries are included only once on a page, even if the component is used multiple times?

a) `data-sly-repeat`
b) `data-sly-call`
c) `data-sly-use.clientLib`
d) Inclusion via `cq:ClientLibraryFolder` is inherently deduplicated by AEM.

**Answer:** d) Inclusion via `cq:ClientLibraryFolder` is inherently deduplicated by AEM.
**Explanation:** A key feature of the AEM Client Library Manager is **automatic deduplication**. Once a category is included on a page, subsequent requests for the same category are ignored.

---

### 68. What is the recommended approach for bundling multiple Client Libraries together into a single file for improved performance?

a) Manually combine the files into a single `.js` and `.css` file.
b) Use the `dependencies` property.
c) Use the `embed` property on the aggregating Client Library.
d) Use a specific OSGi configuration for Client Library bundling.

**Answer:** c) Use the `embed` property on the aggregating Client Library.
**Explanation:** The **`embed`** property is the mechanism for aggregation, reducing the number of HTTP requests required to load the page.

---

### 69. In AEMaaCS, how are changes to Client Libraries deployed to the dispatcher cache?

a) They are never cached by the Dispatcher.
b) They require a manual cache flush.
c) AEM automatically generates versioned URLs (fingerprinting) which trigger a cache update on deployment.
d) They are only cached after the first user request.

**Answer:** c) AEM automatically generates versioned URLs (fingerprinting) which trigger a cache update on deployment.
**Explanation:** The **fingerprinting** mechanism ensures that the cache-busting occurs automatically on deployment.

---

### 70. What is the consequence of not setting the `allowProxy` property to `true` on a client library that is included on a page?

a) The library will be served directly from `/apps`, which can be a security risk and prevent caching by the Dispatcher.
b) The library will not load at all.
c) The Dispatcher will automatically compress the files.
d) The library will only load on the Author instance.

**Answer:** a) The library will be served directly from `/apps`, which can be a security risk and prevent caching by the Dispatcher.
**Explanation:** Without `allowProxy`, AEM attempts to serve the file from `/apps`. Standard Dispatcher configuration blocks access to `/apps` and `/libs` for security reasons, causing the asset to fail to load or bypass the necessary caching layer.

---

### 71. Where is the primary configuration for an Editable Template (e.g., initial content, structure, allowed components) stored?

a) `/content`
b) `/apps`
c) `/conf`
d) `/var`

**Answer:** c) `/conf`
**Explanation:** Editable Template definitions and their associated policies are stored under the **`/conf`** path, which holds configuration separate from the site's content and code.

---

### 72. Which node name defines a component's edit dialog using Coral UI 3?

a) `dialog`
b) `cq:dialog`
c) `cq:design_dialog`
d) `_cq_dialog`

**Answer:** d) `_cq_dialog`
**Explanation:** The standard node name for a component's configuration dialog (Coral UI 3) is **`_cq_dialog`**, which superseded the legacy dialog names.

---

### 73. What is the main purpose of the `cq:EditConfig` node within a component's definition?

a) To define the component's dialog structure.
b) To define the component's allowed component types.
c) To define authoring behaviors such as listeners, drag/drop targets, and custom actions.
d) To define the policies applied to the component.

**Answer:** c) To define authoring behaviors such as listeners, drag/drop targets, and custom actions.
**Explanation:** The **`cq:EditConfig`** node is used to customize the component's interaction in the editor, defining aspects like drag-and-drop zones (`cq:dropTargets`), editor actions, and component listeners.

---

### 74. To make a component a container (allowing authors to drop other components inside), which JCR property must be set on the component's node?

a) `cq:allowedParents`
b) `cq:isContainer` = `true`
c) `sling:resourceSuperType`
d) `cq:virtual` = `true`

**Answer:** b) `cq:isContainer` = `true`
**Explanation:** Setting the boolean property **`cq:isContainer`** to `true` marks the component as a container, allowing it to accept nested components when authored.

---

### 75. What is the recommended approach for developers to customize the HTML markup of a Core Component?

a) Directly modify the Core Component's HTL file in `/libs`.
b) Copy the Core Component into `/apps` and modify it.
c) Use the `sling:resourceSuperType` and override the specific HTL file (`.html`) in the component.
d) Use the JCR Resource Resolver.

**Answer:** c) Use the `sling:resourceSuperType` and override the specific HTL file (`.html`) in the component.
**Explanation:** This is the **delegation pattern** best practice. A custom component sets the Core Component as its **`sling:resourceSuperType`** and only provides the specific `.html` script to override the markup.

---

### 76. Where are the *structural* policies for an Editable Template defined to enforce that a component is always present in a specific area?

a) The Template's Initial Content node (`jcr:content`).
b) The Component Policy node (`/conf/my-site/settings/wcm/policies`).
c) The Template's Structure node (`structure`).
d) The Design Dialog of the component.

**Answer:** c) The Template's Structure node (`structure`).
**Explanation:** The **`structure`** node of an Editable Template defines the *mandatory* components that cannot be deleted or moved by authors, making them part of the page's structural layout.

---

### 77. When developing an AEM component, what node defines the component's description, group, and title for display in the Side Panel?

a) `_cq_dialog`
b) `cq:EditConfig`
c) The component's root `.content.xml` node (`jcr:title`, `componentGroup`)
d) `cq:design_dialog`

**Answer:** c) The component's root `.content.xml` node (`jcr:title`, `componentGroup`)
**Explanation:** The component's metadata, such as its display name (`jcr:title`) and the group it belongs to (`componentGroup`), is defined on the component's root JCR node, typically represented by **`.content.xml`**.

---

### 78. What is the main benefit of using the Core Components over custom, legacy (WCMUsePojo) components?

a) They are faster to render.
b) They are built with AEMaaCS best practices, security, and scalability in mind, and are supported by Adobe.
c) They automatically generate their own dialogs.
d) They do not require Sling Models.

**Answer:** b) They are built with AEMaaCS best practices, security, and scalability in mind, and are supported by Adobe.
**Explanation:** Core Components adhere to modern AEM development principles (HTL, Sling Models, delegation pattern, secure JCR access), making them the supported, recommended, and best-practice foundation for AEMaaCS projects.

---

### 79. How is the dialog configuration for the Style System defined within a component's structure?

a) In the primary `_cq_dialog/.content.xml` file.
b) In the `cq:EditConfig` node.
c) In the `cq:design_dialog/.content.xml` node.
d) In the `cq:ClientLibraryFolder`.

**Answer:** c) In the `cq:design_dialog/.content.xml` node.
**Explanation:** The Style System options (defined in `cq:style.xml`) are configured via the **Design Dialog (`cq:design_dialog`)**, as these are design-time policies that affect all instances of the component on the page.

---

### 80. What is the purpose of the `sling:resourceSuperType` property on a template's `jcr:content` node?

a) To inherit CSS styles from a base template.
b) To inherit component-level configurations and scripts from a base component or page component.
c) To define allowed components for the template.
d) To define the template's initial content.

**Answer:** b) To inherit component-level configurations and scripts from a base component or page component.
**Explanation:** The `sling:resourceSuperType` property on the page component's `jcr:content` node enables the page component to inherit its rendering logic (HTL scripts) and dialogs from a parent page component.

---

### 81. If a component needs to be rendered differently when it is part of a Live Copy, which component feature or concept should be used?

a) `sling:resourceSuperType`
b) The Blueprint/Live Copy Context (`com.day.cq.wcm.api.msm.LifeCycleActionManager`)
c) `data-sly-unwrap`
d) `cq:EditConfig` listeners

**Answer:** b) The Blueprint/Live Copy Context (`com.day.cq.wcm.api.msm.LifeCycleActionManager`)
**Explanation:** Developers must inspect the Multi-Site Management (MSM) context, typically via the `LifeCycleActionManager` or related APIs, to determine if the resource is a Blueprint or a Live Copy and apply context-specific logic.

---

### 82. When defining the allowed components for an Editable Template, where is this configuration primarily set?

a) On the component itself via the `cq:allowedParents` property.
b) In the Page Policy associated with the template.
c) In the Dispatcher configuration.
d) In the `ui.apps` module.

**Answer:** b) In the Page Policy associated with the template.
**Explanation:** The list of allowed components for the main editable container(s) on a page is primarily configured within the **Policy** (or design configuration) applied to the specific Layout Container in the Editable Template.

---

### 83. Which component property should a developer define to ensure a component has a drag/drop target for assets (e.g., images)?

a) `cq:dropZone`
b) `cq:EditConfig` (with `cq:dropTargets`)
c) `cq:ClientLibraryFolder`
d) `sling:resourceType`

**Answer:** b) `cq:EditConfig` (with `cq:dropTargets`)
**Explanation:** **`cq:dropTargets`** is a child node of `cq:EditConfig` used to define the area (drop zone) and logic for handling the drag-and-drop of assets from the content finder onto the component.

---

### 84. What is the standard and recommended way to extend a Core Component (e.g., the Image Component) without modifying the original component's source code?

a) Copying the Core Component's code and placing it in the project's `/apps` folder.
b) Using the `sling:resourceSuperType` property to point to the Core Component's resource type.
c) Overriding the Core Component's Sling Model interface.
d) Including the Core Component's HTL file via `data-sly-include`.

**Answer:** b) Using the `sling:resourceSuperType` property to point to the Core Component's resource type.
**Explanation:** The **delegation pattern** with **`sling:resourceSuperType`** is the standard for non-invasive extension and customization of Core Components.

---

### 85. Which file defines the properties and UI fields for a component's dialog in the standard AEM development model (Coral UI 3)?

a) `dialog.xml` (Obsolete)
b) `_cq_dialog/.content.xml`
c) `_cq_component/.content.xml`
d) `cq:design_dialog/.content.xml`

**Answer:** b) `_cq_dialog/.content.xml`
**Explanation:** The component dialog structure is defined in the **`_cq_dialog/.content.xml`** file.

---

### 86. When building components for AEMaaCS, what is the best practice for handling CSS class names on the component's outer element?

a) Hardcode the class names in the component's HTL.
b) Use the Core Component's built-in support for the `data-sly-include` statement.
c) Use the Core Component's Style System (`cq:style.xml`) and the `data-sly-unwrap` statement.
d) Use the Core Component's Style System and the `data-sly-include` statement.

**Answer:** c) Use the Core Component's Style System (`cq:style.xml`) and the `data-sly-unwrap` statement.
**Explanation:** The **Style System** provides author control over CSS classes, which is often combined with **`data-sly-unwrap`** to control the rendering of the component wrapper.

---

### 87. How should a developer prevent a component from being displayed in the side panel's components list for a specific Editable Template?

a) Remove the component's `cq:isContainer` property.
b) Set the component's `jcr:title` property to an empty string.
c) Configure the Allowed Components in the Editable Template's Policy or Structure.
d) Delete the component's `_cq_dialog` node.

**Answer:** c) Configure the Allowed Components in the Editable Template's Policy or Structure.
**Explanation:** The visibility of components for authoring is controlled by the **Allowed Components** list defined in the Page Policy or the policies applied to containers within the Editable Template structure.

---

### 88. In the context of the Sling Resource Merger, which property is used to hide a specific node (like a field in a dialog) from a component inherited via `sling:resourceSuperType`?

a) `sling:hideChildren`
b) `sling:hideResource`
c) `sling:hideProperty`
d) `sling:resourceSuperType` = `null`

**Answer:** a) `sling:hideChildren`
**Explanation:** **`sling:hideChildren`** is the Resource Merger directive used to suppress an inherited child node, such as a dialog field.