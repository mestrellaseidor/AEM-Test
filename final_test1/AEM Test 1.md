### 1. What does the response "not cacheable: session not valid" imply?

a) The session manager denied access to the cached file.
b) **The user's session is expired or invalid.**
c) The requested URL is not included in the cache rules.

**Answer:** b) The user's session is expired or invalid.

**Explanation:**
The message `not cacheable: session not valid` is issued by the Dispatcher. It implies that the Dispatcher has detected session information (e.g., a cookie) but has determined it to be invalid or expired. Therefore, the Dispatcher avoids serving potentially outdated or incorrect content from the cache and forwards the request to AEM for a dynamic response.

---
### 2. Which editorial content can be used to access structured data?

a) **Content fragments**
b) Design dialog
c) Experience fragments
d) Dialog

**Answer:** a) Content fragments

**Explanation:**
Content Fragments are the correct choice as they are designed to manage channel-agnostic, structured content. They define a specific data schema (model) and allow for the creation of content that can be easily consumed via APIs (like GraphQL) by various applications, which is ideal for decoupled scenarios.

---
### 3. A Developer is onboarding additional lines of business to an on-premise Adobe Experience Manager application from an enterprise. The Developer currently has one load balancer connected to two Dispatchers, connected to an Adobe Experience Manager publisher each. Which two actions should the Developer perform to scale out the publisher? (Choose two.)

a) **Add Dispatcher and Adobe Experience Manager publisher pairs, and add new Dispatchers to load balancer.**
b) Add Adobe Experience Manager publishers, and add new Adobe Experience Manager publisher to load balancer.
c) Add Adobe Experience Manager publisher, and add new Adobe Experience Manager publisher to Dispatcher farms.
d) Add Dispatcher and Adobe Experience Manager publisher pairs, and add new Adobe Experience Manager Publishers to load balancer.

**Answer:** a

**Explanation:**
(Note: While the question asks for two actions, option 'a' is the single most comprehensive and correct choice). The standard architecture for scaling the publish tier involves adding new publishers, each fronted by its own dispatcher. The new dispatcher instances are then added to the load balancer's configuration to distribute incoming traffic. Option 'a' correctly describes this entire process. Option 'c' describes a partial step but is less complete than 'a'.

---
### 4. In Adobe Experience Manager (AEM) 6.5, when configuring a replication agent, which statements about the "Agent User Id" and its impact on replication is true?

a) **The "Agent User Id" if left empty, the system user account (admin by default) will be used, and this user must have read access on the Author environment and create/write access on the Publish environment.**
b) The "Agent User Id" is only relevant for Dispatcher Flush agents and is not applicable for Default Agents or Reverse Replication agents.
c) The "Agent User Id" field is mandatory and must always be filled out with a specific user account that has read access for replication to function, regardless of the environment (Author or Publish).
d) Configuring the "Agent User Id" with a specific user account is optional for Default Agents, but mandatory for Reverse Replication agents to ensure that content is correctly transported from Publish to Author environments.

**Answer:** a) The "Agent User Id" if left empty, the system user account (admin by default) will be used, and this user must have read access on the Author environment and create/write access on the Publish environment.

**Explanation:**
The "Agent User Id" field is not mandatory. If left blank, AEM will use a default system user (in older versions, this was `admin`; in newer versions and AEMaaCS, it's a specific service user like `replication-service`). This user must have the required read permissions on the source content to be replicated. Specifying a user is a security best practice to limit permissions, but it is not mandatory for the agent to function.

---
### 5. A Developer needs to ensure that a content item will be cached at the dispatcher level. The relevant rules are correctly set. Which path should the Developer use?

a) **/content/test.html**
b) /content/test.html/
c) /content/test.html/foo.jpg

**Answer:** a) /content/test.html

**Explanation:**
Assuming the dispatcher caching rules (`/rules`) are configured to allow caching for `.html` files, a direct request to `/content/test.html` will be cached. The dispatcher creates a file at the corresponding path in its cache docroot. A request ending in a slash (e.g., `/content/test.html/`) would be treated as a request for a directory and is not the correct way to request and cache a specific HTML file.

---
### 6. Where can editable templates be found?

a) Tools > Sites > General > Templates
b) Tools > General > Sites > Templates
c) Tools > Sites > Templates
d) **Tools > General > Templates**

**Answer:** d) Tools > General > Templates

**Explanation:**
In modern AEM versions (6.4+ and AEMaaCS), editable templates are managed globally and are found under the "Tools > General > Templates" console. The "Tools > Sites > Templates" path was used for static templates in older AEM versions.

---
### 7. How can reverse distribution be achieved in the sling content distribution on the target instance?

a) `org.apache.sling.distribution.agent.impl.ReverseDistributionAgentFactory-target.json name="target" packageExporter.endpoints=["http://localhost:4503/libs/sling/distribution/services/exporters/target"]`
b) `org.apache.sling.distribution.agent.impl.ReverseDistributionAgentFactory-reverse.json name="reverse" packageExporter.endpoints=["http://localhost:4503/libs/sling/distribution/services/exporters/reverse"]`
c) **`org.apache.sling.distribution.agent.impl.ReverseDistributionAgentFactory-reverse.json name="target" packageExporter.endpoints=["http://localhost:4503/libs/sling/distribution/services/exporters/reverse"]`**
d) `org.apache.sling.distribution.agent.impl.ReverseDistributionAgentFactory-target.json name="reverse" packageExporter.endpoints=["http://localhost:4503/libs/sling/distribution/services/exporters/reverse"]`

**Answer:** c) `org.apache.sling.distribution.agent.impl.ReverseDistributionAgentFactory-reverse.json name="target" packageExporter.endpoints=["http://localhost:4503/libs/sling/distribution/services/exporters/reverse"]`

**Explanation:**
This configuration correctly sets up a reverse distribution agent. It uses the `ReverseDistributionAgentFactory`, specifies a name for the agent, and defines the endpoint for the package exporter, which is essential for sending content back to the source instance.

---
### 8. In a SAML-enabled Adobe Experience Manager instance, which type of SAML assertion contains information about the user's attributes, such as their name, email, and roles?

a) SAML Configuration Assertion
b) Authentication Assertion
c) **Attribute Assertion**
d) Authorization Decision Assertion

**Answer:** c) Attribute Assertion

**Explanation:**
The Attribute Assertion within a SAML response carries the user's attributes, which are then used by AEM to create and synchronize the user's profile.

---
### 9. What is the purpose of the X-Dispatcher-Info header in a request?

a) Determines the routing path for the request
b) **Triggers the inclusion of the X-Cache-Info response header**
c) Indicates whether the request is coming from the Dispatcher

**Answer:** b) Triggers the inclusion of the X-Cache-Info response header

**Explanation:**
When the Dispatcher adds the `X-Dispatcher-Info` header to a request sent to the publisher, it signals the publisher to include the `X-Cache-Info` header in the response. This response header provides details about how the response was cached.

---
### 10. Which action does the Dispatcher take if the response indicates "caching"?

a) Invalidates the cache for the entire farm
b) **Adds the response to the cache and delivers it**
c) Delivers the target file without modification

**Answer:** b) Adds the response to the cache and delivers it

**Explanation:**
If the response from the publisher indicates that the content is cacheable, the Dispatcher will store the response in its cache and then serve it to the client.

---
### 11. Which two services does a Developer need to configure to set up an LDAP integration? (Choose two.)

a) Sync Handler
b) **Authentication Handler**
c) **External Login Module**
d) CRSF Token Filter

**Answer:** b and c

**Explanation:**
To integrate AEM with an LDAP server, you need to configure an Authentication Handler to validate user credentials against the LDAP server and an External Login Module to create and synchronize user accounts in AEM based on the information from the LDAP directory.

---
### 12. An engineer needs to apply a configuration to preview a service in the AEM as a Cloud Service development environment. What would the engineer do?

a) /apps/example/config.author.dev
b) **/apps/example/config.publish.dev**
c) /apps/example/config.preview.dev

**Answer:** b) /apps/example/config.publish.dev

**Explanation:**
In AEM as a Cloud Service, the preview environment is a publish-tier service. Therefore, configurations for the preview service should be placed in a `config.publish.dev` folder.

---
### 13. A component uses HTL to render a property, such as a title, provided by the Sling Model. The Developer needs to correctly reference this property in the HTL file. What is the proper HTL syntax to access the Sling Model's title property?

a) `${title}`
b) **`${model.title}`**
c) `${properties.title}`

**Answer:** b) `${model.title}`

**Explanation:**
When a Sling Model is adapted to a resource, its properties are accessed in HTL using the `model` object. Therefore, to access the `title` property, the correct syntax is `${model.title}`.

---
### 14. A component is created with different variations, and a Developer has full flexibility to select a variation. What should the Developer do to choose the variation?

a) Use data-sly-include, and include the specific variation in HTML.
b) Create different templates, and utilize them based on the variation.
c) **Use data-sly-resource with selectors to choose the variation.**
d) Use a dialog to determine the variation.

**Answer:** c) Use data-sly-resource with selectors to choose the variation.

**Explanation:**
The `data-sly-resource` block is the most flexible way to include a component variation. By using selectors, you can dynamically choose which variation of the component to render.

---
### 15. An Adobe Experience Manager Developer is planning to build a decoupled application using Adobe Experience Manager as a Cloud Service. One Content Fragment model is a multi-line text field. The business users want to have full control over this field and should be allowed to enter any content in any format. What should the developer do to fulfill this request?

a) Make the multi-line field as Plaintext, and write a graphql query to pass the content to the front end using response type as HTML.
b) Make the multi-line field as Rich text, and write a graphql query to pass the content to the front end using response type as Plaintext.
c) **Make the multi-line field as Rich text, and write a graphql query to pass the content to the front end using response type as HTML.**

**Answer:** c) Make the multi-line field as Rich text, and write a graphql query to pass the content to the front end using response type as HTML.

**Explanation:**
To give authors "full control" over formatting, the field must be "Rich Text". For a decoupled application to render this content correctly, it should be queried via GraphQL with the response type set to `HTML` or `JSON`. This preserves the formatting (e.g., bold, lists, links) applied by the author. Requesting it as `Plaintext` would strip all this formatting away.

---
### 16. A Developer has created a JUnit test class for a Sling model on a component residing at a depth of 8 and which reads the homepage content. The Junit test class is not providing the homepage content. What should the Architect do to resolve this issue?

a) Go through the code to identify if there is any chance of mocking the data.
b) Modify the Sling Model code to disallow use of the homepage content.
c) **Ensure the content.json file being loaded in the Junit test class contains the necessary content.**
d) See if the Junit test class is updated to JUnit 5 version.

**Answer:** c) Ensure the content.json file being loaded in the Junit test class contains the necessary content.

**Explanation:**
JUnit tests for Sling Models often rely on a `content.json` file to provide the necessary content context. If the test is failing to access the homepage content, the most likely reason is that the `content.json` file does not include the homepage content.

---
### 17. A Developer wants to implement an OSGi service in Adobe Experience Manager. Which annotation is used to declare the service and its properties?

a) `@Reference`
b) `@Configuration`
c) **`@Component`**
d) `@Service`

**Answer:** c) `@Component`

**Explanation:**
The `@Component` annotation is used to declare a class as an OSGi component, which can then be registered as a service. This annotation also allows you to specify the service's properties.

---
### 18. Which action is necessary to make changes to the layout of a template reflected in existing pages?

a) Unlocking components
b) **Publishing the template**
c) Locking components

**Answer:** b) Publishing the template

**Explanation:**
Changes made to a template are not automatically reflected on existing pages. You must publish the template for the changes to be applied to all pages that use it.

---
### 19. Which mode allows template authors to define the structure of a template and add components?

a) Page Policy
b) Initial content mode
c) **Structure mode**

**Answer:** c) Structure mode

**Explanation:**
In "Structure" mode, template authors can define the layout of the template, add components, and configure their policies.

---
### 20. An AEM developer wants to build a Generic Snippet to create a new service. Which word goes in the missing parts of the code block to complete this action?
`(function(){ var ga = document.createElement('_________'); ga.type = 'text/javascript'; ga.async = true; ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'http://www') + '.google-analytics.com/ga.js'; var s = document.getElementsByTagName('_________')[0]; s.parentNode.insertBefore(ga, s); })();`

a) head
b) meta
c) **script**
d) element

**Answer:** c) script

**Explanation:**
The code is creating a new `<script>` element to be inserted into the DOM. This is a common pattern for asynchronously loading JavaScript libraries like Google Analytics.

---
### 21. A developer is optimizing queries when using Oak. What is a recommended practice to be used?

a) Enabling debug logging for query executions
b) Increasing the number of query parameters
c) **Breaking down complex queries into smaller ones**

**Answer:** c) Breaking down complex queries into smaller ones

**Explanation:**
Complex queries can be inefficient and slow down the repository. Breaking them down into smaller, more targeted queries is a best practice for improving query performance in Oak.

---
### 22. A Developer created a Sling Model but was unable to access the CUG page content. How should the Architect resolve the issue?

a) Remove the CUG configuration from the page.
b) Go through the code and find any possible exceptions.
c) **Identify how the resourceResolver object is being created.**
d) Check if the user mapper configurations are in place.

**Answer:** c) Identify how the resourceResolver object is being created.

**Explanation:**
Access to CUG-protected content is determined by the permissions of the `resourceResolver` object. If the Sling Model is unable to access the content, it is likely that the `resourceResolver` is not being created with the correct user context.

---
### 23. Which group must be assigned ACLs for template folders to ensure proper security?

a) **template-authors group**
b) content-authors group
c) admin group

**Answer:** a) template-authors group

**Explanation:**
To maintain proper security and control over templates, only users in the `template-authors` group should have permissions to modify template folders.

---
### 24. A Developer is creating unit tests for an Adobe Experience Manager Sling Model and uses mock data. Which approach should the Developer take?

a) Configure the Adobe Experience Manager Author environment to run unit tests with real data.
b) Write integration tests using the Adobe Experience Manager Sling Testing Library.
c) Utilize Adobe Experience Manager's built-in testing framework.
d) **Use JUnit with the Mockito framework.**

**Answer:** d) Use JUnit with the Mockito framework.

**Explanation:**
The standard for creating unit tests in the Java ecosystem, including AEM, is to use JUnit as the test runner. For mocking dependencies and data, Mockito is the most common framework. While AEM provides testing utility libraries (like AEM Mocks, which uses JUnit and Mockito internally), the fundamental approach is to use JUnit and a mocking framework. AEM does not have a "built-in testing framework" in the same sense as JUnit.

---
### 25. A customer wants to share member information to a third-party site. What should the Developer recommend to the customer?

a) Share the token via sling servlet to the third-party site.
b) **Use the authorization code approach to generate the token at the third-party site, and provide the necessary information with the token.**
c) Provide the required information to the third-party site by using query params in addition to the token.
d) Allow the third-party site to redirect to customer site, and provide the token with a common cookie approach.

**Answer:** b) Use the authorization code approach to generate the token at the third-party site, and provide the necessary information with the token.

**Explanation:**
The authorization code grant flow is the most secure and recommended approach for sharing user information with a third-party site. It ensures that the user has explicitly granted permission for their information to be shared.

---
### 26. An AEM developer encounters an `org.apache.sling.api.resource.PersistenceException: Failed to commit changes to session` error when attempting to save changes to a resource. What is the potential cause of this error?

a) The repository workspace has reached its maximum capacity limit.
b) The resource resolver used to access the resource is not properly closed after usage.
c) The AEM instance is experiencing network connectivity issues with the repository.
d) **The resource being modified is locked by another user or process.**

**Answer:** d) The resource being modified is locked by another user or process.

**Explanation:**
This exception typically occurs when a user or process tries to modify a resource that is already locked by another user or process. This is a common concurrency issue in multi-user environments.

---
### 27. A Developer creates a custom servlet in Adobe Experience Manager that handles HTTP GET requests. Which annotation is used to define the servlet and specify its path?

a) `@HttpServlet(resourceTypes = "sling/servlet/default")`
b) `@WebServlet(resourceTypes = "sling/servlet/default")`
c) `@SlingServlet(resourceTypes = "sling/servlet/default")`
d) `@Service(Servlet.class, resourceTypes = "sling/servlet/default")`

**Answer:** None of the above are fully correct for modern AEM development.

**Explanation:**
The `@SlingServlet` annotation (option c) is deprecated as of OSGi R6. The modern, standard way to register a servlet using OSGi R7 annotations is with `@Component`. To bind by path, you would use `@Component(service = Servlet.class, property = {"sling.servlet.paths=/bin/my/path"})`. None of the options accurately reflect this current best practice. The original question is also flawed as it asks to specify a *path* but the options show a *resourceType*.

---
### 28. An Adobe Experience Manager Developer is planning to build a bundled component, which includes an Adobe Experience Manager component code and dialog from simpler components. Which HTL block statement should the Developer use?

a) data-sly-resource
b) data-sly-class
c) data-sly-template
d) **data-sly-include**

**Answer:** d) data-sly-include

**Explanation:**
The `data-sly-include` block is used to include the output of another script or component within the current component. This is the correct way to bundle multiple components together.

---
### 29. A Developer is enhancing an Adobe Experience Manager component that renders its output via HTL. The component requires dynamic data to be injected safely and efficiently. Which approach should the Developer take for injecting business logic into the component?

a) Embed Java code directly into HTL files using scriptlets.
b) **Use Sling Models with proper annotations to decouple logic from presentation.**
c) Rely solely on client-side JavaScript to fetch and render the data.

**Answer:** b) Use Sling Models with proper annotations to decouple logic from presentation.

**Explanation:**
Sling Models are the recommended approach for injecting business logic into AEM components. They provide a clean separation between the presentation layer (HTL) and the business logic (Java), making the code more maintainable and testable.

---
### 30. Which repository contains the latest Adobe Experience Manager Project Archetype and associated technical documentation?

a) Docker Hub
b) **GitHub**
c) Maven Central Repository

**Answer:** b) GitHub

**Explanation:**
The official AEM Project Archetype is hosted on GitHub, where you can find the latest version and all the related documentation.

---
### 31. What is the purpose of the default child node under the analyzer's node?

a) **To specify the default analyzer for an index**
b) To configure index properties for specific analyzers
c) To define custom tokenizers and filters

**Answer:** a) To specify the default analyzer for an index

**Explanation:**
The `default` child node under the `analyzers` node in an index definition specifies the default analyzer to be used for fields that do not have a specific analyzer defined.

---
### 32. What is the purpose of the "payload" in a workflow instance?

a) **To identify the content being processed by the workflow**
b) To define workflow stages
c) To configure workflow properties

**Answer:** a) To identify the content being processed by the workflow

**Explanation:**
The payload of a workflow instance is the content (e.g., a page, an asset) that the workflow is currently processing.

---
### 33. Which action permanently breaks the connection between a live copy and its blueprint when working with Multi-Site Manager (MSM) in Adobe Experience Manager?

a) **Detaching a live copy from its blueprint**
b) Cancelling inheritance for a component within a live copy
c) Performing a rollout on a blueprint

**Answer:** a) Detaching a live copy from its blueprint

**Explanation:**
Detaching a live copy permanently severs the connection to its blueprint. This means that the live copy will no longer receive updates from the blueprint.

---
### 34. In an Adobe Experience Manager on-premise installation, a Developer wants to create a custom runmode for each one of the publishers so they can be uniquely identified. What are the two recommended ways to define runmode? (Choose two.)

a) Add -r options while starting Adobe Experience Manager.
b) Set the runmode in the OSGi console in the Apache Sling Run Modes configuration.
c) **Set the runmode in the crx-quickstart/conf/sling.properties file.**
d) **Start Adobe Experience Manager with additional -Dsling.run.modes parameters during startup of the system.**

**Answer:** c and d

**Explanation:**
For setting persistent, custom runmodes on startup, the two recommended methods are editing the `sling.properties` file (c) or passing the `sling.run.modes` system property with a `-D` flag during startup (d). Another common method is to include the runmode in the JAR filename (e.g., `aem-publish-p4503.jar`). Setting the runmode via the OSGi console (b) is temporary and does not persist across restarts, so it is not recommended for this purpose.

---
### 35. A developer is working on creating OSGi configurations to store OSGi configuration values, such as passwords, private API keys, or any other values that cannot be stored in Git for security reasons. Which OSGi Configuration Value Type is appropriate for the above use case?

a) **Use secret environment-specific configuration values**
b) Use inline configuration values
c) Use non-secret environment-specific configuration values

**Answer:** a) Use secret environment-specific configuration values

**Explanation:**
For sensitive information like passwords and API keys, you should use secret environment-specific configuration values. These values are not stored in Git and are managed securely through the Cloud Manager UI.

---
### 36. Which build tool is primarily used to manage backend (OSGi) dependencies in an Adobe Experience Manager Cloud Service project?

a) npm
b) Gradle
c) **Maven**

**Answer:** c) Maven

**Explanation:**
Maven is the standard build tool for managing backend dependencies in AEM projects.

---
### 37. A Developer is using analyzers in Lucene. What are these used for?

a) To configure index properties
b) To execute queries
c) **To examine text fields and generate token streams**

**Answer:** c) To examine text fields and generate token streams

**Explanation:**
Analyzers are used to process text fields during indexing and querying. They break down the text into tokens, which are then used to build the index and match queries.

---
### 38. Why is it recommended to update the version of the 'uber-jar' dependency?

a) To reduce the size of the dependency
b) To improve project performance
c) **To match the target version of Adobe Experience Manager**

**Answer:** c) To match the target version of Adobe Experience Manager

**Explanation:**
The `uber-jar` dependency provides all the AEM APIs. It is essential to keep this dependency updated to match the target AEM version to ensure that you are compiling against the correct API versions.

---
### 39. A project team is setting up an Adobe Cloud Manager CI/CD pipeline for their code releases. What are two pipeline steps when a release is triggered in Cloud Manager? (Choose two.)

a) Post-deployment audit
b) Pre-deployment briefing
c) **Automatic deployment of artifact(s)**
d) **Release tag creation**

**Answer:** c and d

**Explanation:**
When a release is triggered in Cloud Manager, the pipeline will automatically build and deploy the artifacts to the target environment. It will also create a release tag in the Git repository to mark the version of the code that was released.

---
### 40. In which scripts field must the Repo Init scripts be defined for the references configuration to function properly?

a) Internal
b) Inline
c) External
d) Outline

**Answer:** This question is ambiguous as "references configuration" is not a standard term.

**Explanation:**
Repo Init scripts are typically defined within an OSGi configuration for the `org.apache.sling.jcr.repoinit.RepositoryInitializer` factory. The property that holds the script content is named `scripts`. There is no standard field called `Internal`, `Inline`, `External`, or `Outline`. The script content itself is provided as a string array to this `scripts` property. Therefore, none of the answers are correct.

---
### 41. Which tool allows assets to be searched for using custom criteria in Omnisearch?

a) Connected assets
b) Bulk metadata import
c) **Assets admin search rail**
d) Assets HTTP API

**Answer:** c) Assets admin search rail

**Explanation:**
The Assets admin search rail provides a powerful and flexible way to search for assets using a wide range of custom criteria.

---
### 42. A developer needs to configure the replication agent to flush the dispatcher cache for newly-activated pages. How can the developer achieve this goal?

a) Create a dispatcher flush agent in publish instance
b) **Create a new replication agent, and set transport URI to point to the dispatcher**
c) Create a reserve replication agent on the author instance

**Answer:** b) Create a new replication agent, and set transport URI to point to the dispatcher

**Explanation:**
To flush the Dispatcher cache, you need to create a replication agent on the author instance that is configured to send a flush request to the Dispatcher. This is done by setting the transport URI of the agent to the Dispatcher's URL.

---
### 43. In the Operations Dashboard, regardless of Adobe Experience Manager version, which tool captures a snapshot of the system's memory for later analysis?

a) Download Thread Dump
b) System Overview Dashboard
c) **Download Heap Dump**
d) Automated Maintenance Tasks

**Answer:** c) Download Heap Dump

**Explanation:**
A heap dump is a snapshot of the memory of a Java process. It can be used to analyze memory usage and identify memory leaks.

---
### 44. You have recently onboarded onto AEM as a Cloud Service environment and there is a requirement that each dev environment has some OSGi configuration value that's different than other dev environment. What is the recommended way to configure these values?

a) Modify each dev environments image to have a different configuration value
b) Introduce additional runmodes for each dev server
c) **Use Environment Specific Variables in Cloud Manager**
d) It's not possible for each dev environment to have a different configuration in AEM as a Cloud Service

**Answer:** c) Use Environment Specific Variables in Cloud Manager

**Explanation:**
Environment-specific variables in Cloud Manager are the recommended way to manage configuration values that differ between environments. This allows you to maintain a single codebase while still being able to configure each environment independently.

### 45. An AEM developer is building a component that allows authors to create an editable list of items. Which dialog field should they use?

a) **Multifield**
b) Parsys
c) Responsive Grid
d) Content Fragment

**Answer:** a) Multifield

**Explanation:**
A Multifield is a dialog component that allows authors to manage a variable list of items. It's the standard way to create editable lists of content, such as links, images, or text entries, within a component's dialog.

---
### 46. An AEM developer is creating a custom component and needs to display the title of the current page in HTL. What is the correct syntax?

a) `${page.title}`
b) `${resource.title}`
c) **`${currentPage.title}`**
d) `${properties.jcr:title}`

**Answer:** c) `${currentPage.title}`

**Explanation:**
In HTL, the `currentPage` global object provides access to the properties of the current page being rendered. The title of the page is stored in the `jcr:title` property, which can be accessed via the shorthand `currentPage.title`.

---
### 47. An AEM developer is working on a project that requires sending an email notification as part of a workflow. Which out-of-the-box workflow step should they use?

a) Participant Step
b) Container Step
c) Process Step
d) **Send Email**

**Answer:** d) Send Email

**Explanation:**
AEM provides a pre-built "Send Email" workflow process step that can be configured to send an email to a user or group. This is the most straightforward way to implement email notifications within a workflow without writing custom code.

---
### 48. An AEM developer is creating a custom component to display a list of child pages. What is the correct HTL syntax to iterate over the children of the current page?

a) **`<ul data-sly-list.child="${currentPage.listChildren}"><li>${child.title}</li></ul>`**
b) `<ul data-sly-repeat.child="${currentPage.children}"><li>${child.name}</li></ul>`
c) `<ul data-sly-use.children="${currentPage.listChildren}"><li>${children.title}</li></ul>`
d) `<ul data-sly-list="${currentPage.getChildren}"><li>${item.title}</li></ul>`

**Answer:** a) `<ul data-sly-list.child="${currentPage.listChildren}"><li>${child.title}</li></ul>`

**Explanation:**
The `data-sly-list` block statement is the standard way to iterate over a collection in HTL. The `currentPage.listChildren` method returns an iterator of the child pages, which can be looped over to display properties like the page title.

---
### 49. An AEM developer is building a component that needs to apply a dynamic background color from a dialog property. Which HTL attribute should be used to set an inline style?

a) `class`
b) **`style`**
c) `color`
d) `background`

**Answer:** b) `style`

**Explanation:**
To set an inline style dynamically, you can use the `style` attribute in HTL. The value can be an expression that resolves to a string containing CSS properties, such as `background-color: ${properties.color};`.

---
### 50. An AEM developer is creating a custom workflow process step in Java. Which interface must the Java class implement?

a) **`com.day.cq.workflow.exec.WorkflowProcess`**
b) `com.adobe.granite.workflow.exec.WorkflowProcess`
c) `org.apache.sling.event.jobs.consumer.JobConsumer`
d) `com.day.cq.workflow.WorkflowService`

**Answer:** a) `com.day.cq.workflow.exec.WorkflowProcess`

**Explanation:**
To create a custom process step for an AEM workflow, a developer must implement the `WorkflowProcess` interface. This interface defines the `execute` method, which contains the logic that will be performed when the workflow reaches that step.

---
### 51. An AEM developer is building a component that needs to display the tags applied to a page. What is the correct HTL syntax to access the tags?

a) `${tagManager.getTags}`
b) `${tags.listAll}`
c) `${tags.list}`
d) `${jcr:content/cq:tags}`

**Answer:** None of the above.

**Explanation:**
This is a trick question as none of the options represent a valid way to access tags directly in HTL. There are no global objects like `tagManager` or `tags`. The correct, best-practice approach is to create a Sling Model, inject the `com.day.cq.tagging.TagManager` service, and expose a method (e.g., `getTags()`) that the HTL can then call via the model: `${model.getTags}`.

---
### 52. An AEM developer is creating a custom servlet and needs to ensure that only authenticated users can access it. How is this requirement configured?

a) `@SlingServlet(paths="/bin/custom", methods="GET", extensions="json", selectors="data", metatype=true, name="com.example.CustomServlet", description="Custom Servlet")`
b) **There is no annotation for this. Authentication is handled by Sling Authentication Service configurations.**
c) `@SlingServlet(paths="/bin/custom", authentication=true)`
d) `@SlingServlet(paths="/bin/custom", requires="authentication")`

**Answer:** b) There is no annotation for this. Authentication is handled by Sling Authentication Service configurations.

**Explanation:**
Servlet authentication is not controlled via a servlet annotation. It is managed through the Sling Authentication Service configuration in the OSGi console. You define authentication requirements for URL patterns (e.g., `/bin/custom`) and specify which authentication handlers are required.

---
### 53. An AEM developer is building a component that needs to display a localized image based on the current page's language. What is the correct HTL syntax?

a) `<img src="${properties.fileReference @ context='uri', locale=currentPage.language.language}" alt="image"/>`
b) `<img src="${properties.fileReference[currentPage.language]}" alt="image"/>`
c) `<img data-sly-src="${properties.fileReference}" data-lang="${currentPage.language}" alt="image"/>`
d) `<img src="${properties.fileReference}" data-sly-test.lang="${currentPage.language}" alt="image"/>`

**Answer:** None of the above are correct.

**Explanation:**
The `locale` option in an HTL expression is used for formatting numbers and dates, not for conditional asset path resolution. The correct way to handle localized assets is to use a language-aware content structure (e.g., `/content/site/en/asset.jpg`, `/content/site/fr/asset.jpg`). The component's logic, ideally in a Sling Model, should then construct the correct asset path based on the current page's language, rather than trying to handle this directly in the `src` attribute.

---
### 54. An AEM developer is creating a custom OSGi service and wants to make it configurable via the OSGi console. Which annotation is used to link the service to its configuration interface?

a) `@Configurable`
b) `@Properties`
c) `@Configuration`
d) **`@Designate`**

**Answer:** d) `@Designate`

**Explanation:**
To make an OSGi service configurable, you first define the configuration properties in a separate interface using the `@ObjectClassDefinition` annotation. Then, you link this configuration interface to your service implementation using the `@Designate` annotation. This tells the OSGi container to create a configuration UI for the service.

---
### 55. An AEM developer is building a component that needs to display product data from an external e-commerce API. What is the recommended AEM pattern to encapsulate this business logic?

a) Content Services
b) Experience Fragments
c) **Sling Models**
d) Context-Aware Configurations

**Answer:** c) Sling Models

**Explanation:**
A Sling Model is the ideal place to encapsulate the business logic for fetching data from an external API. You can inject an HTTP client service into the Sling Model, make the call to the e-commerce API, and then process the JSON response. The model then exposes the product data to the HTL script for rendering.

---
### 56. An AEM developer is creating a custom component and needs to add a rich text editor to the dialog. What is the correct sling:resourceType for the Rich Text Editor in a Touch UI dialog?

a) **`cq/gui/components/authoring/dialog/richtext`**
b) `granite/ui/components/coral/foundation/form/textarea`
c) `granite/ui/components/coral/foundation/form/textfield`
d) `cq/gui/components/authoring/dialog/textarea`

**Answer:** a) `cq/gui/components/authoring/dialog/richtext`

**Explanation:**
The correct `sling:resourceType` for the full-featured Rich Text Editor (RTE) in a Touch UI component dialog is `cq/gui/components/authoring/dialog/richtext`. This component provides the WYSIWYG editing experience for authors.

---
### 57. An AEM developer is building a component that needs to list the children of a parent page path specified in the component's dialog. What is the correct HTL syntax?

a) `<ul data-sly-list.child="${resource.getChild(properties.parentPagePath).listChildren}"><li>${child.title}</li></ul>`
b) `<ul data-sly-list.child="${pageManager.getPage(properties.parentPagePath).listChildren}"><li>${child.title}</li></ul>`
c) `<ul data-sly-list.child="${properties.parentPagePath.listChildren}"><li>${child.title}</li></ul>`
d) `<ul data-sly-list.child="${resourceResolver.getResource(properties.parentPagePath).listChildren}"><li>${child.title}</li></ul>`

**Answer:** None of the above are correct.

**Explanation:**
None of these options are valid in HTL. You cannot access OSGi services like `PageManager` or `ResourceResolver` directly, nor can you call methods with parameters like `resource.getChild(path)`. The correct approach is to use a Sling Model. The model would inject the `PageManager` or `ResourceResolver`, use the `parentPagePath` property to get the parent page object, and then expose the list of children through a getter method (e.g., `getArticlePages()`). The HTL would then simply be: `<ul data-sly-list.child="${model.articlePages}">`.

---
### 58. An AEM developer wants to build a Generic Snippet to asynchronously load an external JavaScript library. Which HTML element is dynamically created in the provided code?

```javascript
(function() {
    var ga = document.createElement('script'); ga.type = 'text/javascript'; ga.async = true; ga.src = ('https:' == document.location.protocol ? 'https://ssl' : 'https://www') + '.google-analytics.com/ga.js';
    var s = document.getElementsByTagName('script')[0]; s.parentNode.insertBefore(ga, s);
})();
```

a) meta
b) element
c) **script**
d) head

**Answer:** c) script

**Explanation:**
This code snippet is the standard asynchronous loading code for Google Analytics. It works by dynamically creating a `<script>` HTML element in the DOM, setting its source to the Google Analytics JavaScript file, and inserting it into the page to be loaded by the browser.

---
### 59. A Developer needs to integrate with a third-party service like Google reCAPTCHA for server-side validation. What is the recommended approach in AEM?

a) Adobe Experience Manager does not come with HTTP APIs natively, include additional HTTP APIs in the OSGi bundle.
b) Adobe Experience Manager does not support server side HTTP calls externally, validate Google Captcha in front end logic.
c) Adobe Experience Manager does not support server side HTTP calls externally, this must be performed in a separate server side service.
d) **Use Apache's HttpClient Bundled in Adobe Experience Manager installations, make the Google Captcha API call in OSGi service.**

**Answer:** d) Use Apache's HttpClient Bundled in Adobe Experience Manager installations, make the Google Captcha API call in OSGi service.

**Explanation:**
For server-side validation, the recommended practice is to create an OSGi service. Within this service, you should use the provided Apache HttpClient OSGi bundle to make the outbound HTTP request to Google's reCAPTCHA API endpoint. AEM is fully capable of making external HTTP calls from the backend.

---
### 60. Which two tools can be used to move content from an AEM Author instance to a Publish instance?

a) **Package Manager**
b) Template Editor
c) Dispatcher configuration
d) **Activate Tree replication tool**

**Answer:** a, d

**Explanation:**
Moving content from author to publish is called activation or replication. The two main tools for this are the **Package Manager**, which allows you to bundle code and content into a package that can be replicated, and the **Tree Activation** tool, which replicates an entire branch of the content tree from a selected root path.

---
### 61. A component uses HTL to render a property, such as a title, provided by a Sling Model. What is the proper HTL syntax to access the Sling Model's title property?

a) **`${model.title}`**
b) `${properties.title}`
c) `${title}`

**Answer:** a) `${model.title}`

**Explanation:**
Assuming the Sling Model is introduced to the HTL script with `data-sly-use.model`, you access its properties using an expression. If the model has a public `getTitle()` method, HTL allows you to access it with the shorthand property name `title`. The correct syntax is `${model.title}`.

---
### 62. A Developer creates a custom servlet in Adobe Experience Manager that handles HTTP GET requests. Which annotation is commonly used to define the servlet and specify its path?

a) **@SlingServlet(resourceTypes = "sling/servlet/default", ...)**
b) @HttpServlet(resourceTypes = "sling/servlet/default", ...)
c) @Service(Servlet.class)(resourceTypes = "sling/servlet/default", ...)
d) @WebServlet(resourceTypes = "sling/servlet/default", ...)

**Answer:** a) @SlingServlet(resourceTypes = "sling/servlet/default", ...)

**Explanation:**
While the modern OSGi R6 approach uses the `@Component` annotation to register servlets, the `@SlingServlet` annotation (from `org.apache.sling.servlets.annotations`) is a convenient and still valid way to do so. It is a wrapper around `@Component` specifically for servlets. To bind to a path, you would use the `paths` property (e.g., `paths="/bin/myservlet"`), not `resourceTypes` as shown in the flawed example.

---
### 63. A Developer created a Sling Model but was unable to access CUG (Closed User Group) protected page content. How should an Architect resolve the issue?

a) Remove the CUG configuration from the page.
b) **Identify how the resourceResolver object is being created.**
c) Go through the code and find any possible exceptions.
d) Check if the user mapper configurations are in place.

**Answer:** b) Identify how the resourceResolver object is being created.

**Explanation:**
Access to CUG (Closed User Group) protected content is a permissions issue. A Sling Model running on the server uses a `ResourceResolver` that is typically associated with a service user. If it cannot access the content, the service user likely lacks the necessary permissions. The first step is to identify how the `ResourceResolver` is being created to determine which service user is being used. The architect can then verify that this user is part of the correct group specified in the CUG configuration.

---
### 64. What is the primary purpose of the Style System in AEM?

a) **To provide alternative visual variations of components**
b) To automate the process of CSS and JavaScript deployment
c) To simplify the Adobe Experience Manager backend development

**Answer:** a) To provide alternative visual variations of components

**Explanation:**
The AEM Style System allows content authors to apply different CSS styles to a component, changing its visual appearance without changing any code. Developers define a list of available styles (CSS classes) in the component's design policy, and authors can then select a style from a dropdown in the component's toolbar in the page editor.

---
### 65. What is the role of an administrator in the AEM template creation and management process?

a) Defining content policies
b) Configuring template layouts
c) **Setting up template folders and permissions**

**Answer:** c) Setting up template folders and permissions

**Explanation:**
While Template Authors handle the content structure and policies of a template, the AEM Administrator's role is to manage the underlying governance. This includes creating the folders under `/conf` where templates are stored and configuring the user group permissions (ACLs) to define who can create, modify, and use those templates.

---
### 66. To allow authors control over a component's look and feel across an entire site, which AEM feature should a developer use?

a) ClientLibs
b) Editable Templates
c) **Design Dialog**

**Answer:** c) Design Dialog

**Explanation:**
The Design Dialog is the specific AEM feature intended for "design-time" configurations. It allows a template author to configure properties and styles for a component that will be applied across all pages that use that template. This is how you provide authors with controlled styling options for a component's look and feel.

---
### 67. An organization is using Splunk to manage its logging. A developer is not seeing logs from a dev environment in Splunk. What is the likely reason in AEM as a Cloud Service?

a) The Splunk is missing the SSL certificate and was not accessible by the developer.
b) The developer was seeing the wrong Splunk index for the application.
c) The developer is using a sandbox environment.
d) **The Splunk configured by Adobe Managed Service is only for the production environment.**

**Answer:** d) The Splunk configured by Adobe Managed Service is only for the production environment.

**Explanation:**
Log forwarding from AEM as a Cloud Service to an external vendor like Splunk is a premium feature that is typically configured only for the production environment to monitor the live application. Logs from development, stage, or sandbox environments are generally not forwarded, and developers should access them directly via Cloud Manager or `aio` CLI commands.

---
### 68. A developer wants to create a new client library in a modern AEM project. Which two files are typically edited?

a) package.json
b) **webpack.common.js**
c) tsconfig.json
d) **clientlib.config.js**

**Answer:** b, d

**Explanation:**
When creating a new client library in a modern AEM project, the developer typically needs to edit two key files. First, `clientlib.config.js` is updated to define the new library's name, categories, and properties. Second, the webpack configuration, often in a file like `webpack.common.js`, may need to be updated to add a new entry point for the JavaScript or CSS that will be part of the new client library.

---
### 69. A Developer needs to configure the Next Generation Dynamic Media service in AEM. What value should be set for the repositoryId property in the OSGi configuration?

a) `imsClient="<ims-client-name>" enabled="true" imsOrg="<ims-org-id@AdobeOrg>" repositoryId="<repo-id.adobecloud.com>"`

b) `imsClient="<ims-client-name>" enabled="true" imsOrg="<ims-org-id@AdobeOrg>" repositoryId="adobecloud"`

c) `imsClient="<ims-client-name>" enabled="true" imsOrg="<ims-org-id@AdobeOrg>" repositoryId="adobecloud.com"`

d) `imsClient="<ims-client-name>" enabled="true" imsOrg="<ims-org-id@AdobeOrg>" repositoryId="adobecloud"`

**Answer:** b

**Explanation:**
When configuring the Next Generation Dynamic Media service, the correct OSGi configuration requires the `repositoryId` property to be set to the string `adobecloud`. Other variations, such as including `.com` or a custom name, are incorrect. The `imsOrg` should be the organization's IMS ID, and `enabled` must be true.

---
### 70. What is the role of the Developer in the AEM template creation process?

a) Setting up folder structures
b) Enabling templates
c) **Defining technical details**

**Answer:** c) Defining technical details

**Explanation:**
In the AEM template creation process, a Developer's primary role is to handle the technical implementation. This includes creating the base page component, the template type itself (as code), and any custom components that will be used within the template. They define the foundational, static aspects of the template, while a Template Author configures the dynamic aspects via the UI.

---
### 71. An AEM developer is troubleshooting an issue where a component's JavaScript file is loading in the browser, but the expected functionality is not working. What is the most likely cause?

a) **The JavaScript file contains errors that are preventing its execution.**
b) The JavaScript file is not being loaded due to incorrect permissions.
c) The JavaScript file is missing required import statements for external libraries.
d) The JavaScript file is not properly minified or obfuscated.

**Answer:** a) The JavaScript file contains errors that are preventing its execution.

**Explanation:**
If a JavaScript file is confirmed to be loading correctly in the browser but its functionality is absent, the most probable cause is a JavaScript error. This could be a syntax error, a runtime error (like trying to access a property of an undefined object), or an error from a dependent library. The first step in debugging should always be to check the browser's developer console for any reported errors.

---
### 72. An AEM developer is debugging a server-side Java class that will not compile, referencing classes like SlingAllMethodsServlet and ResourceResolver. What is the likely cause of the compilation failure?

a) Usage of SlingAllMethodsServlet
b) **Missing import statements**
c) Void return type for doGet method

**Answer:** b) Missing import statements

**Explanation:**
The code uses several classes from the Apache Sling API (e.g., `SlingAllMethodsServlet`, `SlingHttpServletRequest`, `ResourceResolver`) and OSGi (`@Reference`). For the Java code to compile, these classes must be explicitly imported at the top of the `.java` file. Without the `import` statements, the compiler cannot find the class definitions.

---
### 73. What is a WorkItem in the context of an Adobe Experience Manager workflow?

a) **A unit passed through a workflow instance**
b) A type of workflow step
c) A unit of measurement

**Answer:** a) A unit passed through a workflow instance

**Explanation:**
A WorkItem represents a single task or action that needs to be completed at a specific step within a workflow instance. It is the item that appears in a user's inbox, prompting them to take action (e.g., approve a page). The workflow instance manages the overall process, while WorkItems represent the individual units of work.

---
### 74. A developer notes the following issue: "Lucene index is corrupt". What is the recommended procedure to fix this?

a) **Stop AEM, delete the local copy of the Lucene index, and restart AEM**
b) Reindex the erring index without any additional steps
c) Restore the last known good version of the repository

**Answer:** a) Stop AEM, delete the local copy of the Lucene index, and restart AEM

**Explanation:**
A corrupt search index cannot be repaired while the system is running. The standard and safest procedure is to perform a full re-index. This is achieved by stopping AEM, removing the physical index directory from the filesystem, and restarting. Upon restart, AEM will detect the missing index and automatically rebuild it from the content in the repository.

---
### 75. A Developer is working on a Maven multi-module project. How should dependency versions be managed to ensure consistency across all modules?

a) **By specifying the dependency versions in the parent POM file, which are then inherited by the child modules, allowing for centralized version management**
b) By defining dependency versions in each submodule's POM file individually...
c) By avoiding the specification of versions altogether...

**Answer:** a) By specifying the dependency versions in the parent POM file, which are then inherited by the child modules, allowing for centralized version management

**Explanation:**
This is a core principle of Maven for managing large projects. The parent `pom.xml` should contain a `<dependencyManagement>` section where all common dependency versions are defined. Child modules then declare their dependencies without a version, inheriting the centrally managed version from the parent. This ensures consistency and simplifies version updates.

---
### 76. In the AEM calendar view, which feature allows users to navigate between weeks or days?

a) Drop-down menu
b) **Navigation arrows**
c) A date picker

**Answer:** b) Navigation arrows

**Explanation:**
In AEM's calendar view, navigation between time periods (like days or weeks) is handled by clickable left and right arrow icons, which allow the user to move to the previous or next period, respectively.

---
### 77. A Developer needs to turn off the out-of-the-box metadata and text extraction for certain binary file types. What is the recommended approach?

a) Configure search facet without document metadata.
b) **Deactivate Apache Tika completely.**
c) Remove the out-of-the-box damAssetLucene index.
d) Remove binary indexing from lucene.

**Answer:** b) Deactivate Apache Tika completely.

**Explanation:**
AEM uses the Apache Tika framework to parse binary files and extract metadata and text. To stop this process, the recommended approach is to modify the `org.apache.tika.config.TikaConfig` OSGi configuration to disable the specific parsers for the mime-types you wish to ignore.

---
### 78. What is the purpose of the AEM Project Archetype?

a) To facilitate Joomla website development
b) To generate WordPress themes
c) To provide a template for building React applications
d) **To create a minimal, best-practices-based Adobe Experience Manager project**

**Answer:** d) To create a minimal, best-practices-based Adobe Experience Manager project

**Explanation:**
The AEM Project Archetype is a Maven template specifically designed to create a new, standardized Adobe Experience Manager project. It sets up the correct folder structure, modules (core, ui.apps, etc.), and sample content, ensuring development starts on a best-practices foundation.

---
### 79. In Adobe Experience Manager’s Operations Dashboard, which component provides an overview of system health?

a) **Composite Health Check**
b) Single Health Check
c) Diagnosis Tools
d) Maintenance Tasks

**Answer:** a) Composite Health Check

**Explanation:**
A Composite Health Check groups several individual health checks into a single, logical unit. This allows administrators to monitor the overall health of a specific subsystem (e.g., "Replication System") by seeing the combined status of all its related checks.

---
### 80. In which property of a RepositoryInitializer OSGi configuration are Repo Init scripts defined?

a) External
b) Outline
c) Inline
d) Internal

**Answer:** None of the above.

**Explanation:**
This question is ambiguous as "references configuration" and the listed fields are not standard AEM or Repo Init terminology. Repo Init scripts are defined in the `scripts` property of a `org.apache.sling.jcr.repoinit.RepositoryInitializer` OSGi configuration. The script content is provided as a string array directly to this property. There is no field named `Inline`, `External`, etc.

---
### 81. A developer needs to create a branching strategy for a large AEM project with multiple developers. What is the primary benefit of using a strategy like GitFlow?

a) Managing dependencies between AEM packages
b) Implementing versioning for AEM content repositories
c) **Facilitating parallel development and code isolation**

**Answer:** c) Facilitating parallel development and code isolation

**Explanation:**
A robust branching strategy (like GitFlow) is essential for large teams to work concurrently without disrupting each other's progress. It allows developers to work on features, bug fixes, and releases in isolated branches, enabling parallel development and preventing code conflicts before changes are merged into the main codebase.

---
### 82. In AEM as a Cloud Service, what cloud-native service replaces the classic DAM Update Asset workflow for asset processing?

a) **Asset Compute Services**
b) Dynamic Media
c) Asset Metadata Profiles
d) Adobe App Builder

**Answer:** a) Asset Compute Services

**Explanation:**
In AEM as a Cloud Service, the cloud-native and serverless "Asset Compute Services" replace the legacy asset processing methods found in the DAM Update Asset workflow. This service is used to generate custom renditions and perform other processing tasks on assets outside of the core AEM environment for better scalability and performance.

---
### 83. A developer wants to setup multiple AEM environments in their Cloud Service program. What are the available environment types?

a) Production, Stage, and Development
b) Production, Pre-Production, and Development
c) Stage, Development, and QA
d) **Production, Stage, Development, and Rapid Development**

**Answer:** d) Production, Stage, Development, and Rapid Development

**Explanation:**
An AEM as a Cloud Service program contains a single Production and a single Stage environment by default. In addition to these, users can create multiple **Development** environments for feature development and **Rapid Development** (RDE) environments for accelerated testing and debugging.

---
### 84. On how many levels does Adobe Experience Manager as a Cloud Service provide DDoS protection?

a) 3
b) **2**
c) 7
d) 5

**Answer:** b) 2

**Explanation:**
AEM as a Cloud Service provides two primary levels of DDoS protection. The first is at the Content Delivery Network (CDN) layer, which absorbs large-volume, network-level attacks. The second is the Web Application Firewall (WAF), which protects against more sophisticated application-layer attacks.

---
