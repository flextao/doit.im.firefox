/**
 * Task – automatically documented
 * @param {*} title
 * @returns {*} 
 */
function Task(title) {
  this.title = title;

  var comments;
  var completed;
  var deleted;

  var isNew;
  var active;
  var destroyed;
  var ownerId;
  var execAt;
  var dueDate;
  var createdAt;
  var updatedAt;
  var tags;

  /**

   * SetComments – automatically documented

   * @param {*} comments

   * @returns {*} 

   */

  function SetComments(comments) {
    this.comments = comments;
  }

  /**

   * SetCompleted – automatically documented

   * @param {*} completed

   * @returns {*} 

   */

  function SetCompleted(completed) {
    this.completed = completed;
  }

  /**

   * SetDeleted – automatically documented

   * @param {*} deleted

   * @returns {*} 

   */

  function SetDeleted(deleted) {
    this.deleted = deleted;
  }

  /**

   * SetIsNew – automatically documented

   * @param {*} isNew

   * @returns {*} 

   */

  function SetIsNew(isNew) {
    this.isNew = isNew;
  }

  /**

   * SetActive – automatically documented

   * @param {*} active

   * @returns {*} 

   */

  function SetActive(active) {
    this.active = active;
  }

  /**

   * SetDestroyed – automatically documented

   * @param {*} destroyed

   * @returns {*} 

   */

  function SetDestroyed(destroyed) {
    this.destroyed = destroyed;
  }

  /**

   * SetExecAt – automatically documented

   * @param {*} execAt

   * @returns {*} 

   */

  function SetExecAt(execAt) {
    this.execAt = execAt;
  }

  /**

   * SetDueDate – automatically documented

   * @param {*} dueDate

   * @returns {*} 

   */

  function SetDueDate(dueDate) {
    this.dueDate = dueDate;
  }

  /**

   * SetCreatedAt – automatically documented

   * @param {*} createdAt

   * @returns {*} 

   */

  function SetCreatedAt(createdAt) {
    this.createdAt = createdAt;
  }

  /**

   * SetUpdatedAt – automatically documented

   * @param {*} updatedAt

   * @returns {*} 

   */

  function SetUpdatedAt(updatedAt) {
    this.updatedAt = updatedAt;
  }

  /**

   * SetTags – automatically documented

   * @param {*} tags

   * @returns {*} 

   */

  function SetTags(tags) {
    this.tags = tags;
  }
}
