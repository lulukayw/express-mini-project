const { collection, doc, getDoc, getDocs, updateDoc, addDoc, deleteDoc } = require('firebase/firestore');
const db = require('../firebase');

const fetchAllPosts = async () => {
  const querySnapshot = await getDocs(collection(db, 'posts'));
  return querySnapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
};

const fetchPostById = async (id) => {
  const postSnapshot = await getDoc(doc(db, 'posts', id));

  if (!postSnapshot.exists()) {
    return null;
  }

  return {
    id: postSnapshot.id,
    ...postSnapshot.data(),
  };
};

const updatePostContent = async (id, content) => {
  const postRef = doc(db, 'posts', id);
  const postSnapshot = await getDoc(postRef);

  if (!postSnapshot.exists()) {
    return null;
  }

  await updateDoc(postRef, {
    content: content,
  });

  return fetchPostById(id);
};

const createPost = async (user, content) => {
  const postRef = await addDoc(collection(db, "posts"), {
    user,
    content,
  });

  return {
    id: postRef.id,
    user,
    content,
  };
};

const deletePost = async (id) => {
  const postRef = doc(db, 'posts', id);
  const postSnapshot = await getDoc(postRef);

  if (!postSnapshot.exists()) {
    return null;
  }

  await deleteDoc(postRef);
  return true;
}

module.exports = {
  fetchAllPosts,
  fetchPostById,
  updatePostContent,
  createPost,
  deletePost
};