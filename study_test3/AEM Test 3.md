### 1. Which language is recommended for writing templates in AEM?

a) JSP  
b) HTL (Sightly)  
c) Freemarker  
d) Mustache  

**Answer:** b) HTL (Sightly)  
**Explanation:** HTL is Adobe’s recommended templating language because it is secure and easier to maintain compared to JSP.

---

### 2. Which node type is most commonly used to store flexible, unstructured content in JCR?

a) nt:file  
b) cq:Page  
c) nt:unstructured  
d) sling:resource  

**Answer:** c) nt:unstructured  
**Explanation:** The `nt:unstructured` node type allows storage of arbitrary properties and is widely used for content in AEM.

---

### 3. What is the purpose of the `sling:resourceSuperType` property?

a) To define allowed components in a template  
b) To extend functionality from another component  
c) To mark a component as editable  
d) To enable caching in dispatcher  

**Answer:** b) To extend functionality from another component  
**Explanation:** Component inheritance in AEM is achieved using `sling:resourceSuperType`.

---

### 4. In AEM, where are Editable Templates stored?

a) /apps/project/templates  
b) /content/project/templates  
c) /conf/project/settings/wcm/templates  
d) /etc/designs/project/templates  

**Answer:** c) /conf/project/settings/wcm/templates  
**Explanation:** Editable templates are stored in `/conf` to support configuration-based template management.

---

### 5. What is the role of the Dispatcher in AEM architecture?

a) Store workflow models  
b) Manage user permissions  
c) Cache and filter HTTP requests  
d) Compile HTL scripts  

**Answer:** c) Cache and filter HTTP requests  
**Explanation:** The Dispatcher acts as a caching and load balancing tool to improve performance and security.

---

### 6. Which of the following query languages are supported by AEM for JCR queries?

a) SQL and PL/SQL  
b) XPath and JCR-SQL2  
c) GraphQL and SPARQL  
d) MySQL and MongoDB  

**Answer:** b) XPath and JCR-SQL2  
**Explanation:** AEM supports JCR-compliant query languages: XPath and JCR-SQL2.

---

### 7. In AEM as a Cloud Service, which runmode is unique compared to On-Premise installations?

a) author  
b) publish  
c) preview  
d) dispatcher  

**Answer:** c) preview  
**Explanation:** The **preview** runmode exists only in AEM as a Cloud Service for content validation before publishing.

---

### 8. What is an Experience Fragment (XF) primarily used for?

a) Headless structured content  
b) Reusable blocks with layout and design  
c) DAM metadata storage  
d) Workflow launchers  

**Answer:** b) Reusable blocks with layout and design  
**Explanation:** Experience Fragments combine content and layout to be reused across pages and channels.

---

### 9. Which tool is commonly used to analyze and debug JCR queries in AEM?

a) CRXDE Lite  
b) QueryBuilder Debugger  
c) Felix Console  
d) Workflow Console  

**Answer:** b) QueryBuilder Debugger  
**Explanation:** The QueryBuilder Debugger provides insights on query execution and indexing.

---

### 10. Which best practice should be followed when configuring logs in AEM?

a) Use DEBUG for all loggers in production  
b) Keep log level at INFO, and enable DEBUG only for troubleshooting  
c) Disable error.log for performance  
d) Store logs in /content for easy access  

**Answer:** b) Keep log level at INFO, and enable DEBUG only for troubleshooting  
**Explanation:** INFO is the default log level in production; DEBUG should only be used temporarily.

---

### 11. What is the main purpose of Sling Models in AEM?

a) To define dispatcher rules  
b) To map Java objects to resources and requests  
c) To create client libraries  
d) To manage workflow launchers  

**Answer:** b) To map Java objects to resources and requests  
**Explanation:** Sling Models make it easier to bind Java code with AEM resources.

---

### 12. Which annotation declares a Sling Model in AEM?

a) @Component  
b) @Model  
c) @Inject  
d) @Service  

**Answer:** b) @Model  
**Explanation:** `@Model` marks a Java class as a Sling Model.

---

### 13. Which file extension is used for HTL scripts?

a) .html  
b) .jsp  
c) .sightly  
d) .htl  

**Answer:** a) .html  
**Explanation:** HTL files always use the `.html` extension.

---

### 14. In a dialog definition, how do you define a text field?

a) sling:resourceType = granite/ui/components/coral/foundation/form/textfield  
b) cq:Dialog = textfield  
c) sling:resourceSuperType = textfield  
d) cq:Page = input  

**Answer:** a) sling:resourceType = granite/ui/components/coral/foundation/form/textfield  
**Explanation:** Granite UI form components are used to build dialogs, including textfields.

---

### 15. Which file defines the dispatcher configuration?

a) dispatcher.any  
b) dispatcher.xml  
c) dispatcher.conf  
d) dispatcher.json  

**Answer:** a) dispatcher.any  
**Explanation:** `dispatcher.any` is the main configuration file for Dispatcher.

---

### 16. Which log file shows Dispatcher cache hits and misses?

a) access.log  
b) dispatcher.log  
c) error.log  
d) request.log  

**Answer:** b) dispatcher.log  
**Explanation:** Dispatcher maintains its own log to track caching behavior.

---

### 17. Where should environment-specific OSGi configurations be placed?

a) `/content/config`
b) `/apps/project/config.<runmode>`
c) `/etc/config`
d) `/conf/project/config`

**Answer:** b) `/apps/project/config.<runmode>`
**Explanation:** Runmode-based configs are stored under `/apps/project/config.<runmode>`.

---

### 18. Which file name format is correct for an OSGi configuration?

a) com.adobe.myconfig.cfg.json  
b) com.day.cq.mailer.oauth.impl.OAuthConfig.cfg.json  
c) myconfig.xml  
d) cq.config.json  

**Answer:** b) com.day.cq.mailer.oauth.impl.OAuthConfig.cfg.json  
**Explanation:** OSGi configuration files must use the fully qualified class name with `.cfg.json`.

---

### 19. Which property is used to map JCR properties into Sling Models?

a) @Service  
b) @Inject  
c) @ValueMapValue  
d) @Reference  

**Answer:** c) @ValueMapValue  
**Explanation:** `@ValueMapValue` is used to inject JCR property values into Sling Models.

---

### 20. What is the primary benefit of Oak indexes in AEM?

a) Reduce log size  
b) Improve query performance  
c) Increase security of workflows  
d) Manage dispatcher caching  

**Answer:** b) Improve query performance  
**Explanation:** Oak indexes optimize queries and prevent performance bottlenecks in AEM.

---

### 21. Which persistence manager is used by default in AEM 6.5 and AEM as a Cloud Service?

a) MongoDB  
b) TarMK  
c) RDBMS  
d) FileDataStore  

**Answer:** b) TarMK  
**Explanation:** TarMK (Tar Microkernel) is the default persistence option in on-premise and cloud AEM for most cases.

---

### 22. Which of the following is **NOT** a step in the AEM replication process?

a) Activation from author  
b) Agent queues request  
c) Dispatcher clears cache  
d) Workflow payload is encrypted  

**Answer:** d) Workflow payload is encrypted  
**Explanation:** Replication involves author → publish → dispatcher, but encryption of workflow payload is not part of it.

---

### 23. Which AEM console is used to manage workflows?

a) CRXDE Lite  
b) Tools → Workflow  
c) OSGi Web Console  
d) ACS Commons  

**Answer:** b) Tools → Workflow  
**Explanation:** The Workflow console is used to create, manage, and monitor workflows in AEM.

---

### 24. How do you define a client library folder?

a) jcr:primaryType = cq:ClientLibraryFolder  
b) sling:resourceType = clientlib  
c) jcr:contentType = css/js  
d) cq:templateType = clientlib  

**Answer:** a) jcr:primaryType = cq:ClientLibraryFolder  
**Explanation:** Client libraries are defined using `cq:ClientLibraryFolder`.

---

### 25. What is the correct way to include a clientlib in HTL?

a) ${clientlib.include("project.base")}  
b) <cq:includeClientLib categories="project.base"/>  
c) <link src="project.base"/>  
d) <ui:clientLib type="js"/>  

**Answer:** b) <cq:includeClientLib categories="project.base"/>  
**Explanation:** The `cq:includeClientLib` tag is used in HTL/JSP to include client libraries.

---

### 26. Which OSGi configuration manages AEM users and groups synchronization with LDAP?

a) com.adobe.granite.auth.ldap.impl.LdapIdentityProvider  
b) com.adobe.granite.workflow.core.WorkflowSession  
c) com.day.cq.mailer.DefaultMailService  
d) org.apache.sling.engine.impl.auth.SlingAuthenticator  

**Answer:** a) com.adobe.granite.auth.ldap.impl.LdapIdentityProvider  
**Explanation:** This OSGi config integrates LDAP with AEM identity management.

---

### 27. What is the main difference between a Static Template and an Editable Template?

a) Static templates use ReactJS, Editable templates use HTL  
b) Static templates are defined under /apps, Editable under /conf  
c) Static templates are only for mobile, Editable for desktop  
d) Static templates cannot use components  

**Answer:** b) Static templates are defined under /apps, Editable under /conf  
**Explanation:** Static templates are stored under `/apps`, editable templates under `/conf`.

---

### 28. Which Granite UI field type is used to select multiple options in a dialog?

a) textfield  
b) pathfield  
c) checkbox  
d) multifield  

**Answer:** d) multifield  
**Explanation:** Multifield allows multiple values in dialogs.

---

### 29. What is the default root path for assets in the AEM DAM?

a) /etc/assets  
b) /var/dam  
c) /content/dam  
d) /assets  

**Answer:** c) /content/dam  
**Explanation:** All assets are stored under `/content/dam`.

---

### 30. Which service is responsible for user-generated content storage in AEM?

a) UGC Content Repository  
b) SRP (Storage Resource Provider)  
c) MSM (Multi-Site Manager)  
d) Dispatcher  

**Answer:** b) SRP (Storage Resource Provider)  
**Explanation:** SRP stores user-generated content in AEM Communities.

---

### 31. Which dispatcher farm section defines what content is cacheable?

a) /clientheaders  
b) /cache  
c) /virtualhosts  
d) /renders  

**Answer:** b) /cache  
**Explanation:** The `/cache` section defines what content is cached.

---

### 32. Which command is used to build and deploy AEM Maven projects?

a) mvn start  
b) mvn clean install -PautoInstallPackage  
c) npm run build  
d) gradle build  

**Answer:** b) mvn clean install -PautoInstallPackage  
**Explanation:** This Maven command builds and installs content packages into AEM.

---

### 33. In AEM, what does MSM (Multi-Site Manager) provide?

a) Dispatcher configuration  
b) Translation workflows  
c) Site inheritance and rollout  
d) DAM asset versioning  

**Answer:** c) Site inheritance and rollout  
**Explanation:** MSM allows sharing structures and content across sites.

---

### 34. What is the purpose of a rollout configuration in MSM?

a) To build clientlibs  
b) To define how changes propagate to live copies  
c) To configure replication agents  
d) To create OSGi services  

**Answer:** b) To define how changes propagate to live copies  
**Explanation:** Rollout configs determine rules for syncing blueprint to live copies.

---

### 35. Which runmode should be used for authoring instances?

a) dev  
b) author  
c) publish  
d) staging  

**Answer:** b) author  
**Explanation:** Author runmode is used for content authoring instances.

---

### 36. Which tool is used to manage users and groups in AEM?

a) CRXDE Lite  
b) User Administration console  
c) Workflow console  
d) Dispatcher  

**Answer:** b) User Administration console  
**Explanation:** User Admin console allows creating and managing users/groups.

---

### 37. What is the correct syntax to access a page property in HTL?

a) ${properties["jcr:title"]}  
b) ${page.title}  
c) ${pageProperties.jcr:title}  
d) ${getProperty("title")}  

**Answer:** a) ${properties["jcr:title"]}  
**Explanation:** Page properties are accessed through the `properties` object in HTL.

---

### 38. Which Adobe tool helps analyze Dispatcher rules and caching issues?

a) CRXDE Lite  
b) Dispatcher Tools  
c) Experience Manager Analyzer  
d) VLT Tool  

**Answer:** b) Dispatcher Tools  
**Explanation:** Dispatcher Tools help simulate and debug Dispatcher configs.

---

### 39. Which OSGi service is responsible for sending emails in AEM?

a) com.day.cq.mailer.DefaultMailService  
b) org.apache.sling.mailer  
c) com.adobe.granite.email.EmailManager  
d) cq.workflow.mailService  

**Answer:** a) com.day.cq.mailer.DefaultMailService  
**Explanation:** This OSGi service sends emails via SMTP from AEM.

---

### 40. In AEM, what does the `cq:designPath` property define?

a) The template path  
b) The page policy configuration  
c) The path to design dialog configurations  
d) The replication agent  

**Answer:** b) The page policy configuration  
**Explanation:** `cq:designPath` links a page to its design configuration in editable templates.

---

### 41. Which of the following is used to create content packages in AEM?

a) CRXDE Lite  
b) Package Manager  
c) Dispatcher  
d) Workflow console  

**Answer:** b) Package Manager  
**Explanation:** The Package Manager allows developers to create, upload, and install content packages in AEM.

---

### 42. What is the purpose of `filter.xml` in an AEM content package?

a) To define client libraries  
b) To define which repository paths are included  
c) To store dispatcher cache rules  
d) To configure OSGi services  

**Answer:** b) To define which repository paths are included  
**Explanation:** `filter.xml` determines which content paths are part of the package.

---

### 43. Which AEM tool helps create project structures following best practices?

a) CRXDE Lite  
b) Maven AEM Archetype  
c) Dispatcher Tools  
d) ACS Commons  

**Answer:** b) Maven AEM Archetype  
**Explanation:** The Maven AEM Project Archetype generates recommended project structures.

---

### 44. In AEM, what does the “replication agent” do?

a) Caches HTML in Dispatcher  
b) Synchronizes content from author to publish  
c) Manages OSGi bundles  
d) Optimizes queries  

**Answer:** b) Synchronizes content from author to publish  
**Explanation:** Replication agents deliver content from author instances to publish instances.

---

### 45. What is the main difference between Sling Servlets registered by path vs by resource type?

a) Path-based servlets require authentication  
b) Resource type servlets are more reusable  
c) Path-based servlets are faster  
d) Resource type servlets cannot be cached  

**Answer:** b) Resource type servlets are more reusable  
**Explanation:** Resource type servlets allow flexibility by binding logic to components rather than fixed paths.

---

### 46. What is the purpose of the `cq:allowedTemplates` property on a page?

a) To define which templates can be used under that page  
b) To define which clientlibs are allowed  
c) To restrict dialog fields  
d) To configure workflows  

**Answer:** a) To define which templates can be used under that page  
**Explanation:** `cq:allowedTemplates` controls template availability for child pages.

---

### 47. Which HTTP method is used by Sling POST servlet for node creation?

a) GET  
b) POST  
c) PUT  
d) DELETE  

**Answer:** b) POST  
**Explanation:** The Sling POST servlet handles creating/updating nodes via POST requests.

---

### 48. Which feature in AEM allows sharing assets and metadata across different sites?

a) MSM  
b) Content Fragments  
c) DAM  
d) Asset Share Commons  

**Answer:** c) DAM  
**Explanation:** The Digital Asset Manager (DAM) stores and shares media across multiple sites.

---

### 49. Which of the following is a valid OSGi configuration file format in AEM?

a) .cfg.json  
b) .xml  
c) .ini  
d) .yml  

**Answer:** a) .cfg.json  
**Explanation:** OSGi configs use `.cfg.json` or `.config` formats.

---

### 50. What is the correct property to define clientlib categories?

a) cq:category  
b) categories  
c) cq:clientlib  
d) jcr:category  

**Answer:** b) categories  
**Explanation:** The `categories` property declares where clientlibs belong.

---

### 51. Which of these is NOT a feature of Editable Templates?

a) Policies  
b) Initial Content  
c) Structure  
d) Replication Agents  

**Answer:** d) Replication Agents  
**Explanation:** Replication agents are unrelated to templates.

---

### 52. What is the default group for AEM administrators?

a) authors  
b) editors  
c) administrators  
d) content-authors  

**Answer:** c) administrators  
**Explanation:** The `administrators` group provides full access in AEM.

---

### 53. Which Granite UI field is best for selecting a path in AEM dialogs?

a) pathfield  
b) textfield  
c) select  
d) multifield  

**Answer:** a) pathfield  
**Explanation:** The `pathfield` is used to browse and select repository paths.

---

### 54. Which file in an AEM project defines Maven dependencies?

a) settings.xml  
b) pom.xml  
c) filter.xml  
d) package.json  

**Answer:** b) pom.xml  
**Explanation:** The `pom.xml` file defines Maven dependencies and build configuration.

---

### 55. In AEM workflows, which node type represents a process step?

a) cq:WorkflowProcess  
b) cq:WorkflowNode  
c) nt:unstructured  
d) sling:resourceType  

**Answer:** a) cq:WorkflowProcess  
**Explanation:** `cq:WorkflowProcess` nodes define workflow steps executed in workflows.

---

### 56. What is the default context path for the AEM Author instance?

a) :4502  
b) :8080  
c) :4503  
d) :80  

**Answer:** a) :4502  
**Explanation:** By default, author runs on port 4502, publish on 4503.

---

### 57. Which type of OSGi service should be used to listen for repository events?

a) EventHandler  
b) Servlet  
c) WorkflowLauncher  
d) SlingModel  

**Answer:** a) EventHandler  
**Explanation:** `EventHandler` services listen to repository and system events.

---

### 58. Which HTL expression option is used to escape HTML?

a) context="scriptstring"  
b) context="unsafe"  
c) context="html"  
d) context="uri"  

**Answer:** c) context="html"  
**Explanation:** `context="html"` ensures proper escaping for HTML output.

---

### 59. What is the purpose of the AEM Content Fragment Model?

a) To define layouts for Experience Fragments  
b) To define structured data for Content Fragments  
c) To configure replication agents  
d) To create clientlibs  

**Answer:** b) To define structured data for Content Fragments  
**Explanation:** Content Fragment Models define schemas for reusable structured content.

---

### 60. Which service is used to schedule jobs in AEM?

a) WorkflowManager  
b) Scheduler service  
c) JobManager  
d) Granite TaskManager  

**Answer:** b) Scheduler service  
**Explanation:** The OSGi Scheduler service executes recurring jobs in AEM.

---

### 61. What does the `cq:dialog` node define in a component?

a) The template structure  
b) The authoring dialog for the component  
c) The client library path  
d) The OSGi configuration  

**Answer:** b) The authoring dialog for the component  
**Explanation:** The `cq:dialog` node defines the component’s authoring dialog in Touch UI.

---

### 62. Which repository path contains replication agents?

a) /etc/replication/agents.author  
b) /var/replication/agents  
c) /conf/agents  
d) /content/replication/agents  

**Answer:** a) /etc/replication/agents.author  
**Explanation:** Replication agents are configured under `/etc/replication`.

---

### 63. In AEM, what does the workflow launcher do?

a) Manages replication  
b) Triggers workflows based on repository events  
c) Schedules background jobs  
d) Installs packages  

**Answer:** b) Triggers workflows based on repository events  
**Explanation:** Workflow launchers automatically trigger workflows when repository conditions are met.

---

### 64. Which Granite UI component allows selecting dates in a dialog?

a) datepicker  
b) datetime  
c) calendarfield  
d) timepicker  

**Answer:** a) datepicker  
**Explanation:** The Granite UI `datepicker` is used for date selection.

---

### 65. Which property determines if a component is visible in the sidekick/editor?

a) componentGroup  
b) visible  
c) cq:show  
d) sling:resourceSuperType  

**Answer:** a) componentGroup  
**Explanation:** The `componentGroup` property organizes and displays components in the editor.

---

### 66. What is the primary use of a service user in AEM?

a) To log in to CRXDE  
b) To provide secure programmatic access without admin accounts  
c) To replicate content  
d) To configure dispatcher  

**Answer:** b) To provide secure programmatic access without admin accounts  
**Explanation:** Service users are non-interactive users for secure background service access.

---

### 67. What is the recommended way to manage configuration across environments in AEM?

a) Use CRXDE to update directly  
b) Store configs under /etc/config  
c) Use OSGi runmode-specific configs  
d) Hardcode values in Sling Models  

**Answer:** c) Use OSGi runmode-specific configs  
**Explanation:** Environment-specific configs should be managed via runmode OSGi configs.

---

### 68. Which persistence option does AEM Communities use for UGC (User-Generated Content)?

a) SRP (Storage Resource Provider)  
b) DAM  
c) TarMK  
d) MongoDB only  

**Answer:** a) SRP (Storage Resource Provider)  
**Explanation:** SRP handles UGC storage for AEM Communities.

---

### 69. Which Sling annotation is used to export models to JSON?

a) @Exporter  
b) @JsonOutput  
c) @ExportJson  
d) @Expose  

**Answer:** a) @Exporter  
**Explanation:** Sling Models can be exported to JSON using the `@Exporter` annotation.

---

### 70. What is the default path for AEM OSGi console?

a) /system/osgi  
b) /crx/console  
c) /system/console  
d) /osgi/config  

**Answer:** c) /system/console  
**Explanation:** The OSGi web console is accessible at `/system/console`.

---

### 71. Which property allows inheritance of content in AEM components?

a) cq:inheritance  
b) sling:resourceSuperType  
c) cq:isInherited  
d) sling:include  

**Answer:** b) sling:resourceSuperType  
**Explanation:** Component inheritance is achieved using `sling:resourceSuperType`.

---

### 72. What is the main function of AEM Dispatcher filters?

a) To minify clientlibs  
b) To allow/block specific HTTP requests  
c) To rewrite URLs  
d) To configure workflows  

**Answer:** b) To allow/block specific HTTP requests  
**Explanation:** Dispatcher filters protect publish instances by restricting requests.

---

### 73. Which AEM module handles search and indexing?

a) Oak Indexes  
b) DAM Asset Service  
c) Workflow Engine  
d) MSM  

**Answer:** a) Oak Indexes  
**Explanation:** Oak indexes optimize and manage search queries in AEM.

---

### 74. Which workflow step is used to call custom Java logic?

a) Participant Step  
b) Process Step  
c) Container Step  
d) Split Step  

**Answer:** b) Process Step  
**Explanation:** Process steps execute custom Java code in workflows.

---

### 75. Which of these is a best practice for clientlibs?

a) Place inline JavaScript in HTL  
b) Use categories and dependencies properly  
c) Load all libraries globally  
d) Avoid using categories  

**Answer:** b) Use categories and dependencies properly  
**Explanation:** Organizing clientlibs into categories ensures modularity and efficiency.

---

### 76. In AEM Cloud Service, which tool is used for CI/CD pipelines?

a) Jenkins  
b) Adobe Cloud Manager  
c) Bamboo  
d) GitHub Actions  

**Answer:** b) Adobe Cloud Manager  
**Explanation:** Cloud Manager manages builds, deployments, and pipelines for AEM as a Cloud Service.

---

### 77. Which node type is used for a page in AEM?

a) cq:Page  
b) nt:page  
c) sling:page  
d) cq:ContentPage  

**Answer:** a) cq:Page  
**Explanation:** Pages are stored as `cq:Page` nodes in JCR.

---

### 78. Which is the recommended method for authentication in AEM Cloud Service?

a) Local login with admin  
b) IMS (Adobe Identity Management System)  
c) LDAP only  
d) Hardcoded credentials  

**Answer:** b) IMS (Adobe Identity Management System)  
**Explanation:** IMS provides secure authentication for AEM Cloud Service users.

---

### 79. What is the purpose of the `cq:dialogContent` node?

a) To define dialog layout  
b) To store component styles  
c) To manage dispatcher cache rules  
d) To configure workflows  

**Answer:** a) To define dialog layout  
**Explanation:** `cq:dialogContent` holds the fields inside a component dialog.

---

### 80. Which Granite UI component allows creating a dropdown in dialogs?

a) select  
b) textfield  
c) pathfield  
d) multifield  

**Answer:** a) select  
**Explanation:** The Granite UI `select` component provides dropdown functionality.

---

### 81. Which API is used for querying the JCR in AEM?

a) Sling API  
b) JCR API  
c) Oak API  
d) Granite API  

**Answer:** b) JCR API  
**Explanation:** AEM uses the standard JCR API to interact with repository content.

---

### 82. Which Adobe service provides translation integration in AEM?

a) Adobe Target  
b) Adobe Sensei  
c) Adobe Translation Framework  
d) Adobe Campaign  

**Answer:** c) Adobe Translation Framework  
**Explanation:** The Translation Framework integrates external translation services into AEM.

---

### 83. Which annotation in Sling Models is used to adapt a request or resource?

a) @Adaptable  
b) @Model(adaptables=...)  
c) @InjectAdaptable  
d) @SlingResource  

**Answer:** b) @Model(adaptables=...)  
**Explanation:** Sling Models are annotated with `@Model(adaptables=...)` to define adaptables.

---

### 84. What is the purpose of a Page Policy in editable templates?

a) Define caching rules  
b) Define allowed components and styles  
c) Define dispatcher filters  
d) Define workflow steps  

**Answer:** b) Define allowed components and styles  
**Explanation:** Page Policies configure design rules for editable templates.

---

### 85. Which HTTP status code indicates content has been successfully replicated in AEM?

a) 200  
b) 201  
c) 202  
d) 404  

**Answer:** c) 202  
**Explanation:** A replication response of 202 means the request was accepted.

---

### 86. Which of these tools is used to view replication queues?

a) CRXDE Lite  
b) Replication Agents console  
c) OSGi console  
d) Dispatcher logs  

**Answer:** b) Replication Agents console  
**Explanation:** Replication queues are visible in the Replication console.

---

### 87. Which path stores workflow models in AEM?

a) /etc/workflows/models  
b) /conf/workflows  
c) /var/workflows  
d) /apps/workflows  

**Answer:** a) /etc/workflows/models  
**Explanation:** Workflow models are stored under `/etc/workflows/models`.

---

### 88. Which persistence model is used by AEM as a Cloud Service?

a) MongoMK  
b) TarMK  
c) Segment Store  
d) Cloud-native Document Store  

**Answer:** d) Cloud-native Document Store  
**Explanation:** AEM Cloud Service uses a cloud-native, scalable document store.

---

### 89. Which is the correct property for enabling component drag-and-drop in the editor?

a) cq:editable  
b) cq:dropTarget  
c) cq:draggable  
d) cq:layout  

**Answer:** b) cq:dropTarget  
**Explanation:** `cq:dropTarget` defines areas where components can be dropped.

---

### 90. Which of these is a key feature of AEM Content Fragments?

a) Layout and design  
b) Structured content independent of layout  
c) Dispatcher cache control  
d) Workflow process automation  

**Answer:** b) Structured content independent of layout  
**Explanation:** Content Fragments represent structured content, separate from layout.

---

### 91. Which path contains AEM logs by default?

a) /etc/logs  
b) /crx/logs  
c) /crx-quickstart/logs  
d) /var/logs  

**Answer:** c) /crx-quickstart/logs  
**Explanation:** Logs are stored under `/crx-quickstart/logs`.

---

### 92. Which API is recommended for headless delivery of AEM content?

a) GraphQL API  
b) JCR-SQL2  
c) Sling Models Exporter  
d) SOAP API  

**Answer:** a) GraphQL API  
**Explanation:** AEM provides GraphQL APIs for headless content delivery.

---

### 93. Which mechanism allows multiple authors to collaborate without overwriting content?

a) Locking  
b) Versioning  
c) Workflows  
d) MSM  

**Answer:** a) Locking  
**Explanation:** Locking prevents conflicting edits by multiple authors.

---

### 94. Which AEM feature allows content to be reused across channels like mobile, web, and social?

a) Content Fragments  
b) Experience Fragments  
c) MSM  
d) Dispatcher  

**Answer:** b) Experience Fragments  
**Explanation:** Experience Fragments are reusable blocks of content + layout across channels.

---

### 95. What is the default port of AEM Publish instance?

a) 4502  
b) 4503  
c) 8080  
d) 80  

**Answer:** b) 4503  
**Explanation:** By default, publish runs on port 4503.

---

### 96. Which configuration ensures queries run efficiently in AEM?

a) Workflow Models  
b) Oak Indexes  
c) Dispatcher Filters  
d) Clientlibs  

**Answer:** b) Oak Indexes  
**Explanation:** Oak indexes optimize query execution.

---

### 97. Which HTTP method is used by AEM replication agents?

a) GET  
b) POST  
c) PUT  
d) DELETE  

**Answer:** b) POST  
**Explanation:** Replication agents send POST requests to publish instances.

---

### 98. Which AEM component is responsible for image renditions?

a) DAM Asset Editor  
b) Rendition Servlet  
c) Workflow Image Step  
d) Image Component  

**Answer:** b) Rendition Servlet  
**Explanation:** The Rendition Servlet generates image renditions dynamically.

---

### 99. Which type of cache does the Dispatcher provide?

a) Memory-only cache  
b) File-based web cache  
c) Database cache  
d) CDN cache  

**Answer:** b) File-based web cache  
**Explanation:** Dispatcher caches pages as static files for fast delivery.

---

### 100. Which tool allows installing AEM packages via command line?

a) VLT Tool  
b) CRXDE Lite  
c) Package Manager UI only  
d) Dispatcher  

**Answer:** a) VLT Tool  
**Explanation:** The VLT (Vault) tool allows installing and managing content packages via CLI.